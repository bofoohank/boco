import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { installFakeAgent, readJsonl } from "./provider-fakes/host";

const root = await mkdtemp(join(tmpdir(), "boco-background-limit-"));
process.env.HOME = join(root, "home");
process.env.GEMINI_HOME = join(root, "gemini");
const finishDir = join(root, "finished");
await mkdir(finishDir, { recursive: true });
const OUT = resolve(import.meta.dirname, "../.boco-build/antigravity-background-limit-e2e");
interface LogEntry {
  event: string;
  sessionId?: string;
  text?: string;
}
async function waitFor(check: () => boolean | Promise<boolean>, what: string) {
  const deadline = Date.now() + 30_000;
  while (!(await check())) {
    if (Date.now() > deadline) throw new Error(`Timed out: ${what}.`);
    await new Promise((done) => setTimeout(done, 25));
  }
}
const unused = () => Effect.die(new Error("Not used by this check."));
const idleAgentBrowser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unused,
  endTakeover: () => {},
  resolveUploadTarget: unused,
  handleDynamicTool: unused,
  userControlTabFor: () => null,
  awaitUserControlRelease: unused,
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

async function openService(name: string, env: Record<string, string>) {
  const folder = join(root, name);
  const executable = join(folder, "bin", "antigravity");
  const log = join(folder, "agent.jsonl");
  await installFakeAgent(executable, "antigravity-background-limit", {
    FAKE_LOG: log,
    FAKE_FINISH_DIR: finishDir,
    FAKE_HOLD_PROMPT: "1",
    FAKE_VERSION: "1.5.10",
    ...env,
  });
  process.env.OPENBOT_ANTIGRAVITY_PATH = executable;
  const { AgentService } = await import("../src/backend/agent-service");
  const { AgentStore } = await import("../src/backend/agent-store");
  const { MailboxStore } = await import("../src/backend/mailbox-store");
  const { OpenBotDatabase } = await import("../src/backend/openbot-database");
  const userData = join(folder, "user-data");
  const database = new OpenBotDatabase(userData);
  const store = new AgentStore(userData, join(root, "home"), database);
  const mailbox = new MailboxStore(userData, store.sharedRoot, database);
  const service = new AgentService({
    store,
    mailbox,
    browser: idleAgentBrowser,
    preferredProvider: "antigravity",
    offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "antigravity"),
  });
  const close = async () => {
    await runCauseEffect(service.stop());
    database.close();
  };
  return { service, store, database, log, close };
}

async function limitAfterCommand(
  name: string,
  notice: string,
  mode: "automatic" | "started-work" | "none" = "automatic",
): Promise<{ name: string; notice: string; texts: string[] }> {
  const { service, store, database, log, close } = await openService(name, { FAKE_BACKUP_MODEL: "1" });
  try {
    await runCauseEffect(service.initialize());
    const agent = await runCauseEffect(
      service.createAgent({
        name: "Limited",
        description: "Reaches a usage limit after a command.",
        avatarSeed: name,
        avatarHue: null,
        provider: "antigravity",
        model: "gemini-fake",
        initialMessage: "linger",
      }),
    );
    const messages = () =>
      database.readConversationPage(agent.id, store.get(agent.id)?.threadId ?? "", { type: "latest" }, 50).messages;
    const shows = (text: string) =>
      waitFor(() => messages().some((message) => message.text.trim() === text), `${name}: the chat shows "${text}"`);
    await shows("The report is ready.");
    if (mode !== "none")
      await runCauseEffect(
        service.updateAgent({
          agentId: agent.id,
          backupModels: {
            automatic: mode === "automatic",
            order: [{ provider: "antigravity", model: "gemini-backup" }],
          },
        }),
      );
    await runCauseEffect(service.sendMessage({ agentId: agent.id, text: "second" }));
    await shows("Answer to second.");
    const prompts = async () => (await readJsonl<LogEntry>(log)).filter((entry) => entry.event === "prompt");
    const before = await prompts();
    await writeFile(join(finishDir, `${before[0]?.sessionId}.limit-end`), notice);
    if (mode === "none") {
      await waitFor(
        () =>
          service
            .listQueue(agent.id)
            .deliveries.some(
              (delivery) =>
                delivery.status === "queued" &&
                delivery.text === "linger" &&
                service.queuedWait(delivery.id)?.reason === "usage-limit",
            ),
        `${name}: the original request waits at the limit`,
      );
      assert.equal(store.get(agent.id)?.model, "gemini-fake");
      assert.equal((await prompts()).length, before.length);
      const texts = messages().map((message) => message.text);
      assert.ok(!texts.some((text) => text.includes(notice.trim())));
      assert.equal(messages().filter((message) => message.itemType === "model-switch:usage-limit").length, 0);
      return { name, notice, texts };
    }
    await shows("The backup finished the work.");
    const continuation = (await prompts()).slice(before.length).map((entry) => entry.text ?? "");
    const texts = messages().map((message) => message.text);
    assert.equal(store.get(agent.id)?.model, "gemini-backup", `${name}: the agent is on its backup model.`);
    assert.equal(continuation.length, 1, `${name}: only one request continues.`);
    assert.match(continuation[0] ?? "", /\blinger\s*$/u, `${name}: the request that started the command continues.`);
    assert.ok(!texts.some((text) => text.includes(notice.trim())), `${name}: the raw limit text is not a reply.`);
    const switched = messages().filter((message) => message.itemType === "model-switch:usage-limit");
    assert.equal(switched.length, 1, `${name}: the chat says why the model changed.`);
    return { name, notice, texts };
  } finally {
    await close();
  }
}

const report: { passed: boolean; cases: { name: string; notice: string; texts: string[] }[]; error?: string } = {
  passed: false,
  cases: [],
};
try {
  report.cases.push(
    await limitAfterCommand(
      "five-hour-limit",
      "\n⚠ RESOURCE_EXHAUSTED (code 429): 5-hour third-party usage limit reached. Switch to Gemini models or wait for your limit to reset.\n",
    ),
  );
  report.cases.push(await limitAfterCommand("spent-quota", "\n⚠ You have exhausted your quota on this model.\n"));
  report.cases.push(await limitAfterCommand("no-backup", "\n⚠ You have exhausted your quota on this model.\n", "none"));
  report.cases.push(
    await limitAfterCommand(
      "started-work-backup",
      "\n⚠ RESOURCE_EXHAUSTED (code 429): 5-hour third-party usage limit reached.\n",
      "started-work",
    ),
  );
  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? error.stack : String(error);
  process.exitCode = 1;
} finally {
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${report.passed ? "PASS" : "FAIL"} ${join(OUT, "report.json")}\n`);
  if (report.error) process.stdout.write(`${report.error}\n`);
}
