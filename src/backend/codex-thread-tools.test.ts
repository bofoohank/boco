import { spawn } from "node:child_process";
import { Effect } from "effect";
import { afterEach, expect, it } from "vitest";
import { TurnContext } from "./agent/turn-context";
import { CodexAppServerClient } from "./app-server-client";

const clients: CodexAppServerClient[] = [];

afterEach(async () => {
  for (const client of clients.splice(0)) await Effect.runPromise(client.stop());
});

function clientWith(result: unknown, version = "0.159.0") {
  const script = `const lines = require("node:readline").createInterface({ input: process.stdin });
lines.on("line", (line) => {
  const message = JSON.parse(line);
  const expected = message.method === "mcpServerStatus/list" && message.params.threadId === "chat" && message.params.serverName === "mail" && message.params.detail === "toolsAndAuthOnly";
  process.stdout.write(JSON.stringify({ id: message.id, ...(expected ? { result: ${JSON.stringify(result)} } : { error: { code: -32602, message: "Unexpected request" } }) }) + "\\n");
});`;
  const client = new CodexAppServerClient(
    "codex-fixture",
    1_000,
    undefined,
    new TurnContext(),
    [],
    undefined,
    () => spawn(process.execPath, ["-e", script], { stdio: ["pipe", "pipe", "pipe"] }),
    version,
  );
  clients.push(client);
  client.start();
  return client;
}

it("reads tools from the requested chat and server", async () => {
  const client = clientWith({
    data: [{ name: "mail", runtimeStatus: "connected", tools: { one: { name: "search" }, two: { name: "send" } } }],
  });
  expect(await Effect.runPromise(client.threadMcpTools("chat", "mail"))).toEqual(["search", "send"]);
});

it("reports an absent server as an empty tool list", async () => {
  const client = clientWith({ data: [] });
  expect(await Effect.runPromise(client.threadMcpTools("chat", "mail"))).toEqual([]);
});

it.each([
  { name: "mail", runtimeStatus: "connecting", tools: {} },
  { name: "mail", runtimeStatus: "connected", toolsError: "Still starting", tools: {} },
])("does not repair a server while its tools are pending: %j", async (server) => {
  const client = clientWith({ data: [server] });
  expect(await Effect.runPromise(client.threadMcpTools("chat", "mail"))).toBe("pending");
});

it("treats an unreadable reply as pending", async () => {
  const client = clientWith({ data: [{ name: "mail", tools: null }] });
  expect(await Effect.runPromise(client.threadMcpTools("chat", "mail"))).toBe("pending");
});

it("keeps older Codex versions on the unreadable fallback", async () => {
  const client = clientWith({ data: [] }, "0.158.0");
  expect(await Effect.runPromise(client.threadMcpTools("chat", "mail"))).toBe("unreadable");
});

it("does not query a stopped process", async () => {
  const client = new CodexAppServerClient("codex-fixture");
  expect(await Effect.runPromise(client.threadMcpTools("chat", "mail"))).toBe("pending");
});
