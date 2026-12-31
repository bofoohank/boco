import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS } from "@openbot/contracts/ipc";
import { sourceText } from "@openbot/i18n/source";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { installFakeAgent, readJsonl } from "./provider-fakes/host";

const unusedInCheck = () => Effect.die(new Error("Not used by this check."));

const idleAgentBrowser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unusedInCheck,
  endTakeover: () => {},
  userControlTabFor: () => null,
  awaitUserControlRelease: unusedInCheck,
  resolveUploadTarget: unusedInCheck,
  handleDynamicTool: unusedInCheck,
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

async function waitForProvider<T>(
  condition: string,
  sample: () => T | undefined | null | false | Promise<T | undefined | null | false>,
  timeout = 30_000,
  interval = 25,
): Promise<T> {
  const start = performance.now();
  do {
    const value = await sample();
    if (value) return value;
    await new Promise<void>((resolve) => setTimeout(resolve, interval));
  } while (performance.now() - start <= timeout);
  throw new Error(`Timed out waiting for ${condition}.`);
}

const sharedLane = process.argv.includes("--shared-lane");
const OUT = resolve(import.meta.dirname, "../.boco-build/antigravity-refused-sign-in-routine-e2e");
const root = await mkdtemp(join(tmpdir(), "openbot-antigravity-refused-routine-"));
const userData = join(root, "user-data");
const home = join(root, "home");
const fakeAgy = join(root, "agy", "1.5.4", "bin", "antigravity");
const refused = join(root, "new-process-refused");
const log = join(root, "requests.jsonl");

const FASTER_WAITS_MS = new Map([
  [2_000, 50],
  [15_000, 250],
  [30_000, 3_000],
  [60_000, 1_000],
]);
const ROUTINE_WAITS_MS = new Set([5 * 60_000, 15 * 60_000, 30 * 60_000]);
let routineWaits = 0;
let routineDelayMs = 1_000;
const IDLE_SESSION_MS = 5 * 60_000;
let closesIdleSessions = false;
const nativeSetTimeout = globalThis.setTimeout;
function fasterSetTimeout(...args: Parameters<typeof setTimeout>) {
  const [handler, delay, ...rest] = args;
  const routineWait = ROUTINE_WAITS_MS.has(delay ?? 0) && new Error().stack?.includes("routine-start-retry");
  if (closesIdleSessions && delay === IDLE_SESSION_MS && new Error().stack?.includes("idle-thread-pool"))
    return nativeSetTimeout(handler, 200, ...rest);
  if (routineWait) routineWaits += 1;
  return nativeSetTimeout(handler, routineWait ? routineDelayMs : (FASTER_WAITS_MS.get(delay ?? 0) ?? delay), ...rest);
}
Object.defineProperty(globalThis, "setTimeout", { value: fasterSetTimeout, configurable: true, writable: true });

process.env.GEMINI_HOME = join(home, ".gemini");
process.env.OPENBOT_ANTIGRAVITY_PATH = fakeAgy;
mkdirSync(home, { recursive: true });

const { AgentService } = await import("../src/backend/agent-service");
const { AgentStore } = await import("../src/backend/agent-store");
const { runCauseEffect } = await import("../src/backend/effect-boundary");
const { MailboxStore } = await import("../src/backend/mailbox-store");
const { OpenBotDatabase } = await import("../src/backend/openbot-database");

const NETWORK_LINE = "W1223 00:31:59.260042 275 browser.go:405] token refresh failed due to network error: dial tcp";
const ENDED_LINE =
  'W1223 00:31:59.358258 245 browser.go:407] token refresh failed: oauth2: "invalid_grant" "Bad Request"';

interface LogEntry {
  method: string;
  refused?: boolean;
  text?: string;
}

interface RunReport {
  refusals: number;
  status: string;
  error: string | null;
}

const report: {
  passed: boolean;
  sharedLane: boolean;
  sharedLaneChecks: string[];
  networkReturns?: RunReport & { chatWhileRefused: string };
  networkStays?: RunReport;
  signInEnded?: RunReport & { providerWhileWaiting: string; statusWhileWaiting: string; refusalsBeforeSignIn: number };
  teammateReplies?: {
    networkReturns: string;
    networkStays: string;
    promptsWithReturnedReply: number;
    promptsWithMissedReply: number;
  };
  error?: string;
} = { passed: false, sharedLane, sharedLaneChecks: [] };

await installFakeAgent(fakeAgy, "antigravity-expired-token", { FAKE_LOG: log, FAKE_NEW_PROCESS_REFUSED: refused });
const database = new OpenBotDatabase(userData);
const store = new AgentStore(userData, home, database);
const mailbox = new MailboxStore(userData, store.sharedRoot, store.database);
const agents = new AgentService({
  store,
  mailbox,
  browser: idleAgentBrowser,
  preferredProvider: "antigravity",
  offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "antigravity"),
});

const delivery = (id: string) => mailbox.getDelivery(id)?.delivery;
const ended = (id: string) => {
  const status = delivery(id)?.status;
  return status === "completed" || status === "failed" || status === "interrupted" ? status : null;
};
const refusals = async () => (await readJsonl<LogEntry>(log)).filter((entry) => entry.refused).length;
const geminiState = () =>
  agents.getStatus().providers?.find((provider) => provider.id === "antigravity")?.state ?? "missing";

try {
  await runCauseEffect(agents.initialize());
  const agent = await runCauseEffect(
    agents.createAgent({
      name: "Webhook",
      description: "Runs a routine on Gemini.",
      avatarSeed: "webhook",
      avatarHue: null,
      provider: "antigravity",
      model: "gemini-3-flash",
      initialMessage: "Hello.",
    }),
  );
  await waitForProvider("the first chat turn", () =>
    agents.listQueue(agent.id).deliveries.every((item) => !["queued", "starting", "running"].includes(item.status)),
  );
  const chatAgent = sharedLane
    ? agent
    : await runCauseEffect(
        agents.createAgent({
          name: "Open chat",
          description: "Keeps an open Gemini chat.",
          avatarSeed: "open-chat",
          avatarHue: null,
          provider: "antigravity",
          model: "gemini-3-flash",
          initialMessage: "Hello.",
        }),
      );
  await waitForProvider("the open chat turn", () =>
    agents.listQueue(chatAgent.id).deliveries.every((item) => !["queued", "starting", "running"].includes(item.status)),
  );
  const startRun = async (name: string) => {
    const routine = agents.createRoutine({
      agentId: agent.id,
      name,
      instruction: "Report the event.",
      active: false,
      timezone: "UTC",
      schedule: { kind: "daily", time: "09:00" },
      runIn: "chat",
    });
    const run = await runCauseEffect(agents.testRoutine({ agentId: agent.id, routineId: routine.id }));
    assert.ok(run.deliveryId, "The routine run has a delivery.");
    return run.deliveryId;
  };
  const result = async (id: string, before: number): Promise<RunReport> => ({
    status: await waitForProvider("the routine run to end", () => ended(id), 90_000),
    refusals: (await refusals()) - before,
    error: delivery(id)?.error ?? null,
  });

  const warmChat = async () => {
    const receipt = await runCauseEffect(
      agents.sendMessage({ agentId: agent.id, text: "Keep this chat open for the next check." }),
    );
    assert.equal(await waitForProvider("the warm chat", () => ended(receipt.deliveries[0]?.id ?? "")), "completed");
  };
  await writeFile(refused, NETWORK_LINE);
  const returning = await startRun("Network returns");
  await waitForProvider("more refusals than the quick tries", async () => (await refusals()) >= 10, 60_000);
  assert.equal(geminiState(), "available", "Gemini stays signed in while Google cannot be reached.");
  const chat = await runCauseEffect(agents.sendMessage({ agentId: chatAgent.id, text: "Are you there?" }));
  const chatId = chat.deliveries[0]?.id ?? "";
  const chatWhileRefused = await waitForProvider("the chat message to end", () => ended(chatId), 60_000);
  assert.equal(chatWhileRefused, "completed", "The open chat answers while new processes cannot reach Google.");
  if (sharedLane) {
    assert.ok(!["failed", "completed", "interrupted", "cancelled"].includes(delivery(returning)?.status ?? ""));
    report.sharedLaneChecks.push("The same-agent user message finishes while the original routine stays pending.");
  }
  await rm(refused);
  report.networkReturns = { ...(await result(returning, 0)), chatWhileRefused };
  assert.equal(report.networkReturns.status, "completed", "The run finishes when the network returns.");

  if (sharedLane) await warmChat();
  await writeFile(refused, NETWORK_LINE);
  const beforeStays = await refusals();
  const beforeWaits = routineWaits;
  const stays = await startRun("Network stays away");
  if (sharedLane) {
    await waitForProvider(
      "the routine retry delay",
      () => routineWaits > beforeWaits && delivery(stays)?.status === "queued",
    );
    const during = await runCauseEffect(
      agents.sendMessage({ agentId: agent.id, text: "Keep waiting and answer this message." }),
    );
    const duringId = during.deliveries[0]?.id ?? "";
    assert.equal(await waitForProvider("the interleaved user message", () => ended(duringId)), "completed");
    report.sharedLaneChecks.push("An interleaved user request does not reset the routine retry budget.");
  }
  report.networkStays = await result(stays, beforeStays);
  assert.equal(report.networkStays.status, "failed", "The run ends when the network never returns.");
  assert.equal(report.networkStays.refusals, 32, "4 rounds of 4 processes, with 2 requests in each, and then no more.");
  assert.equal(report.networkStays.error, sourceText("error.provider.geminiSignInCheckUnreachable"));
  assert.equal(geminiState(), "available", "Gemini stays signed in after the last try.");

  await writeFile(refused, ENDED_LINE);
  const beforeEnded = await refusals();
  const waiting = await startRun("Sign-in ended");
  await waitForProvider("Gemini to need a sign-in", () => geminiState() === "sign-in-required", 60_000);
  await waitForProvider("the run to wait", () => delivery(waiting)?.status === "queued", 30_000);
  const whileWaiting = {
    providerWhileWaiting: geminiState(),
    statusWhileWaiting: delivery(waiting)?.status ?? "missing",
    refusalsBeforeSignIn: (await refusals()) - beforeEnded,
  };
  await rm(refused);
  await runCauseEffect(agents.refreshProvider("antigravity"));
  report.signInEnded = { ...whileWaiting, ...(await result(waiting, beforeEnded)) };
  assert.equal(report.signInEnded.status, "completed", "The waiting run starts after the sign-in.");

  const mate = await runCauseEffect(
    agents.createAgent({
      name: "Mate",
      description: "Answers the other agent.",
      avatarSeed: "mate",
      avatarHue: null,
      provider: "antigravity",
      model: "gemini-3-flash",
      initialMessage: "Hello.",
    }),
  );
  const promptsWith = async (text: string) =>
    (await readJsonl<LogEntry>(log)).filter((entry) => entry.text?.includes(text)).length;
  const promptSent = (text: string) =>
    waitForProvider(`the prompt "${text}"`, async () => (await promptsWith(text)) > 0, 30_000);
  const replyWhileRefused = async (text: string) => {
    closesIdleSessions = true;
    const task = await runCauseEffect(agents.startTask({ agentId: agent.id, text: `Ask for ${text}` }));
    await promptSent(`Ask for ${text}`);
    await waitForProvider("the side thread to close", () => !mailbox.taskBusy(agent.id, task.id));
    await new Promise((closed) => nativeSetTimeout(closed, 1_000));
    closesIdleSessions = false;
    const request = await runCauseEffect(
      mailbox.enqueue({
        sender: { kind: "agent", agentId: agent.id },
        recipientAgentIds: [mate.id],
        text: `Give ${text}`,
        senderTaskId: task.id,
      }),
    );
    await writeFile(refused, NETWORK_LINE);
    const reply = await runCauseEffect(
      mailbox.enqueue({
        sender: { kind: "agent", agentId: mate.id },
        recipientAgentIds: [agent.id],
        text,
        replyToMessageId: request.messageId,
        expectsReply: false,
        taskId: task.id,
      }),
    );
    await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: "Start the queue." }));
    return { taskId: task.id, replyId: reply.deliveries[0]?.id ?? "" };
  };

  const beforeReply = await refusals();
  const allTries = async (since: number) => (await refusals()) - since >= 32;
  const returned = await replyWhileRefused("the returned result");
  await waitForProvider(
    "more refusals than the quick tries",
    async () => (await refusals()) - beforeReply >= 20,
    20_000,
  );
  await rm(refused);
  await waitForProvider("the reply to finish", () => ended(returned.replyId) === "completed", 60_000);
  const networkReturns = delivery(returned.replyId)?.status ?? "missing";
  assert.equal(networkReturns, "completed", "A teammate's reply wakes the agent when the network returns.");

  const beforeMissed = await refusals();
  const missed = await replyWhileRefused("the missed result");
  await waitForProvider("all tries of the reply", () => allTries(beforeMissed), 60_000);
  const networkStays = await waitForProvider("the reply to fail", () => ended(missed.replyId), 60_000);
  assert.equal(networkStays, "failed", "The reply ends when the network never returns.");
  await rm(refused);
  for (const text of ["First message after the reply", "Second message after the reply"]) {
    await runCauseEffect(agents.sendMessage({ agentId: agent.id, text, taskId: missed.taskId }));
    await promptSent(text);
    await waitForProvider("the side thread to finish", () => !mailbox.taskBusy(agent.id, missed.taskId));
  }
  const replyPrompts = (await readJsonl<LogEntry>(log)).filter(
    (entry) => entry.text?.includes("Message from BO&CO teammate Mate") && entry.text.includes("the returned result"),
  );
  const givenWith = (await readJsonl<LogEntry>(log)).filter(
    (entry) => entry.text?.includes("could not start your turn for them") && entry.text.includes("the missed result"),
  );
  report.teammateReplies = {
    networkReturns,
    networkStays,
    promptsWithReturnedReply: replyPrompts.length,
    promptsWithMissedReply: givenWith.length,
  };
  assert.equal(report.teammateReplies.promptsWithReturnedReply, 1, "The agent gets the reply one time.");
  assert.equal(givenWith.length, 1, "The next turn gives the missed reply, and the turn after it does not.");
  assert.ok(
    givenWith[0]?.text?.includes("First message after the reply"),
    "The missed reply comes with the next turn.",
  );
  if (sharedLane) {
    await warmChat();
    await writeFile(refused, NETWORK_LINE);
    routineDelayMs = 8_000;
    const beforePair = routineWaits;
    const first = await startRun("First waiting run");
    await waitForProvider(
      "the first run to wait",
      () => routineWaits > beforePair && delivery(first)?.status === "queued",
    );
    const second = await startRun("Second waiting run");
    await waitForProvider(
      "both runs to wait",
      () => routineWaits > beforePair + 1 && delivery(second)?.status === "queued",
    );
    const overtakes = await runCauseEffect(
      agents.sendMessage({ agentId: agent.id, text: "Answer before the two waiting routines." }),
    );
    assert.equal(
      await waitForProvider("the user behind both routines", () => ended(overtakes.deliveries[0]?.id ?? "")),
      "completed",
    );
    await rm(refused);
    assert.equal((await result(first, 0)).status, "completed");
    assert.equal((await result(second, 0)).status, "completed");
    for (const id of [returning, first, second]) {
      const sender = delivery(id)?.sender;
      assert.equal(sender?.kind, "routine");
      if (sender?.kind !== "routine") throw new Error("Expected a routine sender.");
      const runs = agents.listRoutineRuns({ agentId: agent.id, routineId: sender.routineId });
      assert.equal(runs.length, 1);
      assert.equal(runs[0]?.deliveryId, id);
      assert.equal(runs[0]?.status, "succeeded");
    }
    report.sharedLaneChecks.push(
      "Two waiting routines let a user request pass and finish once with their original deliveries.",
    );
    await warmChat();
    await writeFile(refused, NETWORK_LINE);
    routineDelayMs = 1_000;
    const beforeStopWait = routineWaits;
    const stopped = await startRun("Stop while waiting");
    await waitForProvider(
      "the stopped run retry delay",
      () => routineWaits > beforeStopWait && delivery(stopped)?.status === "queued",
    );
    const sender = delivery(stopped)?.sender;
    if (sender?.kind !== "routine") throw new Error("Expected a routine sender.");
    await runCauseEffect(
      agents.stopRoutineRun({ agentId: agent.id, routineId: sender.routineId, runId: sender.runId }),
    );
    const stoppedStatus = delivery(stopped)?.status;
    assert.ok(stoppedStatus === "cancelled" || stoppedStatus === "interrupted");
    const refusedAtStop = await refusals();
    const afterStop = await runCauseEffect(
      agents.sendMessage({ agentId: agent.id, text: "Reply after stopping the waiting routine." }),
    );
    assert.equal(
      await waitForProvider("the user after Stop", () => ended(afterStop.deliveries[0]?.id ?? "")),
      "completed",
    );
    await new Promise((done) => nativeSetTimeout(done, 1_500));
    assert.equal(delivery(stopped)?.status, stoppedStatus);
    assert.equal(await refusals(), refusedAtStop);
    await rm(refused);
    report.sharedLaneChecks.push(
      "Stop cancels a waiting routine; its timer does not revive it and the next user request finishes.",
    );
  }
  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  await runCauseEffect(agents.stop()).catch(() => {});
  database.close();
  mkdirSync(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${report.passed ? "PASS" : "FAIL"} ${join(OUT, "report.json")}\n`);
  if (report.error) process.stdout.write(`${report.error}\n`);
}
