import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { installFakeAgent } from "./provider-fakes/host";

const root = await mkdtemp(join(tmpdir(), "boco-provider-switch-start-"));
const home = join(root, "home");
const control = join(root, "control");
const log = join(root, "fake.jsonl");
const executable = join(root, "bin", "opencode");
await mkdir(home, { recursive: true });
await mkdir(control);
process.env.HOME = home;
process.env.OPENBOT_OPENCODE_PATH = executable;
await installFakeAgent(executable, "opencode-mcp-retire", { FAKE_LOG: log, FAKE_CONTROL: control });
await writeFile(join(control, "hold"), "");
await writeFile(join(control, "fail"), "");
const { AgentService } = await import("../src/backend/agent-service");
const { AgentStore } = await import("../src/backend/agent-store");
const { MailboxStore } = await import("../src/backend/mailbox-store");
const { OpenBotDatabase } = await import("../src/backend/openbot-database");
const { runCauseEffect } = await import("../src/backend/effect-boundary");
const unused = () => Effect.die(new Error("Not used by this check."));
const browser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unused,
  endTakeover: () => {},
  userControlTabFor: () => null,
  awaitUserControlRelease: unused,
  resolveUploadTarget: unused,
  handleDynamicTool: unused,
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

const checks: string[] = [];
const waitFor = async (label: string, check: () => boolean) => {
  const deadline = Date.now() + 15_000;
  while (!check()) {
    if (Date.now() > deadline) throw new Error(`Timed out: ${label}`);
    await new Promise((done) => setTimeout(done, 10));
  }
};
for (const launch of [false, true]) {
  await rm(join(control, "go"), { force: true });
  const userData = join(root, launch ? "launch" : "switch");
  const database = new OpenBotDatabase(userData);
  const store = new AgentStore(userData, home, database);
  const agents = new AgentService({
    store,
    mailbox: new MailboxStore(userData, store.sharedRoot, database),
    browser,
    preferredProvider: "opencode",
    offProviders: AGENT_PROVIDERS.filter((id) => id !== "openrouter" && (!launch || id !== "opencode")),
  });
  let starting: Promise<unknown> | null = null;
  try {
    const initialized = runCauseEffect(agents.initialize());
    if (launch) starting = initialized;
    else {
      await initialized;
      starting = runCauseEffect(agents.setProviderOn("opencode", true));
    }
    let answered = false;
    void starting.finally(() => {
      answered = true;
    });
    await waitFor(
      "slow provider",
      () => agents.getStatus().providers?.some((row) => row.id === "opencode" && row.state === "checking") === true,
    );
    const off = runCauseEffect(agents.setProviderOn("openrouter", false));
    await Promise.race([
      off,
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Another provider switch is blocked by startup.")), 3_000),
      ),
    ]);
    assert.equal(answered, false);
    assert.equal(agents.getStatus().phase, "starting");
    if (!launch) {
      await runCauseEffect(agents.setProviderOn("openrouter", true));
      assert.equal(agents.getStatus().phase, "starting");
      await assert.rejects(runCauseEffect(agents.setProviderOn("opencode", false)));
      await runCauseEffect(agents.setProviderOn("opencode", true));
      assert.equal(answered, false);
    }
    await writeFile(join(control, "go"), "");
    await starting;
    await waitFor("failed startup ends", () => agents.getStatus().phase === "blocked");
    checks.push(
      launch
        ? "Launch keeps starting until the last provider fails, then becomes blocked."
        : "Slow start allows other switches, rejects its own off, and allows idempotent on.",
    );
  } finally {
    await writeFile(join(control, "go"), "");
    await starting?.catch(() => undefined);
    await runCauseEffect(agents.stop());
    database.close();
  }
}
const out = resolve(import.meta.dirname, "../.boco-build/provider-switch-start-e2e");
await mkdir(out, { recursive: true });
await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, checks }, null, 2)}\n`);
await rm(root, { recursive: true, force: true });
process.stdout.write(`${JSON.stringify({ passed: true, checks })}\n`);
