export interface LocalPluginCommand {
  name: string;
  description: string;
  executable: string;
  prefixArgs: string[];
}

export interface LocalPluginManifest {
  schemaVersion: 1;
  slug: string;
  name: string;
  description: string;
  iconUrl?: string;
  version: string;
  distribution: { kind: "uv" | "npm"; package: string };
  commands: LocalPluginCommand[];
}

export interface LocalPlugin {
  manifest: LocalPluginManifest;
  source: { kind: "catalog" | "github" | "custom"; url: string | null; commit: string | null };
  installed: boolean;
}

export interface LocalPluginGithubInput {
  url: string;
  commit: string;
}

export const GRAPHIFY_PLUGIN: LocalPlugin = {
  manifest: {
    schemaVersion: 1,
    slug: "graphify",
    name: "Graphify",
    description: "Build a local knowledge graph from a codebase.",
    version: "0.9.131",
    distribution: { kind: "uv", package: "graphifyy==0.9.131" },
    commands: [
      { name: "graphify", description: "Build a graph for a project", executable: "graphify", prefixArgs: ["extract"] },
    ],
  },
  source: {
    kind: "catalog",
    url: "https://github.com/Graphify-Labs/graphify",
    commit: "05849b4d4fca94a4cba8b70501346720246106ed",
  },
  installed: false,
};

const SLUG = /^[a-z][a-z0-9-]{0,47}$/u;
const EXECUTABLE = /^[a-z][a-z0-9._-]{0,63}$/u;
const PYTHON_PACKAGE = /^[a-zA-Z0-9][a-zA-Z0-9._-]*(?:==[a-zA-Z0-9][a-zA-Z0-9._+-]*)?$/u;
const NPM_PACKAGE = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*(?:@[a-zA-Z0-9][a-zA-Z0-9._-]*)?$/u;

interface PluginInputRow {
  schemaVersion?: unknown;
  slug?: unknown;
  name?: unknown;
  description?: unknown;
  iconUrl?: unknown;
  version?: unknown;
  distribution?: unknown;
  package?: unknown;
  kind?: unknown;
  commands?: unknown;
  executable?: unknown;
  prefixArgs?: unknown;
  manifest?: unknown;
  source?: unknown;
  url?: unknown;
  commit?: unknown;
  installed?: unknown;
}

function record(value: unknown): PluginInputRow | null {
  return value && typeof value === "object" ? Object.fromEntries(Object.entries(value)) : null;
}

export function isLocalPluginManifest(value: unknown): value is LocalPluginManifest {
  const row = record(value);
  if (!row) return false;
  const distribution = record(row.distribution);
  if (
    row.schemaVersion !== 1 ||
    typeof row.slug !== "string" ||
    !SLUG.test(row.slug) ||
    typeof row.name !== "string" ||
    !row.name.trim() ||
    row.name.length > 80 ||
    typeof row.description !== "string" ||
    row.description.length > 500 ||
    (row.iconUrl !== undefined &&
      (typeof row.iconUrl !== "string" ||
        row.iconUrl.length > 2048 ||
        !URL.canParse(row.iconUrl) ||
        new URL(row.iconUrl).protocol !== "https:")) ||
    typeof row.version !== "string" ||
    row.version.length > 40 ||
    !distribution ||
    (distribution.kind !== "uv" && distribution.kind !== "npm") ||
    typeof distribution.package !== "string" ||
    !(distribution.kind === "uv" ? PYTHON_PACKAGE : NPM_PACKAGE).test(distribution.package) ||
    !Array.isArray(row.commands) ||
    row.commands.length < 1 ||
    row.commands.length > 12
  )
    return false;
  const seen = new Set<string>();
  for (const value of row.commands) {
    const command = record(value);
    if (
      !command ||
      typeof command.name !== "string" ||
      !SLUG.test(command.name) ||
      command.name === "git" ||
      typeof command.description !== "string" ||
      command.description.length > 160 ||
      typeof command.executable !== "string" ||
      !EXECUTABLE.test(command.executable) ||
      !Array.isArray(command.prefixArgs) ||
      command.prefixArgs.length > 12 ||
      !command.prefixArgs.every((arg: unknown) => typeof arg === "string" && arg.length <= 200) ||
      seen.has(command.name)
    )
      return false;
    seen.add(command.name);
  }
  return true;
}

export function isLocalPlugin(value: unknown): value is LocalPlugin {
  const row = record(value);
  if (!row) return false;
  const source = record(row.source);
  return (
    isLocalPluginManifest(row.manifest) &&
    Boolean(source) &&
    ["catalog", "github", "custom"].includes(String(source?.kind ?? "")) &&
    (source?.url === null || typeof source?.url === "string") &&
    (source?.commit === null || typeof source?.commit === "string") &&
    typeof row.installed === "boolean"
  );
}
