import { execFile } from "node:child_process";
import { access, readFile, rm } from "node:fs/promises";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import {
  GRAPHIFY_PLUGIN,
  isLocalPlugin,
  isLocalPluginManifest,
  type LocalPlugin,
  type LocalPluginManifest,
} from "@openbot/contracts/local-plugins";
import type { AppTranslate } from "@openbot/i18n";
import { sourceText } from "@openbot/i18n/source";
import { Effect, Schema, Semaphore } from "effect";
import { writeJsonFileAtomically } from "../backend/atomic-json-file";
import { causeHelpers } from "../backend/effect-boundary";

const execute = promisify(execFile);
const GITHUB = /^https:\/\/github\.com\/([A-Za-z0-9-]+)\/([A-Za-z0-9._-]+?)(?:\.git)?\/?$/u;
const COMMIT = /^[a-f0-9]{40}$/u;
const MAX_MANIFEST_BYTES = 64 * 1024;
const RUN_TIMEOUT_MS = 5 * 60 * 1000;

async function toolPath(name: "uv" | "npm"): Promise<string> {
  for (const folder of [
    ...(process.env.PATH ?? "").split(":").filter(Boolean),
    "/opt/homebrew/bin",
    "/usr/local/bin",
    join(homedir(), ".local", "bin"),
  ]) {
    const path = join(folder, name);
    try {
      await access(path);
      return path;
    } catch {}
  }
  throw problem("unavailable");
}

export class LocalPluginFailure extends Schema.TaggedError<LocalPluginFailure>()("LocalPluginFailure", {
  cause: Schema.Defect(),
}) {}

const { io, sync } = causeHelpers(LocalPluginFailure);

function problem(key: "invalid" | "unavailable" | "notFound" | "conflict" | "notInstalled" | "commandFailed") {
  const message = {
    invalid: sourceText("error.plugin.invalid"),
    unavailable: sourceText("error.plugin.unavailable"),
    notFound: sourceText("error.plugin.notFound"),
    conflict: sourceText("error.plugin.conflict"),
    notInstalled: sourceText("error.plugin.notInstalled"),
    commandFailed: sourceText("error.plugin.commandFailed"),
  }[key];
  return new LocalPluginFailure({ cause: new Error(message) });
}

function githubRepository(text: string): { owner: string; repo: string; url: string } | null {
  const match = GITHUB.exec(text.trim());
  if (!match) return null;
  const owner = match[1] ?? "";
  const repo = match[2] ?? "";
  return { owner, repo, url: `https://github.com/${owner}/${repo}` };
}

function storedPlugins(value: unknown): LocalPlugin[] {
  if (!value || typeof value !== "object") throw problem("invalid");
  const file = Object.fromEntries(Object.entries(value));
  if (file.version !== 1 || !Array.isArray(file.plugins) || !file.plugins.every(isLocalPlugin))
    throw problem("invalid");
  return file.plugins;
}

export class LocalPluginService {
  readonly #root: string;
  readonly #file: string;
  readonly #fetch: typeof fetch;
  readonly #gate = Semaphore.makeUnsafe(1);
  #plugins: LocalPlugin[] = [];

  constructor(root: string, fetchImpl: typeof fetch = fetch) {
    this.#root = root;
    this.#file = join(root, "plugins.json");
    this.#fetch = fetchImpl;
  }

  readonly load = Effect.fn("LocalPluginService.load")(function* (this: LocalPluginService) {
    const raw = yield* io(() => readFile(this.#file, "utf8")).pipe(
      Effect.catch(({ cause }) =>
        cause instanceof Error && "code" in cause && cause.code === "ENOENT"
          ? Effect.succeed(null)
          : Effect.fail(new LocalPluginFailure({ cause })),
      ),
    );
    if (raw !== null) this.#plugins = yield* sync(() => storedPlugins(JSON.parse(raw)));
  });

  list(): LocalPlugin[] {
    const graphify =
      this.#plugins.find((plugin) => plugin.manifest.slug === GRAPHIFY_PLUGIN.manifest.slug) ?? GRAPHIFY_PLUGIN;
    return [graphify, ...this.#plugins.filter((plugin) => plugin.manifest.slug !== GRAPHIFY_PLUGIN.manifest.slug)];
  }

  readonly #save = Effect.fn("LocalPluginService.save")(function* (this: LocalPluginService, plugins: LocalPlugin[]) {
    yield* writeJsonFileAtomically(this.#file, { version: 1, plugins }, { createDirectory: true }).pipe(
      Effect.mapError((failure) => new LocalPluginFailure({ cause: failure.cause })),
    );
  });

  readonly previewGithub = Effect.fn("LocalPluginService.previewGithub")(function* (
    this: LocalPluginService,
    text: string,
    pinned?: string,
  ) {
    const repository = githubRepository(text);
    if (!repository) return yield* problem("invalid");
    if (repository.owner === "Graphify-Labs" && repository.repo === "graphify") return GRAPHIFY_PLUGIN;
    if (pinned && !COMMIT.test(pinned)) return yield* problem("invalid");
    const commitResponse = pinned
      ? null
      : yield* io(() =>
          this.#fetch(`https://api.github.com/repos/${repository.owner}/${repository.repo}/commits/HEAD`, {
            headers: { Accept: "application/vnd.github+json", "User-Agent": "BOCO" },
            signal: AbortSignal.timeout(15_000),
          }),
        );
    if (commitResponse && !commitResponse.ok) return yield* problem("unavailable");
    const commitBody = commitResponse ? yield* io(() => commitResponse.json()) : null;
    const sha = pinned ?? (commitBody && typeof commitBody === "object" && "sha" in commitBody ? commitBody.sha : null);
    if (typeof sha !== "string" || !COMMIT.test(sha)) return yield* problem("unavailable");
    const response = yield* io(() =>
      this.#fetch(`https://raw.githubusercontent.com/${repository.owner}/${repository.repo}/${sha}/boco-plugin.json`, {
        signal: AbortSignal.timeout(15_000),
      }),
    );
    if (response.status === 404) return yield* problem("notFound");
    if (!response.ok || Number(response.headers.get("content-length") ?? 0) > MAX_MANIFEST_BYTES)
      return yield* problem("unavailable");
    const body = yield* io(() => response.text());
    if (body.length > MAX_MANIFEST_BYTES) return yield* problem("invalid");
    const manifest = yield* sync(() => JSON.parse(body));
    if (!isLocalPluginManifest(manifest)) return yield* problem("invalid");
    return { manifest, source: { kind: "github" as const, url: repository.url, commit: sha }, installed: false };
  });

  readonly create = Effect.fn("LocalPluginService.create")(function* (
    this: LocalPluginService,
    manifest: LocalPluginManifest,
  ) {
    if (!isLocalPluginManifest(manifest)) return yield* problem("invalid");
    return yield* this.#gate.withPermit(
      Effect.gen({ self: this }, function* () {
        if (this.list().some((plugin) => plugin.manifest.slug === manifest.slug)) return yield* problem("conflict");
        const plugin: LocalPlugin = { manifest, source: { kind: "custom", url: null, commit: null }, installed: false };
        const next = [...this.#plugins, plugin];
        yield* this.#save(next);
        this.#plugins = next;
        return plugin;
      }),
    );
  });

  readonly installGithub = Effect.fn("LocalPluginService.installGithub")(function* (
    this: LocalPluginService,
    url: string,
    commit: string,
  ) {
    const plugin = yield* this.previewGithub(url, commit);
    return yield* this.install(plugin);
  });

  readonly installBySlug = Effect.fn("LocalPluginService.installBySlug")(function* (
    this: LocalPluginService,
    slug: string,
  ) {
    const plugin = this.list().find((item) => item.manifest.slug === slug);
    if (!plugin) return yield* problem("notFound");
    return yield* this.install(plugin);
  });

  readonly install = Effect.fn("LocalPluginService.install")(function* (
    this: LocalPluginService,
    incoming: LocalPlugin,
  ) {
    if (!isLocalPlugin(incoming)) return yield* problem("invalid");
    return yield* this.#gate.withPermit(
      Effect.gen({ self: this }, function* () {
        const slug = incoming.manifest.slug;
        const current = this.list().find((plugin) => plugin.manifest.slug === slug);
        if (current?.installed) return current;
        if (current && current.source.kind !== incoming.source.kind) return yield* problem("conflict");
        const plugin = current ?? incoming;
        const commandNames = new Set(plugin.manifest.commands.map((command) => command.name));
        if (
          this.list().some(
            (item) =>
              item.manifest.slug !== slug &&
              item.installed &&
              item.manifest.commands.some((command) => commandNames.has(command.name)),
          )
        )
          return yield* problem("conflict");
        const target = join(this.#root, "runtime", slug);
        if (plugin.manifest.distribution.kind === "uv") {
          const uv = yield* io(() => toolPath("uv"));
          yield* io(() => execute(uv, ["venv", "--python", "3.13", target], { timeout: RUN_TIMEOUT_MS }));
          yield* io(() =>
            execute(
              uv,
              ["pip", "install", "--python", join(target, "bin", "python"), plugin.manifest.distribution.package],
              { timeout: RUN_TIMEOUT_MS },
            ),
          );
        } else {
          const npm = yield* io(() => toolPath("npm"));
          yield* io(() =>
            execute(npm, ["install", "--ignore-scripts", "--prefix", target, plugin.manifest.distribution.package], {
              timeout: RUN_TIMEOUT_MS,
            }),
          );
        }
        const saved = { ...plugin, installed: true };
        const next = [...this.#plugins.filter((item) => item.manifest.slug !== slug), saved];
        yield* this.#save(next);
        this.#plugins = next;
        return saved;
      }),
    );
  });

  readonly remove = Effect.fn("LocalPluginService.remove")(function* (this: LocalPluginService, slug: string) {
    return yield* this.#gate.withPermit(
      Effect.gen({ self: this }, function* () {
        const plugin = this.list().find((item) => item.manifest.slug === slug);
        if (!plugin) return yield* problem("notFound");
        const next = [...this.#plugins.filter((item) => item.manifest.slug !== slug), { ...plugin, installed: false }];
        yield* this.#save(next);
        this.#plugins = next;
        yield* io(() => rm(join(this.#root, "runtime", slug), { recursive: true, force: true }));
      }),
    );
  });

  readonly run = Effect.fn("LocalPluginService.run")(function* (
    this: LocalPluginService,
    commandName: string,
    args: readonly string[],
    cwd: string,
    translate: AppTranslate = sourceText,
  ) {
    const plugin = this.list().find(
      (item) => item.installed && item.manifest.commands.some((command) => command.name === commandName),
    );
    if (!plugin) return yield* problem("notInstalled");
    const command = plugin.manifest.commands.find((item) => item.name === commandName);
    if (!command || args.length > 32 || args.some((arg) => arg.length > 1000)) return yield* problem("invalid");
    const root = join(this.#root, "runtime", plugin.manifest.slug);
    const binary =
      plugin.manifest.distribution.kind === "uv"
        ? join(root, "bin", command.executable)
        : join(root, "node_modules", ".bin", command.executable);
    const commandArgs = commandName === "graphify" && args.length === 0 ? ["."] : args;
    const options = {
      cwd,
      timeout: RUN_TIMEOUT_MS,
      maxBuffer: 1024 * 1024,
      env: { ...process.env, GRAPHIFY_BACKEND: commandName === "graphify" ? "none" : process.env.GRAPHIFY_BACKEND },
    };
    const output = yield* io(() =>
      execute(binary, [...command.prefixArgs, ...commandArgs], {
        ...options,
      }),
    ).pipe(Effect.mapError(() => problem("commandFailed")));
    if (commandName === "graphify" && command.prefixArgs[0] === "extract") {
      const target = resolve(cwd, commandArgs[0] ?? ".");
      yield* io(() => execute(binary, ["cluster-only", target], options)).pipe(
        Effect.mapError(() => problem("commandFailed")),
      );
      const graph = join(target, "graphify-out", "graph.html");
      const report = join(target, "graphify-out", "GRAPH_REPORT.md");
      const data = join(target, "graphify-out", "graph.json");
      yield* io(() => Promise.all([access(graph), access(report), access(data)])).pipe(
        Effect.mapError(() => problem("commandFailed")),
      );
      const rawGraph = yield* io(() => readFile(data, "utf8"));
      const parsed = yield* sync(() => JSON.parse(rawGraph));
      const nodes = Array.isArray(parsed.nodes) ? parsed.nodes : [];
      const links = Array.isArray(parsed.links) ? parsed.links : [];
      const communities = new Set(
        nodes.map((node: { community?: unknown }) => node.community).filter(Number.isInteger),
      );
      return [
        `### ${translate("status.agent.graphifyReady")}`,
        translate("status.agent.graphifyStats", {
          nodes: nodes.length,
          edges: links.length,
          communities: communities.size,
        }),
        `- [${translate("status.agent.graphifyOpenGraph")}](<${graph}>)`,
        `- [${translate("status.agent.graphifyOpenReport")}](<${report}>)`,
        translate("status.agent.graphifyLocalLimit"),
      ].join("\n\n");
    }
    return [output.stdout, output.stderr].filter(Boolean).join("\n").slice(0, 20_000);
  });
}
