import { setSystemTime } from "bun:test";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { type AgentEvent, isTurnFailureNotice, type Routine, type UpdateRoutineInput } from "@openbot/contracts/ipc";
import { sourceText } from "@openbot/i18n/source";
import { Deferred, Effect, Fiber } from "effect";
import { ConversationRuntime } from "../src/backend/agent/conversation-runtime";
import { RoutineScheduler } from "../src/backend/agent/routine-scheduler";
import { AgentRoutineStore } from "../src/backend/agent-routine-store";
import { AgentStore } from "../src/backend/agent-store";
import { AgentWaitStore } from "../src/backend/agent-waits/agent-wait-store";
import { AgentWaits } from "../src/backend/agent-waits/agent-waits";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { RoutineTimer } from "../src/backend/routine-timer";
import { parseCreateRoutine, parseUpdateRoutine } from "../src/main/ipc/agent-inputs";

const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, ".boco-build", "routine-pause-resume-e2e");
const STEP_DEADLINE_MS = 15_000;
const DAY = "2031-03-03";
const at = (time: string) => new Date(`${DAY}T${time}:00.000Z`);

interface Fixture {
  database: OpenBotDatabase;
  store: AgentStore;
  conversation: ConversationRuntime;
  notices(): string[];
  mailbox: MailboxStore;
  scheduler: RoutineScheduler;
  runs: AgentRoutineStore;
  agentId: string;
  events: AgentEvent[];
  errors: string[];
  close(): void;
}

async function openFixture(root: string, checkScriptSkips = () => Effect.succeed(false)): Promise<Fixture> {
  const database = new OpenBotDatabase(join(root, "state"));
  const store = new AgentStore(join(root, "state"), join(root, "home"), database);
  const mailbox = new MailboxStore(join(root, "state"), store.sharedRoot, database);
  let conversation: ConversationRuntime | undefined;
  try {
    await runCauseEffect(store.initialize());
    await runCauseEffect(mailbox.initialize());
    const agent =
      store.list()[0] ??
      (await runCauseEffect(
        store.createAgent({
          name: "Pause fixture",
          description: "Synthetic pause fixture",
          avatarSeed: "routine-pause",
          avatarHue: null,
        }),
      ));
    const events: AgentEvent[] = [];
    const errors: string[] = [];
    conversation = new ConversationRuntime(
      store,
      () => {},
      () => store.list(),
    );
    const runtime = conversation;
    const timer = new RoutineTimer(
      () => [],
      () => false,
      (code) => errors.push(code),
    );
    const waits = new AgentWaits({
      store: new AgentWaitStore({ database }),
      mailbox,
      hooks: {
        emit: () => {},
        ownsRoutine: () => true,
        hasRoutine: () => true,
        requireKnownAgent: () => {},
        wokenWaitClosed: () => null,
        isSideThread: () => false,
      },
    });
    const scheduler = new RoutineScheduler({
      store,
      mailbox,
      conversation: runtime,
      timer,
      waits,
      timezone: () => "UTC",
      hooks: {
        emit: (event) => events.push(event),
        emitError: (code) => errors.push(code),
        redactMcp: (text) => text.replace("test-private-value", "[redacted]"),
        emitQueue: () => {},
        scheduleDrain: () => {},
        interrupt: () => Effect.void,
        awaitDrain: () => undefined,
        syncMailboxMessages: () => {},
        listAgents: () => store.list(),
        excludedAgents: () => new Set(),
        isRunning: () => false,
        usageLimited: () => false,
        routineThread: () => null,
        waitThread: () => null,
        queueHold: () => null,
        routineDeleted: () => Effect.void,
        checkScriptSkips,
        forkRun: (run) => {
          Effect.runFork(run);
        },
      },
    });
    return {
      database,
      store,
      conversation: runtime,
      notices: () =>
        database
          .readConversation(agent.id, store.get(agent.id)?.threadId ?? null)
          .messages.filter(isTurnFailureNotice)
          .map((message) => message.text),
      mailbox,
      scheduler,
      runs: new AgentRoutineStore(database),
      agentId: agent.id,
      events,
      errors,
      close() {
        timer.dispose();
        runtime.dispose();
        database.close();
      },
    };
  } catch (error) {
    conversation?.dispose();
    database.close();
    throw error;
  }
}

interface Step {
  name: string;
  passed: boolean;
  detail?: unknown;
  error?: string;
}

const report: { passed: boolean; steps: Step[] } = { passed: false, steps: [] };

async function step<T>(name: string, run: () => Promise<T>): Promise<T> {
  process.stdout.write(`- ${name}\n`);
  let deadline: ReturnType<typeof setTimeout> | undefined;
  try {
    const value = await Promise.race([
      run(),
      new Promise<never>((_, reject) => {
        deadline = setTimeout(() => reject(new Error(`No result within ${STEP_DEADLINE_MS} ms.`)), STEP_DEADLINE_MS);
      }),
    ]);
    report.steps.push({ name, passed: true, detail: value });
    return value;
  } catch (error) {
    report.steps.push({ name, passed: false, error: error instanceof Error ? error.message : String(error) });
    throw error;
  } finally {
    clearTimeout(deadline);
  }
}

const root = await mkdtemp(join(tmpdir(), "openbot-routine-pause-"));
let fixture: Fixture | undefined;

function current(): Fixture {
  assert.ok(fixture, "The fixture is open.");
  return fixture;
}

function routine(id: string): Routine {
  const found = current()
    .scheduler.list(current().agentId)
    .find((row) => row.id === id);
  assert.ok(found, "The routine exists.");
  return found;
}

function deliveries(id: string): number {
  return current()
    .mailbox.conversationMessages(current().agentId)
    .filter((message) => message.routine?.routineId === id).length;
}

function runs(id: string): Array<{ scheduledFor: string }> {
  return current().runs.listRuns(current().agentId, id, 50, true);
}

function update(fields: Omit<UpdateRoutineInput, "agentId">): Routine {
  return current().scheduler.update(parseUpdateRoutine({ agentId: current().agentId, ...fields }), {
    recordConversationEvent: false,
  });
}

async function cancelQueued(): Promise<void> {
  const { mailbox, agentId } = current();
  for (const deliveryId of mailbox.queuedDeliveryIds(agentId))
    await runCauseEffect(mailbox.cancel(agentId, deliveryId));
}

async function pass(now: Date): Promise<void> {
  await runCauseEffect(current().scheduler.processDue(now));
}

async function settleScheduledFailure(id: string): Promise<void> {
  const { agentId, mailbox, scheduler } = current();
  const next = new Date(routine(id).trigger.nextRunAt);
  setSystemTime(next);
  await pass(next);
  const run = current().runs.listRuns(agentId, id, 1)[0];
  assert.ok(run?.deliveryId && run.status === "queued");
  await runCauseEffect(mailbox.markStarting(run.deliveryId));
  await runCauseEffect(mailbox.markRunning(run.deliveryId, `turn-${run.id}`));
  await runCauseEffect(mailbox.markTerminal(run.deliveryId, "failed", "Provider error."));
  const delivery = mailbox.getDelivery(run.deliveryId)?.delivery;
  assert.ok(delivery);
  assert.equal(scheduler.reconcileDeliveries(agentId, [delivery]), true);
  assert.equal(routine(id).active, true);
}

try {
  let cronId = "";

  await step("Create a recurring routine that queues work when it is due", async () => {
    setSystemTime(at("10:01"));
    fixture = await openFixture(root);
    const created = current().scheduler.create(
      parseCreateRoutine({
        agentId: current().agentId,
        name: "Quarter-hour report",
        instruction: "Write the quarter-hour report.",
        active: true,
        timezone: "UTC",
        schedule: { kind: "custom", expression: "*/15 * * * *" },
        missedPolicy: "run-once",
      }),
      { recordConversationEvent: false },
    );
    cronId = created.id;
    assert.equal(created.trigger.nextRunAt, at("10:15").toISOString());
    await pass(at("10:15"));
    assert.equal(deliveries(cronId), 1);
    assert.equal(runs(cronId).length, 1);
    assert.equal(routine(cronId).trigger.nextRunAt, at("10:30").toISOString());
    await cancelQueued();
    return { nextRunAt: routine(cronId).trigger.nextRunAt, deliveries: deliveries(cronId) };
  });

  await step("The decoder refuses a pause that is not a boolean", async () => {
    assert.throws(
      () => parseUpdateRoutine({ agentId: current().agentId, routineId: cronId, active: "false" }),
      /active must be a boolean/,
    );
    assert.equal(routine(cronId).active, true);
    return { active: routine(cronId).active };
  });

  await step("Pause stops due occurrences", async () => {
    setSystemTime(at("10:16"));
    const before = current().events.length;
    const paused = update({ routineId: cronId, active: false });
    assert.equal(paused.active, false);
    assert.ok(
      current()
        .events.slice(before)
        .some((event) => event.type === "routines-changed" && event.agentId === current().agentId),
      "Pause reports the change to the renderer.",
    );
    setSystemTime(at("11:20"));
    await pass(at("11:20"));
    assert.equal(deliveries(cronId), 1);
    assert.equal(runs(cronId).length, 1);
    assert.deepEqual(current().errors, []);
    return { active: routine(cronId).active, deliveries: deliveries(cronId), runs: runs(cronId).length };
  });

  await step("The pause survives a restart", async () => {
    current().close();
    fixture = undefined;
    fixture = await openFixture(root);
    current().scheduler.skipMissed(new Date());
    await runCauseEffect(current().scheduler.resumePendingRuns());
    await pass(at("11:20"));
    assert.equal(routine(cronId).active, false);
    assert.equal(deliveries(cronId), 1);
    assert.equal(runs(cronId).length, 1);
    return { active: routine(cronId).active, deliveries: deliveries(cronId) };
  });

  await step("Resume runs at the next occurrence and does not replay the paused time", async () => {
    const before = current().events.length;
    const resumed = update({ routineId: cronId, active: true });
    assert.equal(resumed.active, true);
    assert.equal(resumed.missedPolicy, "run-once", "The routine asks to replay one missed run.");
    assert.equal(resumed.trigger.nextRunAt, at("11:30").toISOString());
    assert.ok(
      current()
        .events.slice(before)
        .some((event) => event.type === "routines-changed"),
    );
    await pass(at("11:20"));
    assert.equal(deliveries(cronId), 1, "The paused time is not replayed.");
    assert.equal(runs(cronId).length, 1);
    setSystemTime(at("11:30"));
    await pass(at("11:30"));
    assert.equal(deliveries(cronId), 2);
    const scheduled = runs(cronId).map((run) => run.scheduledFor);
    assert.ok(scheduled.includes(at("11:30").toISOString()));
    assert.equal(routine(cronId).trigger.nextRunAt, at("11:45").toISOString());
    await cancelQueued();
    assert.deepEqual(current().errors, []);
    return { nextRunAt: routine(cronId).trigger.nextRunAt, scheduled };
  });

  await step("A paused one-time routine past its time needs a new time to resume", async () => {
    setSystemTime(at("11:31"));
    const once = current().scheduler.create(
      parseCreateRoutine({
        agentId: current().agentId,
        name: "One reminder",
        instruction: "Send the one reminder.",
        active: true,
        timezone: "UTC",
        schedule: { kind: "once", date: DAY, time: "11:40" },
      }),
      { recordConversationEvent: false },
    );
    update({ routineId: once.id, active: false });
    setSystemTime(at("12:00"));
    await pass(at("12:00"));
    assert.equal(deliveries(once.id), 0, "A paused one-time routine does not run at its time.");
    const refusal = (() => {
      try {
        update({ routineId: once.id, active: true });
      } catch (error) {
        return error instanceof Error ? error.message : String(error);
      }
      return undefined;
    })();
    assert.ok(refusal, "Resume without a new time is refused.");
    assert.equal(routine(once.id).active, false);
    const resumed = update({ routineId: once.id, active: true, schedule: { kind: "once", date: DAY, time: "12:15" } });
    assert.equal(resumed.trigger.nextRunAt, at("12:15").toISOString());
    setSystemTime(at("12:15"));
    await pass(at("12:15"));
    assert.equal(deliveries(once.id), 1);
    await pass(at("12:15"));
    assert.equal(deliveries(once.id), 1, "A second pass does not repeat the one-time run.");
    assert.equal(routine(once.id).active, false, "A one-time routine ends after its run.");
    assert.deepEqual(current().errors, []);
    return { refusal, deliveries: deliveries(once.id), activeAfterRun: routine(once.id).active };
  });

  await step("Pause cancels the runs that did not start", async () => {
    current().close();
    fixture = undefined;
    const checkStarted = Deferred.makeUnsafe<void>();
    const checkEnds = Deferred.makeUnsafe<void>();
    setSystemTime(at("20:01"));
    fixture = await openFixture(join(root, "waiting-runs"), () =>
      Deferred.succeed(checkStarted, undefined).pipe(Effect.andThen(Deferred.await(checkEnds)), Effect.as(false)),
    );
    const { agentId, conversation, database, mailbox, runs: store, scheduler } = current();
    const create = (name: string, legacyChat: boolean, checkScript?: string) =>
      scheduler.create(
        {
          ...parseCreateRoutine({
            agentId,
            name,
            instruction: `Prepare ${name}.`,
            active: true,
            runIn: legacyChat ? "chat" : "thread",
            timezone: "UTC",
            schedule: { kind: "custom", expression: "*/15 * * * *" },
          }),
          ...(checkScript ? { checkScript } : {}),
        },
        {},
      );
    const statusOf = (runId: string) => {
      const run = store.run(runId);
      const delivery = run?.deliveryId ? mailbox.getDelivery(run.deliveryId)?.delivery.status : null;
      return `${run?.status}/${delivery}`;
    };
    const queueTest = (routineId: string) => runCauseEffect(scheduler.test({ agentId, routineId }));
    const assertLiveChatIsStored = () => {
      const live = conversation.ensureSnapshot(agentId, null).messages.map((message) => message.id);
      const stored = database.readConversation(agentId, current().store.get(agentId)?.threadId ?? null).messages;
      assert.deepEqual([...live].sort(), stored.map((message) => message.id).sort(), "The open chat shows each event.");
    };
    const pauses = {
      update: (routineId: string) => {
        scheduler.update({ agentId, routineId, active: false });
      },
      save: (routineId: string) => {
        const record = scheduler.getRecord(agentId, routineId);
        assert.ok(record && record.trigger.kind === "schedule");
        const { name, instruction, timezone, trigger } = record;
        scheduler.saveRecord(agentId, routineId, { name, instruction, timezone, active: false, trigger });
      },
    };
    const outcomes: Record<string, string[]> = {};
    for (const [path, pause] of Object.entries(pauses)) {
      for (const legacyChat of [true, false]) {
        const label = `${path} ${legacyChat ? "chat" : "thread"}`;
        const { id } = create(label, legacyChat);
        const started = await queueTest(id);
        assert.ok(started.deliveryId);
        await runCauseEffect(mailbox.markStarting(started.deliveryId));
        const waiting = [await queueTest(id), await queueTest(id)];
        const wake = await runCauseEffect(
          mailbox.enqueue({
            sender: {
              kind: "routine",
              routineId: id,
              runId: waiting[0]?.id ?? "",
              routineName: label,
              scheduledFor: at("20:00").toISOString(),
            },
            recipientAgentIds: [agentId],
            text: "Continue the open wait.",
            draftIds: [],
            replyToMessageId: null,
            idempotencyKey: `wake:${id}`,
          }),
        );
        const wakeId = wake.deliveries[0]?.id;
        assert.ok(wakeId);
        scheduler.update({ agentId, routineId: id, instruction: "Prepare it again." });
        assert.deepEqual(
          waiting.map((run) => statusOf(run.id)),
          ["queued/queued", "queued/queued"],
          `${label}: an edit keeps the waiting runs`,
        );
        pause(id);
        outcomes[label] = waiting.map((run) => statusOf(run.id));
        assert.deepEqual(outcomes[label], ["cancelled/cancelled", "cancelled/cancelled"], label);
        assert.equal(mailbox.getDelivery(wakeId)?.delivery.status, "cancelled", `${label}: the wake is cancelled`);
        assert.equal(statusOf(started.id), "queued/starting", `${label}: a started run continues`);
        assertLiveChatIsStored();
        const later = await queueTest(id);
        pause(id);
        assert.equal(statusOf(later.id), "queued/queued", `${label}: a test run of a paused routine stays`);
        scheduler.update({ agentId, routineId: id, active: true });
        assert.equal(statusOf(waiting[0]?.id ?? ""), "cancelled/cancelled", `${label}: resume brings nothing back`);
        scheduler.update({ agentId, routineId: id, active: false });
      }
    }
    const own = create("own run", false);
    const ownRun = await queueTest(own.id);
    assert.ok(ownRun.deliveryId);
    await runCauseEffect(mailbox.markStarting(ownRun.deliveryId));
    await runCauseEffect(mailbox.markRunning(ownRun.deliveryId, "own-turn"));
    const besideOwn = await queueTest(own.id);
    scheduler.update({ agentId, routineId: own.id, active: false }, { turnId: "own-turn" });
    outcomes["own run"] = [statusOf(besideOwn.id)];
    assert.deepEqual(outcomes["own run"], ["queued/queued"], "A run that pauses its own routine cancels nothing.");
    const checked = create("checked", false, "check.sh");
    setSystemTime(at("20:15"));
    const dispatched: Fiber.Fiber<void>[] = [];
    await runCauseEffect(
      scheduler.processDue(at("20:15"), undefined, (work) => {
        dispatched.push(Effect.runFork(work));
      }),
    );
    await runCauseEffect(Deferred.await(checkStarted));
    scheduler.update({ agentId, routineId: checked.id, active: false });
    await runCauseEffect(Deferred.succeed(checkEnds, undefined));
    for (const fiber of dispatched) await runCauseEffect(Fiber.join(fiber));
    const checkedRun = store.listRuns(agentId, checked.id, 1)[0];
    assert.ok(checkedRun);
    outcomes.checked = [statusOf(checkedRun.id)];
    assert.deepEqual(outcomes.checked, ["cancelled/null"], "A pause during the check script stops the run.");
    assert.deepEqual(current().errors, []);
    return outcomes;
  });

  await step("Three provider failures give one warning and keep the schedule active", async () => {
    current().close();
    fixture = undefined;
    const warningRoot = join(root, "provider-failures");
    setSystemTime(at("13:01"));
    fixture = await openFixture(warningRoot);
    const created = current().scheduler.create(
      parseCreateRoutine({
        agentId: current().agentId,
        name: "Report test-private-value",
        instruction: "Prepare the scheduled report.",
        active: true,
        timezone: "UTC",
        schedule: { kind: "custom", expression: "*/15 * * * *" },
      }),
      { recordConversationEvent: false },
    );
    await settleScheduledFailure(created.id);
    await settleScheduledFailure(created.id);
    assert.deepEqual(current().notices(), []);
    current().close();
    fixture = undefined;
    fixture = await openFixture(warningRoot);
    await settleScheduledFailure(created.id);
    assert.deepEqual(current().notices(), [
      sourceText("error.backend.routineProviderFailures", { name: "Report [redacted]" }),
    ]);
    await settleScheduledFailure(created.id);
    assert.equal(current().notices().length, 1);
    assert.deepEqual(current().errors, []);
    return { warnings: current().notices().length, runs: runs(created.id).length };
  });

  report.passed = true;
} finally {
  setSystemTime();
  fixture?.close();
  await rm(root, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`Report: ${join(OUT, "report.json")}\n`);
}
