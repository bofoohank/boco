import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import type { ChannelMessage } from "@openbot/contracts/ipc";
import { teamCapabilitiesForProtocol } from "@openbot/contracts/team-protocol/current";
import { TEAM_PROTOCOL_V10 } from "@openbot/contracts/team-protocol/v10";
import { Effect } from "effect";
import { ChannelStore } from "../src/backend/channel-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { WEBRTC_FRAME_BODY_BUDGET } from "../src/main/team-api/request-helpers";
import { channelReadMeta, channelReadPage } from "../src/main/team-api/route-channels";

const root = await mkdtemp(join(tmpdir(), "boco-channel-meta-"));
const database = new OpenBotDatabase(root);
const store = new ChannelStore(database);
const channels = { store, taskWaits: () => [], startingTaskIds: () => [] };
const viewer = {
  capabilities: new Set<string>(teamCapabilitiesForProtocol(TEAM_PROTOCOL_V10)),
  hiddenAgentIds: new Set<string>(),
  channelHiddenAgentIds: new Set<string>(),
};
const channelId = "channel-fixture";
let reads = 0;
const messages = store.messages.bind(store);
store.messages = (...args) => {
  reads += 1;
  return messages(...args);
};
const metaOfPage = (who = viewer) => ({ ...channelReadPage(channels, channelId, undefined, who), messages: [] });
const checks: string[] = [];
const warmFixtureMsPerRead: { before: number[]; after: number[] } = { before: [], after: [] };
try {
  await Effect.runPromise(database.initialize());
  store.update(
    store.create(channelId, { name: "Fixture", title: "", instructions: "", members: [], leadAgentId: null }),
  );
  for (let index = 0; index < 120; index++) {
    const id = `m${index}`;
    const item: ChannelMessage = {
      id,
      channelId,
      sequence: 0,
      author: { kind: "agent", id: index % 5 === 0 ? "hidden" : "visible", name: "Fixture" },
      taskId: null,
      superseded: false,
      message: {
        id,
        author: "assistant",
        text: `message ${index}`,
        createdAt: new Date(1_800_000_000_000 + index).toISOString(),
        status: "completed",
      },
    };
    store.captureMessage(store.get(channelId), item);
  }
  const expected = metaOfPage();
  reads = 0;
  assert.deepEqual(channelReadMeta(channels, channelId, viewer), expected);
  assert.deepEqual(channelReadMeta(channels, channelId, viewer), expected);
  assert.equal(reads, 0);
  checks.push("cold validation and warm metadata equal the page without reading the message page");
  for (let batch = 0; batch < 5; batch++) {
    for (const kind of ["before", "after"] as const) {
      const started = performance.now();
      for (let run = 0; run < 10; run++) {
        if (kind === "before") metaOfPage();
        else channelReadMeta(channels, channelId, viewer);
      }
      warmFixtureMsPerRead[kind].push((performance.now() - started) / 10);
    }
  }
  const hidden = { ...viewer, hiddenAgentIds: new Set(["hidden"]) };
  assert.deepEqual(channelReadMeta(channels, channelId, hidden), metaOfPage(hidden));
  checks.push("hidden authors preserve metadata and task selection");
  reads = 0;
  channelReadMeta(channels, channelId, { ...viewer, capabilities: new Set() });
  assert.ok(reads > 0);
  checks.push("an older capability set uses the page fallback");
  const file = database.connection.prepare("PRAGMA database_list").get()?.file;
  assert.equal(typeof file, "string");
  if (typeof file !== "string") throw new Error("The fixture database has no path.");
  const external = new DatabaseSync(file);
  try {
    const original = external
      .prepare("SELECT message_json FROM projection_channel_messages WHERE channel_id = ? AND message_id = ?")
      .get(channelId, "m119")?.message_json;
    assert.equal(typeof original, "string");
    external
      .prepare("UPDATE projection_channel_messages SET message_json = ? WHERE channel_id = ? AND message_id = ?")
      .run("{}", channelId, "m119");
    reads = 0;
    const corrupted = channelReadMeta(channels, channelId, viewer);
    assert.ok(reads > 0);
    assert.deepEqual(corrupted, metaOfPage());
    checks.push("an external invalid message row clears validation and falls back safely");
    if (typeof original !== "string") throw new Error("The fixture row has no body.");
    external
      .prepare("UPDATE projection_channel_messages SET message_json = ? WHERE channel_id = ? AND message_id = ?")
      .run(original, channelId, "m119");
    reads = 0;
    assert.deepEqual(channelReadMeta(channels, channelId, viewer), expected);
    assert.equal(reads, 0);
    checks.push("external repair enables the metadata path again");
  } finally {
    external.close();
  }
  store.captureMessage(store.get(channelId), {
    id: "large",
    channelId,
    sequence: 0,
    author: { kind: "member", id: "member", name: "Fixture" },
    taskId: null,
    superseded: false,
    message: {
      id: "large",
      author: "user",
      text: "x".repeat(WEBRTC_FRAME_BODY_BUDGET),
      createdAt: "2026-12-29T00:00:00.000Z",
      status: "completed",
    },
  });
  const largeExpected = metaOfPage();
  reads = 0;
  assert.deepEqual(channelReadMeta(channels, channelId, viewer), largeExpected);
  assert.ok(reads > 0);
  checks.push("an oversized window uses the same frame-budget fallback as the page");
  process.stdout.write(`${JSON.stringify({ passed: true, checks, warmFixtureMsPerRead }, null, 2)}\n`);
} finally {
  database.close();
  await rm(root, { recursive: true, force: true });
}
