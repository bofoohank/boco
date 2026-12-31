import assert from "node:assert/strict";
import { mkdir, mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import type { AgentModelOption } from "@openbot/contracts/ipc";
import { AcpAgentClient } from "../src/backend/acp-client";
import { type AcpFlavor, customAgentFlavor, HERMES_ACP_FLAVOR } from "../src/backend/acp-flavor";
import { generateTextWithoutTools } from "../src/backend/agent/profile-generation";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { installFakeAgent, readJsonl, runTurn, startThread, stopClients } from "./provider-fakes/host";

const HERMES_LABEL = "Hermes";
async function waitForProvider(label: string, ready: () => Promise<boolean>, timeout: number): Promise<void> {
  const deadline = Date.now() + timeout;
  while (!(await ready())) {
    if (Date.now() > deadline) throw new Error(`Timed out waiting for ${label}`);
    await delay(10);
  }
}

const HERMES_DELETE_PREFIXES: Readonly<Record<string, string>> = {
  "built-in": "sessions delete local-",
  custom: "--profile acp sessions delete local-",
  "custom-profile-last": "--profile work sessions delete local-",
};

const HERMES_SESSION_AGENTS: readonly {
  name: string;
  provider: "hermes" | "acp";
  flavor: AcpFlavor;
  argv: readonly string[];
  env: Readonly<Record<string, string>>;
}[] = [
  { name: "built-in", provider: "hermes", flavor: HERMES_ACP_FLAVOR, argv: ["acp"], env: {} },
  {
    name: "custom",
    provider: "acp",
    flavor: customAgentFlavor("hermes"),
    argv: ["--profile", "acp", "acp", "--yolo"],
    env: {},
  },
  {
    name: "custom-profile-last",
    provider: "acp",
    flavor: customAgentFlavor("hermes"),
    argv: ["acp", "--yolo", "--profile", "work"],
    env: {},
  },
  { name: "hermes-acp", provider: "acp", flavor: customAgentFlavor("hermes-acp"), argv: [], env: {} },
  {
    name: "deletes over ACP",
    provider: "hermes",
    flavor: HERMES_ACP_FLAVOR,
    argv: ["acp"],
    env: { FAKE_DELETES: "1" },
  },
];

interface HermesHelperSessions {
  agent: string;
  created: number;
  kept: number;
  chatKept: boolean;
  chatReply: string;
  helperReply: string;
  failedHelper: boolean;
  commands: string[];
}

async function runHermesHelperSessions(
  directory: string,
  workspace: string,
  agent: (typeof HERMES_SESSION_AGENTS)[number],
): Promise<HermesHelperSessions> {
  const executable = join(directory, "bin", "hermes");
  const log = join(directory, "log.jsonl");
  const store = join(directory, "sessions");
  await installFakeAgent(executable, "hermes-saved-sessions", { FAKE_LOG: log, FAKE_STORE: store, ...agent.env });
  const createClient = (profileGeneration: boolean) =>
    new AcpAgentClient({ executable, version: "1.0.3", source: "managed" }, 20_000, {
      provider: agent.provider,
      flavor: agent.flavor,
      argv: agent.argv,
      env: {},
      label: HERMES_LABEL,
      signInMessage: "Sign in to the fake Hermes.",
      profileGeneration,
    });
  const model: AgentModelOption = {
    provider: agent.provider,
    id: "scripted",
    name: "Scripted",
    description: "",
    supportedReasoningEfforts: [],
    defaultReasoningEffort: "medium",
    reasoningEffortConfigurable: false,
  };
  const helper = (prompt: string) => runCauseEffect(generateTextWithoutTools(createClient(true), model, prompt));
  const client = createClient(false);
  try {
    client.start();
    const chat = await startThread(client, { cwd: workspace });
    await runTurn(client, chat, { text: "hello", timeoutMs: 10_000 });
    const helperReply = await helper("OpenBot finish check.");
    await helper("OpenBot finish check. BUSY");
    const failedHelper = await helper("OpenBot finish check. FAIL").then(
      () => false,
      () => true,
    );
    const cleans = agent.name !== "hermes-acp";
    if (cleans)
      await waitForProvider(
        `the ${agent.name} agent to keep only the chat session`,
        async () => (await readdir(store)).length === 1,
        30_000,
      );
    const chatReply = (await runTurn(client, chat, { text: "again", timeoutMs: 10_000 })).reply;
    const entries = await readJsonl<{ event: string; args?: string[]; sessionId?: string }>(log);
    const kept = await readdir(store);
    return {
      agent: agent.name,
      created: entries.filter((entry) => entry.event === "created").length,
      kept: kept.length,
      chatKept: kept.includes(chat),
      chatReply,
      helperReply,
      failedHelper,
      commands: entries.flatMap((entry) => (entry.event === "command" ? [(entry.args ?? []).join(" ")] : [])),
    };
  } finally {
    await stopClients([client]);
  }
}

const root = await mkdtemp(join(tmpdir(), "boco-hermes-sessions-"));
const reports: HermesHelperSessions[] = [];
try {
  const workspace = join(root, "workspace");
  await mkdir(workspace);
  for (const agent of HERMES_SESSION_AGENTS) {
    const found = await runHermesHelperSessions(join(root, agent.name.replaceAll(" ", "-")), workspace, agent);
    reports.push(found);
    assert.ok(found.created > 1);
    assert.equal(found.chatKept, true);
    assert.equal(found.chatReply, "Done.");
    assert.equal(found.helperReply, "Done.");
    assert.ok(found.failedHelper);
    assert.equal(found.kept, agent.name === "hermes-acp" ? found.created : 1);
    const prefix = HERMES_DELETE_PREFIXES[agent.name];
    assert.equal(found.commands.length, prefix ? 8 : 0);
    assert.ok(found.commands.every((command) => command.startsWith(prefix ?? "none")));
    process.stdout.write(`PASS ${agent.name}\n`);
  }
  await mkdir(".boco-build/extra-perf", { recursive: true });
  await writeFile(".boco-build/extra-perf/hermes-sessions.json", JSON.stringify(reports, null, 2));
} finally {
  await rm(root, { recursive: true, force: true });
}
