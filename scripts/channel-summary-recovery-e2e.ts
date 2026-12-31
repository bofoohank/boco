import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { type ChannelMessage, CONTEXT_RESET_ITEM_TYPE } from "@openbot/contracts/ipc";
import { AgentStore } from "../src/backend/agent-store";
import { ChannelStore } from "../src/backend/channel-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { OpenBotDatabase } from "../src/backend/openbot-database";

const root = await mkdtemp(join(tmpdir(), "boco-channel-summary-"));
const database = new OpenBotDatabase(join(root, "data"));
const agents = new AgentStore(join(root, "data"), join(root, "home"), database);
const store = new ChannelStore(database);
const roomId = randomUUID();
const person = { id: "local", name: "Fixture" };
const checks: string[] = [];
const check = (name: string, okay: boolean) => {
  assert.ok(okay, name);
  checks.push(name);
};
try {
  await runCauseEffect(agents.initialize());
  const lead = await runCauseEffect(
    agents.createAgent({ name: "Lead", description: "", avatarSeed: "summary", avatarHue: null }),
  );
  const channel = store.create(roomId, {
    name: "long-room",
    title: "",
    instructions: "",
    members: [{ agentId: lead.id }],
    leadAgentId: lead.id,
  });
  store.update(channel, {
    messages: Array.from({ length: 20 }, (_, index) => ({
      id: `fact-${index + 1}`,
      channelId: roomId,
      taskId: null,
      author: { kind: "member", ...person },
      sequence: 0,
      superseded: false,
      message: {
        id: `fact-${index + 1}`,
        text: `Fact ${index + 1}.`,
        author: "user",
        source: "user",
        createdAt: new Date().toISOString(),
        status: "completed",
      },
    })),
  });
  const at = (sequence: number) => {
    const message = store.messages(roomId).find((row) => row.sequence === sequence);
    assert.ok(message);
    return message;
  };
  const edit = (sequence: number) => {
    const entry = at(sequence);
    store.update(store.get(roomId), {
      messages: [{ ...entry, message: { ...entry.message, text: `${entry.message.text} Edited.` } }],
    });
  };
  const remove = (sequence: number) => store.deleteMessage(store.get(roomId), at(sequence));
  const summarize = (...ends: number[]) => {
    for (const throughSequence of ends)
      store.saveSummary(roomId, {
        version: store.summary(roomId).version + 1,
        throughSequence,
        text: `Summary through ${throughSequence}.`,
      });
  };
  const has = (throughSequence: number) =>
    store.summary(roomId).throughSequence === throughSequence &&
    store.summary(roomId).text === (throughSequence ? `Summary through ${throughSequence}.` : "");
  summarize(5, 10, 15, 20);
  const before = store.summary(roomId).version;
  edit(18);
  check("An edit keeps the newest summary before the changed message.", has(15));
  check("The restored summary has a new version.", store.summary(roomId).version > before);
  edit(12);
  check("An earlier edit moves back to an earlier summary.", has(10));
  summarize(16);
  edit(16);
  check("A restore does not revive text from before an earlier edit.", has(10));
  remove(7);
  check("Deletion keeps the newest valid summary.", has(5));
  summarize(10, 15, 20);
  const together = [at(17), at(13)];
  store.update(store.get(roomId), {
    messages: together.map((entry) => ({ ...entry, message: { ...entry.message, text: "Edited together." } })),
  });
  check("A batch edit keeps a summary before its oldest changed message.", has(10));
  const kept = JSON.stringify(store.summary(roomId));
  store.rebuild(roomId);
  check("Rebuilding projections keeps the same summary.", JSON.stringify(store.summary(roomId)) === kept);
  edit(1);
  check("Editing the first message clears the summary.", has(0));
  summarize(15);
  edit(9);
  check("A full reset prevents an old summary from returning.", has(0));
  summarize(5, 10);
  const id = `context-reset-${randomUUID()}`;
  const marker: ChannelMessage = {
    id,
    channelId: roomId,
    taskId: null,
    author: { kind: "member", ...person },
    sequence: 0,
    superseded: false,
    message: {
      id,
      text: "New chat.",
      author: "system",
      source: "system",
      createdAt: new Date().toISOString(),
      status: "completed",
      itemType: CONTEXT_RESET_ITEM_TYPE,
    },
  };
  store.update(store.get(roomId), { messages: [marker] });
  const sequence = store.message(roomId, id)?.sequence ?? 0;
  store.saveSummary(roomId, { version: store.summary(roomId).version + 1, throughSequence: sequence, text: "" });
  remove(8);
  check("Deleting a message before New chat does not restore the cleared summary.", store.summary(roomId).text === "");
  const out = resolve(import.meta.dirname, "../.boco-build/channel-summary-recovery-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, checks }, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify({ passed: true, checks })}\n`);
} finally {
  database.close();
  await rm(root, { recursive: true, force: true });
}
