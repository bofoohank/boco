import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { AGENT_PROVIDERS, type AgentProviderId } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";

const unusedInCheck = () => Effect.die(new Error("Not used by this check."));

const idleAgentBrowser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unusedInCheck,
  endTakeover: () => {},
  userControlTabFor: () => null,
  awaitUserControlRelease: unusedInCheck,
  resolveUploadTarget: unusedInCheck,
  handleDynamicTool: unusedInCheck,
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

const OUT = resolve(import.meta.dirname, "../.boco-build/chat-delete-provider-history-e2e");
const root = await mkdtemp(join(tmpdir(), "openbot-delete-history-"));
const userData = join(root, "user-data");
const home = join(root, "home");
const claudeConfig = join(root, "claude-config");
const piAgent = join(root, "pi-agent");

process.env.HOME = home;
process.env.CODEX_HOME = join(home, ".codex");
process.env.OPENBOT_CODEX_PATH = join(root, "missing-codex");
process.env.CLAUDE_CONFIG_DIR = claudeConfig;
process.env.PI_CODING_AGENT_DIR = piAgent;
mkdirSync(home, { recursive: true });

const { AgentService } = await import("../src/backend/agent-service");
const { AgentStore } = await import("../src/backend/agent-store");
const { runCauseEffect } = await import("../src/backend/effect-boundary");
const { MailboxStore } = await import("../src/backend/mailbox-store");
const { OpenBotDatabase } = await import("../src/backend/openbot-database");

const report: { checks: { name: string; passed: boolean }[]; passed: boolean; error?: string } = {
  checks: [],
  passed: false,
};

function pass(name: string, condition: boolean) {
  report.checks.push({ name, passed: condition });
  assert.ok(condition, name);
}

function file(path: string, text = "{}\n") {
  mkdirSync(resolve(path, ".."), { recursive: true });
  writeFileSync(path, text);
  return path;
}

const claudeFile = (folder: string, id: string) => file(join(claudeConfig, "projects", folder, `${id}.jsonl`));
const database = new OpenBotDatabase(userData);
const store = new AgentStore(userData, home, database);
const mailbox = new MailboxStore(userData, store.sharedRoot, database);
const agents = new AgentService({
  store,
  mailbox,
  browser: idleAgentBrowser,
  preferredProvider: "codex",
  offProviders: AGENT_PROVIDERS.filter((p) => p !== "codex"),
});
function bind(threadId: string, provider: AgentProviderId, externalSessionId: string) {
  store.database.bindProviderSession({ threadId, provider, externalSessionId, model: "model", effort: "medium" });
}

function extraThread(agentId: string, threadId: string) {
  const now = new Date().toISOString();
  store.database.connection
    .prepare("INSERT INTO projection_threads VALUES (?, ?, ?, NULL, ?, ?, ?)")
    .run(threadId, agentId, "Task", now, now, 0);
}

const profile = (name: string) =>
  runCauseEffect(
    agents.createAgentProfile({ name, description: name, avatarSeed: name.toLowerCase(), avatarHue: null }),
  );

try {
  await runCauseEffect(agents.initialize());
  const chatty = await profile("Chatty");
  const chattyThread = store.ensureThreadIdNow(chatty.id);
  extraThread(chatty.id, "chatty-side-thread");
  const chatIds = Array.from({ length: 7 }, (_, index) => `7777777${index}-7777-4777-8777-777777777777`);
  const [
    oldClaude = "",
    activeClaude = "",
    sideClaude = "",
    keptChat = "",
    channelClaude = "",
    unreadClaude = "",
    newClaude = "",
  ] = chatIds;
  const chatFile = (id: string) => claudeFile("-agents-chatty", id);
  const chatFiles = {
    old: chatFile(oldClaude),
    active: chatFile(activeClaude),
    side: chatFile(sideClaude),
    kept: chatFile(keptChat),
    channel: chatFile(channelClaude),
  };
  bind(chattyThread, "claude", oldClaude);
  bind("chatty-side-thread", "claude", sideClaude);
  bind(chattyThread, "claude", activeClaude);
  const stage = (threadId: string) => {
    const session = store.database.listProviderSessions(threadId).at(-1);
    assert.ok(session, "The thread has no session.");
    store.database.ensureProviderHistoryImport({
      sessionId: session.id,
      threadId,
      provider: session.provider,
      externalSessionId: session.externalSessionId,
    });
    store.database.stageProviderHistoryFragment({
      sessionId: session.id,
      fragment: {
        turnId: `turn-${threadId}`,
        items: [{ id: "item-1", type: "agentMessage", text: "SECRET" }],
        complete: false,
      },
    });
    return () => ({
      items: store.database.stagedProviderHistoryItems({ sessionId: session.id, turnId: `turn-${threadId}` }).length,
      state: store.database.providerHistoryImport(session.id)?.state,
    });
  };
  const chatImport = stage(chattyThread);
  pass("the test stages one provider item of the chat", chatImport().items === 1);
  await runCauseEffect(agents.deleteAgentHistory(chatty.id));
  pass("Delete history of a chat deletes its active Claude transcript", !existsSync(chatFiles.active));
  pass("Delete history of a chat deletes the transcript of its earlier session", !existsSync(chatFiles.old));
  pass("Delete history of a chat keeps the transcript of a side thread", existsSync(chatFiles.side));
  pass(
    "Delete history of a chat deletes the staged provider items and closes the import",
    chatImport().items === 0 && chatImport().state === "complete",
  );
  pass(
    "Delete history of a chat keeps the agent and its session records inactive",
    agents.listAgents().some((agent) => agent.id === chatty.id) &&
      store.database.listProviderSessions(chattyThread).every((session) => session.state === "inactive"),
  );
  bind(chattyThread, "claude", keptChat);
  const keptImport = stage(chattyThread);
  await runCauseEffect(agents.deleteAgentHistory(chatty.id, "keep"));
  pass("Delete history for an older client keeps the Claude transcript", existsSync(chatFiles.kept));
  pass("Delete history for an older client deletes the staged provider items", keptImport().items === 0);

  bind(chattyThread, "claude", unreadClaude);
  chatFile(unreadClaude);
  const newTurnFile = chatFile(newClaude);
  const deactivate = store.database.deactivateProviderSessions.bind(store.database);
  store.database.deactivateProviderSessions = (threadId) => {
    deactivate(threadId);
    if (threadId === chattyThread) bind(chattyThread, "claude", newClaude);
  };
  await runCauseEffect(agents.deleteAgentHistory(chatty.id));
  store.database.deactivateProviderSessions = deactivate;
  const [unreadSession, newSession] = store.database.listProviderSessions(chattyThread).slice(-2);
  assert.ok(unreadSession && newSession, "The chat has no two last sessions.");
  pass(
    "a session without an import record is closed, so the next start does not read it again",
    store.database.providerHistoryImport(unreadSession.id)?.state === "complete",
  );
  pass(
    "a session that starts while the old one closes stays active, with its transcript",
    newSession.externalSessionId === newClaude && newSession.state === "active" && existsSync(newTurnFile),
  );

  const channelId = randomUUID();
  const person = { id: "local", name: "Alex" };
  await runCauseEffect(
    agents.channels.command(
      {
        type: "save",
        operationId: randomUUID(),
        channelId,
        draft: {
          name: "team",
          title: "",
          instructions: "",
          members: [{ agentId: chatty.id }],
          leadAgentId: chatty.id,
        },
      },
      person,
    ),
  );
  const channelThread = agents.channels.store.context(channelId, chatty.id).threadId;
  bind(channelThread, "claude", channelClaude);
  const channelImport = stage(channelThread);
  await runCauseEffect(agents.deleteChannelHistory(channelId));
  pass("Delete history of a channel deletes the member's Claude transcript", !existsSync(chatFiles.channel));
  pass("Delete history of a channel deletes the staged provider items", channelImport().items === 0);
  pass("Delete history of a channel keeps the transcript of the member's side thread", existsSync(chatFiles.side));

  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? error.stack : String(error);
  process.exitCode = 1;
} finally {
  await runCauseEffect(agents.stop()).catch(() => {});
  database.close();
  await mkdir(OUT, { recursive: true });
  writeFileSync(join(OUT, "report.json"), JSON.stringify(report, null, 2));
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
