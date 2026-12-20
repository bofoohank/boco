import { strict as assert } from "node:assert";
import { chmod, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { GRAPHIFY_PLUGIN, type LocalPluginManifest } from "@openbot/contracts/local-plugins";
import { translateFor } from "@openbot/i18n";
import { Effect } from "effect";
import { parsePluginSlash } from "../src/backend/agent/plugin-slash";
import { LocalPluginService } from "../src/main/local-plugin-service";

const output = resolve(import.meta.dirname, "../.boco-build/local-plugins-e2e");
await mkdir(output, { recursive: true });
const root = await mkdtemp(join(output, "runtime-"));
const manifest: LocalPluginManifest = {
  schemaVersion: 1,
  slug: "sample",
  name: "Sample",
  description: "Sample command",
  iconUrl: "https://example.com/sample.png",
  version: "1.0.0",
  distribution: { kind: "uv", package: "sample==1.0.0" },
  commands: [{ name: "sample", description: "Run sample", executable: "sample", prefixArgs: ["run"] }],
};
const fakeFetch = Object.assign(
  async (input: URL | RequestInfo) => {
    const url = String(input);
    if (url.endsWith("/commits/HEAD")) return Response.json({ sha: "a".repeat(40) });
    if (url.endsWith("/boco-plugin.json")) return Response.json(manifest);
    return new Response(null, { status: 404 });
  },
  { preconnect: fetch.preconnect },
);
const service = new LocalPluginService(root, fakeFetch);
await Effect.runPromise(service.load());
assert.equal(service.list()[0]?.manifest.slug, GRAPHIFY_PLUGIN.manifest.slug);
assert.equal(service.list()[0]?.installed, false);
const preview = await Effect.runPromise(service.previewGithub("https://github.com/example/sample.git"));
assert.equal(preview.source.commit, "a".repeat(40));
assert.equal(preview.manifest.commands[0]?.name, "sample");
assert.equal(preview.manifest.iconUrl, manifest.iconUrl);
const created = await Effect.runPromise(
  service.create({
    ...manifest,
    slug: "custom",
    commands: [{ name: "custom", description: "Run custom", executable: "custom", prefixArgs: [] }],
  }),
);
assert.equal(created.source.kind, "custom");
const reloaded = new LocalPluginService(root, fakeFetch);
await Effect.runPromise(reloaded.load());
assert.equal(reloaded.list().find((plugin) => plugin.manifest.slug === "custom")?.installed, false);
assert.equal(reloaded.list().find((plugin) => plugin.manifest.slug === "custom")?.manifest.iconUrl, manifest.iconUrl);
assert.deepEqual(parsePluginSlash("/graphify .", new Set(["graphify"])), { command: "graphify", args: ["."] });
assert.equal(parsePluginSlash("/graphify .", new Set()), null);
if (process.platform !== "win32") {
  const binary = join(root, "runtime", "graphify", "bin", "graphify");
  await mkdir(join(root, "runtime", "graphify", "bin"), { recursive: true });
  await writeFile(
    binary,
    '#!/bin/sh\nprintf \'%s\\n\' "$1 $2" >> "$PWD/commands.log"\nif [ "$1" = \'cluster-only\' ]; then mkdir -p "$2/graphify-out"; : > "$2/graphify-out/graph.html"; : > "$2/graphify-out/GRAPH_REPORT.md"; fi\n',
  );
  await chmod(binary, 0o755);
  await writeFile(
    join(root, "plugins.json"),
    JSON.stringify({ version: 1, plugins: [{ ...GRAPHIFY_PLUGIN, installed: true }] }),
  );
  const installed = new LocalPluginService(root, fakeFetch);
  await Effect.runPromise(installed.load());
  await mkdir(join(root, "graphify-out"), { recursive: true });
  await writeFile(
    join(root, "graphify-out", "graph.json"),
    JSON.stringify({ nodes: [{ community: 1 }, { community: 1 }], links: [{}] }),
  );
  const result = await Effect.runPromise(installed.run("graphify", [], root, translateFor("vi")));
  assert.match(result, /Đã tạo sơ đồ/u);
  assert.match(result, /2 nút · 1 liên kết · 1 nhóm/u);
  assert.match(result, /\[Mở sơ đồ tương tác\]\(<.*graphify-out\/graph\.html>\)/u);
  assert.match(result, /\[Mở báo cáo\]\(<.*graphify-out\/GRAPH_REPORT\.md>\)/u);
  assert.equal(await readFile(join(root, "commands.log"), "utf8"), `extract .\ncluster-only ${root}\n`);
}
await writeFile(
  join(output, "report.json"),
  JSON.stringify({ passed: true, previewCommit: preview.source.commit, stored: reloaded.list().length }, null, 2),
);
const report = JSON.parse(await readFile(join(output, "report.json"), "utf8"));
assert.equal(report.passed, true);
