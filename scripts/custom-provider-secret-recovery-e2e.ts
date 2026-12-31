import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS, decodeCustomProviderResult, decodeCustomProviderSummaries } from "@openbot/contracts/ipc";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import {
  TEAM_APP_VERSION_HEADER,
  TEAM_CAPABILITIES_HEADER,
  TEAM_PROTOCOL_VERSION_HEADER,
} from "@openbot/contracts/team-protocol";
import { teamCapabilitiesForProtocol } from "@openbot/contracts/team-protocol/current";
import {
  CUSTOM_PROVIDER_EDIT_CAPABILITY,
  CUSTOM_PROVIDER_EDIT_ROUTES,
} from "@openbot/contracts/team-protocol/custom-provider-edit-v1";
import { TEAM_PROTOCOL_V9 } from "@openbot/contracts/team-protocol/v9";
import { localizeSourceText, sourceText } from "@openbot/i18n/source";
import { plugin } from "bun";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { AgentService } from "../src/backend/agent-service";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { getString } from "../src/backend/protocol";
import { createCustomProviderChanges } from "../src/main/custom-provider-changes";
import { CustomProviderStore } from "../src/main/custom-provider-store";
import type { TeamApiBrowser } from "../src/main/team-api/dependencies";
import { xorCipher } from "./provider-fakes/host";

const HOST_VERSION = "0.0.0-e2e";
const OWNER = { username: "recovery-owner", password: "recovery-owner-password-123" };
const OUT = resolve(import.meta.dirname, "../.boco-build/custom-provider-secret-recovery-e2e");
const root = await mkdtemp(join(tmpdir(), "boco-provider-recovery-"));
plugin({
  name: "provider-recovery-electron-boundary",
  setup(build) {
    class Inert {}
    build.module("electron", () => ({
      loader: "object",
      exports: {
        app: { getPath: () => tmpdir(), getVersion: () => HOST_VERSION, isPackaged: false, on: () => undefined },
        BrowserWindow: Object.assign(class extends Inert {}, { getAllWindows: () => [] }),
        MessageChannelMain: class extends Inert {},
        Notification: Object.assign(class extends Inert {}, { isSupported: () => false }),
        clipboard: {},
        dialog: {},
        ipcMain: { handle: () => undefined, removeHandler: () => undefined, on: () => undefined },
        nativeImage: {},
        net: {},
        powerMonitor: { on: () => undefined },
        safeStorage: { isEncryptionAvailable: () => false },
        screen: {},
        session: {},
        shell: { openExternal: async () => undefined },
        systemPreferences: {},
        webContents: { getAllWebContents: () => [] },
      },
    }));
  },
});

const { TeamApiServer } = await import("../src/main/team-api-server");
const { TeamStore } = await import("../src/main/team-store");
const { AGENT_ACCESS_FILE, AgentAccessStore } = await import("../src/main/agent-access-store");
const unused = () => Effect.die(new Error("Not used by this check."));
const agentBrowser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unused,
  endTakeover: () => {},
  userControlTabFor: () => null,
  awaitUserControlRelease: unused,
  resolveUploadTarget: unused,
  handleDynamicTool: unused,
  onChanged: () => () => {},
  onControlChanged: () => () => {},
  onDocumentChanged: () => () => {},
  clearControls: () => {},
  endControl: () => {},
  close: () => Effect.void,
  clearAgentSession: () => Effect.void,
  shareTab: () => undefined,
  unshareThread: () => undefined,
  agentTab: () => null,
};
const teamBrowser: TeamApiBrowser = {
  listTabs: () => [],
  getControlState: () => ({ sessions: [] }),
  open: unused,
  activate: unused,
  navigate: unused,
  reload: unused,
  stop: unused,
  answerPermission: unused,
  takeUserControl: unused,
  startTeach: unused,
  stopTeach: () => [],
  releaseUserControl: () => {},
  releaseUserControlHeldBy: () => {},
  releaseUserControlRefused: () => {},
  close: unused,
  capturePreview: unused,
  setVisible: unused,
  getDisplayState: () => ({ tabs: [], activeTabId: null }),
  loadUrl: unused,
  isPrivate: () => false,
  startView: unused,
  dispatchViewInput: unused,
  copyViewSelection: unused,
  answerViewDialog: unused,
  importSignIn: unused,
  answerHttpSignIn: unused,
  changeElementNotes: unused,
  takeElementNotes: unused,
};

const userData = join(root, "data");
const database = new OpenBotDatabase(userData);
const store = new AgentStore(userData, join(root, "home"), database);
const mailbox = new MailboxStore(userData, store.sharedRoot, database);
const path = join(root, "providers.json");
let canPersist = true;
const cipher = { ...xorCipher, canPersist: () => canPersist };
const providers = new CustomProviderStore({ path, cipher });
const agents = new AgentService({
  store,
  mailbox,
  browser: agentBrowser,
  offProviders: AGENT_PROVIDERS,
  credentials: { apiKey: () => null, customProviders: () => providers.configs(), mcpServers: () => [] },
});
const changes = createCustomProviderChanges({
  service: agents,
  customProviders: providers,
  providerRuntimes: { startCustomProviderHarness: () => Effect.void },
});
const team = new TeamStore(join(userData, "team.json"));
const access = new AgentAccessStore(join(userData, AGENT_ACCESS_FILE));
const unexpected = () => {
  throw new Error("An unrelated service was called.");
};
const server = new TeamApiServer({
  store: team,
  agents,
  mailbox,
  browser: teamBrowser,
  appVersion: HOST_VERSION,
  hiddenAgents: agents,
  agentAccess: access,
  admin: {
    providers: {
      service: agents,
      credentials: { status: unexpected, set: unused, clear: unused },
      runtimes: {
        getStatus: unexpected,
        download: unused,
        cancel: unused,
        checkForUpdates: unused,
        startKeyProviderCli: unused,
      },
      customProviders: changes,
      pasteSignIn: false,
    },
  },
});
const endpoint = {
  id: "moved",
  name: "Moved provider",
  baseUrl: "https://provider.invalid/v1",
  models: [{ id: "model", name: "Model" }],
};
const sealedElsewhere = Buffer.from("sealed on another computer").toString("base64");
const key = "fixture-new-provider-key";
const header = "fixture-tenant-value";
const report: {
  passed: boolean;
  checks: string[];
  failure?: string;
  replacementStatus?: number;
  blockedByUnreadableError?: boolean;
} = { passed: false, checks: [] };
let port = 0;
const mark = (name: string) => report.checks.push(name);
const bytes = () => readFile(path, "utf8");
const savedSecret = async () => JSON.parse(await bytes()).providers[0]?.secret;
const moved = async () => {
  await writeFile(path, JSON.stringify({ version: 1, providers: [{ ...endpoint, secret: sealedElsewhere }] }));
  await runCauseEffect(providers.load());
};
async function post(route: string, body: unknown, token?: string, capability = true) {
  const response = await fetch(`http://127.0.0.1:${port}${route}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      [TEAM_PROTOCOL_VERSION_HEADER]: String(TEAM_PROTOCOL_V9),
      [TEAM_APP_VERSION_HEADER]: HOST_VERSION,
      [TEAM_CAPABILITIES_HEADER]: teamCapabilitiesForProtocol(TEAM_PROTOCOL_V9)
        .filter((value) => capability || value !== CUSTOM_PROVIDER_EDIT_CAPABILITY)
        .join(","),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  const parsed = text ? JSON.parse(text) : null;
  return { status: response.status, body: parsed, text };
}
try {
  await moved();
  await runCauseEffect(agents.initialize());
  await runCauseEffect(team.initialize());
  await runCauseEffect(team.configure("Provider recovery", OWNER.username, OWNER.password));
  assert.equal(await runCauseEffect(access.load()), true);
  port = await Effect.runPromise(server.start());
  const login = await post(TEAM_API_ROUTES.auth.login, OWNER);
  assert.equal(login.status, 200);
  const token = getString(login.body, "sessionToken");
  assert.ok(token);
  const member = team.openRemoteSession({
    sessionId: "fixture-session",
    membershipId: "fixture-member",
    userId: "fixture-user",
    role: "member",
  });
  const listed = await post(CUSTOM_PROVIDER_EDIT_ROUTES.customList, {}, token);
  assert.equal(listed.status, 200);
  const summaries = decodeCustomProviderSummaries(listed.body);
  assert.equal(summaries[0]?.hasApiKey, false);
  assert.deepEqual(summaries[0]?.headerNames, []);
  assert.ok(!listed.text.includes(sealedElsewhere));
  mark("Unreadable secrets stay out of the remote summary");
  const renamed = await runCauseEffect(changes.update({ ...endpoint, name: "Renamed", headers: [] }));
  assert.equal(renamed.providers[0]?.name, "Renamed");
  assert.equal(await savedSecret(), sealedElsewhere);
  mark("Local metadata edit preserves the sealed value byte for byte");
  const attempt = { ...endpoint, apiKey: key, headers: [] };
  const beforeDenied = await bytes();
  assert.equal((await post(CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate, attempt)).status, 401);
  assert.equal((await post(CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate, attempt, member.sessionToken)).status, 403);
  assert.equal((await post(CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate, attempt, token, false)).status, 400);
  assert.equal(await bytes(), beforeDenied);
  mark("Authentication, member role and the released edit capability protect the update");
  const changed = await post(CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate, attempt, token);
  report.replacementStatus = changed.status;
  report.blockedByUnreadableError =
    getString(changed.body, "error") === sourceText("error.provider.endpointSecretUnreadable");
  assert.equal(changed.status, 200, "An owner can replace the unreadable key with empty headers.");
  const decoded = decodeCustomProviderResult(changed.body);
  assert.equal(decoded.providers[0]?.hasApiKey, true);
  assert.ok(providers.configs()[0]?.apiKey === key);
  assert.deepEqual(providers.configs()[0]?.headers, []);
  assert.ok(!changed.text.includes(key) && !changed.text.includes(sealedElsewhere));
  assert.ok(!(await bytes()).includes(key) && (await savedSecret()) !== sealedElsewhere);
  mark("Remote key replacement is sealed and the released client decoder reads its summary");
  const reopened = new CustomProviderStore({ path, cipher });
  await runCauseEffect(reopened.load());
  assert.ok(reopened.configs()[0]?.apiKey === key);
  mark("The replacement key survives a store restart");
  await moved();
  const headersOnly = await post(
    CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate,
    { ...endpoint, headers: [{ name: "X-Tenant", value: header }] },
    token,
  );
  assert.equal(headersOnly.status, 200);
  assert.equal(providers.configs()[0]?.apiKey, null);
  assert.ok(providers.configs()[0]?.headers[0]?.value === header);
  assert.ok(!headersOnly.text.includes(header) && !(await bytes()).includes(header));
  mark("New headers replace an unreadable secret without leaking their values");
  const beforeKept = await savedSecret();
  const kept = await post(
    CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate,
    { ...endpoint, name: "Kept headers", headers: [{ name: "X-Tenant", value: null }] },
    token,
  );
  assert.equal(kept.status, 200);
  assert.equal(await savedSecret(), beforeKept);
  assert.ok(providers.configs()[0]?.headers[0]?.value === header);
  mark("A null header placeholder preserves a readable saved value");
  const beforeOrigin = await bytes();
  const origin = await post(
    CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate,
    { ...endpoint, baseUrl: "https://other.invalid/v1" },
    token,
  );
  assert.equal(origin.status, 409);
  assert.equal(getString(origin.body, "error"), sourceText("error.provider.endpointKeyForNewAddress"));
  assert.equal(await bytes(), beforeOrigin);
  mark("A new origin cannot carry a readable saved secret");
  await moved();
  const movedOrigin = await post(
    CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate,
    { ...endpoint, baseUrl: "https://other.invalid/v1" },
    token,
  );
  assert.equal(movedOrigin.status, 409);
  assert.equal(await savedSecret(), sealedElsewhere);
  mark("A new origin cannot carry an unreadable sealed value");
  canPersist = false;
  const unavailable = await post(CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate, attempt, token);
  assert.equal(unavailable.status, 409);
  assert.equal(getString(unavailable.body, "error"), sourceText("error.provider.endpointNoSecureStorage"));
  assert.equal(await savedSecret(), sealedElsewhere);
  canPersist = true;
  mark("Unavailable secure storage does not overwrite the sealed value");
  const malformed = await post(
    CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate,
    { ...attempt, baseUrl: "not an address" },
    token,
  );
  assert.equal(malformed.status, 400);
  assert.equal(await savedSecret(), sealedElsewhere);
  mark("Malformed input stays rejected before storage changes");
  const replacedOrigin = await post(
    CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate,
    { ...attempt, baseUrl: "https://other.invalid/v1" },
    token,
  );
  assert.equal(replacedOrigin.status, 200);
  assert.ok(providers.configs()[0]?.apiKey === key);
  assert.equal(providers.configs()[0]?.baseUrl, "https://other.invalid/v1");
  mark("Explicit replacement credentials permit the new origin without carrying the old seal");
  const oldError = sourceText("error.provider.endpointSecretUnreadable");
  assert.notEqual(localizeSourceText(oldError, "vi"), oldError);
  assert.notEqual(localizeSourceText(oldError, "zh"), oldError);
  mark("Clients still translate the released error from an older host");
  await writeFile(path, "invalid provider file");
  await runCauseEffect(providers.load());
  const readOnly = await post(CUSTOM_PROVIDER_EDIT_ROUTES.customUpdate, attempt, token);
  assert.equal(readOnly.status, 409);
  assert.equal(await bytes(), "invalid provider file");
  mark("An unreadable provider file remains read only");
  report.passed = true;
} catch (error) {
  report.failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  await Effect.runPromise(server.stop());
  await runCauseEffect(agents.stop());
  database.close();
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
}
