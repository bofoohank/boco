import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { getRecord, getString } from "../src/backend/protocol";
import { requireProviderDriver } from "../src/backend/provider-drivers";
import { installFakeAgent, startThread, stopClients } from "./provider-fakes/host";

const root = await mkdtemp(join(tmpdir(), "boco-pi-sleep-"));
const executable = join(root, "bin", "pi");
await installFakeAgent(executable, "pi-steer", { FAKE_LOG: join(root, "rpc.jsonl"), FAKE_DIR: root });
const client = requireProviderDriver("deepseek").createClient(
  { executable, version: "1.4.0", source: "managed" },
  2_000,
  {
    apiKey: () => null,
    customProviders: () => [],
    mcpServers: () => [],
    providerStateDirectory: join(root, "state"),
  },
);
const nativeNow = Date.now;
const nativeTimeout = globalThis.setTimeout;
let extraMs = 0;
const ticks = new Map<ReturnType<typeof setTimeout>, () => void>();
const nativeClearTimeout = globalThis.clearTimeout;
const held: ReturnType<typeof setTimeout>[] = [];
Date.now = () => nativeNow() + extraMs;
function schedule(...args: Parameters<typeof setTimeout>) {
  const [callback, ms, ...rest] = args;
  if (ms === undefined || !((ms >= 59_000 && ms <= 60_000) || (ms >= 599_000 && ms <= 600_000)))
    return nativeTimeout(callback, ms, ...rest);
  const timer = nativeTimeout(callback, 3_600_000, ...rest);
  held.push(timer);
  ticks.set(timer, () => {
    ticks.delete(timer);
    nativeClearTimeout(timer);
    callback(...rest);
  });
  return timer;
}
Object.defineProperty(globalThis, "setTimeout", { value: schedule, configurable: true, writable: true });
Object.defineProperty(globalThis, "clearTimeout", {
  value: (...args: Parameters<typeof clearTimeout>) => {
    for (const timer of ticks.keys()) if (timer === args[0]) ticks.delete(timer);
    return nativeClearTimeout(...args);
  },
  configurable: true,
  writable: true,
});
let completed = false;
let status: string | null = null;
client.on("notification", (notification) => {
  if (notification.method === "turn/completed") {
    completed = true;
    status = getString(getRecord(notification.params, "turn"), "status");
  }
});
const waitFor = async (check: () => boolean) => {
  const end = nativeNow() + 5_000;
  while (!check()) {
    assert.ok(nativeNow() < end, "The Pi watchdog reached its next state.");
    await new Promise((done) => nativeTimeout(done, 10));
  }
};
const checks: string[] = [];
try {
  client.start();
  const threadId = await startThread(client, { cwd: root });
  const started = await runCauseEffect(
    client.request("turn/start", { threadId, input: [{ type: "text", text: "hold" }] }, (value) => value),
  );
  const turnId = getString(getRecord(started, "turn"), "id");
  assert.ok(turnId);
  await runCauseEffect(
    client.request(
      "turn/steer",
      { threadId, expectedTurnId: turnId, input: [{ type: "text", text: "hold stability" }] },
      (value) => value,
    ),
  );
  await waitFor(() => ticks.size > 0);
  extraMs += 15 * 60_000;
  ticks.values().next().value?.();
  await waitFor(() => completed || ticks.size > 0);
  assert.equal(completed, false, "Computer sleep does not end the active turn.");
  checks.push("A 15-minute sleep keeps the Pi turn active after wake.");
  for (let minute = 0; minute < 11 && !completed; minute++) {
    await waitFor(() => completed || ticks.size > 0);
    if (completed) break;
    extraMs += 60_000;
    ticks.values().next().value?.();
    await new Promise((done) => nativeTimeout(done, 10));
  }
  await waitFor(() => completed);
  assert.equal(status, "failed");
  checks.push("Ten minutes of real silence still ends a stalled turn.");
  const out = resolve(import.meta.dirname, "../.boco-build/pi-sleep-wake-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, checks, status }, null, 2)}\n`);
  process.stdout.write(`PASS ${out}/report.json\n`);
} finally {
  Date.now = nativeNow;
  globalThis.setTimeout = nativeTimeout;
  globalThis.clearTimeout = nativeClearTimeout;
  for (const timer of held) clearTimeout(timer);
  await stopClients([client]);
  await rm(root, { recursive: true, force: true });
}
