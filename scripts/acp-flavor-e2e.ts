import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS, PLAN_CONTINUATION_ITEM_TYPE, TURN_FAILURE_NOTICE_ITEM_TYPE } from "@openbot/contracts/ipc";
import { sourceText } from "@openbot/i18n/source";
import { Effect } from "effect";
import { AcpAgentClient } from "../src/backend/acp-client";
import { type AcpFlavor, customAgentFlavor, HERMES_ACP_FLAVOR } from "../src/backend/acp-flavor";
import { isMissingProviderSessionError } from "../src/backend/agent/thread-items";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import type { AgentClient } from "../src/backend/agent-client";
import { AgentService } from "../src/backend/agent-service";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { type AppServerNotification, getRecord, getString } from "../src/backend/protocol";
import { requireProviderDriver } from "../src/backend/provider-drivers";
import { CustomAgentStore } from "../src/main/custom-agent-store";
import { installFakeAgent, readJsonl, runTurn, startThread, stopClients, xorCipher } from "./provider-fakes/host";

const OUT = resolve(import.meta.dirname, "../.boco-build/acp-flavor-e2e");

const COMMANDS = ["omp", "other-agent"] as const;
type Command = (typeof COMMANDS)[number];
type Outcome = "replaced" | "kept" | "restored";
type Expected = readonly [Outcome, number];
const BOTH_REPLACED: Readonly<Record<Command, Expected>> = { omp: ["replaced", 1], "other-agent": ["replaced", 1] };
const BOTH_KEPT: Readonly<Record<Command, Expected>> = { omp: ["kept", 1], "other-agent": ["kept", 1] };
const CUSTOM_AGENT_ONLY: Readonly<Record<Command, Expected>> = { omp: ["kept", 1], "other-agent": ["replaced", 1] };
const REFUSED_TWICE: Readonly<Record<Command, Expected>> = { omp: ["kept", 1], "other-agent": ["replaced", 2] };
const LOAD_ERRORS = [
  ["unsupported", BOTH_REPLACED],
  ["unsupported-other", BOTH_KEPT],
  ["not-found", BOTH_REPLACED],
  ["session-not-found", BOTH_REPLACED],
  ["session-not-found-other", BOTH_KEPT],
  ["internal", BOTH_KEPT],
  ["model-refused", REFUSED_TWICE],
  ["model-refused-once", { omp: ["kept", 1], "other-agent": ["restored", 2] }],
  ["model-refused-then-not-found", { omp: ["kept", 1], "other-agent": ["replaced", 2] }],
  ["model-refused-sign-in", BOTH_KEPT],
  ["model-refused-unavailable", BOTH_KEPT],
  ["model-refused-usage-limit", BOTH_KEPT],
  ["model-refused-locked", BOTH_KEPT],
  ["model-refused-disk", BOTH_KEPT],
  ["model-refused-mcp", BOTH_KEPT],
  ["session-refused-locked", BOTH_KEPT],
  ["model-refused-disk-full", BOTH_KEPT],
  ["model-refused-mcp-connect", BOTH_KEPT],
  ["model-refused-tagged", REFUSED_TWICE],
  ["model-refused-because", BOTH_KEPT],
  ["model-refused-parenthesis", BOTH_KEPT],
  ["model-refused-in-message", REFUSED_TWICE],
  ["model-refused-alias", REFUSED_TWICE],
  ["model-list-failed", BOTH_KEPT],
  ["damaged-store", BOTH_REPLACED],
  ["damaged-store-bare", CUSTOM_AGENT_ONLY],
  ["internal-classified", BOTH_KEPT],
  ["unreadable-store", BOTH_REPLACED],
  ["other-31002", BOTH_KEPT],
  ["invalid-id", CUSTOM_AGENT_ONLY],
  ["invalid-id-other", BOTH_KEPT],
  ["unknown-id", CUSTOM_AGENT_ONLY],
  ["unknown-id-other", BOTH_KEPT],
] as const satisfies readonly (readonly [string, Readonly<Record<Command, Expected>>])[];
type LoadError = (typeof LOAD_ERRORS)[number][0];

interface CaseResult {
  command: (typeof COMMANDS)[number];
  loadError: LoadError;
  loads: number;
  outcome: Outcome;
  diagnostics: string[];
}

const HERMES_FLAVORS: readonly { name: string; provider: "hermes" | "acp"; flavor: AcpFlavor }[] = [
  { name: "built-in", provider: "hermes", flavor: HERMES_ACP_FLAVOR },
  { name: "custom", provider: "acp", flavor: customAgentFlavor("hermes") },
];
const HERMES_LABEL = "Hermes";
const NO_ANSWER = sourceText("error.provider.acpNoAnswer", { provider: HERMES_LABEL });
const PARTIAL_WITH_NOTICE =
  "The release notes\n\n⚠️ No reply: scripted didn't produce a reply this time, even after retries. Send `continue` to try again, or switch models with /model.";
const HERMES_TURNS = [
  {
    prompt: "UNEXPLAINED",
    answerOptional: false,
    status: "failed",
    reply: "",
    error: sourceText("error.provider.hermesTurnFailed"),
  },
  { prompt: "NOTICE", answerOptional: false, status: "failed", reply: "", error: NO_ANSWER },
  { prompt: "GERMAN", answerOptional: false, status: "failed", reply: "", error: NO_ANSWER },
  { prompt: "PREFIXLESS", answerOptional: false, status: "failed", reply: "", error: NO_ANSWER },
  { prompt: "TOOL NOTICE", answerOptional: false, status: "failed", reply: "", error: NO_ANSWER },
  { prompt: "TOOL NOTICE", answerOptional: true, status: "completed", reply: "", error: null },
  { prompt: "TOOL ANSWER", answerOptional: false, status: "completed", reply: "Done.", error: null },
  { prompt: "PARTIAL", answerOptional: false, status: "completed", reply: PARTIAL_WITH_NOTICE, error: null },
] as const;

const BLOCK_ANSWER = "The answer is 42.";
const HERMES_REASONING_BLOCK_CASES = [
  ["STREAMED", BLOCK_ANSWER, []],
  ["SINGLE", BLOCK_ANSWER, []],
  ["UNSTREAMED", BLOCK_ANSWER, []],
  ["QUOTE", BLOCK_ANSWER, []],
  ["SUBTEXT", BLOCK_ANSWER, []],
  ["THOUGHT", BLOCK_ANSWER, ["weigh it"]],
  ["NEW_TEXT", "Checked.\n\nSomething else.", []],
  ["NOT_BLOCK", "💭 **Idea:** cache the result.\n\nThen reuse it.", []],
  ["INDENTED", "    bun install", []],
  ["BLOCK_INDENTED", "    bun install", []],
] as const;

interface HermesBlockCase {
  flavor: string;
  prompt: string;
  status: string | null;
  error: string | null;
  answers: string[];
  thoughts: string[];
}

async function runItemsTurn(client: AgentClient, threadId: string, text: string): Promise<HermesBlockCase> {
  const items: { phase: string | null; text: string }[] = [];
  const listener = (notification: AppServerNotification) => {
    if (notification.method !== "item/completed" || getString(notification.params, "threadId") !== threadId) return;
    const item = getRecord(notification.params, "item");
    items.push({ phase: getString(item, "phase"), text: getString(item, "text") ?? "" });
  };
  client.on("notification", listener);
  try {
    const result = await runTurn(client, threadId, { text, timeoutMs: 10_000 });
    return {
      flavor: "",
      prompt: text,
      status: result.status,
      error: result.error,
      answers: items.filter((item) => item.phase === "final_answer").map((item) => item.text),
      thoughts: items.filter((item) => item.phase === "commentary").map((item) => item.text),
    };
  } finally {
    client.off("notification", listener);
  }
}

interface HermesCase {
  flavor: string;
  prompt: string;
  answerOptional: boolean;
  status: string | null;
  reply: string;
  error: string | null;
}

interface RelayPlanContinuation {
  firstEmpty: { status: string; prompts: number; errors: string[] };
  status: string | null;
  prompts: number;
  errors: string[];
  notes: string[];
  unansweredErrors: string[];
  teammateResult: { status: string; teammateWorks: boolean; errors: string[] } | null;
}

interface Report {
  passed: boolean;
  cases: CaseResult[];
  hermesEmptyReply: HermesCase[];
  hermesReasoningBlocks: HermesBlockCase[];
  relayPlanContinuation: RelayPlanContinuation | null;
  cursorPlanContinuation: RelayPlanContinuation | null;
}

async function waitForProvider<T>(condition: string, sample: () => T | null | undefined | false): Promise<T> {
  const deadline = performance.now() + 30_000;
  do {
    const value = sample();
    if (value) return value;
    await new Promise<void>((done) => setTimeout(done, 25));
  } while (performance.now() <= deadline);
  throw new Error(`Timed out waiting for ${condition}.`);
}

const RELAY_AGENT_ID = "relay-agent";
const RELAY_MODEL = `${RELAY_AGENT_ID}/relay`;
const RELAY_REQUEST = "DISPATCH the report job";
const UNANSWERED_REQUEST = "Stay silent";
const CURSOR_VERSION = "2026.12.02-5c6ebdc";
const SETTLED = ["completed", "failed", "interrupted", "cancelled"];

const unusedBrowserCall = () => Effect.die(new Error("Not used by this check."));
const noBrowser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unusedBrowserCall,
  endTakeover: () => {},
  userControlTabFor: () => null,
  awaitUserControlRelease: unusedBrowserCall,
  resolveUploadTarget: unusedBrowserCall,
  handleDynamicTool: unusedBrowserCall,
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

async function runRelayPlanContinuation(
  parent: string,
  provider: "acp" | "cursor",
  model: string,
): Promise<RelayPlanContinuation> {
  const root = join(parent, `${provider}-relay`);
  const executable = join(root, "bin", "relay");
  const log = join(root, "relay.jsonl");
  const release = join(root, "release");
  const userData = join(root, "user-data");
  await installFakeAgent(executable, "acp-plan-relay", {
    FAKE_LOG: log,
    FAKE_RELEASE: release,
    FAKE_VERSION: CURSOR_VERSION,
  });
  process.env.OPENBOT_CURSOR_PATH = executable;
  process.env.CURSOR_DATA_DIR = join(root, "cursor-data");
  const customAgents = new CustomAgentStore({ path: join(root, "agents.json"), cipher: xorCipher });
  await runCauseEffect(customAgents.load());
  await runCauseEffect(
    customAgents.save({ id: RELAY_AGENT_ID, name: "Relay", command: executable, args: [], env: [], usagePrompt: null }),
  );
  const database = new OpenBotDatabase(userData);
  const store = new AgentStore(userData, join(root, "home"), database);
  const agents = new AgentService({
    store,
    mailbox: new MailboxStore(userData, store.sharedRoot, store.database),
    browser: noBrowser,
    preferredProvider: provider,
    offProviders: AGENT_PROVIDERS.filter((other) => other !== provider),
    credentials: {
      apiKey: () => null,
      customProviders: () => [],
      mcpServers: () => [],
      customAgents: () => customAgents.configs(),
    },
    cacheExpiryCompaction: () => false,
  });
  const errors: string[] = [];
  agents.on("event", (event) => {
    if (event.type === "error") errors.push(event.message);
  });
  const idle = (agentId: string) =>
    !agents
      .listQueue(agentId)
      .deliveries.some((delivery) => ["queued", "starting", "running"].includes(delivery.status));
  const prompts = async () =>
    (await readJsonl<{ method: string; text?: string }>(log)).filter((entry) => entry.method === "session/prompt");
  try {
    await runCauseEffect(agents.initialize());
    const createAgent = async (name: string) => {
      const created = await runCauseEffect(
        agents.createAgent({
          name,
          description: "Sends work to a webhook.",
          avatarSeed: "relay",
          avatarHue: null,
          initialMessage: "ANSWER the first message",
          provider,
          model,
        }),
      );
      await waitForProvider(
        `the first turn of ${name} to end`,
        () => idle(created.id) && agents.listQueue(created.id).deliveries.length,
      );
      return created;
    };
    const agent = await createAgent("Relay");
    const threadId = store.list().find((item) => item.id === agent.id)?.threadId;
    if (!threadId) throw new Error("The relay agent has no chat thread.");
    const promptsBefore = (await prompts()).length;
    const errorsBefore = errors.length;
    await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: RELAY_REQUEST }));
    const settle = (text: string) =>
      waitForProvider(`the request "${text}" to settle`, () => {
        const found = agents.listQueue(agent.id).deliveries.find((item) => item.text === text);
        return found && SETTLED.includes(found.status) && idle(agent.id) ? found : null;
      });
    const delivery = await settle(RELAY_REQUEST);
    const shown = database.readConversationPage(agent.id, threadId, { type: "latest" }, 200).messages;
    const turnStart = shown.findLastIndex((message) => message.author === "user" && message.text === RELAY_REQUEST);
    const promptCount = (await prompts()).length - promptsBefore;
    const errorsAfterPlan = errors.length;
    const emptyPrompts = (await prompts()).length;
    const emptyErrors = errors.length;
    const emptyText = "EMPTY first request after the plan";
    await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: emptyText }));
    const empty = await settle(emptyText);
    const firstEmpty = {
      status: empty.status,
      prompts: (await prompts()).length - emptyPrompts,
      errors: errors.slice(emptyErrors),
    };
    assert.equal(firstEmpty.status, "failed", "An empty first request still fails.");
    assert.equal(firstEmpty.prompts, 1, "An empty first request does not retry.");
    assert.ok(
      firstEmpty.errors.some((error) => error.includes("ended the turn with no answer")),
      "An empty first request still has its error.",
    );

    const errorsBeforeUnanswered = errors.length;
    await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: UNANSWERED_REQUEST }));
    await settle(UNANSWERED_REQUEST);
    const unansweredErrors = errors.slice(errorsBeforeUnanswered);
    const readTeammateResult = async () => {
      const [quick, slow] = [await createAgent("Quick"), await createAgent("Slow")];
      const errorsBeforeTeam = errors.length;
      await runCauseEffect(agents.sendMessage({ agentId: agent.id, text: `TEAM ${quick.id} ${slow.id}` }));
      const result = await waitForProvider("the turn for the first teammate result to settle", () => {
        const found = agents.listQueue(agent.id).deliveries.find((item) => item.sender.kind === "agent");
        return found && SETTLED.includes(found.status) && idle(agent.id) ? found : null;
      });
      const teammate = {
        status: result.status,
        teammateWorks: !idle(slow.id),
        errors: errors.slice(errorsBeforeTeam),
      };
      await writeFile(release, "");
      await waitForProvider("the slow teammate to end", () => idle(slow.id) && idle(agent.id));
      return teammate;
    };
    const teammateResult = provider === "cursor" ? await readTeammateResult() : null;
    return {
      firstEmpty,
      status: delivery.status,
      prompts: promptCount,
      errors: errors.slice(errorsBefore, errorsAfterPlan),
      unansweredErrors,
      teammateResult,
      notes: shown
        .slice(turnStart + 1)
        .filter(
          (message) =>
            message.itemType === PLAN_CONTINUATION_ITEM_TYPE || message.itemType === TURN_FAILURE_NOTICE_ITEM_TYPE,
        )
        .map((message) => message.text),
    };
  } finally {
    await runCauseEffect(agents.stop()).catch(() => {});
    database.close();
  }
}

const root = await mkdtemp(join(tmpdir(), "openbot-acp-flavor-e2e-"));
const report: Report = {
  passed: false,
  cases: [],
  hermesEmptyReply: [],
  hermesReasoningBlocks: [],
  relayPlanContinuation: null,
  cursorPlanContinuation: null,
};
const clients: AgentClient[] = [];

try {
  if (!process.argv.includes("--relay-only")) {
    const workspace = join(root, "workspace");
    await mkdir(workspace);
    const stores: CustomAgentStore[] = [];
    const agents: {
      id: string;
      command: (typeof COMMANDS)[number];
      loadError: LoadError;
      outcome: Outcome;
      loads: number;
      log: string;
    }[] = [];
    for (const command of COMMANDS) {
      const executable = join(root, "bin", command);
      await installFakeAgent(executable, "session-errors");
      for (const [loadError, expected] of LOAD_ERRORS) {
        const [outcome, loads] = expected[command];
        const store = new CustomAgentStore({
          path: join(root, `${command}-${loadError}-agents.json`),
          cipher: xorCipher,
        });
        await runCauseEffect(store.load());
        stores.push(store);
        const agent = {
          id: `${command}-${loadError}`,
          command,
          loadError,
          outcome,
          loads,
          log: join(root, `${command}-${loadError}.jsonl`),
        };
        agents.push(agent);
        await runCauseEffect(
          store.save({
            id: agent.id,
            name: agent.id,
            command: executable,
            args: ["acp"],
            env: [
              { name: "FAKE_LOAD_ERROR", value: loadError },
              { name: "FAKE_LOG", value: agent.log },
            ],
            usagePrompt: null,
          }),
        );
      }
    }

    const driver = requireProviderDriver("acp");
    const context = {
      apiKey: () => null,
      customProviders: () => [],
      mcpServers: () => [],
      customAgents: () => stores.flatMap((store) => store.configs()),
    };
    const cli = await runCauseEffect(driver.resolveCli());
    const open = () => {
      const client = driver.createClient(cli, 20_000, context, undefined);
      clients.push(client);
      client.start();
      return client;
    };

    let client = open();
    const threads = new Map<string, string>();
    for (const agent of agents) {
      threads.set(agent.id, await startThread(client, { model: `${agent.id}/default`, cwd: workspace }));
    }
    await runCauseEffect(client.stop());
    client = open();
    const diagnostics: string[] = [];
    client.on("diagnostic", (message) => diagnostics.push(message));
    for (const agent of agents) {
      const threadId = threads.get(agent.id);
      const before = diagnostics.length;
      const resumed = await runCauseEffect(
        client.request("thread/resume", { threadId, model: `${agent.id}/default`, cwd: workspace }, (v) => v),
      ).then(
        () => null,
        (error: unknown) => error,
      );
      const requests = await readJsonl<{ method: string }>(agent.log);
      const result: CaseResult = {
        command: agent.command,
        loadError: agent.loadError,
        loads: requests.filter((request) => request.method === "session/load").length,
        outcome: resumed === null ? "restored" : isMissingProviderSessionError(resumed, "acp") ? "replaced" : "kept",
        diagnostics: diagnostics.slice(before),
      };
      report.cases.push(result);
      assert.ok(
        resumed === null || resumed instanceof Error,
        `${agent.id}: thread/resume works or fails with an error.`,
      );
      assert.equal(result.loads, agent.loads, `${agent.id}: the new process loads the saved session ${agent.loads}x.`);
      assert.equal(result.outcome, agent.outcome, `${agent.id}: the ${agent.loadError} error.`);
      if (agent.outcome !== "kept") {
        assert.deepEqual(result.diagnostics, [], `${agent.id}: a recovered load reports no diagnostic.`);
      }
    }

    const hermes = join(root, "hermes", "bin", "hermes");
    await installFakeAgent(hermes, "hermes-empty-reply", { FAKE_LOG: join(root, "hermes.jsonl") });
    for (const entry of HERMES_FLAVORS) {
      const hermesClient = new AcpAgentClient({ executable: hermes, version: "0.23.3", source: "managed" }, 20_000, {
        provider: entry.provider,
        flavor: entry.flavor,
        argv: ["acp"],
        env: {},
        label: HERMES_LABEL,
        signInMessage: "Sign in to the fake Hermes.",
      });
      clients.push(hermesClient);
      hermesClient.start();
      const threadId = await startThread(hermesClient, { cwd: workspace });
      for (const turn of HERMES_TURNS) {
        const result = await runTurn(hermesClient, threadId, {
          text: turn.prompt,
          answerOptional: turn.answerOptional,
          timeoutMs: 30_000,
        });
        report.hermesEmptyReply.push({
          flavor: entry.name,
          prompt: turn.prompt,
          answerOptional: turn.answerOptional,
          ...result,
        });
        const name = `${entry.name} Hermes, ${turn.prompt}${turn.answerOptional ? ", answer optional" : ""}`;
        assert.equal(result.status, turn.status, `${name}: the turn status.`);
        assert.equal(result.reply, turn.reply, `${name}: the Hermes empty-reply notice is not the agent's reply.`);
        if (turn.prompt === "UNEXPLAINED") assert.doesNotMatch(result.error ?? "", /MCP/i);
        assert.equal(result.error, turn.error, `${name}: the turn error.`);
      }
      for (const [prompt, answer, thoughts] of HERMES_REASONING_BLOCK_CASES) {
        const result = { ...(await runItemsTurn(hermesClient, threadId, `BLOCK:${prompt}`)), flavor: entry.name };
        report.hermesReasoningBlocks.push(result);
        const name = `${entry.name} Hermes, reasoning block ${prompt}`;
        assert.equal(result.status, "completed", `${name}: the turn status.`);
        assert.deepEqual(result.answers, [answer], `${name}: the reply holds only the answer.`);
        assert.deepEqual(result.thoughts, thoughts, `${name}: the thinking stays a separate step.`);
      }
      const notice = { ...(await runItemsTurn(hermesClient, threadId, "BLOCK:NOTICE")), flavor: entry.name };
      report.hermesReasoningBlocks.push(notice);
      assert.equal(notice.status, "failed", `${entry.name} Hermes, empty-reply notice after a reasoning block.`);
      assert.equal(notice.error, NO_ANSWER, `${entry.name} Hermes, empty-reply notice after a reasoning block.`);
      assert.deepEqual(notice.answers, [], `${entry.name} Hermes, the notice is not the agent's reply.`);
    }
  }
  report.relayPlanContinuation = await runRelayPlanContinuation(root, "acp", RELAY_MODEL);
  report.cursorPlanContinuation = await runRelayPlanContinuation(root, "cursor", "relay");
  for (const [provider, plan] of [
    ["Relay", report.relayPlanContinuation],
    ["Cursor", report.cursorPlanContinuation],
  ] as const) {
    assert.equal(plan.status, "completed", `${provider}: the plan request ends as completed.`);
    assert.equal(plan.prompts, 2, `${provider}: the plan gets one automatic continuation.`);
    assert.deepEqual(plan.errors, [], `${provider}: the empty plan continuation stays quiet.`);
    assert.deepEqual(
      plan.notes,
      [sourceText("status.agent.planContinues", { current: 1, limit: 30 }), sourceText("status.agent.planStopped")],
      `${provider}: the plan has no retry warning.`,
    );
    assert.deepEqual(
      plan.unansweredErrors,
      [sourceText("error.provider.acpNoAnswer", { provider })],
      `${provider}: an empty user request shows an error.`,
    );
  }
  assert.deepEqual(
    report.cursorPlanContinuation.teammateResult,
    { status: "completed", teammateWorks: true, errors: [] },
    "Cursor: a teammate result stays quiet while another teammate works.",
  );

  report.passed = true;
} finally {
  await stopClients(clients);
  await rm(root, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
