import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { expect, it } from "vitest";
import { AgentMemories } from "../src/backend/agent/agent-memories";
import { ConversationRuntime } from "../src/backend/agent/conversation-runtime";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { OpenBotDatabase } from "../src/backend/openbot-database";

it("keeps a security-check approval scoped to the agent and site, and revokes it on deletion", async () => {
  const root = mkdtempSync(join(tmpdir(), "boco-check-memory-"));
  const database = new OpenBotDatabase(join(root, "state"));
  const store = new AgentStore(join(root, "state"), join(root, "home"), database);
  const conversation = new ConversationRuntime(
    store,
    () => {},
    () => store.list(),
  );
  try {
    await runCauseEffect(store.initialize());
    const agent = await runCauseEffect(
      store.createAgent({ name: "Checker", description: "Test", avatarSeed: "checker", avatarHue: null }),
    );
    const memories = new AgentMemories({ store, conversation, emit: () => {}, emitError: () => {} });
    expect(memories.securityChecksAllowed(agent.id, "shop.example.test")).toBe(false);
    memories.allowSecurityChecks(agent.id, "shop.example.test");
    expect(memories.securityChecksAllowed(agent.id, "shop.example.test")).toBe(true);
    expect(memories.securityChecksAllowed(agent.id, "other.example.test")).toBe(false);
    expect(memories.securityChecksAllowed("other-agent", "shop.example.test")).toBe(false);
    const reloaded = new AgentMemories({ store, conversation, emit: () => {}, emitError: () => {} });
    expect(reloaded.securityChecksAllowed(agent.id, "shop.example.test")).toBe(true);
    const memory = reloaded.list(agent.id).find((item) => item.site === "shop.example.test");
    if (!memory) throw new Error("Missing stored site permission");
    reloaded.delete({ agentId: agent.id, memoryId: memory.id });
    expect(memories.securityChecksAllowed(agent.id, "shop.example.test")).toBe(false);
  } finally {
    conversation.dispose();
    database.close();
    rmSync(root, { recursive: true, force: true });
  }
});

it.each([
  { failed: true, ageMinutes: 60, unit: true, removed: true, repaired: true },
  { failed: true, ageMinutes: 1, unit: true, removed: false, repaired: true },
  { failed: false, ageMinutes: 60, unit: true, removed: false, repaired: false },
  { failed: true, ageMinutes: 60, unit: false, removed: false, repaired: false },
])("repairs only a failed installed watcher: $failed / $ageMinutes / $unit", (entry) => {
  const root = mkdtempSync(join(tmpdir(), "boco-update-watcher-"));
  try {
    mkdirSync(join(root, "units"));
    mkdirSync(join(root, "requests"));
    if (entry.unit) writeFileSync(join(root, "units/openbot-update-request.path"), "");
    const install = join(root, "requests/update-install");
    writeFileSync(install, "");
    writeFileSync(join(root, "requests/update-stage"), "");
    writeFileSync(join(root, "calls"), "");
    const old = new Date(Date.now() - entry.ageMinutes * 60_000);
    utimesSync(install, old, old);
    const shell = [
      'source "$1"',
      'UNIT_DIRECTORY="$2/units"',
      'REQUESTS="$2/requests"',
      'CALLS="$2/calls"',
      'FAILED="$3"',
      'systemctl() { if [ "$1" = is-failed ]; then [ "$FAILED" = 1 ]; else echo "$*" >> "$CALLS"; fi; }',
      "repair_request_watcher",
    ].join("\n");
    execFileSync("bash", [
      "-c",
      shell,
      "watcher-test",
      resolve("scripts/hosting/openbot-hosted-update"),
      root,
      entry.failed ? "1" : "0",
    ]);
    expect(existsSync(install)).toBe(!entry.removed);
    expect(existsSync(join(root, "requests/update-stage"))).toBe(true);
    const calls = readFileSync(join(root, "calls"), "utf8");
    expect(calls.includes("start --no-block openbot-update-request.path")).toBe(entry.repaired);
    expect(calls.includes("reset-failed")).toBe(entry.repaired);
    expect(calls.includes("openbot.service")).toBe(false);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
