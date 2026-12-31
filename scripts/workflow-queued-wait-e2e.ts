import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS, latestTurnAnswer } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import type { QueuedWait } from "../src/backend/agent/delivery-content";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import type { WorkflowsHandle } from "../src/backend/workflows/workflows";
import { completeLines } from "./complete-lines";

const OUT = resolve(import.meta.dirname, "../.boco-build/workflow-queued-wait-e2e");
const root = await mkdtemp(join(tmpdir(), "openbot-workflow-false-failure-"));
const userData = join(root, "user-data");
const home = join(root, "home");
const fakeCodex = join(root, "codex");
const fakeLog = join(root, "codex.jsonl");

process.env.HOME = home;
process.env.CODEX_HOME = join(home, ".codex");
process.env.OPENBOT_CODEX_PATH = fakeCodex;
mkdirSync(home, { recursive: true });

const { AgentService } = await import("../src/backend/agent-service");
const { AgentStore } = await import("../src/backend/agent-store");
const { runCauseEffect } = await import("../src/backend/effect-boundary");
const { MailboxStore } = await import("../src/backend/mailbox-store");
const { OpenBotDatabase } = await import("../src/backend/openbot-database");
const { WorkflowGitHubStore } = await import("../src/backend/workflows/workflow-github-store");
const { WorkflowRunStore } = await import("../src/backend/workflows/workflow-run-store");
const { WorkflowStore } = await import("../src/backend/workflows/workflow-store");
const { workflowScheduleDueAt } = await import("../src/backend/workflows/workflow-triggers");
const { createWorkflows } = await import("../src/backend/workflows/workflows");

const ANSWER = "Done.";
const LIMIT_MARK = "REACH-USAGE-LIMIT";
const READ_MARK = "READ-TOOL";
const LIMITED_MODEL = "gpt-6.3-astra";

const FAKE_CODEX = `#!/usr/bin/env node
const { appendFileSync } = require("node:fs");
if (process.argv.includes("--version")) {
  process.stdout.write("codex-cli 0.160.1\\n");
  process.exit(0);
}
const LOG = ${JSON.stringify(fakeLog)};
const config = { config: { mcp_servers: {} }, layers: [{ name: { type: "user", file: "/fake/.codex/config.toml", profile: null }, version: "1", config: { mcp_servers: {} } }] };
let buffer = "";
let threads = 0;
let turns = 0;
const waiting = new Map();
process.stdout.on("error", (error) => {
  if (error.code === "EPIPE") process.exit(0);
  throw error;
});
const log = (entry) => appendFileSync(LOG, JSON.stringify(entry) + "\\n");
const write = (message) => process.stdout.write(JSON.stringify(message) + "\\n");
const finish = (threadId, turnId, text) => {
  const item = { type: "agentMessage", id: "message-" + turnId, text, phase: "final_answer" };
  write({ method: "item/completed", params: { threadId, turnId, item } });
  write({ method: "turn/completed", params: { threadId, turn: { id: turnId, status: "completed" } } });
};
const readTool = (threadId, turnId, tool, args) => {
  const id = "read-" + turnId;
  waiting.set(id, { threadId, turnId });
  write({ id, method: "item/tool/call", params: { threadId, turnId, callId: id, namespace: "openbot", tool: "tool_call", arguments: { name: "openbot." + tool, arguments: args } } });
};
const reachLimit = (threadId, turnId) => {
  const error = { message: "You've hit your usage limit. Try again later.", codexErrorInfo: "usageLimitExceeded", additionalDetails: null };
  write({ method: "error", params: { threadId, turnId, error, willRetry: false } });
  write({ method: "turn/completed", params: { threadId, turn: { id: turnId, status: "failed", error } } });
};
const answer = (message) => {
  const params = message.params || {};
  switch (message.method) {
    case "initialize": return write({ id: message.id, result: {} });
    case "account/read": return write({ id: message.id, result: { account: { type: "chatgpt", email: "codex@example.com" } } });
    case "account/rateLimits/read": return write({ id: message.id, result: { rateLimits: { limitId: "codex", primary: null, secondary: null }, rateLimitsByLimitId: null } });
    case "model/list": return write({ id: message.id, result: { data: [{ model: "gpt-6-luna", displayName: "GPT-6 Luna" }, { model: ${JSON.stringify(LIMITED_MODEL)}, displayName: "GPT-6.3 Astra" }] } });
    case "plugin/list": return write({ id: message.id, result: { marketplaces: [] } });
    case "config/read": return write({ id: message.id, result: config });
    case "config/batchWrite": return write({ id: message.id, result: {} });
    case "thread/start": return write({ id: message.id, result: { thread: { id: "thread-" + (++threads), turns: [] } } });
    case "thread/resume": return write({ id: message.id, result: { thread: { id: params.threadId, turns: [] } } });
    case "thread/name/set":
    case "thread/archive": return write({ id: message.id, result: {} });
    case "thread/unsubscribe": return write({ id: message.id, result: { status: "Unsubscribed" } });
    case "thread/turns/list":
    case "thread/items/list": return write({ id: message.id, result: { data: [], nextCursor: null } });
    case "thread/read": return write({ id: message.id, result: { thread: { id: params.threadId, turns: [] } } });
    case "turn/start": {
      const turnId = "turn-" + (++turns);
      const text = (params.input || []).map((item) => item.text || "").join("\\n");
      write({ id: message.id, result: { turn: { id: turnId, status: "inProgress", items: [] } } });
      write({ method: "turn/started", params: { threadId: params.threadId, turn: { id: turnId } } });
      const read = [...text.matchAll(/READ-TOOL (\\S+) (\\{.*?\\})/g)].at(-1);
      if (read) return readTool(params.threadId, turnId, read[1], JSON.parse(read[2]));
      if (text.includes(${JSON.stringify(LIMIT_MARK)})) return reachLimit(params.threadId, turnId);
      return setTimeout(() => finish(params.threadId, turnId, "Done."), 20);
    }
    case "turn/interrupt": {
      write({ id: message.id, result: {} });
      return write({ method: "turn/completed", params: { threadId: params.threadId, turn: { id: params.turnId, status: "interrupted" } } });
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
      if (message.method && message.id !== undefined) answer(message);
      else if (!message.method && waiting.has(message.id)) {
        const turn = waiting.get(message.id);
        waiting.delete(message.id);
        log({ turnId: turn.turnId, result: message.result ?? null, error: message.error ?? null });
        finish(turn.threadId, turn.turnId, ${JSON.stringify(ANSWER)});
      }
    }
    newline = buffer.indexOf("\\n");
  }
});
`;

interface ToolLog {
  turnId: string;
  result: { success: boolean; contentItems: { type: string; text: string }[] } | null;
  error: unknown;
}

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

const report: {
  checks: { name: string; passed: boolean }[];
  passed: boolean;
  error?: string;
} = { checks: [], passed: false };

function pass(name: string, condition: boolean, detail?: string) {
  report.checks.push({ name, passed: condition });
  assert.ok(condition, detail ? `${name}: ${detail}` : name);
}

async function waitFor<T>(label: string, read: () => Promise<T | null | undefined | false>, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    const value = await read();
    if (value) return value;
    if (Date.now() > deadline) throw new Error(`Timed out waiting for ${label}.`);
    await new Promise((done) => setTimeout(done, 25));
  }
}

function toolLogs(): ToolLog[] {
  let text = "";
  try {
    text = readFileSync(fakeLog, "utf8");
  } catch {
    return [];
  }
  return completeLines(text)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

await writeFile(fakeCodex, FAKE_CODEX, { mode: 0o755 });
const database = new OpenBotDatabase(userData);
const store = new AgentStore(userData, home, database);
const mailbox = new MailboxStore(userData, store.sharedRoot, store.database);
let workflows: WorkflowsHandle | null = null;
let forcedWait: QueuedWait | null | undefined;
const agents = new AgentService({
  store,
  mailbox,
  browser,
  preferredProvider: "codex",
  offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "codex"),
  timezone: () => "UTC",
  approvalAutomation: {
    autoApproves: () => true,
    set: () => Effect.succeed({ defaultAutoApprove: true, autoApproveOverrides: {} }),
  },
  workflowTools: () => {
    assert.ok(workflows, "The workflow service is not ready.");
    return workflows;
  },
});

try {
  await runCauseEffect(agents.initialize());
  workflows = await Effect.runPromise(
    createWorkflows({
      store: new WorkflowStore({ database, nextDueAt: workflowScheduleDueAt(() => "UTC") }),
      runs: new WorkflowRunStore({ database }),
      github: new WorkflowGitHubStore({ database }),
      githubApp: () => null,
      delivery: (deliveryId) => {
        const found = mailbox.getDelivery(deliveryId)?.delivery;
        return found ? { status: found.status, turnId: found.turnId, error: found.error } : null;
      },
      queuedWait: (deliveryId) => (forcedWait === undefined ? agents.queuedWait(deliveryId) : forcedWait),
      turnAnswer: (agentId, turnId) =>
        latestTurnAnswer(store.database.readTurnAssistantMessages(agentId, turnId), turnId)?.text ?? null,
      sendHandoff: (input) => agents.enqueueRoutineHandoff(input),
      stopDelivery: () => Effect.void,
      generateText: () => Effect.fail({ message: "No model step runs in this test." }),
      notify: () => {},
      connectionOn: () => false,
      post: () => Effect.die(new Error("No output step runs in this test.")),
      changed: () => {},
      rearm: () => {},
      timezone: () => "UTC",
    }),
  );
  const agent = await runCauseEffect(
    agents.createAgent({
      name: "Selector",
      description: "Selector picks posts.",
      avatarSeed: "selector",
      avatarHue: null,
      initialMessage: "Hello.",
    }),
  );
  await waitFor("the first chat turn to end", async () =>
    agents
      .listQueue(agent.id)
      .deliveries.every((delivery) => !["queued", "starting", "running"].includes(delivery.status)),
  );

  const limited = await runCauseEffect(
    agents.createAgent({
      name: "Limited",
      description: "Limited reaches its usage limit.",
      avatarSeed: "limited",
      avatarHue: null,
      initialMessage: "Hello.",
    }),
  );
  await waitFor("the first chat turn of the second agent to end", async () =>
    agents
      .listQueue(limited.id)
      .deliveries.every((delivery) => !["queued", "starting", "running"].includes(delivery.status)),
  );
  await runCauseEffect(agents.updateAgent({ agentId: agent.id, provider: "codex", model: "gpt-6-luna" }));
  await runCauseEffect(agents.updateAgent({ agentId: limited.id, provider: "codex", model: LIMITED_MODEL }));
  const held = await runCauseEffect(workflows.create({ title: "Held step" }));
  const heldGraph = await runCauseEffect(
    workflows.saveGraph({
      workflowId: held.summary.id,
      baseRevision: held.revision,
      graph: {
        nodes: [
          {
            id: "select",
            kind: "agent",
            at: { x: 0, y: 0 },
            fields: { agentId: limited.id, task: LIMIT_MARK },
          },
        ],
        edges: [],
        strokes: [],
      },
    }),
  );
  assert.ok(heldGraph.ok);
  const { run: heldRun } = await runCauseEffect(
    workflows.startRun({ workflowId: held.summary.id, requestId: crypto.randomUUID() }),
  );
  await waitFor("the limit to hold the workflow delivery", async () =>
    agents
      .listQueue(limited.id)
      .deliveries.some((delivery) => agents.queuedWait(delivery.id)?.reason === "usage-limit"),
  );
  await runCauseEffect(agents.startTask({ agentId: limited.id, text: "Wait for the usage limit." }));
  await waitFor("the limit to hold a separate thread", async () =>
    agents.listTasks(limited.id).tasks.some((task) => task.hold === "usage-limit"),
  );
  await waitFor("all provider deliveries to settle", async () => !mailbox.unresolvedAgentIds().has(limited.id));
  const readTool = async (tool: string, args: Record<string, string>) => {
    const before = toolLogs().length;
    await runCauseEffect(
      agents.sendMessage({ agentId: agent.id, text: `${READ_MARK} ${tool} ${JSON.stringify(args)}` }),
    );
    const entry = await waitFor(`the answer of ${tool}`, async () => toolLogs()[before]);
    return JSON.parse(entry.result?.contentItems[0]?.text ?? "null");
  };
  const { agents: rows } = await readTool("list_agents", {});
  const row = rows.find(({ id }: { id: string }) => id === limited.id);
  pass(
    "An agent with a waiting workflow and separate thread reports both queue counts and the reason (#41972)",
    row?.status === "queued" &&
      row.queuedMessages === 1 &&
      row.queuedThreadMessages === 1 &&
      row.queuedBecause === "usage-limit",
    JSON.stringify(row),
  );
  const { steps: heldSteps } = await readTool("read_workflow_runs", {
    workflowId: held.summary.id,
    runId: heldRun.id,
  });
  pass(
    "The queued step gives the same reason and tells the agent not to run it again (#41972)",
    heldSteps[0]?.status === "running" &&
      heldSteps[0].waitsInAgentQueue === true &&
      heldSteps[0].queuedBecause === "usage-limit" &&
      heldSteps[0].note.includes("do not run it again"),
    JSON.stringify(heldSteps),
  );
  const { agents: freeRows } = await readTool("list_agents", {});
  const freeRow = freeRows.find(({ id }: { id: string }) => id === agent.id);
  pass(
    "An agent with no waiting thread message has no thread count",
    freeRow !== undefined && !("queuedThreadMessages" in freeRow) && !("queuedBecause" in freeRow),
    JSON.stringify(freeRow),
  );

  forcedWait = null;
  const unknown = await readTool("read_workflow_runs", { workflowId: held.summary.id, runId: heldRun.id });
  pass(
    "An unknown queue hold does not invent a reason",
    !("queuedBecause" in unknown.steps[0]) && unknown.steps[0].note.includes("do not run it again"),
  );
  forcedWait = { reason: "sign-in", endsAt: null };
  const signIn = await readTool("read_workflow_runs", { workflowId: held.summary.id, runId: heldRun.id });
  pass(
    "A sign-in hold asks the user to sign in",
    signIn.steps[0].queuedBecause === "sign-in" && signIn.steps[0].note.includes("Tell the user to sign in"),
  );
  forcedWait = { reason: "usage-limit", endsAt: 1_800_000_000_000 };
  const timed = await readTool("read_workflow_runs", { workflowId: held.summary.id });
  const timedStep = timed.runs.find(({ runId }: { runId: string }) => runId === heldRun.id)?.steps[0];
  pass(
    "The run page preserves the known reset time",
    timedStep?.limitResetsAt === new Date(forcedWait.endsAt ?? 0).toISOString(),
  );
  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  if (workflows) await Effect.runPromise(workflows.close()).catch(() => {});
  await runCauseEffect(agents.stop()).catch(() => {});
  database.close();
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${report.passed ? "PASS" : "FAIL"} ${join(OUT, "report.json")}\n`);
  if (report.error) process.stdout.write(`${report.error}\n`);
}
