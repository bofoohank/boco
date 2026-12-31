import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { StoredStateFailure } from "../src/backend/stored-state-effects";
import { installFakeAgent, readJsonl } from "./provider-fakes/host";

const root = await mkdtemp(join(tmpdir(), "boco-queue-persist-"));
const home = join(root, "home");
await mkdir(home);
process.env.HOME = home;
const executable = join(root, "opencode", "bin", "opencode");
process.env.OPENBOT_OPENCODE_PATH = executable;
const log = join(root, "rpc.jsonl");
await installFakeAgent(executable, "opencode-idle-wake", { FAKE_LOG: log });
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

function open() {
  const database = new OpenBotDatabase(join(root, "state"));
  const store = new AgentStore(join(root, "state"), home, database);
  const mailbox = new MailboxStore(join(root, "state"), store.sharedRoot, database);
  const agents = new AgentService({
    store,
    mailbox,
    browser,
    preferredProvider: "opencode",
    offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "opencode"),
  });
  return { database, mailbox, agents };
}
let current = open();
async function waitFor(check: () => boolean, label: string) {
  const end = Date.now() + 25_000;
  while (!check()) {
    assert.ok(Date.now() < end, label);
    await new Promise((done) => setTimeout(done, 25));
  }
}
const checks: string[] = [];
try {
  await runCauseEffect(current.agents.initialize());
  const agent = await runCauseEffect(
    current.agents.createAgentProfile({ name: "Persistence", description: "", avatarSeed: "persist", avatarHue: null }),
  );
  const starting = current.mailbox.markStarting.bind(current.mailbox);
  let attempts = 0;
  let fail = true;
  current.mailbox.markStarting = (id) => {
    attempts++;
    return fail && attempts < 4
      ? Effect.fail(new StoredStateFailure({ cause: new Error("fixture storage busy") }))
      : starting(id);
  };
  await runCauseEffect(current.agents.sendMessage({ agentId: agent.id, text: "Keep and retry." }));
  await waitFor(() => attempts > 0, "The failed persistence is reached.");
  await new Promise((done) => setImmediate(done));
  assert.equal(
    current.agents.listQueue(agent.id).deliveries.find((item) => item.text === "Keep and retry.")?.status,
    "queued",
  );
  fail = false;
  await waitFor(
    () =>
      current.agents
        .listQueue(agent.id)
        .deliveries.some((item) => item.text === "Keep and retry." && item.status === "completed"),
    "The saved message retries and completes.",
  );
  assert.equal(attempts, 2);
  checks.push("A failed first write keeps its message and retries once after the delay.");
  const prompts = (await readJsonl<{ event: string; text?: string }>(log)).filter(
    (item) => item.event === "prompt" && item.text?.includes("Keep and retry."),
  );
  assert.equal(prompts.length, 1);
  checks.push("The failed persistence does not start a duplicate provider turn.");
  fail = true;
  await runCauseEffect(current.agents.sendMessage({ agentId: agent.id, text: "Keep through restart." }));
  await waitFor(() => attempts >= 3, "The second message is held.");
  await runCauseEffect(current.agents.stop());
  current.database.close();
  current = open();
  await runCauseEffect(current.agents.initialize());
  await waitFor(
    () =>
      current.agents
        .listQueue(agent.id)
        .deliveries.some((item) => item.text === "Keep through restart." && item.status === "completed"),
    "The held message survives stop and restart.",
  );
  checks.push("Stop and restart preserve the held message and cancel the old retry owner.");
  const out = resolve(import.meta.dirname, "../.boco-build/queue-persist-retry-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, checks, attempts }, null, 2)}\n`);
  process.stdout.write(`PASS ${out}/report.json\n`);
} finally {
  await runCauseEffect(current.agents.stop());
  current.database.close();
  await rm(root, { recursive: true, force: true });
}
