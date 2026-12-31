import assert from "node:assert/strict";
import { appendFile, mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Effect } from "effect";
import { claudeTranscriptParent } from "../src/backend/claude-history";
import { JsonLineDecoder, LineSplitter } from "../src/backend/jsonl";

const checks: string[] = [];
const encoded = Buffer.from("Tiếng Việt 😀\r\nnext\nlast", "utf8");
for (const size of [1, 2, 7, encoded.length]) {
  const splitter = new LineSplitter(() => new Error("overflow"), 64);
  const lines: Buffer[] = [];
  for (let start = 0; start < encoded.length; start += size)
    lines.push(...splitter.push(encoded.subarray(start, start + size)));
  lines.push(splitter.end());
  assert.deepEqual(
    lines.map((line) => line.toString("utf8")),
    ["Tiếng Việt 😀\r", "next", "last"],
  );
}
checks.push("UTF-8, CRLF and unfinished lines survive every chunk boundary.");
const bounded = new LineSplitter(() => new Error("overflow"), 8);
assert.deepEqual([...bounded.push(Buffer.from("12345678\n"))].map(String), ["12345678"]);
assert.throws(() => [...bounded.push(Buffer.from("123456789"))], /overflow/);
assert.deepEqual([...bounded.push(Buffer.from("ok\n"))].map(String), ["ok"]);
checks.push("The exact byte limit works and overflow clears retained fragments.");
const decoder = new JsonLineDecoder(64);
assert.deepEqual(decoder.push('{"id":1,"res'), []);
assert.deepEqual(decoder.end('ult":{"ok":true}}'), [{ id: 1, result: { ok: true } }]);
const failed = new JsonLineDecoder(8);
assert.throws(() => failed.push("123456789"));
assert.throws(() => failed.push("{}\n"));
checks.push("Codex decoding keeps final fragments and remains failed after overflow.");

const root = await mkdtemp(join(tmpdir(), "boco-large-records-"));
const configDirectory = join(root, "claude");
const projectDirectoryName = "large-record-test";
const project = join(configDirectory, "projects", projectDirectoryName);
const session = "11111111-2222-4333-8444-555555555555";
const file = join(project, `${session}.jsonl`);
const options = { configDirectory, projectDirectoryName };
const record = (uuid: string, parentUuid: string | null, text: string) =>
  JSON.stringify({ uuid, parentUuid, type: "user", message: { role: "user", content: text } });
try {
  await mkdir(project, { recursive: true });
  await writeFile(
    file,
    `${record("large", null, "a".repeat(16 * 1024 * 1024))}\r\ninvalid\n${record("target", "large", "Tiếng Việt 😀")}\r\n`,
  );
  const started = performance.now();
  assert.equal(await Effect.runPromise(claudeTranscriptParent(session, undefined, "target", options)), "large");
  const largeReadMs = performance.now() - started;
  checks.push("Claude scans a 16 MiB record and finds the following UTF-8/CRLF record.");
  await appendFile(file, record("pending", "target", "unfinished"));
  assert.equal(await Effect.runPromise(claudeTranscriptParent(session, undefined, "pending", options)), null);
  await appendFile(file, "\n");
  assert.equal(await Effect.runPromise(claudeTranscriptParent(session, undefined, "pending", options)), "target");
  checks.push("Claude ignores an incomplete final record and reads it after its newline arrives.");
  const out = resolve(import.meta.dirname, "../.boco-build/provider-large-records-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(
    join(out, "report.json"),
    `${JSON.stringify({ passed: true, checks, largeReadMs, rssMiB: process.memoryUsage().rss / 1048576 }, null, 2)}\n`,
  );
  process.stdout.write(`PASS ${checks.length} checks: ${out}/report.json\n`);
} finally {
  await rm(root, { recursive: true, force: true });
}
