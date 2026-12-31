import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS } from "@openbot/contracts/ipc";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import {
  TEAM_APP_VERSION_HEADER,
  TEAM_CAPABILITIES_HEADER,
  TEAM_PROTOCOL_VERSION_HEADER,
} from "@openbot/contracts/team-protocol";
import { teamCapabilitiesForProtocol } from "@openbot/contracts/team-protocol/current";
import { TEAM_PROTOCOL_V9 } from "@openbot/contracts/team-protocol/v9";
import { localizeSourceText, sourceText } from "@openbot/i18n/source";
import { plugin } from "bun";
import { Effect } from "effect";
import { UnlistedPromptAnswer } from "../src/backend/agent/inactive-attention-request";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { AgentLifecycleFailed, AgentService } from "../src/backend/agent-service";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { getString } from "../src/backend/protocol";
import { CustomAgentStore } from "../src/main/custom-agent-store";
import type { TeamApiBrowser } from "../src/main/team-api/dependencies";
import { installFakeAgent, readJsonl, xorCipher } from "./provider-fakes/host";

const HOST_VERSION = "0.0.0-e2e";
const OWNER = { username: "question-owner", password: "question-owner-password-123" };
const OUT = resolve(import.meta.dirname, "../.boco-build/acp-permission-question-routes-e2e");
const root = await mkdtemp(join(tmpdir(), "boco-acp-question-http-"));
plugin({
  name: "acp-question-electron-boundary",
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
const custom = new CustomAgentStore({ path: join(root, "agents.json"), cipher: xorCipher });
const log = join(root, "provider.jsonl");
const flags = join(root, "flags");
const agents = new AgentService({
  store,
  mailbox,
  browser: agentBrowser,
  preferredProvider: "acp",
  offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "acp"),
  credentials: {
    apiKey: () => null,
    customProviders: () => [],
    mcpServers: () => [],
    customAgents: () => custom.configs(),
  },
  cacheExpiryCompaction: () => false,
});
const team = new TeamStore(join(userData, "team.json"));
const access = new AgentAccessStore(join(userData, AGENT_ACCESS_FILE));
const server = new TeamApiServer({
  store: team,
  agents,
  mailbox,
  browser: teamBrowser,
  appVersion: HOST_VERSION,
  hiddenAgents: agents,
  agentAccess: access,
});
const report: { passed: boolean; checks: string[]; failure?: string } = { passed: false, checks: [] };
let port = 0;

async function waitFor<T>(label: string, read: () => T | null | false | undefined): Promise<T> {
  const end = Date.now() + 20_000;
  for (;;) {
    const result = read();
    if (result) return result;
    if (Date.now() > end) throw new Error(`Timed out: ${label}`);
    await new Promise((done) => setTimeout(done, 20));
  }
}

async function post(path: string, body: unknown, token?: string) {
  const response = await fetch(`http://127.0.0.1:${port}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      [TEAM_PROTOCOL_VERSION_HEADER]: String(TEAM_PROTOCOL_V9),
      [TEAM_APP_VERSION_HEADER]: HOST_VERSION,
      [TEAM_CAPABILITIES_HEADER]: teamCapabilitiesForProtocol(TEAM_PROTOCOL_V9).join(","),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

try {
  await mkdir(flags);
  const command = join(root, "bin", "cmd");
  await installFakeAgent(command, "permission-question");
  await runCauseEffect(custom.load());
  await runCauseEffect(
    custom.save({
      id: "fakecmd",
      name: "Command Code",
      command,
      args: ["acp"],
      env: [
        { name: "FAKE_LOG", value: log },
        { name: "FAKE_FLAGS", value: flags },
      ],
      usagePrompt: null,
    }),
  );
  await runCauseEffect(agents.initialize());
  await runCauseEffect(team.initialize());
  await runCauseEffect(team.configure("Question test", OWNER.username, OWNER.password));
  assert.equal(await runCauseEffect(access.load()), true);
  port = await Effect.runPromise(server.start());
  const signedIn = await post(TEAM_API_ROUTES.auth.login, OWNER);
  assert.equal(signedIn.status, 200);
  const token = getString(signedIn.body, "sessionToken");
  assert.ok(token);
  const agent = await runCauseEffect(
    agents.createAgent({
      name: "Planner",
      description: "Tests plan questions",
      avatarSeed: "planner",
      avatarHue: null,
      provider: "acp",
      model: "fakecmd/fake",
      initialMessage: "pick first",
    }),
  );
  const prompt = await waitFor("a question from the Full access agent", () =>
    agents.pendingPrompts().find((item) => item.agentId === agent.id),
  );
  assert.equal(store.get(agent.id)?.access, "full");
  assert.deepEqual(
    prompt.questions[0]?.options?.map((option) => option.label),
    ["Yes, auto-accept edits", "Cancel"],
  );
  const before = await readJsonl<{ event: string; outcome?: string }>(log);
  assert.ok(!before.some((entry) => entry.event === "outcome"), "Full access must not answer a question.");
  report.checks.push("Full access waits on the plan question");
  const request = { requestId: prompt.requestId, answers: { "question-0": ["Cancel"] } };
  assert.equal((await post(TEAM_API_ROUTES.respond.prompt, request)).status, 401);
  assert.ok(agents.pendingPrompts().some((item) => item.requestId === prompt.requestId));
  report.checks.push("An unauthenticated request leaves the card open");
  assert.equal((await post(TEAM_API_ROUTES.respond.prompt, request, token)).status, 204);
  await waitFor("the answered turn", () =>
    agents.listQueue(agent.id).deliveries.every((item) => item.status === "completed"),
  );
  const after = await readJsonl<{ event: string; outcome?: string }>(log);
  assert.ok(after.some((entry) => entry.event === "outcome" && entry.outcome === "option_1"));
  assert.ok(!agents.pendingPrompts().some((item) => item.requestId === prompt.requestId));
  report.checks.push("An authenticated Team API answer selects the requested option");
  assert.equal((await post(TEAM_API_ROUTES.respond.prompt, request, token)).status, 409);
  report.checks.push("An answered card cannot be answered again");

  const next = await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: "pick cancel" }));
  const nextId = next.deliveries[0]?.id;
  assert.ok(nextId);
  const stoppedPrompt = await waitFor("the next plan question", () =>
    agents.pendingPrompts().find((item) => item.agentId === agent.id),
  );
  assert.equal(
    (await post(TEAM_API_ROUTES.agent.interrupt(agent.id), { turnId: stoppedPrompt.turnId }, token)).status,
    204,
  );
  await waitFor("the stopped delivery", () => mailbox.getDelivery(nextId)?.delivery.status === "interrupted");
  assert.ok(!agents.pendingPrompts().some((item) => item.requestId === stoppedPrompt.requestId));
  report.checks.push("Team API Stop closes a pending question and interrupts its delivery");
  assert.equal(
    (
      await post(
        TEAM_API_ROUTES.respond.prompt,
        { requestId: stoppedPrompt.requestId, answers: { "question-0": ["Yes, auto-accept edits"] } },
        token,
      )
    ).status,
    409,
  );
  report.checks.push("A stopped question cannot approve the plan later");

  const respond = agents.respondToPrompt.bind(agents);
  agents.respondToPrompt = (input, responder) =>
    input.requestId === "choice-only-channel"
      ? Effect.fail(
          new AgentLifecycleFailed({
            operation: "respondToPrompt",
            cause: new UnlistedPromptAnswer({ message: sourceText("error.backend.promptChoiceOnly") }),
          }),
        )
      : respond(input, responder);
  const refused = await post(
    TEAM_API_ROUTES.respond.prompt,
    { requestId: "choice-only-channel", answers: { "question-0": ["Make it shorter"] } },
    token,
  );
  assert.equal(refused.status, 400);
  const message = getString(refused.body, "error");
  assert.equal(message, sourceText("error.backend.promptChoiceOnly"));
  for (const locale of ["vi", "zh"] as const) assert.notEqual(localizeSourceText(message ?? "", locale), message);
  report.checks.push("The host maps an unlisted answer to HTTP 400 with a localized source message");
  report.passed = true;
} catch (error) {
  report.failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  await Effect.runPromise(server.stop()).catch(() => {});
  await runCauseEffect(agents.stop()).catch(() => {});
  database.close();
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
