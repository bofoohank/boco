import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { AGENT_PROVIDERS, isQueuedMessageReceipt } from "@openbot/contracts/ipc";
import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import { TEAM_APP_VERSION_HEADER, TEAM_PROTOCOL_VERSION_HEADER } from "@openbot/contracts/team-protocol";
import { teamHttpCodec } from "@openbot/contracts/team-protocol/http-codecs";
import { TEAM_PROTOCOL_V9 } from "@openbot/contracts/team-protocol/v9";
import { localizeSourceText, matchingSourceKeys, sourceText } from "@openbot/i18n/source";
import { Effect } from "effect";
import packageJson from "../package.json";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { AgentLifecycleFailed, AgentService } from "../src/backend/agent-service";
import { AgentStore } from "../src/backend/agent-store";
import { CodexAppServerClient } from "../src/backend/app-server-client";
import { withTransactionAsync } from "../src/backend/database/sqlite-transaction";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import type { TeamApiBrowser } from "../src/main/team-api/dependencies";
import { TeamApiServer } from "../src/main/team-api-server";
import { TeamStore } from "../src/main/team-store";

import { fakeCodexSource } from "./provider-fakes/busy-database-codex";

const unused = () => Effect.die(new Error("Not used by this check."));
const browser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unused,
  endTakeover: () => {},
  resolveUploadTarget: unused,
  handleDynamicTool: unused,
  userControlTabFor: () => null,
  awaitUserControlRelease: unused,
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

const OUT = resolve(import.meta.dirname, "../.boco-build/busy-database-team-api-e2e");
const root = await mkdtemp(join(tmpdir(), "boco-busy-host-"));
const home = join(root, "home");
const fakeCli = join(root, "codex");
await mkdir(home, { recursive: true });
await writeFile(fakeCli, fakeCodexSource(join(root, "turns.jsonl")), { mode: 0o755 });
process.env.OPENBOT_CODEX_PATH = fakeCli;
class TemporaryCodexClient extends CodexAppServerClient {
  override homeDirectory(): string {
    return join(home, ".codex");
  }
}
const database = new OpenBotDatabase(join(root, "data"));
const store = new AgentStore(join(root, "data"), join(root, "home"), database);
const mailbox = new MailboxStore(join(root, "data"), store.sharedRoot, database);
const agents = new AgentService({
  store,
  mailbox,
  browser,
  clientFactory: (_provider, cli) => new TemporaryCodexClient(cli.executable, 30_000),
  offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "codex"),
});
const team = new TeamStore(join(root, "team.json"));
let server: TeamApiServer | null = null;
const checks: string[] = [];
let failure: string | undefined;
try {
  await runCauseEffect(agents.initialize());
  const agent = await runCauseEffect(store.getOrCreate(randomUUID(), "Busy host"));
  await runCauseEffect(team.initialize());
  await runCauseEffect(team.configure("Busy host", "owner", "fixture-password-123"));
  const login = await runCauseEffect(team.login("owner", "fixture-password-123"));
  server = new TeamApiServer({ store: team, agents, mailbox, browser: teamBrowser, appVersion: packageJson.version });
  const port = await runCauseEffect(server.start());
  const path = TEAM_API_ROUTES.agent.messages(agent.id);
  const request = async (text: string) => {
    const response = await fetch(`http://127.0.0.1:${port}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${login.sessionToken}`,
        [TEAM_PROTOCOL_VERSION_HEADER]: String(TEAM_PROTOCOL_V9),
        [TEAM_APP_VERSION_HEADER]: packageJson.version,
      },
      body: JSON.stringify({ text }),
    });
    return { status: response.status, body: await response.json() };
  };
  const finishDelivery = async () => {
    const deadline = performance.now() + 15_000;
    while (
      agents.listQueue(agent.id).deliveries.some((item) => ["queued", "starting", "running"].includes(item.status))
    ) {
      assert.ok(performance.now() < deadline, "The fixture delivery finishes before shutdown.");
      await new Promise((done) => setTimeout(done, 25));
    }
  };
  assert.equal((await request("Warm up the fixture")).status, 202);
  await finishDelivery();
  const plain = sourceText("error.kind.databaseBusy");
  const holder = new DatabaseSync(database.path);
  try {
    await withTransactionAsync(holder, async () => {
      const result = await request("Blocked write");
      assert.equal(result.status, 500);
      assert.ok(isDynamicRecord(result.body));
      assert.equal(result.body.error, plain);
      checks.push("A real SQLite lock gives the authenticated Team API caller the plain error.");
    });
  } finally {
    holder.close();
  }
  const sent = await request("Write after release");
  assert.equal(sent.status, 202);
  assert.ok(
    isQueuedMessageReceipt(teamHttpCodec(TEAM_PROTOCOL_V9).decodeResponse("POST", path, sent.status, sent.body)),
  );
  await finishDelivery();
  checks.push("After the lock ends, the same authenticated caller can queue and finish its message.");
  const original = agents.sendMessage;
  try {
    for (const [errcode, expected] of [
      [517, plain],
      [6, sourceText("error.team.requestFailed")],
    ] as const) {
      const cause = Object.assign(new Error("database is locked"), { code: "ERR_SQLITE_ERROR", errcode });
      Object.assign(agents, {
        sendMessage: () => Effect.fail(new AgentLifecycleFailed({ operation: "sendMessage", cause })),
      });
      const result = await request(`Error ${errcode}`);
      assert.equal(result.status, 500);
      assert.ok(isDynamicRecord(result.body));
      assert.equal(result.body.error, expected);
      checks.push(`SQLite code ${errcode} keeps its expected public mapping.`);
    }
  } finally {
    Object.assign(agents, { sendMessage: original });
  }
  assert.deepEqual(matchingSourceKeys(plain), ["error.kind.databaseBusy"]);
  for (const locale of ["en", "vi", "zh"] as const) {
    const translated = localizeSourceText(plain, locale);
    if (locale !== "en") assert.notEqual(translated, plain);
  }
  checks.push("The new error has one source match and English, Vietnamese and Chinese text.");
} catch (error) {
  failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
} finally {
  if (server) await runCauseEffect(server.stop());
  await runCauseEffect(agents.stop());
  database.close();
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), JSON.stringify({ passed: !failure, checks, failure }, null, 2) + "\n");
  await rm(root, { recursive: true, force: true });
}
assert.equal(failure, undefined);
process.stdout.write(`PASS ${checks.length} busy database host checks.\n`);
