import { type AgentTurnCompletedEvent, isAgentEvent } from "@openbot/contracts/ipc";
import { isString } from "@openbot/contracts/runtime-values";
import { createOpenBotLogger, toLogValue } from "@openbot/logging";
import { Cause, Effect, Schema } from "effect";
import { BusyDatabasePeriods, isDatabaseBusy } from "../database/busy-database";
import { databaseRows } from "../database/database-rows";
import type { OpenBotDatabase } from "../openbot-database";
import type { RoutineDueSource } from "../routine-timer";

const TaskReportSchema = Schema.Struct({
  taskId: Schema.String,
  event: Schema.declare<AgentTurnCompletedEvent>(
    (value): value is AgentTurnCompletedEvent => isAgentEvent(value) && value.type === "turn-completed",
  ),
  direct: Schema.Boolean,
  routineDeliveryId: Schema.optionalKey(Schema.String),
});

export type TaskReport = typeof TaskReportSchema.Type;

const isTaskReport = Schema.is(TaskReportSchema);

interface WaitingReport {
  report: TaskReport;
  tries: number;
  nextTryAt: number;
  errorShown: boolean;
}

export interface TaskReportRetriesOptions {
  database: OpenBotDatabase;
  arm: () => void;
  excludedAgents: () => ReadonlySet<string>;
  emitError: (code: string, error: unknown, agentId: string) => void;
  deliver: (report: TaskReport) => Effect.Effect<"settled" | "turn-open", unknown>;
}

const logger = createOpenBotLogger("task-report-retries");

const KEY_PREFIX = "task:report-due:";
const KEY_PREFIX_END = "task:report-due;";
const FIRST_RETRY_MS = 2_000;
const LONGEST_RETRY_MS = 60_000;

function reportKey({ taskId, event }: TaskReport): string {
  return `${KEY_PREFIX}${JSON.stringify([taskId, event.turnId])}`;
}

function storedReport(report: unknown): TaskReport | null {
  return isTaskReport(report) ? report : null;
}

export function isTaskReportDatabaseBusy(error: unknown): boolean {
  const seen = new Set<unknown>();
  while (error instanceof Error && !seen.has(error)) {
    if (isDatabaseBusy(error)) return true;
    seen.add(error);
    error = error.cause;
  }
  return false;
}

export class TaskReportRetries implements RoutineDueSource {
  readonly #options: TaskReportRetriesOptions;
  readonly #waiting = new Map<string, WaitingReport>();
  readonly #busyPeriods = new BusyDatabasePeriods();

  constructor(options: TaskReportRetriesOptions) {
    this.#options = options;
  }

  expect(report: TaskReport): void {
    try {
      this.#options.database.dispatch(
        reportKey(report),
        [
          {
            aggregateType: "task-report",
            aggregateId: report.taskId,
            eventType: "task.report-due",
            payload: report,
          },
        ],
        () => report,
      );
    } catch (error) {
      logger.warn("Could not save that a task report is due.", toLogValue(error));
    }
  }

  settled(report: TaskReport): void {
    const key = reportKey(report);
    this.#waiting.delete(key);
    this.#busyPeriods.ended(key);
    try {
      if (this.#options.database.commandResult(key) !== undefined) this.#options.database.deleteEventsAndReceipt(key);
    } catch (error) {
      logger.warn("Could not remove the record of a delivered task report.", toLogValue(error));
    }
  }

  failed(report: TaskReport, cause: Cause.Cause<unknown>): void {
    const key = reportKey(report);
    const error = Cause.squash(cause);
    const known = this.#waiting.get(key);
    const busy = isTaskReportDatabaseBusy(error);
    const shown = busy ? this.#busyPeriods.errorToReport(key, error) : error;
    const showsNow = shown !== null && known?.errorShown !== true;
    if (showsNow) this.#options.emitError("task_report_failed", shown, report.event.agentId);
    else if (!busy) logger.warn("A task report could not be added to the chat.", toLogValue(error));
    if (!busy) {
      this.#waiting.delete(key);
      return;
    }
    this.#tryLater(report, showsNow);
    this.#options.arm();
  }

  #tryLater(report: TaskReport, showsNow = false): void {
    const key = reportKey(report);
    const known = this.#waiting.get(key);
    const tries = known?.tries ?? 0;
    this.#waiting.set(key, {
      report,
      tries: tries + 1,
      nextTryAt: Date.now() + Math.min(FIRST_RETRY_MS * 2 ** tries, LONGEST_RETRY_MS),
      errorShown: showsNow || known?.errorShown === true,
    });
  }

  restore(): void {
    const rows = this.#options.database.connection
      .prepare("SELECT result_json FROM orchestration_command_receipts WHERE command_id > ? AND command_id < ?")
      .all(KEY_PREFIX, KEY_PREFIX_END);
    for (const row of databaseRows(rows)) {
      let report: TaskReport | null = null;
      try {
        report = isString(row.result_json) ? storedReport(JSON.parse(row.result_json)) : null;
      } catch {
        logger.warn("A saved task report record could not be read.");
      }
      if (report) this.#waiting.set(reportKey(report), { report, tries: 0, nextTryAt: 0, errorShown: false });
    }
  }

  nextDueAt(): string | null {
    const excluded = this.#options.excludedAgents();
    const times = [...this.#waiting.values()].flatMap(({ report, nextTryAt }) =>
      excluded.has(report.event.agentId) ? [] : [nextTryAt],
    );
    return times.length ? new Date(Math.min(...times)).toISOString() : null;
  }

  readonly processDue = Effect.fn("TaskReportRetries.processDue")(function* (
    this: TaskReportRetries,
    now: Date,
    active: () => boolean,
  ) {
    for (const { report, nextTryAt } of [...this.#waiting.values()]) {
      if (!active()) return;
      if (nextTryAt > now.getTime() || this.#options.excludedAgents().has(report.event.agentId)) continue;
      yield* this.#options.deliver(report).pipe(
        Effect.andThen((result) =>
          Effect.sync(() => {
            if (result === "settled") this.settled(report);
            else this.#tryLater(report);
          }),
        ),
        Effect.catchCause((cause) => Effect.sync(() => this.failed(report, cause))),
      );
    }
  }).bind(this);
}
