import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS, type AgentEvent, type McpServerConfig } from "@openbot/contracts/ipc";
import { localizeSourceText, matchingSourceKeys, sourceText, sourceTextValues } from "@openbot/i18n/source";
import { registerSecretValue } from "@openbot/logging";
import { userErrorMessage } from "@openbot/user-errors";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { getRecord, getString, isRecord } from "../src/backend/protocol";
import { completeLines } from "./complete-lines";

const OUT = resolve(import.meta.dirname, "../.boco-build/stuck-running-deliveries-e2e");
const root = await mkdtemp(join(tmpdir(), "openbot-stuck-deliveries-"));
const userData = join(root, "user-data");
const home = join(root, "home");
const logPath = join(root, "protocol.jsonl");
const controlPath = join(root, "control.json");
const fakeCodex = join(root, "codex");
const SETTLE_MS = 10_000;
const STALLED_START_MS = 7 * 60_000;
const onlyOption = process.argv.find((arg) => arg.startsWith("--only="))?.slice("--only=".length);
const only = onlyOption ? new RegExp(onlyOption, "u") : null;

process.env.OPENBOT_CODEX_PATH = fakeCodex;
process.env.OPENBOT_FAKE_CODEX_LOG = logPath;
process.env.OPENBOT_FAKE_CODEX_CONTROL = controlPath;
mkdirSync(home, { recursive: true });

const { AgentService } = await import("../src/backend/agent-service");
const { CodexAppServerClient } = await import("../src/backend/app-server-client");
class TemporaryCodexClient extends CodexAppServerClient {
  override homeDirectory(): string {
    return join(home, ".codex");
  }
}
const { AgentThreadStore } = await import("../src/backend/agent-threads/agent-thread-store");
const { AgentStore } = await import("../src/backend/agent-store");
const { runCauseEffect } = await import("../src/backend/effect-boundary");
const { MailboxStore } = await import("../src/backend/mailbox-store");
const { OpenBotDatabase } = await import("../src/backend/openbot-database");
const { StoredStateFailure } = await import("../src/backend/stored-state-effects");
const { McpServerStore } = await import("../src/backend/mcp-server-store");

const FAKE_CODEX = `#!/usr/bin/env node
const fs = require("node:fs");
if (process.argv.includes("--version")) {
  process.stdout.write("codex-cli 0.160.1\\n");
  process.exit(0);
}
const log = (entry) => fs.appendFileSync(process.env.OPENBOT_FAKE_CODEX_LOG, JSON.stringify(entry) + "\\n");
const control = () => JSON.parse(fs.readFileSync(process.env.OPENBOT_FAKE_CODEX_CONTROL, "utf8"));
const config = { config: { mcp_servers: {} }, layers: [{ name: { type: "user", file: "/fake/.codex/config.toml", profile: null }, version: "1", config: { mcp_servers: {} } }] };
const prefix = "p" + process.pid + "-";
let buffer = "";
let threads = 0;
let turns = 0;
const running = new Map();
const refused = new Set();
process.stdout.on("error", (error) => {
  if (error.code === "EPIPE") process.exit(0);
  throw error;
});
const write = (message) => process.stdout.write(JSON.stringify(message) + "\\n");
const finish = (turnId, status) => {
  const turn = running.get(turnId);
  if (!turn) return;
  running.delete(turnId);
  clearTimeout(turn.timer);
  log({ turnEnded: turnId, threadId: turn.threadId, status });
  if (status === "completed") {
    const item = { type: "agentMessage", id: "message-" + turnId, text: "Done.", phase: "final_answer" };
    write({ method: "item/completed", params: { threadId: turn.threadId, turnId, item } });
  }
  write({ method: "turn/completed", params: { threadId: turn.threadId, turn: { id: turnId, status } } });
};
const answer = (message) => {
  const params = message.params || {};
  switch (message.method) {
    case "initialize": return write({ id: message.id, result: {} });
    case "account/read": return write({ id: message.id, result: { account: { type: "chatgpt", email: "codex@example.com" } } });
    case "account/rateLimits/read": return write({ id: message.id, result: { rateLimits: { limitId: "codex", primary: null, secondary: null }, rateLimitsByLimitId: null } });
    case "model/list": return write({ id: message.id, result: { data: [{ model: "gpt-5.5", displayName: "GPT-5.5" }] } });
    case "plugin/list": return write({ id: message.id, result: { marketplaces: [] } });
    case "config/read": {
      const state = control();
      return write(state.configError !== undefined && state.configErrorOn !== "write" ? { id: message.id, error: { code: -32602, message: state.configError } } : { id: message.id, result: config });
    }
    case "config/batchWrite": {
      const state = control();
      return write(state.configError !== undefined && state.configErrorOn === "write" ? { id: message.id, error: { code: -32602, message: state.configError } } : { id: message.id, result: {} });
    }
    case "thread/start": return write({ id: message.id, result: { thread: { id: prefix + "thread-" + (++threads), turns: [] } } });
    case "thread/resume": return write({ id: message.id, result: { thread: { id: params.threadId, turns: [] } } });
    case "thread/unsubscribe": return write({ id: message.id, result: { status: "Unsubscribed" } });
    case "thread/turns/list": {
      const saved = process.env.OPENBOT_FAKE_CODEX_CONTROL + "." + params.threadId;
      const data = fs.existsSync(saved) ? JSON.parse(fs.readFileSync(saved, "utf8")) : [];
      return write({ id: message.id, result: { data, nextCursor: null } });
    }
    case "thread/items/list": {
      const saved = process.env.OPENBOT_FAKE_CODEX_CONTROL + "." + params.threadId;
      const data = fs.existsSync(saved) ? [{ turnId: params.turnId, item: { type: "agentMessage", id: "recovered-" + params.turnId, text: "Recovered routine answer.", phase: "final_answer" } }] : [];
      return write({ id: message.id, result: { data, nextCursor: null } });
    }
    case "thread/read": return write({ id: message.id, result: { thread: { id: params.threadId, turns: [] } } });
    case "turn/start": {
      const { holdTurns, turnMs, startedFirst, clientTurnIds, refuseOnce, refuseAfterTool, failTurns, answered } = control();
      const turnId = clientTurnIds && params.clientUserMessageId ? params.clientUserMessageId : prefix + "turn-" + (++turns);
      if (clientTurnIds && [...running.values()].some((turn) => turn.threadId === params.threadId))
        return write({ id: message.id, error: { code: -32600, message: "The thread already has an active turn." } });
      const started = { method: "turn/started", params: { threadId: params.threadId, turn: { id: turnId } } };
      if (startedFirst) write(started);
      write({ id: message.id, result: { turn: { id: turnId, status: "inProgress", items: [] } } });
      if (!startedFirst) write(started);
      if (refuseOnce && !refused.has(turnId)) {
        refused.add(turnId);
        const refuse = () => {
          if (refuseAfterTool) {
            const item = { type: "commandExecution", id: "command-" + turnId, command: "ls", cwd: "/", status: "completed", exitCode: 0, aggregatedOutput: "" };
            write({ method: "item/started", params: { threadId: params.threadId, turnId, item: { ...item, status: "inProgress", exitCode: null } } });
            write({ method: "item/completed", params: { threadId: params.threadId, turnId, item } });
          }
          const error = { message: typeof refuseOnce === "string" ? refuseOnce : "Item with encrypted_content was not issued to this caller." };
          write({ method: "error", params: { threadId: params.threadId, turnId, error, willRetry: false } });
          finish(turnId, "failed");
        };
        running.set(turnId, { threadId: params.threadId, timer: setTimeout(refuse, 200) });
        return;
      }
      if (failTurns) {
        const fail = () => {
          const error = { message: "You have reached your usage limit." };
          write({ method: "error", params: { threadId: params.threadId, turnId, error, willRetry: false } });
          finish(turnId, "failed");
        };
        running.set(turnId, { threadId: params.threadId, timer: setTimeout(fail, turnMs) });
        return;
      }
      const timer = holdTurns ? undefined : setTimeout(() => finish(turnId, "completed"), turnMs);
      running.set(turnId, { threadId: params.threadId, timer });
      if (answered) {
        const item = { type: "agentMessage", id: "message-" + turnId, text: "Done.", phase: "final_answer" };
        write({ method: "item/completed", params: { threadId: params.threadId, turnId, item } });
      }
      return;
    }
    case "turn/interrupt": {
      if (!running.has(params.turnId)) return write({ id: message.id, error: { code: -32600, message: "no active turn to interrupt" } });
      write({ id: message.id, result: {} });
      return finish(params.turnId, "interrupted");
    }
    default:
      return write({ id: message.id, error: { code: -32601, message: "Method not found: " + message.method } });
  }
};
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  buffer += chunk;
  let newline = buffer.indexOf("\\n");
  while (newline >= 0) {
    const line = buffer.slice(0, newline);
    buffer = buffer.slice(newline + 1);
    if (line) {
      const message = JSON.parse(line);
      log({ method: message.method ?? null, id: message.id ?? null, params: message.params ?? null });
      if (message.method && message.id !== undefined) answer(message);
    }
    newline = buffer.indexOf("\\n");
  }
});
`;

type Database = InstanceType<typeof OpenBotDatabase>;
type Mailbox = InstanceType<typeof MailboxStore>;
type Store = InstanceType<typeof AgentStore>;
type Service = InstanceType<typeof AgentService>;

interface Instance {
  database: Database;
  store: Store;
  mailbox: Mailbox;
  agents: Service;
  errors: { code: string; agentId: string | null }[];
}

type ReportValue = string | number | boolean | null | ReportValue[] | { [key: string]: ReportValue };
type Details = { [key: string]: ReportValue };

interface CaseReport {
  name: string;
  passed: boolean;
  failure: string | null;
  details: Details;
}

const report: {
  cases: CaseReport[];
  codexStarts: number;
  errorEvents: { code: string; agentId: string | null }[];
  passed: boolean;
  error?: string;
} = { cases: [], codexStarts: 0, errorEvents: [], passed: false };

const unused = () => Effect.die(new Error("Not used by this check."));
const browser: AgentBrowserHost = {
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

function codexStarts(): number {
  try {
    return completeLines(readFileSync(logPath, "utf8"))
      .filter(Boolean)
      .map((line): unknown => JSON.parse(line))
      .filter((entry) => isRecord(entry) && getString(entry, "method") === "initialize").length;
  } catch {
    return 0;
  }
}

function requests(method: string) {
  if (!existsSync(logPath)) return [];
  return completeLines(readFileSync(logPath, "utf8"))
    .filter(Boolean)
    .map((line): unknown => JSON.parse(line))
    .filter((entry) => getString(entry, "method") === method)
    .map((entry) => getRecord(entry, "params"));
}

async function waitFor<T>(read: () => T | null | undefined | false, timeoutMs = SETTLE_MS): Promise<T | null> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const value = read();
    if (value) return value;
    if (Date.now() > deadline) return null;
    await new Promise((done) => setTimeout(done, 25));
  }
}

async function need<T>(label: string, read: () => T | null | undefined | false): Promise<T> {
  const value = await waitFor(read, 20_000);
  if (!value) throw new Error(`Timed out waiting for ${label}.`);
  return value;
}

async function control(value: {
  holdTurns: boolean;
  turnMs: number;
  startedFirst?: boolean;
  clientTurnIds?: boolean;
  refuseOnce?: boolean | string;
  refuseAfterTool?: boolean;
  configError?: string;
  configErrorOn?: "read" | "write";
  answered?: boolean;
  failTurns?: boolean;
}): Promise<void> {
  await writeFile(controlPath, JSON.stringify(value));
}

async function start(profile = userData, server?: McpServerConfig): Promise<Instance> {
  const database = new OpenBotDatabase(profile);
  const store = new AgentStore(profile, profile === userData ? home : join(profile, "home"), database);
  const mailbox = new MailboxStore(profile, store.sharedRoot, store.database);
  const agents = new AgentService({
    store,
    mailbox,
    browser,
    preferredProvider: "codex",
    offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "codex"),
    busyMessageMode: () => "queue",
    clientFactory: (_provider, cli) => new TemporaryCodexClient(cli.executable),
    ...(server ? { computerUseMcpServer: () => (server.id === "openbot-computer-use" ? server : null) } : {}),
  });
  const errors: Instance["errors"] = [];
  agents.on("event", (event) => {
    if (event.type === "error") errors.push({ code: event.code, agentId: event.agentId ?? null });
  });
  return { database, store, mailbox, agents, errors };
}

async function initialize(instance: Instance): Promise<string | null> {
  try {
    await runCauseEffect(instance.agents.initialize());
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : String(error);
  }
}

async function shutdown(instance: Instance): Promise<void> {
  await runCauseEffect(instance.agents.stop()).catch(() => {});
  report.errorEvents.push(...instance.errors);
  instance.database.close();
}

function status(mailbox: Mailbox, deliveryId: string): string {
  return mailbox.getDelivery(deliveryId)?.delivery.status ?? "missing";
}

const isTerminal = (value: string) => value === "completed" || value === "failed" || value === "interrupted";

type TurnRow = { status: string; completedAt: string | null };

function turnRow(database: Database, turnId: string): TurnRow | null {
  const row = database.connection
    .prepare("SELECT status, completed_at FROM projection_turns WHERE turn_id = ?")
    .get(turnId);
  if (!isRecord(row)) return null;
  return { status: getString(row, "status") ?? "missing", completedAt: getString(row, "completed_at") };
}

async function agentWithRunningTurn(
  instance: Instance,
  name: string,
): Promise<{ agentId: string; deliveryId: string; turnId: string }> {
  const agent = await runCauseEffect(
    instance.agents.createAgent({
      name,
      description: "Checks that a failed turn end frees the queue.",
      avatarSeed: name.toLowerCase().replaceAll(" ", "-"),
      avatarHue: null,
      initialMessage: "First message.",
    }),
  );
  const deliveryId = await need(
    `the first delivery of ${name}`,
    () => instance.agents.listQueue(agent.id).deliveries[0]?.id,
  );
  const turnId = await need(`the turn of ${name}`, () => {
    const delivery = instance.mailbox.getDelivery(deliveryId)?.delivery;
    return delivery?.status === "running" && delivery.turnId;
  });
  return { agentId: agent.id, deliveryId, turnId };
}

async function queueSecond(instance: Instance, agentId: string): Promise<string> {
  const receipt = await runCauseEffect(instance.agents.sendMessage({ agentId, text: "Second message." }));
  const deliveryId = receipt.deliveries[0]?.id;
  if (!deliveryId) throw new Error("The second message has no delivery.");
  const waiting = status(instance.mailbox, deliveryId);
  if (waiting !== "queued") throw new Error(`The second message did not wait: ${waiting}.`);
  return deliveryId;
}

async function runCase(name: string, body: (details: Details) => Promise<string | null>) {
  if (only && !only.test(name)) return;
  const details: Details = {};
  let failure: string | null;
  try {
    failure = await body(details);
  } catch (error) {
    failure = error instanceof Error ? error.message : String(error);
  }
  report.cases.push({ name, passed: failure === null, failure, details });
}

const injected = (label: string) => new Error(`Injected ${label} failure (#2214 check).`);

await writeFile(fakeCodex, FAKE_CODEX, { mode: 0o755 });
let current: Instance | null = null;

try {
  await control({ holdTurns: true, turnMs: 0, answered: true });
  const first = await start();
  current = first;
  const firstError = await initialize(first);
  if (firstError) throw new Error(`The first start failed: ${firstError}`);
  const orphans: { agentId: string; deliveryId: string; turnId: string; queuedId: string }[] = [];
  for (const index of [1, 2, 3]) {
    const running = await agentWithRunningTurn(first, `Recovery ${index}`);
    const threadId = first.store.get(running.agentId)?.threadId;
    if (!threadId) throw new Error("The recovery fixture has no thread.");
    await need("the saved answer before the restart", () =>
      first.database
        .readConversation(running.agentId, threadId)
        .messages.some(
          (message) => message.turnId === running.turnId && message.author === "assistant" && message.text === "Done.",
        ),
    );
    orphans.push({ ...running, queuedId: await queueSecond(first, running.agentId) });
  }
  await shutdown(first);
  current = null;

  await control({ holdTurns: false, turnMs: 100 });
  const second = await start();
  current = second;
  const { mailbox } = second;
  const markTerminal = mailbox.markTerminal;
  const orphanIds = new Set(orphans.map((orphan) => orphan.deliveryId));
  let recoveryFailedId: string | null = null;
  mailbox.markTerminal = (deliveryId, terminal, error = null) => {
    if (recoveryFailedId === null && orphanIds.has(deliveryId)) {
      recoveryFailedId = deliveryId;
      return Effect.fail(new StoredStateFailure({ cause: injected("boot recovery") }));
    }
    return markTerminal(deliveryId, terminal, error);
  };
  const secondError = await initialize(second);

  await runCase("a: boot recovery failure for one of three deliveries", async (details) => {
    details.initializeError = secondError;
    const others = () => orphans.filter((orphan) => orphan.deliveryId !== recoveryFailedId);
    await waitFor(
      () =>
        recoveryFailedId !== null &&
        others().every(
          (orphan) =>
            isTerminal(status(mailbox, orphan.deliveryId)) && status(mailbox, orphan.queuedId) === "completed",
        ),
    );
    details.recoveryFailedDelivery =
      recoveryFailedId === null ? null : orphans.findIndex((orphan) => orphan.deliveryId === recoveryFailedId) + 1;
    details.deliveries = orphans.map((orphan, index) => ({
      agent: index + 1,
      first: status(mailbox, orphan.deliveryId),
      second: status(mailbox, orphan.queuedId),
    }));
    const reported = second.errors.some((event) => event.code === "delivery_reconcile_failed");
    details.reconcileErrorReported = reported;
    if (recoveryFailedId === null) return "The recovery did not reach the orphaned deliveries.";
    for (const orphan of others()) {
      if (status(mailbox, orphan.deliveryId) !== "interrupted") return "An orphan that could settle stays open.";
      if (status(mailbox, orphan.queuedId) !== "completed") return "The drain did not run the next message.";
    }
    if (!reported) return "The recovery failure was not reported.";
    return null;
  });
  mailbox.markTerminal = markTerminal;

  await runCase("c: a late write after the turn ended does not open the turn row", async (details) => {
    const { agentId, deliveryId, turnId } = await agentWithRunningTurn(second, "Late write");
    await need("the turn to end", () => status(mailbox, deliveryId) === "completed");
    const threadId = await need(
      "the thread",
      () => second.store.list().find((agent) => agent.id === agentId)?.threadId,
    );
    const ended = await need("the ended turn row", () => {
      const row = turnRow(second.database, turnId);
      return row?.completedAt ? row : null;
    });
    details.afterEnd = ended;
    second.database.persistConversationChanges({
      agentId,
      threadId,
      activeTurnId: turnId,
      changedMessages: [],
      eventType: "conversation.snapshot-updated",
      detail: {},
    });
    const afterLateChanges = turnRow(second.database, turnId);
    details.afterLateChanges = afterLateChanges;
    second.database.persistConversation(
      { ...second.database.readConversation(agentId, threadId), activeTurnId: turnId },
      "conversation.snapshot-updated",
    );
    const afterLateSnapshot = turnRow(second.database, turnId);
    details.afterLateSnapshot = afterLateSnapshot;
    second.database.persistConversation(
      { ...second.database.readConversation(agentId, threadId), activeTurnId: null },
      "conversation.snapshot-updated",
    );
    const reopened = (row: TurnRow | null) => !row || row.status !== ended.status || row.completedAt === null;
    if (reopened(afterLateChanges)) return "The changes write opened the ended turn again.";
    if (reopened(afterLateSnapshot)) return "The snapshot write opened the ended turn again.";
    return null;
  });

  const completionFailure = async (
    details: Details,
    name: string,
    arm: (target: { agentId: string; deliveryId: string; turnId: string }) => () => void,
  ) => {
    await control({ holdTurns: false, turnMs: 1_500 });
    const target = await agentWithRunningTurn(second, name);
    const queuedId = await queueSecond(second, target.agentId);
    const disarm = arm(target);
    try {
      await waitFor(() => isTerminal(status(mailbox, target.deliveryId)) && status(mailbox, queuedId) === "completed");
    } finally {
      disarm();
    }
    const first = status(mailbox, target.deliveryId);
    const next = status(mailbox, queuedId);
    const reported = second.errors.some(
      (event) => event.code === "turn_completion_failed" && event.agentId === target.agentId,
    );
    details.first = first;
    details.second = next;
    details.turnRow = turnRow(second.database, target.turnId);
    details.completionErrorReported = reported;
    if (!isTerminal(first)) return "The first delivery stays open after its turn ended.";
    if (next !== "completed") return "The next queued message did not run.";
    if (!reported) return "The completion failure was not reported.";
    return null;
  };

  await runCase("b1: a defect in the turn end", (details) =>
    completionFailure(details, "Completion defect", (target) => {
      const findDeliveriesByTurn = mailbox.findDeliveriesByTurn.bind(mailbox);
      let armed = true;
      mailbox.findDeliveriesByTurn = (agentId, turnId) => {
        if (
          armed &&
          agentId === target.agentId &&
          turnId === target.turnId &&
          second.agents.earliestRunningTurnStartedAt() === null
        ) {
          armed = false;
          throw injected("turn completion");
        }
        return findDeliveriesByTurn(agentId, turnId);
      };
      return () => {
        mailbox.findDeliveriesByTurn = findDeliveriesByTurn;
      };
    }),
  );

  await runCase("b2: a stored-state failure in the turn end", (details) =>
    completionFailure(details, "Completion store failure", (target) => {
      let armed = true;
      mailbox.markTerminal = (deliveryId, terminal, error = null) => {
        if (armed && deliveryId === target.deliveryId) {
          armed = false;
          return Effect.fail(new StoredStateFailure({ cause: injected("turn completion") }));
        }
        return markTerminal(deliveryId, terminal, error);
      };
      return () => {
        mailbox.markTerminal = markTerminal;
      };
    }),
  );

  await runCase("d: Stop on a delivery that stays running after its turn ended", async (details) => {
    await control({ holdTurns: false, turnMs: 1_000 });
    const target = await agentWithRunningTurn(second, "Orphan stop");
    const queuedId = await queueSecond(second, target.agentId);
    mailbox.markTerminal = (deliveryId, terminal, error = null) =>
      deliveryId === target.deliveryId
        ? Effect.fail(new StoredStateFailure({ cause: injected("turn completion") }))
        : markTerminal(deliveryId, terminal, error);
    try {
      await need("the turn end to fail", () =>
        second.errors.some((event) => event.code === "turn_completion_failed" && event.agentId === target.agentId),
      );
    } finally {
      mailbox.markTerminal = markTerminal;
    }
    details.beforeStop = { first: status(mailbox, target.deliveryId), second: status(mailbox, queuedId) };
    if (status(mailbox, target.deliveryId) !== "running")
      return "The injected failure did not leave the delivery running.";
    await runCauseEffect(second.agents.interrupt(target.agentId, target.turnId));
    if (status(mailbox, target.deliveryId) !== "interrupted") return "Stop left the end to a later try.";
    await waitFor(() => isTerminal(status(mailbox, target.deliveryId)) && status(mailbox, queuedId) === "completed");
    details.afterStop = { first: status(mailbox, target.deliveryId), second: status(mailbox, queuedId) };
    details.turnRow = turnRow(second.database, target.turnId);
    if (status(mailbox, target.deliveryId) !== "interrupted") return "Stop did not end the running delivery.";
    if (status(mailbox, queuedId) !== "completed") return "The next queued message did not run after Stop.";
    return null;
  });

  const unsavedRoutineEnd = async (details: Details, refused: "message" | "turn") => {
    await control({ holdTurns: false, turnMs: 1_000 });
    const { agentId, deliveryId } = await agentWithRunningTurn(second, `Routine ${refused} end`);
    await need("the first chat turn to end", () => status(mailbox, deliveryId) === "completed");
    const routine = second.agents.createRoutine({
      agentId,
      name: "Daily checklist",
      runIn: "thread",
      instruction: "Do the daily checklist.",
      active: true,
      timezone: "UTC",
      schedule: { kind: "daily", time: "09:00" },
      missedPolicy: "skip",
    });
    const runs = () => second.agents.listRoutineRuns({ agentId, routineId: routine.id }, true);
    const makeDue = () => {
      second.database.connection
        .prepare("UPDATE projection_routine_triggers SET next_run_at = ? WHERE routine_id = ?")
        .run(new Date(Date.now() - 1_000).toISOString(), routine.id);
      second.agents.armRoutines();
    };
    let refusedSaves = 0;
    const persistConversationChanges = second.database.persistConversationChanges.bind(second.database);
    second.database.persistConversationChanges = (input) => {
      if (refused === "turn" && refusedSaves === 1 && input.eventType === "turn.completed") {
        refusedSaves += 1;
        throw injected("routine turn end");
      }
      return persistConversationChanges(input);
    };
    const completions: string[] = [];
    const onEvent = (event: AgentEvent) => {
      if (event.type === "thread-turn-completed" && event.turn.agentId === agentId)
        completions.push(event.turn.origin ?? "unknown");
      if (event.type === "turn-completed" && event.agentId === agentId && event.origin === "routine")
        completions.push(event.origin);
    };
    second.agents.on("event", onEvent);
    mailbox.markTerminal = (id, terminal, error = null) => {
      if (
        refusedSaves < (refused === "message" ? 3 : 1) &&
        mailbox.getDelivery(id)?.delivery.sender.kind === "routine"
      ) {
        refusedSaves += 1;
        return Effect.fail(new StoredStateFailure({ cause: injected("routine end") }));
      }
      return markTerminal(id, terminal, error);
    };
    const reportedErrors = () =>
      second.errors.filter((event) => event.code === "turn_completion_failed" && event.agentId === agentId).length;
    try {
      makeDue();
      await need("the save after the turn end to fail", () => refusedSaves >= 2);
      details.turnEndsWhileUnsaved = completions.length;
      await need("the initial failed saves to be reported", () => reportedErrors() >= 2);
      const errorsBeforeRetry = reportedErrors();
      await waitFor(() => runs()[0]?.status === "interrupted" && completions.length > 0);
      details.completions = completions.length;
      details.refusedSaves = refusedSaves;
      details.statusAfterRetry = runs()[0]?.status ?? null;
      details.errorsFromRetries = reportedErrors() - errorsBeforeRetry;
      const messageId = runs()[0]?.deliveryId;
      const row = second.database.connection
        .prepare("SELECT message_json FROM projection_thread_messages WHERE message_id = ?")
        .get(messageId ?? "");
      const message = row && typeof row.message_json === "string" ? JSON.parse(row.message_json) : null;
      details.savedMessage = message?.delivery?.status ?? null;
    } finally {
      mailbox.markTerminal = markTerminal;
      second.database.persistConversationChanges = persistConversationChanges;
      second.agents.off("event", onEvent);
    }
    makeDue();
    await waitFor(() => runs()[0]?.status === "succeeded" || runs()[0]?.status === "cancelled");
    details.nextRun = runs()[0]?.status ?? null;
    if (details.statusAfterRetry !== "interrupted") return "The run stays running after the save works again.";
    if (completions.join() !== "routine") return "The end of the run was not announced one time as a routine run.";
    if (details.savedMessage !== "interrupted") return "The saved message of the run did not end.";
    if (details.errorsFromRetries !== 0) return "A later try reported the same error again.";
    if (details.nextRun !== "succeeded") return "The next run of the routine did not start.";
    return null;
  };
  await runCase("a routine run whose message end cannot be saved for some time", (details) =>
    unsavedRoutineEnd(details, "message"),
  );
  await runCase("a routine run whose turn end cannot be saved for some time", (details) =>
    unsavedRoutineEnd(details, "turn"),
  );

  await runCase("a chat turn whose end cannot be saved while the next message starts", async (details) => {
    await control({ holdTurns: false, turnMs: 1_000 });
    const target = await agentWithRunningTurn(second, "Chat turn end");
    const queuedId = await queueSecond(second, target.agentId);
    const persistConversationChanges = second.database.persistConversationChanges.bind(second.database);
    let messageRefused = false;
    let turnRefused = false;
    mailbox.markTerminal = (deliveryId, terminal, error = null) => {
      if (!messageRefused && deliveryId === target.deliveryId) {
        messageRefused = true;
        return Effect.fail(new StoredStateFailure({ cause: injected("chat message end") }));
      }
      return markTerminal(deliveryId, terminal, error);
    };
    second.database.persistConversationChanges = (input) => {
      if (messageRefused && !turnRefused && input.eventType === "turn.completed") {
        turnRefused = true;
        throw injected("chat turn end");
      }
      return persistConversationChanges(input);
    };
    const completions: string[] = [];
    const onEvent = (event: AgentEvent) => {
      if (event.type === "turn-completed" && event.turnId === target.turnId)
        completions.push(event.origin ?? "unknown");
    };
    second.agents.on("event", onEvent);
    try {
      await waitFor(() => completions.length > 0 && status(mailbox, queuedId) === "completed");
    } finally {
      mailbox.markTerminal = markTerminal;
      second.database.persistConversationChanges = persistConversationChanges;
      second.agents.off("event", onEvent);
    }
    details.turnRefused = turnRefused;
    details.completions = completions;
    details.first = status(mailbox, target.deliveryId);
    details.second = status(mailbox, queuedId);
    details.turnRow = turnRow(second.database, target.turnId);
    if (!turnRefused) return "The turn end did not reach the injected failure.";
    if (completions.join() !== "user") return "The end of the turn was not announced one time.";
    if (details.first !== "interrupted") return "The first message did not end.";
    if (details.second !== "completed") return "The next queued message did not run.";
    return null;
  });

  await runCase("e: Stop while the turn end runs", async (details) => {
    await control({ holdTurns: false, turnMs: 1_000, startedFirst: true });
    const target = await agentWithRunningTurn(second, "Stop during end");
    const queuedId = await queueSecond(second, target.agentId);
    const markRunning = mailbox.markRunning;
    let release = () => {};
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    let secondTurnId: string | null = null;
    mailbox.markRunning = (deliveryId, turnId) => {
      if (deliveryId !== queuedId) return markRunning(deliveryId, turnId);
      secondTurnId = turnId;
      return markRunning(deliveryId, turnId).pipe(Effect.andThen(Effect.promise(() => gate)));
    };
    const completions: string[] = [];
    const onEvent = (event: AgentEvent) => {
      if (event.type === "turn-completed" && event.agentId === target.agentId) completions.push(event.turnId);
    };
    second.agents.on("event", onEvent);
    try {
      const turnId = await need("the second turn", () => secondTurnId);
      await need("the provider to end the second turn", () =>
        completeLines(readFileSync(logPath, "utf8"))
          .filter(Boolean)
          .some((line) => getString(JSON.parse(line), "turnEnded") === turnId),
      );
      await need("the end of the second turn", () => second.agents.earliestRunningTurnStartedAt() === null);
      details.beforeStop = status(mailbox, queuedId);
      details.beforeStopTurn = turnRow(second.database, turnId);
      if (status(mailbox, queuedId) !== "running" || turnRow(second.database, turnId)?.completedAt !== null)
        return "The fixture did not hold the completed provider turn before its database end.";
      details.stop = await runCauseEffect(second.agents.interrupt(target.agentId, turnId)).then(
        () => "sent",
        (error: unknown) => (error instanceof Error ? error.message : String(error)),
      );
      release();
      await waitFor(() => isTerminal(status(mailbox, queuedId)) && completions.includes(turnId));
      details.turnRow = turnRow(second.database, turnId);
    } finally {
      release();
      mailbox.markRunning = markRunning;
      second.agents.off("event", onEvent);
    }
    details.first = status(mailbox, target.deliveryId);
    details.second = status(mailbox, queuedId);
    details.completions = completions;
    if (status(mailbox, queuedId) !== "completed") return "Stop settled a turn that completed.";
    if (turnRow(second.database, secondTurnId ?? "")?.status !== "completed")
      return "Stop changed the completed turn row.";
    if (completions.filter((turnId) => turnId === secondTurnId).length !== 1) return "The turn did not end once.";
    return null;
  });

  await runCase("f: a turn end that fails after its deliveries settled closes the stored turn", async (details) => {
    await control({ holdTurns: false, turnMs: 1_000 });
    const target = await agentWithRunningTurn(second, "Late end failure");
    const queuedId = await queueSecond(second, target.agentId);
    const updatePreview = second.store.updatePreview;
    let armed = true;
    second.store.updatePreview = (id, preview) => {
      if (armed && id === target.agentId) {
        armed = false;
        return Effect.fail(new StoredStateFailure({ cause: injected("preview") }));
      }
      return updatePreview(id, preview);
    };
    try {
      await waitFor(() => isTerminal(status(mailbox, target.deliveryId)) && status(mailbox, queuedId) === "completed");
    } finally {
      second.store.updatePreview = updatePreview;
    }
    const row = turnRow(second.database, target.turnId);
    details.first = status(mailbox, target.deliveryId);
    details.second = status(mailbox, queuedId);
    details.turnRow = row;
    details.previewFailed = !armed;
    if (armed) return "The turn end did not reach the injected failure.";
    if (status(mailbox, target.deliveryId) !== "completed") return "The first delivery did not complete.";
    if (status(mailbox, queuedId) !== "completed") return "The next queued message did not run.";
    if (!row?.completedAt || row.status === "running") return "The stored turn stays running.";
    return null;
  });

  await runCase("g: a delivery that runs again under the same turn id runs to its end", async (details) => {
    await control({ holdTurns: false, turnMs: 1_000, clientTurnIds: true, refuseOnce: true });
    const agent = await runCauseEffect(
      second.agents.createAgent({
        name: "Same turn id",
        description: "Checks that a retried delivery is not taken for its first, ended turn.",
        avatarSeed: "same-turn-id",
        avatarHue: null,
        initialMessage: "First message.",
      }),
    );
    const deliveryId = await need("the first delivery", () => second.agents.listQueue(agent.id).deliveries[0]?.id);
    await waitFor(() => isTerminal(status(mailbox, deliveryId)));
    const nextId = (await runCauseEffect(second.agents.sendMessage({ agentId: agent.id, text: "Next message." })))
      .deliveries[0]?.id;
    if (!nextId) return "The next message has no delivery.";
    await waitFor(() => isTerminal(status(mailbox, nextId)));
    const starts = completeLines(readFileSync(logPath, "utf8"))
      .filter(Boolean)
      .map((line): unknown => JSON.parse(line))
      .filter(
        (entry) =>
          isRecord(entry) &&
          getString(entry, "method") === "turn/start" &&
          getString(getRecord(entry, "params"), "clientUserMessageId") === deliveryId,
      ).length;
    details.turnStarts = starts;
    details.first = status(mailbox, deliveryId);
    details.next = status(mailbox, nextId);
    const row = turnRow(second.database, deliveryId);
    details.turnRow = row;
    if (starts !== 2) return "The refused delivery did not run again under the same turn id.";
    if (status(mailbox, deliveryId) !== "completed") return "The second run of the delivery did not complete.";
    if (status(mailbox, nextId) !== "completed") return "The next message did not run.";
    if (row?.status !== "completed") return "The stored turn of the second run did not complete.";
    return null;
  });

  await runCase("i: a failed request from another agent closes its turn row", async (details) => {
    await control({ holdTurns: false, turnMs: 100 });
    const asker = await runCauseEffect(
      second.agents.createAgent({
        name: "Asker",
        description: "Asks a teammate, whose turn fails.",
        avatarSeed: "asker",
        avatarHue: null,
        initialMessage: "First message.",
      }),
    );
    const askerFirst = await need("the first delivery of the asker", () => {
      const id = second.agents.listQueue(asker.id).deliveries[0]?.id;
      return id && isTerminal(status(mailbox, id)) ? id : null;
    });
    details.askerFirst = status(mailbox, askerFirst);
    await control({ holdTurns: false, turnMs: 1_500 });
    const teammate = await agentWithRunningTurn(second, "Failed request");
    await control({ holdTurns: false, turnMs: 200, failTurns: true });
    const receipt = await runCauseEffect(
      mailbox.enqueue({
        sender: { kind: "agent", agentId: asker.id },
        recipientAgentIds: [teammate.agentId],
        text: "Please review this.",
        expectsReply: true,
      }),
    );
    const requestId = receipt.deliveries.find((delivery) => delivery.recipientAgentId === teammate.agentId)?.id;
    if (!requestId) return "The request has no delivery.";
    await waitFor(() => status(mailbox, requestId) === "failed");
    const turnId = mailbox.getDelivery(requestId)?.delivery.turnId ?? null;
    const closedRow = (id: string) => {
      const row = turnRow(second.database, id);
      return row?.completedAt ? row : null;
    };
    const row = turnId ? ((await waitFor(() => closedRow(turnId))) ?? turnRow(second.database, turnId)) : null;
    details.request = status(mailbox, requestId);
    details.turnRow = row;
    if (status(mailbox, requestId) !== "failed") return "The request did not fail.";
    if (!turnId) return "The failed request has no turn.";
    if (row?.status !== "failed") return "The stored turn of the failed request is not closed as failed.";
    return null;
  });
  await control({ holdTurns: false, turnMs: 100 });

  const unmatchedToolOutput = "No tool call found for custom tool call output with call_id call_e2e_unmatched.";
  const turnStartThreads = (deliveryId: string) =>
    requests("turn/start")
      .filter((params) => getString(params, "clientUserMessageId") === deliveryId)
      .map((params) => getString(params, "threadId") ?? "missing");
  const askTeammate = async (name: string) => {
    await control({ holdTurns: false, turnMs: 100 });
    const asker = await runCauseEffect(
      second.agents.createAgent({
        name: `${name} asker`,
        description: "Asks a teammate whose Codex history has a tool output with no tool call.",
        avatarSeed: `${name}-asker`.toLowerCase().replaceAll(" ", "-"),
        avatarHue: null,
        initialMessage: "First message.",
      }),
    );
    await need("the first delivery of the asker", () => {
      const id = second.agents.listQueue(asker.id).deliveries[0]?.id;
      return id && isTerminal(status(mailbox, id)) ? id : null;
    });
    await control({ holdTurns: false, turnMs: 1_500 });
    const teammate = await agentWithRunningTurn(second, `${name} teammate`);
    return { askerId: asker.id, teammateId: teammate.agentId };
  };
  const sendRequest = async (askerId: string, teammateId: string) => {
    const receipt = await runCauseEffect(
      mailbox.enqueue({
        sender: { kind: "agent", agentId: askerId },
        recipientAgentIds: [teammateId],
        text: "Please check this.",
        expectsReply: true,
      }),
    );
    const requestId = receipt.deliveries.find((delivery) => delivery.recipientAgentId === teammateId)?.id;
    if (!requestId) throw new Error("The request has no delivery.");
    return requestId;
  };

  await runCase("k: a teammate request that Codex refuses for an unmatched tool output runs again", async (details) => {
    const { askerId, teammateId } = await askTeammate("Unmatched retry");
    await control({ holdTurns: false, turnMs: 200, clientTurnIds: true, refuseOnce: unmatchedToolOutput });
    const requestId = await sendRequest(askerId, teammateId);
    await waitFor(() => isTerminal(status(mailbox, requestId)), 20_000);
    const threads = turnStartThreads(requestId);
    details.request = status(mailbox, requestId);
    details.turnStartThreads = threads;
    if (threads.length !== 2) return "The refused request did not run again.";
    if (threads[0] === threads[1]) return "The request ran again in the refused Codex session.";
    if (status(mailbox, requestId) !== "completed") return "The second run of the request did not complete.";
    return null;
  });

  await runCase(
    "l: a refusal after tool work shows a plain message and the next message gets a new session",
    async (details) => {
      const { askerId, teammateId } = await askTeammate("Unmatched after tool");
      await control({
        holdTurns: false,
        turnMs: 200,
        clientTurnIds: true,
        refuseOnce: unmatchedToolOutput,
        refuseAfterTool: true,
      });
      const requestId = await sendRequest(askerId, teammateId);
      await waitFor(() => isTerminal(status(mailbox, requestId)), 20_000);
      const error = mailbox.getDelivery(requestId)?.delivery.error ?? null;
      details.request = status(mailbox, requestId);
      details.error = error;
      await control({ holdTurns: false, turnMs: 100, clientTurnIds: true });
      const nextId = (await runCauseEffect(second.agents.sendMessage({ agentId: teammateId, text: "Try again." })))
        .deliveries[0]?.id;
      if (!nextId) return "The next message has no delivery.";
      await waitFor(() => isTerminal(status(mailbox, nextId)), 20_000);
      const failedThreads = turnStartThreads(requestId);
      const nextThreads = turnStartThreads(nextId);
      details.next = status(mailbox, nextId);
      details.failedThreads = failedThreads;
      details.nextThreads = nextThreads;
      if (status(mailbox, requestId) !== "failed") return "The request did not fail after the tool work.";
      if (failedThreads.length !== 1) return "The request ran again after the tool work.";
      if (error !== sourceText("error.provider.codexHistoryStepIncomplete"))
        return "The failed request does not have the plain message.";
      if (status(mailbox, nextId) !== "completed") return "The next message did not complete.";
      if (nextThreads[0] === failedThreads[0]) return "The next message used the refused Codex session.";
      const plain = sourceText("error.provider.codexHistoryStepIncomplete");
      if (matchingSourceKeys(plain).join() !== "error.provider.codexHistoryStepIncomplete")
        return "The new error has an ambiguous source template.";
      const translations = (["vi", "zh"] as const).map((locale) => localizeSourceText(plain, locale));
      details.translations = translations;
      if (translations.some((text) => text === plain)) return "The error has no client translation.";
      return null;
    },
  );
  await control({ holdTurns: false, turnMs: 100 });

  await runCase("j: a start that no turn holds after an interrupt frees the queue", async (details) => {
    const mailbox = second.mailbox;
    await control({ holdTurns: true, turnMs: 0 });
    const target = await agentWithRunningTurn(second, "Unstarted after stop");
    const stuckId = await queueSecond(second, target.agentId);
    const markRunning = mailbox.markRunning;
    let stuckTurnId: string | null = null;
    mailbox.markRunning = (deliveryId, turnId) => {
      if (deliveryId !== stuckId) return markRunning(deliveryId, turnId);
      stuckTurnId = turnId;
      return Effect.fail(new StoredStateFailure({ cause: injected("start record") }));
    };
    try {
      await runCauseEffect(second.agents.interrupt(target.agentId, target.turnId));
      const turnId = await need("the turn of the stuck message", () => stuckTurnId);
      await runCauseEffect(second.agents.interrupt(target.agentId, turnId));
      await need("the end of the stuck message's turn", () => turnRow(second.database, turnId)?.completedAt);
    } finally {
      mailbox.markRunning = markRunning;
    }
    await new Promise((done) => setTimeout(done, SETTLE_MS));
    details.beforeGrace = status(mailbox, stuckId);
    if (details.beforeGrace !== "starting") return "The interrupted start did not stay unstarted.";
    await control({ holdTurns: false, turnMs: 100 });
    await waitFor(() => isTerminal(status(mailbox, stuckId)), STALLED_START_MS);
    details.afterGrace = status(mailbox, stuckId);
    if (details.afterGrace !== "interrupted") return "The unstarted message still holds the queue.";
    details.afterGraceError = mailbox.getDelivery(stuckId)?.delivery.error ?? null;
    if (details.afterGraceError !== null) return "A message whose turn ran is shown as not started.";
    const nextId = (await runCauseEffect(second.agents.sendMessage({ agentId: target.agentId, text: "Third." })))
      .deliveries[0]?.id;
    if (!nextId) return "The next message has no delivery.";
    await waitFor(() => status(mailbox, nextId) === "completed");
    details.next = status(mailbox, nextId);
    if (details.next !== "completed") return "The next message did not run.";
    return null;
  });

  await runCase("h: a running turn row that no thread names is closed at restart", async (details) => {
    const agent = second.store.list()[0];
    if (!agent?.threadId) return "No agent thread survived the restart.";
    const taskThreadId = new AgentThreadStore(second.database).create({
      agentId: agent.id,
      origin: "user",
      title: "Stale turn task",
      titleSource: "auto",
    }).threadId;
    const channels = second.agents.channels.store;
    const channelId = `channel-${randomUUID()}`;
    channels.commit(randomUUID(), {
      channel: channels.create(channelId, {
        name: "stale-turns",
        title: "Stale turns",
        instructions: "",
        members: [{ agentId: agent.id }],
        leadAgentId: agent.id,
      }),
      messages: [],
      tasks: [],
      assignments: [],
    });
    const channelThreadId = channels.context(channelId, agent.id).threadId;
    const staleTurns = {
      agent: { threadId: agent.threadId, turnId: "stale-turn-of-a-dead-run" },
      task: { threadId: taskThreadId, turnId: "stale-task-turn-of-a-dead-run" },
      channel: { threadId: channelThreadId, turnId: "stale-channel-turn-of-a-dead-run" },
    };
    const insert = second.database.connection.prepare(
      `INSERT INTO projection_turns
         (turn_id, thread_id, provider_session_id, status, started_at, completed_at, last_event_sequence)
       VALUES (?, ?, NULL, 'running', ?, NULL, 0)`,
    );
    for (const stale of Object.values(staleTurns)) insert.run(stale.turnId, stale.threadId, new Date().toISOString());
    await shutdown(second);
    current = null;
    const third = await start();
    current = third;
    const thirdError = await initialize(third);
    details.initializeError = thirdError;
    const rows = Object.fromEntries(
      Object.entries(staleTurns).map(([kind, stale]) => [kind, turnRow(third.database, stale.turnId)]),
    );
    details.turnRows = rows;
    if (thirdError) return "The restart failed.";
    for (const [kind, row] of Object.entries(rows)) {
      if (!row) return `The stale ${kind} turn row is gone.`;
      if (row.status !== "interrupted" || !row.completedAt)
        return `The stale ${kind} turn row stays running after the restart.`;
    }
    return null;
  });

  await runCase("m: Codex settings failures keep a safe reason and accept a corrected file", async (details) => {
    if (current) {
      await shutdown(current);
      current = null;
    }
    const secret = "boco-settings-fixture-saved-secret";
    registerSecretValue(secret);
    const cases = [
      {
        name: "read",
        reason: `/Users/private-owner/.codex/config.toml:2:1: invalid profile ${secret}\n${"extra detail ".repeat(30)}`,
        method: "read" as const,
        fragment: "config.toml:2:1",
      },
      {
        name: "write",
        reason: "C:\\Users\\private-owner\\.codex\\config.toml:3:1: duplicate key",
        method: "write" as const,
        fragment: "config.toml:3:1",
      },
      { name: "blank", reason: "  \n  ", method: "read" as const, fragment: null },
      { name: "fixed", reason: sourceText("error.provider.mcpConfig"), method: "read" as const, fragment: null },
    ];
    const results = [];
    for (const computerUse of [false, true]) {
      const server: McpServerConfig = {
        id: computerUse ? "openbot-computer-use" : "settings-probe",
        name: computerUse ? "computer_use" : "settings-probe",
        transport: "http",
        enabled: true,
        command: "",
        args: [],
        env: [],
        envPassthrough: [],
        workingDirectory: "",
        url: "http://127.0.0.1:9/mcp",
        headers: [],
      };
      const instance = await start(join(root, computerUse ? "settings-computer" : "settings-general"), server);
      try {
        const failed = await initialize(instance);
        if (failed) return `The settings service failed to start: ${failed}`;
        if (!computerUse) new McpServerStore(instance.database).save({ ...server, id: "" });
        for (const entry of cases) {
          await control({ holdTurns: false, turnMs: 50, configError: entry.reason, configErrorOn: entry.method });
          const agent = await runCauseEffect(
            instance.agents.createAgent({
              name: `Settings ${computerUse} ${entry.name}`,
              description: "Checks a refused configuration.",
              avatarSeed: "settings",
              avatarHue: null,
              initialMessage: "Check the settings.",
            }),
          );
          const deliveryId = await need(
            "the failed settings delivery",
            () => instance.agents.listQueue(agent.id).deliveries[0]?.id,
          );
          await need("the settings failure", () => isTerminal(status(instance.mailbox, deliveryId)));
          const error = instance.mailbox.getDelivery(deliveryId)?.delivery.error ?? "";
          const key = computerUse
            ? "error.provider.codexComputerUseSettingsRefused"
            : "error.provider.codexSettingsRefused";
          if (entry.fragment) {
            const values = sourceTextValues(error, key);
            const detail = values?.detail ?? "";
            if (!detail.includes(entry.fragment)) return `${entry.name}: Codex's reason is missing.`;
            if (
              detail.includes(secret) ||
              detail.includes("private-owner") ||
              /[\r\n]/u.test(detail) ||
              Array.from(detail).length > 180
            )
              return `${entry.name}: the detail is not safe and bounded.`;
            if (matchingSourceKeys(error).join() !== key) return `${entry.name}: the source template is ambiguous.`;
            for (const locale of ["vi", "zh"] as const)
              if (localizeSourceText(error, locale) === error)
                return `${entry.name}: the client did not translate the reason.`;
            for (const locale of ["en", "vi", "zh"] as const) {
              const shown = userErrorMessage(error, "fixture-fallback", locale).slice(0, 300);
              if (!shown.includes(detail)) return `${entry.name}: the error banner loses the reason in ${locale}.`;
            }
            if (computerUse && !error.endsWith("continue without it.")) return "The Computer Use hint is missing.";
          } else if (
            error !== sourceText(computerUse ? "error.provider.computerUseConfig" : "error.provider.mcpConfig")
          )
            return `${entry.name}: the fallback changed.`;
          await control({ holdTurns: false, turnMs: 50 });
          const next = (
            await runCauseEffect(
              instance.agents.sendMessage({ agentId: agent.id, text: "The settings are corrected. Try again." }),
            )
          ).deliveries[0]?.id;
          if (!next) return "The corrected request has no delivery.";
          await need("the corrected request to end", () => isTerminal(status(instance.mailbox, next)));
          if (status(instance.mailbox, next) !== "completed") return "A corrected file still fails without a restart.";
          results.push({ computerUse, case: entry.name, recovered: true });
        }
      } finally {
        await shutdown(instance);
      }
    }
    details.results = results;
    return null;
  });

  const lostRoutineEnd = async (details: Details, refused: "message" | "chat") => {
    const live = current;
    if (!live) return "No instance runs.";
    const { agents, database, errors, mailbox } = live;
    await control({ holdTurns: false, turnMs: 100 });
    const agent = await agentWithRunningTurn(live, `Lost ${refused} end`);
    const { agentId } = agent;
    await need("the first chat turn to end", () => status(mailbox, agent.deliveryId) === "completed");
    const routineId = agents.createRoutine({
      agentId,
      name: "Lost checklist",
      runIn: "thread",
      instruction: "Do the daily checklist.",
      active: true,
      timezone: "UTC",
      schedule: { kind: "daily", time: "09:00" },
    }).id;
    const run = async () => {
      const { id } = await runCauseEffect(agents.testRoutine({ agentId, routineId }));
      return () => agents.listRoutineRuns({ agentId, routineId }, true).find((entry) => entry.id === id);
    };
    await control({ holdTurns: true, turnMs: 0 });
    const lostRun = await run();
    const turnId = await need("the turn of the routine run", () => {
      const deliveryId = lostRun()?.deliveryId;
      const delivery = deliveryId ? mailbox.getDelivery(deliveryId)?.delivery : null;
      return delivery?.status === "running" && delivery.turnId;
    });
    const readsBeforeExit = requests("thread/turns/list").length;
    const codexPid = Number(/^p(\d+)-/.exec(turnId)?.[1]);
    const session = getString(requests("turn/start").at(-1), "threadId");
    if (!codexPid || !session) return "The Codex process of the run is unknown.";
    await writeFile(`${controlPath}.${session}`, JSON.stringify([{ id: turnId, status: "completed" }]));
    await control({ holdTurns: false, turnMs: 100 });
    let refusedSaves = 0;
    const markTerminal = mailbox.markTerminal;
    const persistConversationChanges = database.persistConversationChanges.bind(database);
    mailbox.markTerminal = (id, terminal, error = null) => {
      if (refused === "message" && refusedSaves < 2 && mailbox.getDelivery(id)?.delivery.turnId === turnId) {
        refusedSaves += 1;
        return Effect.fail(new StoredStateFailure({ cause: injected("lost routine message") }));
      }
      return markTerminal(id, terminal, error);
    };
    database.persistConversationChanges = (input) => {
      if (
        refused === "chat" &&
        refusedSaves < 2 &&
        input.agentId === agentId &&
        input.eventType === "turn.reconciled-after-restart"
      ) {
        refusedSaves += 1;
        throw injected("lost routine chat");
      }
      return persistConversationChanges(input);
    };
    const thread = () => agents.listTasks(agentId).tasks.find((task) => task.routineId === routineId);
    try {
      process.kill(codexPid, "SIGKILL");
      await waitFor(() => lostRun()?.status === "succeeded" && !thread()?.activeTurnId, 20_000);
    } finally {
      mailbox.markTerminal = markTerminal;
      database.persistConversationChanges = persistConversationChanges;
    }
    const taskId = lostRun()?.deliveryId ? mailbox.taskIdForDelivery(lostRun()?.deliveryId ?? "") : null;
    await need("the recovered routine answer in the main chat", () =>
      database
        .readConversation(agentId, agents.listAgents().find((row) => row.id === agentId)?.threadId ?? null)
        .messages.some(
          (message) => message.id === `task-report:${taskId}:${turnId}` && message.text === "Recovered routine answer.",
        ),
    );
    details.recoveredReportShown = true;
    details.historyReads = requests("thread/turns/list")
      .slice(readsBeforeExit)
      .filter((row) => getString(row, "threadId") === session).length;
    details.refusedSaves = refusedSaves;
    details.lostRun = lostRun()?.status ?? null;
    details.activeTurn = thread()?.activeTurnId ?? null;
    details.reportedErrors = errors.filter(
      (event) => event.code === "delivery_reconcile_failed" && event.agentId === agentId,
    ).length;
    if (refusedSaves !== 2) return "The recovery was not tried again after a failed save.";
    if (details.lostRun !== "succeeded") return "The routine run did not get the end that Codex saved.";
    if (details.activeTurn !== null) return "The side thread still shows the lost turn.";
    if (details.reportedErrors !== 1) return "The failed recovery was not reported exactly once.";
    const nextRun = await run();
    await waitFor(() => nextRun()?.status === "succeeded");
    details.nextRun = nextRun()?.status ?? null;
    return details.nextRun === "succeeded" ? null : "The next run of the routine did not finish.";
  };
  await runCase("a routine run that Codex left, whose message end cannot be saved at first", (details) =>
    lostRoutineEnd(details, "message"),
  );
  await runCase("a routine run that Codex left, whose chat end cannot be saved at first", (details) =>
    lostRoutineEnd(details, "chat"),
  );

  await runCase("a routine report retries after the main chat could not be saved", async (details) => {
    const live = current;
    if (!live) return "No instance runs.";
    const { agents, database, mailbox } = live;
    await control({ holdTurns: false, turnMs: 100 });
    const { agentId, deliveryId } = await agentWithRunningTurn(live, "Busy routine report");
    await need("initial chat", () => status(mailbox, deliveryId) === "completed");
    const routineId = agents.createRoutine({
      agentId,
      name: "Report fixture",
      instruction: "Report the result.",
      active: true,
      timezone: "UTC",
      runIn: "thread",
      schedule: { kind: "daily", time: "09:00" },
    }).id;
    const persist = database.persistConversationChanges.bind(database);
    let refusedSaves = 0;
    database.persistConversationChanges = (input) => {
      if (input.agentId === agentId && input.eventType === "conversation.task-report-shown" && refusedSaves < 2) {
        refusedSaves += 1;
        throw Object.assign(new Error("database is locked"), { code: "ERR_SQLITE_ERROR", errcode: 5 });
      }
      return persist(input);
    };
    try {
      const { id } = await runCauseEffect(agents.testRoutine({ agentId, routineId }));
      const run = await need("routine completed", () =>
        agents.listRoutineRuns({ agentId, routineId }, true).find((row) => row.id === id && row.status === "succeeded"),
      );
      const delivery = run.deliveryId ? mailbox.getDelivery(run.deliveryId)?.delivery : null;
      const taskId = run.deliveryId ? mailbox.taskIdForDelivery(run.deliveryId) : null;
      if (!delivery?.turnId || !taskId) return "The routine has no saved turn or task.";
      const messageId = `task-report:${taskId}:${delivery.turnId}`;
      const saved = () =>
        database.connection
          .prepare("SELECT COUNT(*) AS n FROM projection_thread_messages WHERE message_id = ?")
          .get(messageId)?.n;
      await need("routine report retried", () => saved() === 1);
      if (refusedSaves !== 2) return "The report did not retry after both busy saves.";
      const due = database.connection
        .prepare("SELECT COUNT(*) AS n FROM orchestration_command_receipts WHERE command_id LIKE 'task:report-due:%'")
        .get()?.n;
      if (due !== 0) return "A saved report still has a retry receipt.";
      details.refusedSaves = refusedSaves;
      details.savedOnce = saved() === 1;
      return null;
    } finally {
      database.persistConversationChanges = persist;
    }
  });

  report.passed =
    (only ? report.cases.length > 0 : report.cases.length === 20) && report.cases.every((entry) => entry.passed);
  if (!report.passed) process.exitCode = 1;
} catch (error) {
  report.error = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  if (current) await shutdown(current);
  report.codexStarts = codexStarts();
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
