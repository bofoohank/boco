import type { ServerSummary } from "@openbot/contracts/ipc";
import { OUTLOOK_MCP_PLUGINS } from "@openbot/contracts/outlook-mcp";
import {
  type CatalogPlugin,
  type PluginCatalog,
  pluginsForHost,
  withBundledPlugins,
} from "@openbot/contracts/plugin-catalog";
import { MCP_SIGN_IN_APP_CAPABILITY } from "@openbot/contracts/team-protocol/mcp-sign-in-app-v1";
import { OUTLOOK_MCP_CAPABILITY } from "@openbot/contracts/team-protocol/outlook-mcp-v1";
import type { MarketplacePluginDetail } from "@openbot/ui/features/settings/marketplace-plugins";
import { createSignal } from "solid-js";
import { serverSupportsCapability } from "../servers/server-capabilities";
import { MARKETPLACE_PLUGINS } from "./marketplace-plugin-catalog";

declare const __BOCO_GOOGLE_OAUTH_READY__: boolean;

const CATALOG_LIFETIME_MS = 30 * 60 * 1000;

const SERVICE_SIGN_IN_SLUGS: ReadonlySet<string> = new Set(["gmail", "google-calendar"]);
const GOOGLE_WORKSPACE_SLUGS: ReadonlySet<string> = new Set([
  "google-docs",
  "google-drive",
  "google-sheets",
  "google-slides",
]);
const LOCAL_PLUGINS = MARKETPLACE_PLUGINS.filter((plugin) => !SERVICE_SIGN_IN_SLUGS.has(plugin.slug));
const BUNDLED_SLUGS: ReadonlySet<string> = new Set(LOCAL_PLUGINS.map((plugin) => plugin.slug));

const BUNDLED_PLUGINS: readonly MarketplacePluginDetail[] = LOCAL_PLUGINS.map((plugin) => ({
  ...plugin,
  shareUrl: plugin.websiteUrl ?? "https://github.com/bofoohank/boco",
}));
const OUTLOOK_PLUGINS: readonly MarketplacePluginDetail[] = OUTLOOK_MCP_PLUGINS.map(marketplacePluginDetail);

const [loadedPlugins, setLoadedPlugins] = createSignal<readonly MarketplacePluginDetail[] | null>(null);
let loadedAt = Number.NEGATIVE_INFINITY;
let pending: Promise<void> | null = null;

export function marketplacePlugins(): readonly MarketplacePluginDetail[] {
  return loadedPlugins() ?? BUNDLED_PLUGINS;
}

export function marketplacePluginsForServer(
  server: ServerSummary | undefined,
  bocoGoogleReady = typeof __BOCO_GOOGLE_OAUTH_READY__ !== "undefined" && __BOCO_GOOGLE_OAUTH_READY__,
): MarketplacePluginDetail[] {
  const hostLoadsCatalog = server?.kind !== "remote" || serverSupportsCapability(server, "plugin-catalog-v1");
  const supportsSignInApp = server?.kind !== "remote" || serverSupportsCapability(server, MCP_SIGN_IN_APP_CAPABILITY);
  const plugins = marketplacePlugins().filter(
    (plugin) =>
      (server?.kind === "remote" ? supportsSignInApp : bocoGoogleReady) || !GOOGLE_WORKSPACE_SLUGS.has(plugin.slug),
  );
  const base = pluginsForHost(plugins, BUNDLED_SLUGS, hostLoadsCatalog);
  if (server?.kind === "remote" && !serverSupportsCapability(server, OUTLOOK_MCP_CAPABILITY)) return base;
  const outlookSlugs = new Set(OUTLOOK_PLUGINS.map((plugin) => plugin.slug));
  return [...OUTLOOK_PLUGINS, ...base.filter((plugin) => !outlookSlugs.has(plugin.slug))];
}

export function loadMarketplacePlugins(read: () => Promise<PluginCatalog | null>): Promise<void> {
  if (pending) return pending;
  if (Date.now() - loadedAt < CATALOG_LIFETIME_MS) return Promise.resolve();
  pending = read()
    .then((catalog) => {
      if (!catalog || catalog.plugins.length === 0) return;
      const remote = catalog.plugins
        .filter((plugin) => !SERVICE_SIGN_IN_SLUGS.has(plugin.slug))
        .map(marketplacePluginDetail);
      setLoadedPlugins(withBundledPlugins(remote, BUNDLED_PLUGINS));
      loadedAt = Date.now();
    })
    .catch(() => undefined)
    .finally(() => {
      pending = null;
    });
  return pending;
}

function marketplacePluginDetail(plugin: CatalogPlugin): MarketplacePluginDetail {
  return {
    id: `plugin-${plugin.slug}`,
    slug: plugin.slug,
    name: plugin.name,
    tagline: plugin.tagline,
    description: plugin.description,
    category: plugin.category,
    creatorName: plugin.creatorName,
    iconUrl: plugin.iconUrl,
    version: plugin.version,
    prompts: plugin.prompts,
    apps: plugin.apps,
    websiteUrl: plugin.websiteUrl,
    privacyPolicyUrl: plugin.privacyPolicyUrl,
    termsUrl: plugin.termsUrl,
    skills: [],
    installs: 0,
    featured: plugin.featured,
    updatedAt: plugin.updatedAt,
    shareUrl: plugin.websiteUrl ?? "https://github.com/bofoohank/boco",
  };
}
