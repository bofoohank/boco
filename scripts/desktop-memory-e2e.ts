import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { setImmediate as nextTurn } from "node:timers/promises";
import { Effect } from "effect";
import { MemoryHold } from "../src/backend/agent/memory-hold";
import { lowMemoryStopText } from "../src/backend/host-memory";
import { DesktopMemory } from "../src/main/desktop-memory";

let now = 1_000;
let pressure = 1;
let fails = false;
const errors: string[] = [];
const memory = new DesktopMemory({
  now: () => now,
  readPressure: Effect.suspend(() => (fails ? Effect.fail(new Error("read failed")) : Effect.succeed(pressure))),
  onError: (message) => errors.push(message),
});
let idleReleases = 0;
let quietReleases = 0;
let browserReleases = 0;
let scheduled = 0;
let retries = 0;
const notices: string[] = [];
const hold = new MemoryHold({
  memory,
  hooks: {
    scheduleAll: () => scheduled++,
    retryWaiting: () => retries++,
    releaseIdleThreads: () =>
      Effect.sync(() => {
        idleReleases++;
      }),
    releaseQuietBackgroundThreads: () =>
      Effect.sync(() => {
        quietReleases++;
      }),
    releaseIdleBrowserTabs: () =>
      Effect.sync(() => {
        browserReleases++;
      }),
    emitError: (code) => notices.push(code),
  },
});
const sample = async (value: number, elapsed = 0) => {
  pressure = value;
  now += elapsed;
  await Effect.runPromise(memory.tick());
  await nextTurn();
};
const checks: Record<string, boolean | string> = {};
hold.start();
try {
  assert.equal(memory.host, "computer");
  assert.equal(memory.turnLimit(), null);
  memory.reserveTurn()();
  await sample(2);
  assert.equal(hold.mayDrain("agent"), true);
  assert.equal(quietReleases, 0);
  checks.warningDoesNotHold = true;

  await sample(4);
  assert.equal(hold.mayDrain("agent"), false);
  assert.equal(memory.recentShortage(), true);
  assert.equal(idleReleases, 1);
  assert.equal(browserReleases, 1);
  await sample(4);
  assert.equal(idleReleases, 1);
  assert.equal(browserReleases, 1);
  hold.held("agent");
  hold.held("agent");
  assert.deepEqual(notices, ["host_memory_low"]);
  assert.match(lowMemoryStopText(memory, "Claude") ?? "", /computer/);
  checks.criticalHoldsAndReleasesIdleOnce = true;
  checks.noticeIsDeduplicated = true;

  fails = true;
  await sample(1);
  await sample(1);
  assert.equal(memory.level(), "critical");
  assert.equal(errors.length, 1);
  fails = false;
  checks.readFailureKeepsPriorStateAndLogsOnce = true;

  await sample(2, 29_999);
  assert.equal(memory.level(), "critical");
  await sample(2, 1);
  assert.equal(hold.mayDrain("agent"), true);
  assert.equal(scheduled, 1);
  await sample(1);
  assert.equal(scheduled, 1);
  checks.recoverySchedulesHeldQueueOnce = true;

  await sample(4);
  await sample(1, 1);
  assert.equal(memory.level(), "ok");
  await sample(1, 60_001);
  assert.equal(memory.recentShortage(), false);
  assert.equal(lowMemoryStopText(memory, "Claude"), null);
  checks.normalPressureRecoversImmediately = true;
  checks.shortageExpires = true;

  let listenerCalls = 0;
  const unsubscribe = memory.subscribe(() => listenerCalls++);
  await sample(1);
  unsubscribe();
  await sample(1);
  assert.equal(listenerCalls, 1);
  const beforeDispose = retries;
  await Effect.runPromise(hold.dispose());
  await sample(4);
  assert.equal(retries, beforeDispose);
  checks.unsubscribeAndDisposeStopCallbacks = true;

  if (process.platform === "darwin") {
    const nativeErrors: string[] = [];
    const native = new DesktopMemory({ onError: (message) => nativeErrors.push(message) });
    await Effect.runPromise(native.tick());
    await Effect.runPromise(native.stop());
    assert.deepEqual(nativeErrors, []);
    checks.nativeSysctl = native.level();
  }
  await mkdir(".boco-build/extra-perf", { recursive: true });
  await writeFile(".boco-build/extra-perf/desktop-memory.json", JSON.stringify({ checks }, null, 2));
  process.stdout.write(`${JSON.stringify({ passed: Object.keys(checks).length, checks })}\n`);
} finally {
  await Effect.runPromise(hold.dispose());
  await Effect.runPromise(memory.stop());
}
