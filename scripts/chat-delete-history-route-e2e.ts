import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { type AgentSummary, CHANNEL_CHATS_CAPABILITY } from "@openbot/contracts/ipc";
import { CHAT_HISTORY_CAPABILITY, CHAT_HISTORY_ROUTES } from "@openbot/contracts/team-protocol/chat-history-v1";
import { Effect } from "effect";
import { fields, identifier } from "../packages/contracts/src/team-protocol/admin-wire";
import { ChannelStore } from "../src/backend/channel-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { HttpError } from "../src/main/team-api/http-error";
import type { TeamApiRequestContext } from "../src/main/team-api/request-context";
import { routeChatHistory } from "../src/main/team-api/route-chat-history";

const fixture: AgentSummary = {
  id: "fixture",
  name: "Fixture",
  title: "",
  description: "",
  notifications: false,
  provider: "codex",
  model: "fake",
  reasoningEffort: "medium",
  threadId: null,
  workspacePath: "",
  preview: "",
  updatedAt: null,
  avatarSeed: "fixture",
  avatarHue: null,
  avatarUrl: null,
};
const root = await mkdtemp(join(tmpdir(), "boco-history-route-"));
const database = new OpenBotDatabase(root);
const calls: { kind: string; id: string; choice: string | undefined }[] = [];
const agents: Parameters<typeof routeChatHistory>[1] = {
  listAgents: () => [fixture],
  deleteAgentHistory: (id, choice) =>
    Effect.sync(() => {
      calls.push({ kind: "agent", id, choice });
      return undefined;
    }),
  deleteChannelHistory: (id, choice) =>
    Effect.sync(() => {
      calls.push({ kind: "channel", id, choice });
    }),
  clearChannelContext: () => Effect.succeed(undefined),
  compactChannelContext: () => Effect.void,
};
const channels = { store: new ChannelStore(database) };
channels.store.exists = (id) => id === "fixture";
const server = createServer(async (request, response) => {
  const json: TeamApiRequestContext["json"] = (status, value) => {
    response.writeHead(status, { "content-type": "application/json" });
    response.end(JSON.stringify(value));
    return "handled";
  };
  const role = request.headers["fixture-role"] === "member" ? "member" : "owner";
  const capabilities = new Set([CHAT_HISTORY_CAPABILITY, CHANNEL_CHATS_CAPABILITY]);
  if (request.headers["fixture-no-capability"]) capabilities.delete(CHAT_HISTORY_CAPABILITY);
  const context: TeamApiRequestContext = {
    request,
    response,
    method: request.method ?? "GET",
    url: new URL(request.url ?? "/", "http://127.0.0.1"),
    protocol: 9,
    capabilities,
    member: {
      id: "fixture",
      username: "fixture",
      email: null,
      name: "Fixture",
      role,
      createdAt: "2026-01-01",
      disabled: false,
    },
    token: "fixture",
    sessionId: "fixture",
    sessionExpiresAt: "2099-01-01",
    fromChrome: false,
    sentMessage: () => {},
    agentLevel: () => (request.headers["fixture-view-only"] ? "view" : "manage"),
    json,
    empty: (status) => json(status, null),
  };
  try {
    if ((await routeChatHistory(context, agents, channels, new Set())) === "unmatched") json(404, {});
  } catch (error) {
    json(error instanceof HttpError ? error.status : 500, { error: error instanceof Error ? error.message : "error" });
  }
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
assert.ok(address && typeof address !== "string");
const send = async (path: string, body: Record<string, string | boolean>, headers: Record<string, string> = {}) => {
  const result = await fetch(`http://127.0.0.1:${address.port}${path}`, {
    method: "POST",
    headers: { "content-type": "application/json", "OpenBot-Protocol-Version": "9", ...headers },
    body: JSON.stringify(body),
  });
  await result.text();
  return result.status;
};
try {
  assert.deepEqual(fields({ agentId: identifier })({ agentId: "fixture", deleteProviderHistory: true }), {
    agentId: "fixture",
  });
  assert.equal(await send(CHAT_HISTORY_ROUTES.agentDelete, { agentId: "fixture" }), 200);
  assert.equal(calls.at(-1)?.choice, "keep");
  assert.equal(await send(CHAT_HISTORY_ROUTES.agentDelete, { agentId: "fixture", deleteProviderHistory: true }), 200);
  assert.equal(calls.at(-1)?.choice, "delete");
  assert.equal(await send(CHAT_HISTORY_ROUTES.agentDelete, { agentId: "fixture", deleteProviderHistory: false }), 200);
  assert.equal(calls.at(-1)?.choice, "keep");
  const before = calls.length;
  assert.equal(await send(CHAT_HISTORY_ROUTES.agentDelete, { agentId: "fixture", deleteProviderHistory: "true" }), 400);
  assert.equal(
    await send(
      CHAT_HISTORY_ROUTES.agentDelete,
      { agentId: "fixture", deleteProviderHistory: true },
      { "fixture-view-only": "1" },
    ),
    403,
  );
  assert.equal(
    await send(
      CHAT_HISTORY_ROUTES.agentDelete,
      { agentId: "fixture", deleteProviderHistory: true },
      { "fixture-no-capability": "1" },
    ),
    400,
  );
  assert.equal(await send(CHAT_HISTORY_ROUTES.agentDelete, { agentId: "missing", deleteProviderHistory: true }), 404);
  assert.equal(
    await send(
      CHAT_HISTORY_ROUTES.channelDelete,
      { channelId: "fixture", deleteProviderHistory: true },
      { "fixture-role": "member" },
    ),
    403,
  );
  assert.equal(calls.length, before);
  assert.equal(await send(CHAT_HISTORY_ROUTES.channelDelete, { channelId: "fixture" }), 200);
  assert.equal(calls.at(-1)?.choice, "keep");
  assert.equal(
    await send(CHAT_HISTORY_ROUTES.channelDelete, { channelId: "fixture", deleteProviderHistory: true }),
    200,
  );
  assert.equal(calls.at(-1)?.choice, "delete");
  process.stdout.write("Passed 10 HTTP chat-history checks with fixture identity and permission inputs.\n");
} finally {
  database.close();
  await rm(root, { recursive: true, force: true });
  server.closeAllConnections();
  await new Promise<void>((resolve) => server.close(() => resolve()));
}
