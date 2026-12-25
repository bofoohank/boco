import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { AgentService } from "../src/backend/agent-service";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";

const unavailable = () => Effect.die(new Error("Unavailable in this test."));
const browser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unavailable,
  endTakeover: () => {},
  userControlTabFor: () => null,
  awaitUserControlRelease: unavailable,
  resolveUploadTarget: unavailable,
  handleDynamicTool: unavailable,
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

const root = await mkdtemp(join(tmpdir(), "openbot-slash-history-"));
const userData = join(root, "user-data");
const database = new OpenBotDatabase(userData);
const store = new AgentStore(userData, join(root, "home"), database);
const mailbox = new MailboxStore(userData, store.sharedRoot, database);
await runCauseEffect(store.initialize());
await runCauseEffect(mailbox.initialize());
let failPlugin = false;
const agents = new AgentService({
  store,
  mailbox,
  browser,
  pluginCommands: () => new Set(["graphify"]),
  runPluginCommand: () => (failPlugin ? Effect.fail(new Error("Graphify failed.")) : Effect.succeed("Graph ready.")),
});

try {
  const agent = await runCauseEffect(
    store.createAgent({ name: "Graph test", description: "Graph test", avatarSeed: "graph", avatarHue: null }),
  );
  const first = await runCauseEffect(
    agents.sendMessage({ agentId: agent.id, text: "/graphify", clientMessageId: "slash-graph-success" }),
  );
  let messages = (await runCauseEffect(agents.readConversation(agent.id))).messages;
  assert.equal(first.messageId, messages.at(-1)?.id);
  assert.deepEqual(
    messages.slice(-2).map((message) => [message.author, message.text]),
    [
      ["user", "/graphify"],
      ["assistant", "Graph ready."],
    ],
  );

  failPlugin = true;
  const failed = await runCauseEffect(
    agents.sendMessage({ agentId: agent.id, text: "/graphify .", clientMessageId: "slash-graph-failed" }),
  );
  messages = (await runCauseEffect(agents.readConversation(agent.id))).messages;
  assert.equal(failed.messageId, messages.at(-1)?.id);
  assert.equal(messages.at(-2)?.text, "/graphify .");
  assert.equal(messages.at(-1)?.status, "failed");

  const help = await runCauseEffect(
    agents.sendMessage({ agentId: agent.id, text: "/git help", clientMessageId: "slash-git-help" }),
  );
  messages = (await runCauseEffect(agents.readConversation(agent.id))).messages;
  assert.equal(help.messageId, messages.at(-1)?.id);
  assert.equal(messages.at(-2)?.text, "/git help");
  assert.equal(messages.at(-1)?.itemType, "git.help");
} finally {
  await runCauseEffect(agents.stop());
  database.close();
  await rm(root, { recursive: true, force: true });
}
