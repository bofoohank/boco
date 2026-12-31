import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import {
  type JSONRPCNotification,
  type JSONRPCRequest,
  LATEST_PROTOCOL_VERSION,
} from "@modelcontextprotocol/sdk/types.js";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { startStdioMcpRelay } from "../src/backend/mcp-stdio-relay";

const root = await mkdtemp(join(tmpdir(), "boco-mcp-left-session-"));
const program = join(root, "server.cjs");
await writeFile(
  program,
  `const {existsSync, writeFileSync} = require("node:fs");
const root = process.argv[2];
let buffer = "";
const send = (id, result) => process.stdout.write(JSON.stringify({jsonrpc:"2.0", id, result})+"\\n");
process.stdin.on("end", () => process.exit(0));
process.stdin.on("data", chunk => {
  buffer += chunk;
  for (let end; (end = buffer.indexOf("\\n")) >= 0;) {
    const m = JSON.parse(buffer.slice(0, end)); buffer = buffer.slice(end+1);
    if (m.id === undefined) continue;
    if (m.method === "initialize") send(m.id, {protocolVersion:m.params.protocolVersion, capabilities:{tools:{}}, serverInfo:{name:String(process.pid), version:"1"}});
    else if (m.method === "tools/call") {
      const answer = () => send(m.id, {content:[{type:"text", text:"pong"}]});
      if (m.params.name !== "wait") answer();
      else {
        writeFileSync(root+"/waiting", String(process.pid));
        const check = () => existsSync(root+"/release") ? answer() : setTimeout(check, 10);
        check();
      }
    } else send(m.id, {});
  }
});`,
);

const grace = 150;
const relay = await runCauseEffect(
  startStdioMcpRelay({
    command: process.execPath,
    args: [program, root],
    env: {},
    cwd: root,
    leftSessionGraceMs: grace,
  }),
);
const headers = {
  authorization: `Bearer ${relay.token}`,
  "content-type": "application/json",
  accept: "application/json, text/event-stream",
};
const streams: AbortController[] = [];
const pids: number[] = [];
const checks: string[] = [];
const alive = (pid: number) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};
async function waitFor(check: () => boolean | Promise<boolean>, label: string) {
  const deadline = Date.now() + 5_000;
  while (!(await check())) {
    assert.ok(Date.now() < deadline, label);
    await new Promise((done) => setTimeout(done, 10));
  }
}
const post = (body: JSONRPCRequest | JSONRPCNotification, id?: string) =>
  fetch(relay.url, {
    method: "POST",
    headers: { ...headers, ...(id ? { "mcp-session-id": id } : {}) },
    body: JSON.stringify(body),
  });
async function openStream(id: string) {
  const controller = new AbortController();
  streams.push(controller);
  const response = await fetch(relay.url, {
    headers: { ...headers, "mcp-session-id": id },
    signal: controller.signal,
  });
  assert.equal(response.status, 200);
  void response.text().catch(() => undefined);
  return controller;
}
async function session() {
  const response = await post({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: LATEST_PROTOCOL_VERSION, capabilities: {}, clientInfo: { name: "test", version: "1" } },
  });
  const id = response.headers.get("mcp-session-id");
  assert.ok(id);
  const body = await response.text();
  const match = /"name":"(\d+)"/.exec(body);
  assert.ok(match);
  const pid = Number(match[1]);
  pids.push(pid);
  await (await post({ jsonrpc: "2.0", method: "notifications/initialized" }, id)).text();
  return { id, pid, stream: await openStream(id) };
}
const interval = () => new Promise((done) => setTimeout(done, grace * 3));
try {
  const first = await session();
  first.stream.abort();
  const resumed = await openStream(first.id);
  const second = await session();
  await interval();
  assert.ok(alive(first.pid), "A reconnected old session stays open.");
  checks.push("Reconnect cancels the leave timer.");

  resumed.abort();
  await waitFor(() => !alive(first.pid), "The old disconnected process stops.");
  const expired = await post({ jsonrpc: "2.0", id: 2, method: "tools/list" }, first.id);
  assert.equal(expired.status, 404);
  await expired.text();
  checks.push("An old disconnected session closes its process and rejects its expired ID.");

  const pending = runCauseEffect(relay.callTool("wait", {}));
  await waitFor(async () => {
    try {
      return Number(await readFile(join(root, "waiting"), "utf8")) === second.pid;
    } catch {
      return false;
    }
  }, "The direct tool call starts.");
  second.stream.abort();
  const third = await session();
  await interval();
  assert.ok(alive(second.pid), "An active direct tool keeps its old process.");
  checks.push("An active direct tool survives leaving the session.");
  await writeFile(join(root, "release"), "");
  const answer = await pending;
  assert.ok(answer && "result" in answer);
  await waitFor(() => !alive(second.pid), "The old process stops after its tool finishes.");
  checks.push("The old process closes after its direct tool finishes.");

  await rm(join(root, "release"));
  await rm(join(root, "waiting"));
  const request = post(
    { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "wait", arguments: {} } },
    third.id,
  );
  await waitFor(async () => {
    try {
      return Number(await readFile(join(root, "waiting"), "utf8")) === third.pid;
    } catch {
      return false;
    }
  }, "The HTTP tool call starts.");
  third.stream.abort();
  const fourth = await session();
  await interval();
  assert.ok(alive(third.pid), "An open tool response keeps the old session.");
  checks.push("An active HTTP tool response survives leaving the event stream.");
  await writeFile(join(root, "release"), "");
  assert.match(await (await request).text(), /pong/);
  await waitFor(() => !alive(third.pid), "The old session stops after its HTTP response ends.");
  checks.push("The old process closes after its HTTP tool response ends.");

  fourth.stream.abort();
  await interval();
  assert.ok(alive(fourth.pid), "The newest initialized process remains available.");
  const ping = await runCauseEffect(relay.callTool("ping", {}));
  assert.ok(ping && "result" in ping);
  checks.push("The newest session stays available for direct tools.");
} finally {
  for (const stream of streams) stream.abort();
  await runCauseEffect(relay.close());
  await waitFor(() => pids.every((pid) => !alive(pid)), "Stop closes every test server.");
  await rm(root, { recursive: true, force: true });
}
checks.push("Stop closes every test process and clears pending timers.");
const out = resolve(import.meta.dirname, "../.boco-build/mcp-stdio-left-session-e2e");
await mkdir(out, { recursive: true });
await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, graceMs: grace, checks }, null, 2)}\n`);
process.stdout.write(`PASS ${checks.length} checks: ${out}/report.json\n`);
