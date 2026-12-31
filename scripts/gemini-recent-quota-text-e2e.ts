import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { GOOGLE_TIMED_QUOTA, isPlanLimitDiagnostic, usageLimitCause } from "../src/backend/agent/provider-diagnostics";

const OUT = resolve(import.meta.dirname, "../.boco-build/gemini-recent-quota-text-e2e");
const limited = [
  "RESOURCE_EXHAUSTED (code 429): 5-hour third-party usage limit reached.",
  "5-hour usage limit reached",
  "You have exhausted your quota on this model.",
  "individual quota reached; resets in 5 hours",
];
const other = [
  "5-hour context limit reached",
  "You have exhausted the context window on this model",
  "The model is unavailable because of a network timeout.",
];
const report = {
  passed: false,
  limited: limited.map((text) => ({
    text,
    timed: GOOGLE_TIMED_QUOTA.test(text),
    plan: isPlanLimitDiagnostic(text),
    cause: usageLimitCause("unknown", text),
  })),
  other: other.map((text) => ({ text, timed: GOOGLE_TIMED_QUOTA.test(text) })),
};
try {
  for (const entry of report.limited) {
    assert.equal(entry.timed, true, entry.text);
    assert.equal(entry.plan, true, entry.text);
    assert.equal(entry.cause, "usage_limit", entry.text);
  }
  assert.equal(usageLimitCause("timeout", limited[0] ?? ""), "timeout");
  for (const entry of report.other) assert.equal(entry.timed, false, entry.text);
  report.passed = true;
} finally {
  await mkdir(OUT, { recursive: true });
  await writeFile(resolve(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
