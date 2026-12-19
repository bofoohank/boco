import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { sourceText } from "@openbot/i18n/source";
import { Effect } from "effect";
import { GitSlashSessions, parseGitSlash } from "../src/backend/agent/git-slash";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { AgentService } from "../src/backend/agent-service";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { createAgentDefaultsPreferenceStore } from "../src/main/agent-defaults-preference-store";

const root = await mkdtemp(join(tmpdir(), "boco-git-slash-"));
const out = resolve(import.meta.dirname, "../.openbot-build/git-slash-e2e");
const userData = join(root, "user-data");
const home = join(root, "home");
mkdirSync(userData, { recursive: true });
mkdirSync(home, { recursive: true });
const defaults = createAgentDefaultsPreferenceStore(join(userData, "openbot-agent-defaults-v1.json"));
const database = new OpenBotDatabase(userData);
const store = new AgentStore(userData, home, database, () => defaults.get());
const mailbox = new MailboxStore(userData, store.sharedRoot, store.database);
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
const report: { passed: boolean; checks: string[] } = { passed: false, checks: [] };
let service: AgentService | null = null;

try {
  await runCauseEffect(defaults.load());
  await runCauseEffect(store.initialize());
  await runCauseEffect(mailbox.initialize());
  service = new AgentService({ store, mailbox, browser });
  const agent = await runCauseEffect(
    service.createAgentProfile({
      name: "Git Tester",
      description: "Git Tester",
      avatarSeed: "git-tester",
      avatarHue: null,
    }),
  );
  const receipt = await runCauseEffect(service.sendMessage({ agentId: agent.id, text: "/git help" }));
  assert.equal(receipt.deliveries.length, 0);
  const conversation = await runCauseEffect(service.readConversation(agent.id));
  const help = conversation.messages.find((message) => message.id === receipt.messageId);
  assert.equal(help?.text, sourceText("status.agent.gitSlashHelp"));
  assert.ok(help.text.includes("/git release"));
  report.checks.push("help appears without a provider turn");

  await assert.rejects(runCauseEffect(service.sendMessage({ agentId: agent.id, text: "/git commit" })));
  await assert.rejects(runCauseEffect(service.sendMessage({ agentId: agent.id, text: "/git nope" })));
  report.checks.push("unplanned commit and unknown command are rejected");

  const sessions = new GitSlashSessions();
  const key = "agent-1";
  const owner = "person-1";
  const plan = parseGitSlash("/git plan");
  const approve = parseGitSlash("/git approve stage,commit,push,pr");
  const stage = parseGitSlash("/git stage");
  const commit = parseGitSlash("/git commit");
  const push = parseGitSlash("/git push");
  const pr = parseGitSlash("/git pr");
  assert.ok(plan && approve && stage && commit && push && pr);
  sessions.record(key, owner, plan);
  sessions.check(key, owner, approve);
  sessions.record(key, owner, approve);
  assert.throws(() => sessions.check(key, owner, commit));
  assert.throws(() => sessions.check(key, "person-2", stage));
  sessions.check(key, owner, stage);
  sessions.record(key, owner, stage);
  sessions.check(key, owner, commit);
  sessions.record(key, owner, commit);
  assert.throws(() => sessions.check(key, owner, commit));
  sessions.check(key, owner, push);
  sessions.record(key, owner, push);
  sessions.check(key, owner, pr);
  report.checks.push("approval is scoped to one person and each step is ordered and consumed");
  report.passed = true;
} finally {
  if (service) await runCauseEffect(service.stop()).catch(() => undefined);
  database.close();
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
}

assert.ok(report.passed);
process.stdout.write(`${join(out, "report.json")}\n`);
