import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { AgentEvent } from "@openbot/contracts/ipc";
import { type DynamicRecord, isDynamicRecord } from "@openbot/contracts/runtime-values";
import { Effect } from "effect";
import { ConversationRuntime } from "../src/backend/agent/conversation-runtime";
import type { OpenBotToolResponse } from "../src/backend/agent/routine-tools";
import { AgentStore } from "../src/backend/agent-store";
import { AgentTasks, type ShownTaskReport } from "../src/backend/agent-tasks/agent-tasks";
import { TaskReportRetries } from "../src/backend/agent-tasks/task-report-retries";
import { AgentThreadStore } from "../src/backend/agent-threads/agent-thread-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import {
  MailboxStore,
  SHOWN_TASK_REPORT_KEY_PREFIX,
  SKIPPABLE_TASK_REPORT_KEY_PREFIX,
} from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { StoredStateFailure } from "../src/backend/stored-state-effects";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, ".boco-build", "task-follow-up-report-e2e");

interface Step {
  name: string;
  passed: boolean;
  detail?: unknown;
  error?: string;
}

const report: { passed: boolean; steps: Step[] } = { passed: false, steps: [] };

async function step<T>(name: string, run: () => Promise<T>): Promise<T> {
  process.stdout.write(`- ${name}\n`);
  try {
    const value = await run();
    report.steps.push({ name, passed: true, detail: value });
    return value;
  } catch (error) {
    report.steps.push({ name, passed: false, error: error instanceof Error ? error.message : String(error) });
    throw error;
  }
}

function toolValue(response: OpenBotToolResponse | null): DynamicRecord {
  assert.ok(response?.success, "The task tool succeeds.");
  const item = response.contentItems[0];
  assert.ok(item && item.type === "inputText", "The tool answers with text.");
  const value = JSON.parse(item.text);
  assert.ok(isDynamicRecord(value), "The tool answers with a JSON object.");
  return value;
}

const root = await mkdtemp(join(tmpdir(), "boco-task-follow-up-report-"));
const database = new OpenBotDatabase(join(root, "state"));
const store = new AgentStore(join(root, "state"), join(root, "home"), database);
const mailbox = new MailboxStore(join(root, "state"), store.sharedRoot, database);
const conversation = new ConversationRuntime(
  store,
  () => {},
  () => store.list(),
);
const threads = new AgentThreadStore(database);
const answers = new Map<string, string>();
const shown: ShownTaskReport[] = [];
const reportWork: Promise<void>[] = [];
const retryErrors: string[] = [];
const makeRetries = (): TaskReportRetries =>
  new TaskReportRetries({
    database,
    arm: () => {},
    excludedAgents: () => new Set(),
    emitError: (code) => {
      retryErrors.push(code);
    },
    deliver: (report) => tasks.retryReport(report),
  });
const retries = makeRetries();
const tasks = new AgentTasks({
  reports: retries,
  store: threads,
  mailbox,
  conversation,
  hooks: {
    emit: (_event: AgentEvent) => {},
    agent: (agentId) => store.list().find((agent) => agent.id === agentId),
    defaultTaskLimit: () => 4,
    hold: () => null,
    queued: () => {},
    messagedTask: () => {},
    reportShown: (shownReport) =>
      Effect.sync(() => {
        shown.push(shownReport);
      }),
    turnActive: () => false,
    backgroundWork: () => false,
    waitsForUser: () => false,
    archived: () => Effect.void,
    turnAnswer: (_agentId, _threadId, turnId) => answers.get(turnId) ?? null,
    closeTask: () => Effect.void,
    fork: (work) => {
      reportWork.push(Effect.runPromise(work));
    },
  },
});

let call = 0;

async function callTaskTool(
  agentId: string,
  threadId: string,
  tool: string,
  input: DynamicRecord,
  requesterIds: readonly string[] = [],
  laneTaskId: string | null = null,
) {
  call += 1;
  return toolValue(
    await runCauseEffect(
      tasks.handleTool(
        {
          threadId,
          turnId: `main-turn-${call}`,
          callId: `call-${call}`,
          namespace: "openbot",
          tool,
          arguments: input,
        },
        { agentId, inExecutionThread: false, laneTaskId, requesterIds: [...requesterIds] },
      ),
    ),
  );
}

async function runTurn(deliveryId: string, turnId: string): Promise<void> {
  await runCauseEffect(mailbox.markStarting(deliveryId));
  await runCauseEffect(mailbox.markRunning(deliveryId, turnId));
}

async function endTurn(agentId: string, threadId: string, turnId: string, status: string): Promise<boolean> {
  const before = reportWork.length;
  conversation.ensureSnapshot(agentId, threadId).messages.push({
    id: `answer-${turnId}`,
    turnId,
    author: "assistant",
    source: "assistant",
    text: answers.get(turnId) ?? "",
    createdAt: new Date().toISOString(),
    status: "completed",
    itemType: "final_answer",
  });
  tasks.event({ type: "turn-completed", agentId, threadId, turnId, status, origin: "agent" });
  const started = reportWork.slice(before);
  await Promise.all(started);
  return started.length > 0;
}

function reportFor(turnId: string): { shown: string | null; queued: boolean } {
  return {
    shown: shown.find((entry) => entry.turnId === turnId)?.text ?? null,
    queued:
      mailbox.deliveryForKey(`${SHOWN_TASK_REPORT_KEY_PREFIX}${turnId}`) !== null ||
      mailbox.deliveryForKey(`${SKIPPABLE_TASK_REPORT_KEY_PREFIX}${turnId}`) !== null ||
      mailbox.deliveryForKey(`task-report:${turnId}`) !== null,
  };
}

try {
  await runCauseEffect(store.initialize());
  await runCauseEffect(mailbox.initialize());
  const agent = await runCauseEffect(
    store.createAgent({ name: "Lead", description: "Starts tasks", avatarSeed: "task-follow-up", avatarHue: null }),
  );
  const mainThread = store.ensureThreadIdNow(agent.id);

  const started = await step("The agent starts a task, and the task turn runs", async () => {
    const value = await callTaskTool(agent.id, mainThread, "start_task", {
      title: "Check the build",
      brief: "Check the build and report the result.",
    });
    const taskId = String(value.taskId);
    const task = threads.task(taskId);
    assert.ok(task, "The task is stored.");
    const brief = mailbox.queuedTaskMessages(agent.id, taskId)[0];
    assert.ok(brief, "The brief waits for the task.");
    await runTurn(brief.deliveryId, "task-turn-1");
    return { taskId, threadId: task.threadId, briefId: brief.deliveryId };
  });

  const followUp = await step("A follow-up from the agent waits while the task turn runs", async () => {
    await callTaskTool(agent.id, mainThread, "message_task", {
      taskId: started.taskId,
      text: "Also check the release notes.",
    });
    const queued = mailbox.queuedTaskMessages(agent.id, started.taskId);
    assert.equal(queued.length, 1, "The follow-up is the one queued task message.");
    const first = queued[0];
    assert.ok(first);
    return { deliveryId: first.deliveryId };
  });

  await step("The first answer comes back to the main chat while the follow-up waits", async () => {
    answers.set("task-turn-1", "FIRST ANSWER: the build passed.");
    await runCauseEffect(mailbox.markTerminal(started.briefId, "completed"));
    const reported = await endTurn(agent.id, started.threadId, "task-turn-1", "completed");
    const result = reportFor("task-turn-1");
    assert.equal(reported, true, "The first task turn reports.");
    assert.equal(result.shown, "FIRST ANSWER: the build passed.", "The main chat shows the first answer.");
    assert.equal(result.queued, true, "The report also wakes the agent.");
    const stillRunning = tasks.taskReport(started.taskId, "")?.stillRunning.map((entry) => entry.taskId);
    assert.deepEqual(stillRunning, [started.taskId], "The report says that the task still has the follow-up.");
    return { ...result, stillRunning };
  });

  await step("A follow-up turn that goes back to the queue sends no report", async () => {
    await runTurn(followUp.deliveryId, "task-turn-2");
    answers.set("task-turn-2", "PARTIAL");
    await runCauseEffect(mailbox.requeueRefused(followUp.deliveryId));
    const reported = await endTurn(agent.id, started.threadId, "task-turn-2", "interrupted");
    const result = reportFor("task-turn-2");
    assert.equal(reported, false, "The requeued attempt does not report.");
    assert.deepEqual(result, { shown: null, queued: false });
    return result;
  });

  await step("The answer to the follow-up also comes back", async () => {
    await runTurn(followUp.deliveryId, "task-turn-3");
    answers.set("task-turn-3", "SECOND ANSWER: the release notes are ready.");
    await runCauseEffect(mailbox.markTerminal(followUp.deliveryId, "completed"));
    const reported = await endTurn(agent.id, started.threadId, "task-turn-3", "completed");
    const result = reportFor("task-turn-3");
    assert.equal(reported, true, "The follow-up turn reports.");
    assert.equal(result.shown, "SECOND ANSWER: the release notes are ready.");
    assert.equal(result.queued, true, "The follow-up report also wakes the agent.");
    assert.deepEqual(
      shown.map((entry) => entry.text),
      ["FIRST ANSWER: the build passed.", "SECOND ANSWER: the release notes are ready."],
      "The main chat shows both answers in order.",
    );
    const stillRunning = tasks.taskReport(started.taskId, "")?.stillRunning.map((entry) => entry.taskId);
    assert.deepEqual(stillRunning, [], "The last report does not list the finished task.");
    return { ...result, stillRunning };
  });

  const notedTexts = () =>
    tasks
      .shownReports(agent.id, conversation.ensureSnapshot(agent.id, mainThread).messages, new Set())
      .map((entry) => entry.text);

  await step("Only the answer of a cancelled report goes to the agent in the note", async () => {
    const waiting = notedTexts();
    assert.deepEqual(waiting, [], "A queued report gives the agent the answer itself.");
    const first = mailbox.deliveryForKey(`${SHOWN_TASK_REPORT_KEY_PREFIX}task-turn-1`);
    assert.ok(first);
    mailbox.cancelNow(agent.id, first.delivery.id);
    const cancelled = notedTexts();
    assert.deepEqual(cancelled, ["FIRST ANSWER: the build passed."]);
    return { waiting, cancelled };
  });

  await step("The note keeps the answer of a report that failed before the agent got it", async () => {
    const second = mailbox.deliveryForKey(`${SHOWN_TASK_REPORT_KEY_PREFIX}task-turn-3`);
    assert.ok(second);
    await runCauseEffect(mailbox.markStarting(second.delivery.id));
    assert.deepEqual(notedTexts(), ["FIRST ANSWER: the build passed."]);
    await runCauseEffect(mailbox.markTerminal(second.delivery.id, "failed"));
    const row = mailbox.getDelivery(second.delivery.id)?.delivery;
    assert.ok(row);
    conversation.ensureSnapshot(agent.id, mainThread).messages.push({
      id: row.id,
      author: "agent",
      text: row.text,
      createdAt: new Date().toISOString(),
      status: "failed",
      delivery: { ...row },
    });
    const noted = notedTexts();
    assert.deepEqual(noted, ["FIRST ANSWER: the build passed.", "SECOND ANSWER: the release notes are ready."]);
    return { status: row.status, turnId: row.turnId, noted };
  });

  await step("A shown answer for a member's request keeps the member and can end quietly", async () => {
    const value = await callTaskTool(
      agent.id,
      mainThread,
      "start_task",
      { title: "Member task", brief: "Do the member task." },
      ["member-1"],
    );
    const taskId = String(value.taskId);
    const task = threads.task(taskId);
    const brief = mailbox.queuedTaskMessages(agent.id, taskId)[0];
    assert.ok(task && brief);
    await runTurn(brief.deliveryId, "member-turn");
    answers.set("member-turn", "MEMBER ANSWER");
    await runCauseEffect(mailbox.markTerminal(brief.deliveryId, "completed"));
    await endTurn(agent.id, task.threadId, "member-turn", "completed");
    const queued = mailbox.deliveryForKey(`${SHOWN_TASK_REPORT_KEY_PREFIX}member-turn`);
    assert.ok(queued, "The report waits for the agent.");
    const result = {
      requesters: mailbox.requesterIds(queued.delivery.messageId),
      skippable: mailbox.isSkippableTaskReport(queued.delivery.id),
    };
    assert.deepEqual(result, { requesters: ["member-1"], skippable: true });
    return result;
  });

  await step("Task work stays scoped to its owner, lane and request turn", async () => {
    const lane = "fixture-parent-task";
    const value = await callTaskTool(
      agent.id,
      mainThread,
      "start_task",
      {
        title: "Scoped work",
        brief: "Check this task only.",
      },
      [],
      lane,
    );
    const taskId = String(value.taskId);
    const task = threads.task(taskId);
    assert.ok(task);
    const turnId = `main-turn-${call}`;
    assert.equal(tasks.briefedTaskWorks(agent.id, lane, new Set([turnId])), true);
    assert.equal(tasks.briefedTaskWorks(agent.id, null, null), false);
    assert.equal(tasks.briefedTaskWorks("another-agent", lane, null), false);
    assert.equal(tasks.briefedTaskWorks(agent.id, lane, new Set(["another-turn"])), false);
    await callTaskTool(agent.id, mainThread, "message_task", { taskId, text: "Continue from the main chat." });
    assert.equal(tasks.briefedTaskWorks(agent.id, lane, null), false);
    assert.equal(tasks.briefedTaskWorks(agent.id, null, new Set([`main-turn-${call}`])), true);
    const queued = mailbox.queuedTaskMessages(agent.id, taskId);
    for (const [index, delivery] of queued.entries()) {
      const id = `scoped-task-turn-${index}`;
      await runTurn(delivery.deliveryId, id);
      answers.set(id, "Scoped work complete.");
      await runCauseEffect(mailbox.markTerminal(delivery.deliveryId, "completed"));
      await endTurn(agent.id, task.threadId, id, "completed");
    }
    assert.equal(tasks.briefedTaskWorks(agent.id, null, null), false);
    return { ownerScoped: true, laneScoped: true, turnScoped: true, rebriefed: true, completed: true };
  });

  for (const failureAt of ["chat", "queue", "restart"] as const) {
    await step(`A busy ${failureAt} report is retried without a duplicate answer`, async () => {
      const value = await callTaskTool(agent.id, mainThread, "start_task", {
        title: `Busy ${failureAt}`,
        brief: "Report the result.",
      });
      const taskId = String(value.taskId);
      const task = threads.task(taskId);
      const brief = mailbox.queuedTaskMessages(agent.id, taskId)[0];
      assert.ok(task && brief);
      const turnId = `busy-report-${failureAt}`;
      answers.set(turnId, `Complete answer ${failureAt}.`);
      await runTurn(brief.deliveryId, turnId);
      await runCauseEffect(mailbox.markTerminal(brief.deliveryId, "completed"));
      let failures = 0;
      const busy = () => Object.assign(new Error("database is locked"), { code: "ERR_SQLITE_ERROR", errcode: 5 });
      const persist = database.persistConversationChanges.bind(database);
      const enqueue = mailbox.enqueue;
      database.persistConversationChanges = (input) => {
        if (failureAt === "chat" && failures < 2 && input.eventType === "conversation.task-report-shown") {
          failures += 1;
          throw busy();
        }
        return persist(input);
      };
      mailbox.enqueue = (input) => {
        if (failureAt !== "chat" && failures < 2 && input.idempotencyKey?.endsWith(turnId)) {
          failures += 1;
          return Effect.fail(new StoredStateFailure({ cause: busy() }));
        }
        return enqueue(input);
      };
      try {
        await endTurn(agent.id, task.threadId, turnId, "completed");
        assert.equal(failures, 1);
        assert.equal(reportFor(turnId).queued, false);
        assert.notEqual(retries.nextDueAt(), null);
        if (failureAt === "chat")
          assert.equal(
            conversation
              .ensureSnapshot(agent.id, mainThread)
              .messages.some((message) => message.text === answers.get(turnId)),
            false,
          );
        const active = failureAt === "restart" ? makeRetries() : retries;
        if (failureAt === "restart") active.restore();
        await runCauseEffect(active.processDue(new Date(Date.now() + 65_000), () => false));
        assert.equal(failures, 1);
        await runCauseEffect(active.processDue(new Date(Date.now() + 65_000), () => true));
        assert.equal(failures, 2);
        assert.equal(reportFor(turnId).queued, false);
        await runCauseEffect(active.processDue(new Date(Date.now() + 65_000), () => true));
        assert.deepEqual(reportFor(turnId), { shown: answers.get(turnId), queued: true });
        assert.equal(shown.filter((entry) => entry.turnId === turnId).length, 1);
        assert.equal(active.nextDueAt(), null);
        assert.equal(retryErrors.length, 0);
        const waiting = database.connection
          .prepare("SELECT COUNT(*) AS n FROM orchestration_command_receipts WHERE command_id LIKE 'task:report-due:%'")
          .get();
        assert.equal(waiting?.n, 0);
        return { failures, deliveredOnce: true, restored: failureAt === "restart" };
      } finally {
        database.persistConversationChanges = persist;
        mailbox.enqueue = enqueue;
      }
    });
  }

  report.passed = true;
} finally {
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  database.close();
  await rm(root, { recursive: true, force: true });
}

process.stdout.write(`Task follow-up report E2E ${report.passed ? "passed" : "failed"}: ${join(OUT, "report.json")}\n`);
