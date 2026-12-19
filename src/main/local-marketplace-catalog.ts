import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type {
  MarketplaceAgentDetail,
  MarketplaceAgentPage,
  MarketplaceSkillDetail,
  MarketplaceSkillPage,
} from "@openbot/contracts/ipc";
import {
  decodeMarketplaceAgentDetail,
  decodeMarketplaceAgentPage,
  decodeMarketplaceSkillDetail,
  decodeMarketplaceSkillPage,
} from "@openbot/contracts/ipc";
import { Effect, Schema } from "effect";
import { CentralAuthOperationError } from "./central-auth-effects";
import { normalizedFiles } from "./skill-package";

const catalogSkillSchema = Schema.Struct({
  id: Schema.String,
  versionId: Schema.String,
  slug: Schema.String,
  name: Schema.String,
  description: Schema.String,
  category: Schema.String,
  version: Schema.Number,
  featured: Schema.Boolean,
  bundle: Schema.String,
  bundleSha256: Schema.String,
  files: Schema.Array(Schema.String),
  icon: Schema.String,
  iconSha256: Schema.String,
});

const catalogAgentSchema = Schema.Struct({
  id: Schema.String,
  versionId: Schema.String,
  name: Schema.String,
  title: Schema.String,
  category: Schema.String,
  description: Schema.String,
  version: Schema.Number,
  featured: Schema.Boolean,
  avatarSeed: Schema.String,
  avatarHue: Schema.NullOr(Schema.Number),
  skills: Schema.Array(
    Schema.Struct({
      skillId: Schema.String,
      versionId: Schema.String,
      slug: Schema.String,
      name: Schema.String,
      version: Schema.Number,
    }),
  ),
  routines: Schema.Array(
    Schema.Struct({
      name: Schema.String,
      instruction: Schema.String,
      active: Schema.Boolean,
      schedule: Schema.Unknown,
    }),
  ),
});

export class LocalMarketplaceCatalog {
  private constructor(
    private readonly agents: MarketplaceAgentDetail[],
    private readonly skills: MarketplaceSkillDetail[],
    private readonly bundles: Map<string, Uint8Array>,
  ) {}

  static load(root: string): Effect.Effect<LocalMarketplaceCatalog, CentralAuthOperationError> {
    return Effect.tryPromise({
      try: async () => {
        const checksums = await readFile(join(root, "SHA256SUMS"), "utf8");
        const files = new Map(
          checksums
            .trim()
            .split("\n")
            .map((line) => {
              const match = /^([0-9a-f]{64}) {2}(.+)$/u.exec(line);
              if (!match?.[1] || !match[2]) throw new Error("Invalid local catalog checksum file.");
              return [match[2], match[1]] as const;
            }),
        );
        const readChecked = async (name: string): Promise<Uint8Array> => {
          if (!files.has(name) || name.startsWith("/") || name.split("/").some((part) => !part || part === "..")) {
            throw new Error("Invalid local catalog file path.");
          }
          const bytes = await readFile(join(root, name));
          if (createHash("sha256").update(bytes).digest("hex") !== files.get(name)) {
            throw new Error(`Local catalog checksum failed for ${name}.`);
          }
          return bytes;
        };
        const skillCatalog = Schema.decodeUnknownSync(Schema.Struct({ skills: Schema.Array(catalogSkillSchema) }))(
          JSON.parse(new TextDecoder().decode(await readChecked("catalog.json"))),
        );
        const agentCatalog = Schema.decodeUnknownSync(Schema.Struct({ agents: Schema.Array(catalogAgentSchema) }))(
          JSON.parse(new TextDecoder().decode(await readChecked("agents.json"))),
        );
        if (skillCatalog.skills.length !== 41 || agentCatalog.agents.length !== 29) {
          throw new Error("The BO&CO catalog must contain 41 skills and 29 agents.");
        }
        const bundles = new Map<string, Uint8Array>();
        const skills = await Promise.all(
          skillCatalog.skills.map(async (skill) => {
            const bundle = await readChecked(skill.bundle);
            if (createHash("sha256").update(bundle).digest("hex") !== skill.bundleSha256) {
              throw new Error(`The ${skill.slug} skill bundle does not match its catalog entry.`);
            }
            bundles.set(skill.id, bundle);
            const markdownBytes = normalizedFiles(bundle)["SKILL.md"];
            if (!markdownBytes) throw new Error(`The ${skill.slug} skill has no instructions.`);
            const markdown = new TextDecoder("utf-8", { fatal: true }).decode(markdownBytes);
            const frontmatter = /^---\r?\n[\s\S]*?\r?\n---\r?\n/u.exec(markdown);
            if (!frontmatter) throw new Error(`The ${skill.slug} skill has invalid instructions.`);
            const icon = await readChecked(skill.icon);
            if (createHash("sha256").update(icon).digest("hex") !== skill.iconSha256) {
              throw new Error(`The ${skill.slug} skill icon does not match its catalog entry.`);
            }
            return decodeMarketplaceSkillDetail({
              id: skill.id,
              versionId: skill.versionId,
              slug: skill.slug,
              name: skill.name,
              description: skill.description,
              category: skill.category,
              creatorName: "BO&CO",
              version: skill.version,
              installs: 0,
              featured: skill.featured,
              verified: true,
              iconUrl: `data:image/svg+xml;base64,${Buffer.from(icon).toString("base64")}`,
              updatedAt: "2026-12-18T00:00:00.000Z",
              bundleSha256: skill.bundleSha256,
              files: skill.files,
              instructions: markdown.slice(frontmatter[0].length).trim(),
            });
          }),
        );
        const agents = agentCatalog.agents.map((agent) =>
          decodeMarketplaceAgentDetail({
            id: agent.id,
            versionId: agent.versionId,
            name: agent.name,
            title: agent.title,
            description: agent.description,
            category: agent.category,
            creatorName: "BO&CO",
            version: agent.version,
            installs: 0,
            featured: agent.featured,
            verified: true,
            avatarSeed: agent.avatarSeed,
            avatarHue: agent.avatarHue,
            avatarUrl: null,
            skillCount: agent.skills.length,
            routineCount: agent.routines.length,
            activeRoutineCount: agent.routines.filter((routine) => routine.active).length,
            updatedAt: "2026-12-18T00:00:00.000Z",
            skills: agent.skills,
            routines: agent.routines,
          }),
        );
        return new LocalMarketplaceCatalog(agents, skills, bundles);
      },
      catch: (cause) => new CentralAuthOperationError({ cause }),
    });
  }

  requestAuthorized<T>(
    path: string,
    init: RequestInit,
    decoder: (value: unknown) => T,
  ): Effect.Effect<T, CentralAuthOperationError> {
    return Effect.try({
      try: () => decoder(this.response(path, init.method ?? "GET")),
      catch: (cause) => new CentralAuthOperationError({ cause }),
    });
  }

  downloadAuthorized(path: string): Effect.Effect<Uint8Array, CentralAuthOperationError> {
    return Effect.try({
      try: () => {
        const parts = this.parts(path);
        if (parts[0] !== "v1" || parts[1] !== "skills" || !parts[2]) throw new Error("Unknown local catalog asset.");
        const skill = this.skills.find((item) => item.id === parts[2]);
        if (!skill) throw new Error("Unknown local catalog skill.");
        const current = parts.length === 4 && parts[3] === "content";
        const version =
          parts.length === 6 && parts[3] === "versions" && parts[4] === skill.versionId && parts[5] === "content";
        if (!current && !version) throw new Error("Unknown local catalog skill version.");
        const bundle = this.bundles.get(skill.id);
        if (!bundle) throw new Error("Missing local catalog skill bundle.");
        return new Uint8Array(bundle);
      },
      catch: (cause) => new CentralAuthOperationError({ cause }),
    });
  }

  resolveApiUrl(path: string): string {
    return path;
  }

  private response(path: string, method: string): unknown {
    const url = new URL(path, "https://boco.local");
    const parts = this.parts(path);
    if (method === "GET" && parts.join("/") === "v1/marketplace/agents") {
      return this.page(this.agents, url.searchParams, "agents");
    }
    if (method === "GET" && parts.join("/") === "v1/skills") {
      return this.page(this.skills, url.searchParams, "skills");
    }
    if (method === "GET" && parts.join("/") === "v1/marketplace/agents/mine") return [];
    if (method === "GET" && parts.join("/") === "v1/skills/mine") return [];
    if (parts[0] === "v1" && parts[1] === "marketplace" && parts[2] === "agents" && parts[3]) {
      const agent = this.agents.find((item) => item.id === parts[3]);
      if (!agent) throw new Error("Unknown local catalog agent.");
      if (method === "GET" && parts.length === 4) return agent;
      if (method === "GET" && parts.length === 5 && parts[4] === "listing") return agent;
      if (method === "POST" && parts.length === 5 && parts[4] === "install") return { installed: true };
    }
    if (parts[0] === "v1" && parts[1] === "skills" && parts[2]) {
      const skill =
        parts[2] === "slug"
          ? this.skills.find((item) => item.slug === parts[3])
          : this.skills.find((item) => item.id === parts[2]);
      if (!skill) throw new Error("Unknown local catalog skill.");
      if (method === "GET" && (parts.length === 3 || (parts[2] === "slug" && parts.length === 4))) return skill;
      if (method === "POST" && parts.length === 4 && parts[3] === "install") return { installed: true };
      if (method === "GET" && parts.length === 5 && parts[3] === "versions" && parts[4] === skill.versionId)
        return skill;
    }
    throw new Error("This action is not available in the local catalog.");
  }

  private parts(path: string): string[] {
    return new URL(path, "https://boco.local").pathname.split("/").filter(Boolean).map(decodeURIComponent);
  }

  private page<
    T extends {
      name: string;
      description: string;
      category?: string;
      featured: boolean;
      verified?: boolean;
      installs: number;
      updatedAt: string;
    },
  >(items: T[], params: URLSearchParams, key: "agents" | "skills"): MarketplaceAgentPage | MarketplaceSkillPage {
    const query = params.get("query")?.toLocaleLowerCase() ?? "";
    const category = params.get("category");
    const featured = params.get("featured") === "true";
    const verified = params.get("verified");
    const sort = params.get("sort");
    const filtered = items.filter(
      (item) =>
        (!query || `${item.name} ${item.description}`.toLocaleLowerCase().includes(query)) &&
        (!category || item.category === category) &&
        (!featured || item.featured) &&
        (verified === null || item.verified === (verified === "true")),
    );
    filtered.sort((left, right) =>
      sort === "installs"
        ? right.installs - left.installs || left.name.localeCompare(right.name)
        : sort === "updated"
          ? right.updatedAt.localeCompare(left.updatedAt) || left.name.localeCompare(right.name)
          : left.name.localeCompare(right.name),
    );
    const offset = Number.parseInt(params.get("cursor") ?? "0", 10);
    const limit = Math.max(1, Math.min(100, Number.parseInt(params.get("limit") ?? "24", 10) || 24));
    if (!Number.isSafeInteger(offset) || offset < 0) throw new Error("Invalid local catalog cursor.");
    const next = offset + limit;
    const page = filtered.slice(offset, next);
    const nextCursor = next < filtered.length ? String(next) : null;
    return key === "agents"
      ? decodeMarketplaceAgentPage({ agents: page, nextCursor })
      : decodeMarketplaceSkillPage({ skills: page, nextCursor });
  }
}
