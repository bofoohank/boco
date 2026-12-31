import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS, type McpServerConfig } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { installFakeAgent, readJsonl } from "./provider-fakes/host";

const root = await mkdtemp(join(tmpdir(), "boco-mcp-retire-"));
const home = join(root, "home");
const control = join(root, "control");
const log = join(root, "fake.jsonl");
const executable = join(root, "bin", "opencode");
await mkdir(home, { recursive: true });
await mkdir(control);
process.env.HOME = home;
process.env.OPENBOT_OPENCODE_PATH = executable;
await installFakeAgent(executable, "opencode-mcp-retire", { FAKE_LOG: log, FAKE_CONTROL: control });
const { AgentService } = await import("../src/backend/agent-service");
const { AgentStore } = await import("../src/backend/agent-store");
const { MailboxStore } = await import("../src/backend/mailbox-store");
const { OpenBotDatabase } = await import("../src/backend/openbot-database");
const { runCauseEffect } = await import("../src/backend/effect-boundary");
const { requireProviderDriver } = await import("../src/backend/provider-drivers");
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

const server: McpServerConfig = {
  id: "fixture-allowed",
  name: "fixture-allowed",
  transport: "http",
  enabled: true,
  command: "",
  args: [],
  env: [],
  envPassthrough: [],
  workingDirectory: "",
  url: "http://127.0.0.1:9/mcp",
  headers: [],
};
let given: McpServerConfig[] = [server];
const database = new OpenBotDatabase(join(root, "user-data"));
const store = new AgentStore(join(root, "user-data"), home, database);
const mailbox = new MailboxStore(join(root, "user-data"), store.sharedRoot, database);
const agents = new AgentService({
  store,
  mailbox,
  browser,
  preferredProvider: "opencode",
  offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "opencode"),
  clientFactory: (provider, cli) =>
    requireProviderDriver(provider).createClient(cli, 30_000, {
      apiKey: () => null,
      customProviders: () => [],
      mcpServers: () => given,
      providerStateDirectory: join(root, "provider-state"),
    }),
});
const waitFor = async (label: string, check: () => boolean | Promise<boolean>) => {
  const until = performance.now() + 20_000;
  while (performance.now() < until) {
    if (await check()) return;
    await new Promise((done) => setTimeout(done, 20));
  }
  throw new Error(`Timed out: ${label}`);
};
interface Line {
  event: string;
  pid: number;
  text?: string;
}
const lines = () => readJsonl<Line>(log);
const prompts = async (text: string) =>
  (await lines()).filter((line) => line.event === "prompt" && line.text?.includes(text));
const ended = (id: string) =>
  agents.listQueue(id).deliveries.every((delivery) => !["queued", "starting", "running"].includes(delivery.status));
const checks: string[] = [];
try {
  await runCauseEffect(agents.initialize());
  await waitFor(
    "provider",
    () => agents.getStatus().providers?.some((row) => row.id === "opencode" && row.state === "available") === true,
  );
  const agent = await runCauseEffect(
    agents.createAgentProfile({ name: "Fixture", description: "", avatarSeed: "fixture", avatarHue: null }),
  );
  await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: "Initial allowed work" }));
  await waitFor("initial turn", async () => (await prompts("Initial allowed work")).length === 1 && ended(agent.id));
  const original = (await prompts("Initial allowed work"))[0]?.pid;
  assert.ok(original);
  given = [...given, { ...server, id: "fixture-added", name: "fixture-added" }];
  await runCauseEffect(agents.refreshAllAgentRuntimes("after-background-work"));
  await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: "Work after widening" }));
  await waitFor("widened turn", async () => (await prompts("Work after widening")).length === 1 && ended(agent.id));
  assert.equal((await prompts("Work after widening"))[0]?.pid, original);
  checks.push("Widening access keeps the shared provider process.");
  await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: "Run held work" }));
  await waitFor("held turn", async () => (await prompts("Run held work")).length === 1);
  given = [];
  await runCauseEffect(agents.refreshAllAgentRuntimes("after-background-work"));
  await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: "Work after revocation" }));
  assert.equal((await prompts("Work after revocation")).length, 0);
  assert.equal((await prompts("Run held work"))[0]?.pid, original);
  await writeFile(join(control, "release"), "");
  await waitFor(
    "retired provider replaced",
    async () => (await prompts("Work after revocation")).length === 1 && ended(agent.id),
  );
  assert.notEqual((await prompts("Work after revocation"))[0]?.pid, original);
  checks.push("Narrowing access waits for running work and starts the next delivery once on a new process.");
  const out = resolve(import.meta.dirname, "../.boco-build/opencode-mcp-retire-service-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, checks }, null, 2)}\n`);
  process.stdout.write(`PASS ${out}/report.json\n`);
} finally {
  await runCauseEffect(agents.stop());
  database.close();
  await rm(root, { recursive: true, force: true });
}
