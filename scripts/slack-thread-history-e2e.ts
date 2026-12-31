import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { resolve } from "node:path";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { slackDriver } from "../src/backend/messaging/slack/slack-driver";

const OUT = resolve(import.meta.dirname, "../.boco-build/slack-thread-history-e2e");
const CHANNEL = "C-history";
const at = (index: number) => `${1_700_000_000 + index}.000100`;
const ROOT = at(0);
let thread = Array.from({ length: 451 }, (_, index) => ({ ts: at(index), user: "UTOM", text: `message ${index}` }));
let mode: "normal" | "later-limit" | "first-error" | "bot-tail" = "normal";
const requests: { cursor: string | null; oldest: string | null; latest: string | null; inclusive: string | null }[] =
  [];
const report: { passed: boolean; cases: { name: string; detail: unknown }[]; error?: string } = {
  passed: false,
  cases: [],
};

const server = createServer(async (request, response) => {
  let body = "";
  for await (const chunk of request) body += chunk;
  const params = new URLSearchParams(body);
  const send = (value: unknown) => response.end(JSON.stringify(value));
  response.setHeader("content-type", "application/json");
  if (request.url === "/api/users.info") return send({ ok: true, user: { profile: { display_name: "Tom" } } });
  if (request.url !== "/api/conversations.replies") {
    response.writeHead(404);
    return send({ ok: false, error: "unknown_method" });
  }
  const cursor = params.get("cursor");
  requests.push({
    cursor,
    oldest: params.get("oldest"),
    latest: params.get("latest"),
    inclusive: params.get("inclusive"),
  });
  if (mode === "first-error") return send({ ok: false, error: "not_in_channel" });
  if (cursor && mode === "later-limit") {
    response.writeHead(429, { "retry-after": "60" });
    return send({ ok: false, error: "ratelimited" });
  }
  const oldest = Number(params.get("oldest") ?? "0");
  const latest = Number(params.get("latest") ?? "Infinity");
  const range = thread.filter(
    (message) => message.ts !== ROOT && Number(message.ts) > oldest && Number(message.ts) < latest,
  );
  const start = Number(cursor ?? "0");
  const end = start + Number(params.get("limit"));
  const messages = [thread[0], ...range.slice(start, end)].map((message) =>
    mode === "bot-tail" && message?.ts === at(449) ? { ...message, bot_id: "BOTHER" } : message,
  );
  return send({ ok: true, messages, response_metadata: { next_cursor: end < range.length ? String(end) : "" } });
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const address = server.address();
assert.ok(address && typeof address === "object");
const slack = slackDriver({ origin: `http://127.0.0.1:${address.port}` }).createAdapter(
  { botToken: "fake-token-history-e2e" },
  { connectionId: "history", rateLimited: () => {} },
);
const read = async (after: string | null, before = at(450)) =>
  (await runCauseEffect(slack.history(CHANNEL, ROOT, after, before))).map((entry) => entry.text);

try {
  const all = await read(null);
  assert.deepEqual([all[0], all[1], all.at(-1)], ["message 0", "message 351", "message 449"]);
  assert.equal(all.length, 100);
  assert.equal(new Set(all).size, 100);
  assert.equal(requests.length, 3);
  assert.ok(requests.every((request) => request.latest === at(450) && request.inclusive === "false"));
  report.cases.push({
    name: "root and newest context",
    detail: { count: all.length, first: all[0], second: all[1], last: all.at(-1) },
  });

  const later = await read(at(200));
  assert.equal(later.length, 100);
  assert.deepEqual([later[0], later.at(-1)], ["message 350", "message 449"]);
  assert.ok(requests.slice(3).every((request) => request.oldest === at(200)));
  report.cases.push({ name: "after and before bounds", detail: { first: later[0], last: later.at(-1) } });

  mode = "later-limit";
  const beforeLimit = requests.length;
  const limited = await read(null);
  assert.equal(requests.length - beforeLimit, 2);
  assert.equal(limited.length, 100);
  assert.deepEqual([limited[0], limited.at(-1)], ["message 0", "message 200"]);
  report.cases.push({
    name: "later rate limit keeps available context",
    detail: { requests: 2, first: limited[0], last: limited.at(-1) },
  });

  mode = "normal";
  assert.ok(slack.recent);
  const recent = await runCauseEffect(slack.recent(CHANNEL, ROOT, 1000));
  assert.equal(recent.messages.length, 451);
  assert.equal(new Set(recent.messages.map((message) => message.id)).size, 451);
  assert.deepEqual([recent.messages[0]?.text, recent.messages.at(-1)?.text], ["message 0", "message 450"]);
  report.cases.push({ name: "recent pagination removes repeated root", detail: { count: recent.messages.length } });

  mode = "bot-tail";
  const filtered = await read(null);
  assert.equal(filtered.length, 100);
  assert.ok(!filtered.includes("message 449"));
  assert.equal(filtered.at(-1), "message 448");
  report.cases.push({ name: "history keeps bot filtering", detail: { last: filtered.at(-1) } });

  mode = "first-error";
  const beforeError = requests.length;
  await assert.rejects(() => read(null));
  assert.equal(requests.length - beforeError, 1);
  report.cases.push({ name: "first page failure propagates", detail: { requests: 1 } });

  mode = "normal";
  thread = Array.from({ length: 1301 }, (_, index) => ({ ts: at(index), user: "UTOM", text: `message ${index}` }));
  const beforeCap = requests.length;
  const capped = await read(null, at(1300));
  assert.equal(requests.length - beforeCap, 5);
  assert.equal(capped.length, 100);
  assert.deepEqual([capped[0], capped.at(-1)], ["message 0", "message 1000"]);
  report.cases.push({ name: "pagination remains bounded", detail: { pages: 5, lastAvailable: capped.at(-1) } });
  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  await new Promise<void>((done, reject) => server.close((error) => (error ? reject(error) : done())));
  await mkdir(OUT, { recursive: true });
  await writeFile(resolve(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
