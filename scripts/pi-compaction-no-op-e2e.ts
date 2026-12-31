import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { mkdirSync, writeFileSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS, type AgentContextState } from "@openbot/contracts/ipc";
import { sourceText } from "@openbot/i18n/source";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import type { AgentClient, DiagnosticOrigin } from "../src/backend/agent-client";
import type { AgentCliInfo } from "../src/backend/cli";
import type { AppServerNotification, AppServerRequest, RequestId, ResponseDecoder } from "../src/backend/protocol";
import { providerSync } from "../src/backend/provider-client-effects";
import { installFakeAgent, readJsonl } from "./provider-fakes/host";

const unused = () => Effect.die(new Error("Not used by this check."));
const idleAgentBrowser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  prepareSecret: unused,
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

async function waitForProvider<T>(
  label: string,
  sample: () => T | null | undefined | false | Promise<T | null | undefined | false>,
  timeout = 10_000,
): Promise<T> {
  const started = performance.now();
  for (;;) {
    const value = await sample();
    if (value) return value;
    if (performance.now() - started > timeout) throw new Error(`Timed out waiting for ${label}.`);
    await new Promise((done) => setTimeout(done, 20));
  }
}

const OUT = resolve(import.meta.dirname, "../.boco-build/pi-compaction-no-op-e2e");
const root = await mkdtemp(join(tmpdir(), "openbot-pi-compaction-no-op-"));
const userData = join(root, "user-data");
const home = join(root, "home");
const piDirectory = join(root, "pi-agent");
const executable = join(root, "bin", "pi");
const logPath = join(root, "pi.jsonl");
const MODEL = "openrouter/fake/no-op";
const CONTEXT_WINDOW = 1_000_000;
const SUMMED_TOKENS = 1_500_000;
const FULL_TOKENS = 900_000;

process.env.OPENBOT_PI_PATH = executable;
process.env.PI_CODING_AGENT_DIR = piDirectory;
mkdirSync(home, { recursive: true });
mkdirSync(piDirectory, { recursive: true });
writeFileSync(join(piDirectory, "auth.json"), JSON.stringify({ openrouter: { type: "api_key", key: "fake" } }));
await installFakeAgent(executable, "pi-compaction-no-op", { FAKE_LOG: logPath, FAKE_DIR: root });

const { AgentService } = await import("../src/backend/agent-service");
const { AgentStore } = await import("../src/backend/agent-store");
const { runCauseEffect } = await import("../src/backend/effect-boundary");
const { MailboxStore } = await import("../src/backend/mailbox-store");
const { OpenBotDatabase } = await import("../src/backend/openbot-database");
const { requireProviderDriver } = await import("../src/backend/provider-drivers");

interface ClientEvents {
  notification: [notification: AppServerNotification];
  request: [request: AppServerRequest];
  exit: [error: Error];
  diagnostic: [message: string, origin?: DiagnosticOrigin];
}

class PiStandIn extends EventEmitter<ClientEvents> implements AgentClient {
  readonly provider = "pi";
  readonly contextCompaction = "request";
  readonly #real: AgentClient;

  constructor(cli: AgentCliInfo) {
    super();
    this.#real = requireProviderDriver("pi").createClient(cli, 10_000, {
      apiKey: () => null,
      customProviders: () => [],
      mcpServers: () => [],
      promptCacheTtl: () => "1h",
    });
    this.#real.on("notification", (notification) => this.emit("notification", notification));
    this.#real.on("request", (request) => this.emit("request", request));
    this.#real.on("diagnostic", (message) => this.emit("diagnostic", message));
  }

  get running(): boolean {
    return this.#real.running;
  }

  cancelCompaction(threadId: string) {
    return this.#real.cancelCompaction?.(threadId) ?? Effect.void;
  }

  start(): void {
    this.#real.start();
  }

  stop() {
    return this.#real.stop();
  }

  promptCacheTtlMs(externalThreadId: string) {
    return this.#real.promptCacheTtlMs?.(externalThreadId) ?? null;
  }

  request<T>(method: string, params: unknown, decoder: ResponseDecoder<T>, timeoutMs?: number) {
    switch (method) {
      case "account/read":
        return providerSync(() => decoder({ account: { type: "pi", email: null } }));
      case "account/rateLimits/read":
        return providerSync(() => decoder({ rateLimits: null, rateLimitsByLimitId: null }));
      case "model/list":
        return providerSync(() => decoder({ data: [{ model: MODEL, displayName: "Fake no-op" }] }));
      default:
        return this.#real.request(method, params, decoder, timeoutMs);
    }
  }

  notify(method: string, params?: unknown): void {
    this.#real.notify(method, params);
  }

  respond(id: RequestId, result: unknown): void {
    this.#real.respond(id, result);
  }

  respondError(id: RequestId, error: Parameters<AgentClient["respondError"]>[1]): void {
    this.#real.respondError(id, error);
  }
}

interface AgentError {
  agentId: string | null;
  code: string;
  message: string;
}

const report: {
  summedUsage?: {
    compactCommands: number;
    manualCompactions: string[];
    errors: AgentError[];
    shownUsedTokens: number | null;
  };
  fullUsage?: { compactCommands: number; errors: AgentError[] };
  passed: boolean;
  failures: string[];
  error?: string;
} = { passed: false, failures: [] };

const database = new OpenBotDatabase(userData);
const store = new AgentStore(userData, home, database);
const mailbox = new MailboxStore(userData, store.sharedRoot, store.database);
const agents = new AgentService({
  store,
  mailbox,
  browser: idleAgentBrowser,
  preferredProvider: "pi",
  offProviders: AGENT_PROVIDERS.filter((provider) => provider !== "pi"),
  clientFactory: (_provider, cli) => new PiStandIn(cli),
  cacheExpiryCompaction: () => false,
  contextCompactionTimeoutMs: 200,
});
const errors: AgentError[] = [];
agents.on("event", (event) => {
  if (event.type === "error") errors.push({ agentId: event.agentId ?? null, code: event.code, message: event.message });
});
const idle = (agentId: string) =>
  !agents.listQueue(agentId).deliveries.some((delivery) => ["queued", "starting", "running"].includes(delivery.status));
const contextState = (agentId: string): AgentContextState | undefined =>
  agents.getRuntimeSnapshot().contextStates?.find((state) => state.agentId === agentId);
const logged = async (event: string) =>
  (await readJsonl<{ event: string }>(logPath)).filter((entry) => entry.event === event).length;
const setContextTokens = (tokens: number) => writeFileSync(join(root, "context-tokens"), String(tokens));

async function createAgent(name: string) {
  const prompts = await logged("prompt");
  const agent = await runCauseEffect(
    agents.createAgent({
      name,
      description: "Checks a Pi compaction with nothing to compact.",
      avatarSeed: name.toLowerCase(),
      avatarHue: null,
      initialMessage: "First message.",
      provider: "pi",
      model: MODEL,
    }),
  );
  await waitForProvider(`the first turn of ${name} to end`, async () => (await logged("prompt")) > prompts);
  await waitForProvider(
    `${name} to be idle`,
    () => idle(agent.id) && contextState(agent.id)?.compaction?.status !== "running",
  );
  return agent;
}

async function compactByHand(agentId: string, previous: string | null): Promise<string> {
  await runCauseEffect(agents.compactAgentContext(agentId));
  const compaction = await waitForProvider("the compaction to end", () => {
    const current = contextState(agentId)?.compaction;
    return current && current.id !== previous && current.status !== "running" ? current : null;
  });
  return compaction.status;
}

try {
  await runCauseEffect(agents.initialize());

  setContextTokens(SUMMED_TOKENS);
  const gateway = await createAgent("Gateway");
  const secondPrompts = await logged("prompt");
  await runCauseEffect(agents.sendMessage({ agentId: gateway.id, text: "Second message." }));
  await waitForProvider("the second turn to start", async () => (await logged("prompt")) > secondPrompts);
  await waitForProvider("the second turn to end", () => idle(gateway.id));
  const automaticCompactions = await logged("compact");
  const manualCompactions: string[] = [];
  for (let attempt = 0; attempt < 2; attempt += 1) {
    manualCompactions.push(await compactByHand(gateway.id, contextState(gateway.id)?.compaction?.id ?? null));
  }
  const gatewayErrors = errors.filter((error) => error.agentId === gateway.id);
  report.summedUsage = {
    compactCommands: await logged("compact"),
    manualCompactions,
    errors: gatewayErrors,
    shownUsedTokens: contextState(gateway.id)?.usage?.usedTokens ?? null,
  };
  if (automaticCompactions !== 0)
    report.failures.push(`Usage above the window started ${automaticCompactions} automatic compactions.`);
  if (manualCompactions.some((status) => status !== "completed"))
    report.failures.push(`Compactions with nothing to compact ended as ${manualCompactions.join(", ")}.`);
  if (gatewayErrors.length > 0)
    report.failures.push(`Usage above the window gave errors: ${gatewayErrors.map((error) => error.code).join(", ")}.`);
  if ((report.summedUsage.shownUsedTokens ?? 0) > CONTEXT_WINDOW)
    report.failures.push(`The context meter shows ${report.summedUsage.shownUsedTokens} tokens of ${CONTEXT_WINDOW}.`);

  setContextTokens(FULL_TOKENS);
  const compactsBefore = await logged("compact");
  const local = await createAgent("Local");
  const windowMessage = sourceText("error.provider.opencodeContextTooSmall");
  await waitForProvider("the context window message", () =>
    errors.some((error) => error.agentId === local.id && error.message === windowMessage),
  );
  report.fullUsage = {
    compactCommands: (await logged("compact")) - compactsBefore,
    errors: errors.filter((error) => error.agentId === local.id),
  };
  if (report.fullUsage.compactCommands !== 1)
    report.failures.push(`A full session got ${report.fullUsage.compactCommands} compact commands, not 1.`);

  setContextTokens(100_000);
  const timeoutAgent = await createAgent("Timeout");
  writeFileSync(join(root, "hold-compaction"), "1");
  const errorsBefore = errors.length;
  const abortsBefore = await logged("abort");
  await compactByHand(timeoutAgent.id, null);
  await waitForProvider("Pi abort after compaction timeout", async () => (await logged("abort")) > abortsBefore);
  await new Promise((done) => setTimeout(done, 100));
  assert.equal(errors.length - errorsBefore, 1);
  assert.equal(errors.at(-1)?.code, "context_compaction_timeout");
  assert.ok(!errors.at(-1)?.message.includes("Pi request timed out"));
  report.passed = report.failures.length === 0;
} catch (error) {
  report.error = error instanceof Error ? (error.stack ?? error.message) : String(error);
} finally {
  await runCauseEffect(agents.stop()).catch(() => {});
  database.close();
  await rm(root, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const output = `${JSON.stringify(report, null, 2)}\n`;
  writeFileSync(join(OUT, "report.json"), output);
  process.stdout.write(output);
  if (!report.passed) process.exitCode = 1;
}
