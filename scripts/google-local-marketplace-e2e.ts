import type { ServerSummary } from "@openbot/contracts/ipc";
import { MCP_SIGN_IN_APP_CAPABILITY } from "@openbot/contracts/team-protocol/mcp-sign-in-app-v1";
import { GOOGLE_MCP_SCOPES } from "../src/backend/google-mcp-sign-in";
import { marketplacePluginsForServer } from "../src/renderer/src/features/settings/marketplace-plugin-source";

const names = ["google-drive", "google-docs", "google-sheets", "google-slides"];
const local = marketplacePluginsForServer(undefined, true);
const documents = local.filter((plugin) => plugin.category === "documents");
if (documents.length !== 12) throw new Error(`Expected 12 document apps, got ${documents.length}`);
for (const slug of names) {
  const plugin = documents.find((entry) => entry.slug === slug);
  const app = plugin?.apps[0];
  if (app?.server.transport !== "http" || !GOOGLE_MCP_SCOPES[app.server.url])
    throw new Error(`Missing Google OAuth setup for ${slug}`);
}
if (local.some((plugin) => plugin.slug === "gmail" || plugin.slug === "google-calendar"))
  throw new Error("Account-service-only Google apps became visible");
if (marketplacePluginsForServer(undefined, false).some((plugin) => names.includes(plugin.slug)))
  throw new Error("Google apps are visible without BO&CO's configured client");

const oldHost = {
  id: "old-host",
  name: "Old host",
  kind: "remote",
  state: "online",
  apiUrl: "https://example.com",
  notificationsMuted: false,
  notificationsMutedUntil: null,
  notificationLevel: "all",
  remoteDesktopAvailable: false,
  logoUrl: null,
  role: "owner",
  active: true,
  compatibility: {
    localAppVersion: "0.3.1",
    hostAppVersion: "0.3.1",
    localProtocol: { minimum: 1, maximum: 1 },
    hostProtocol: { minimum: 1, maximum: 1 },
    negotiatedProtocol: 1,
    capabilities: [],
  },
} satisfies ServerSummary;
if (marketplacePluginsForServer(oldHost).some((plugin) => names.includes(plugin.slug)))
  throw new Error("Google apps are visible on a host without sign-in app support");
const currentHost: ServerSummary = {
  ...oldHost,
  compatibility: { ...oldHost.compatibility, capabilities: [MCP_SIGN_IN_APP_CAPABILITY] },
};
if (!marketplacePluginsForServer(currentHost).some((plugin) => plugin.slug === "google-drive"))
  throw new Error("Google apps are hidden on a host with sign-in app support");

process.stdout.write("Google Marketplace: four apps with a configured client or capable host; old hosts hide them.\n");
