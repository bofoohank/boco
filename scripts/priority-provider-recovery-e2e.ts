import assert from "node:assert/strict";
import { Effect } from "effect";
import { RunawayRepetitionWatch } from "../src/backend/agent/runaway-repetition";
import { isCodexMissingRollout, isMissingProviderSessionError } from "../src/backend/agent/thread-items";
import { AppServerError } from "../src/backend/app-server-client";
import { RoutineTimer } from "../src/backend/routine-timer";

for (const code of [-32603, -32600]) {
  const error = new AppServerError("failed to read thread: rollout at /fixture/session.jsonl is empty", code);
  assert.equal(isCodexMissingRollout(error), code === -32603);
  assert.equal(isMissingProviderSessionError(error, "codex"), code === -32603);
}
assert.equal(isCodexMissingRollout(new Error("rollout at /fixture/session.jsonl is empty")), false);
assert.equal(isMissingProviderSessionError(new AppServerError("rollout permission denied", -32603), "codex"), false);
const repeated = new RunawayRepetitionWatch();
assert.equal(repeated.feed("repeat ".repeat(100)), false);
assert.equal(repeated.feed("repeat ".repeat(3000)), true);
const ordinary = new RunawayRepetitionWatch();
for (let n = 0; n < 2000; n++) assert.equal(ordinary.feed(`Record ${n}: ${Math.imul(n, 16777619)}\n`), false);
const now = Date.now;
let offset = 0;
let rechecks = 0;
const timer = new RoutineTimer(
  () => [
    {
      nextDueAt: () => null,
      processDue: () => Effect.void,
      clockMovedBack: () => {
        rechecks++;
        timer.arm();
      },
    },
  ],
  () => true,
  () => assert.fail("Clock recheck failed."),
);
try {
  Date.now = () => now() + offset;
  offset = -120_000;
  timer.arm();
  assert.equal(rechecks, 1);
  timer.arm();
  assert.equal(rechecks, 1);
  offset = 120_000;
  timer.arm();
  offset = 0;
  timer.arm();
  assert.equal(rechecks, 2);
} finally {
  Date.now = now;
  timer.dispose();
}
process.stdout.write(
  "PASS empty rollout classification, bounded repetition watch, clock correction and reentrant arm.\n",
);
