import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createLocalMobileConnectUrl, parseLocalMobileConnectUrl } from "@openbot/contracts/mobile-connect";
import { ATTENTION_QUEUE_ROUTES } from "@openbot/contracts/team-protocol/attention-queue-v1";
import { LocalMobileClient } from "@openbot/team-client/local-mobile-client";
import * as Ws from "ws";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { LocalMobileGateway } from "../src/main/local-mobile-gateway";
import { TeamStore } from "../src/main/team-store";

const root = await mkdtemp(join(tmpdir(), "boco-local-pairing-"));
const output = resolve(import.meta.dirname, "../.boco-build/local-mobile-pairing-e2e/report.json");
const checks: string[] = [];

try {
  const path = join(root, "team.json");
  const store = new TeamStore(path);
  await runCauseEffect(store.initialize());
  const localOwner = { id: "boco-local-owner", email: "", name: "BO&CO", avatarUrl: null, analyticsEnabled: false };
  await runCauseEffect(store.configureWithAccount("BO&CO", localOwner, undefined, { localOwner: true }));
  const owner = store.listMembers().find((member) => member.role === "owner");
  assert.equal(owner?.email, null);
  assert.equal(owner?.username, "owner");
  assert.doesNotThrow(() => store.assertOwnerAccount(localOwner));
  assert.throws(() => store.assertOwnerAccount({ ...localOwner, id: "another-owner" }));
  checks.push("owner needs no email");

  const first = store.createLocalPairing();
  assert.equal(first.token.length, 43);
  const identity = store.getIdentity();
  assert.ok(identity);
  const qr = createLocalMobileConnectUrl({
    apiUrl: "ws://192.168.1.8:8443/",
    pairingId: first.id,
    token: first.token,
    host: { hostId: identity.serverId, fingerprint: identity.fingerprint },
  });
  assert.equal(parseLocalMobileConnectUrl(qr)?.token, first.token);
  assert.equal(parseLocalMobileConnectUrl(qr.replace("ws%3A", "http%3A")), null);
  checks.push("local QR accepts a secure private endpoint");
  await assert.rejects(() => runCauseEffect(store.redeemLocalPairing("wrong")));
  assert.equal(store.authenticateSession(first.token), null);
  checks.push("wrong code cannot authenticate");

  const session = await runCauseEffect(store.redeemLocalPairing(first.token));
  assert.equal(session.member.id, owner?.id);
  assert.equal(store.authenticateSession(session.sessionToken)?.member.id, owner?.id);
  await assert.rejects(() => runCauseEffect(store.redeemLocalPairing(first.token)));
  checks.push("QR is one time and grants a persistent session");

  let reloaded = new TeamStore(path);
  await runCauseEffect(reloaded.initialize());
  await runCauseEffect(reloaded.activateAccount(localOwner, { localOwner: true }));
  assert.equal(await runCauseEffect(reloaded.syncAccount(localOwner, { localOwner: true })), false);
  assert.equal(reloaded.listMembers().find((member) => member.role === "owner")?.email, null);
  checks.push("email-free owner survives app restart");
  const authenticated = reloaded.authenticateSession(session.sessionToken);
  assert.equal(authenticated?.member.id, owner?.id);
  await runCauseEffect(reloaded.revokeSession(authenticated?.sessionId ?? ""));
  assert.equal(reloaded.authenticateSession(session.sessionToken), null);
  checks.push("session survives restart and can be revoked");

  const expired = reloaded.createLocalPairing();
  const now = Date.now;
  try {
    Date.now = () => expired.expiresAt;
    await assert.rejects(() => runCauseEffect(reloaded.redeemLocalPairing(expired.token)));
  } finally {
    Date.now = now;
  }
  checks.push("expired QR is rejected");

  const cancelled = reloaded.createLocalPairing();
  reloaded.cancelLocalPairing();
  await assert.rejects(() => runCauseEffect(reloaded.redeemLocalPairing(cancelled.token)));
  checks.push("cancelled QR is rejected");

  let sentText: string | null = null;
  const api = createServer(async (request, response) => {
    const token = request.headers.authorization?.replace(/^Bearer /u, "") ?? "";
    if (!reloaded.authenticate(token)) return response.writeHead(401).end(JSON.stringify({ error: "Unauthorized" }));
    if (request.url === "/v1/me")
      return response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(owner));
    if (request.url === ATTENTION_QUEUE_ROUTES.list && request.method === "POST")
      return response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify({ items: [] }));
    if (request.url === "/v1/agents/a/messages" && request.method === "POST") {
      let body = "";
      for await (const chunk of request) body += chunk.toString();
      sentText = JSON.parse(body).text;
      return response
        .writeHead(200, { "Content-Type": "application/json" })
        .end(JSON.stringify({ messageId: "m1", deliveries: [] }));
    }
    response.writeHead(404).end(JSON.stringify({ error: "Not found" }));
  });
  const events = new Ws.WebSocketServer({ noServer: true });
  api.on("upgrade", (request, socket, head) => {
    if (request.url !== "/v1/events") return socket.destroy();
    events.handleUpgrade(request, socket, head, (client) => {
      client.on("message", (message) => {
        const parsed = JSON.parse(message.toString());
        if (parsed && typeof parsed === "object" && "type" in parsed && parsed.type === "sync-barrier")
          client.send(JSON.stringify(parsed));
      });
    });
  });
  await new Promise<void>((resolve) => api.listen(0, "127.0.0.1", resolve));
  const apiAddress = api.address();
  assert.ok(apiAddress && typeof apiAddress !== "string");
  let gateway = new LocalMobileGateway(reloaded, () => apiAddress.port);
  try {
    const ticket = await gateway.createPairing();
    const payload = parseLocalMobileConnectUrl(ticket.qrData);
    assert.ok(payload);
    const mobile = new LocalMobileClient({
      apiUrl: payload.apiUrl,
      kind: "pair",
      id: payload.pairingId,
      token: payload.token,
    });
    const wrong = new LocalMobileClient({
      apiUrl: payload.apiUrl,
      kind: "pair",
      id: payload.pairingId,
      token: "x".repeat(43),
    });
    await assert.rejects(() => wrong.pair());
    wrong.close();
    checks.push("wrong QR secret cannot open encrypted connection");
    const paired = await mobile.pair();
    assert.equal(paired.status, 200);
    assert.ok(paired.body && typeof paired.body === "object" && "sessionToken" in paired.body);
    assert.ok("sessionId" in paired.body);
    const sessionToken = String(paired.body.sessionToken);
    const sessionId = String(paired.body.sessionId);
    assert.equal((await mobile.request("GET", "/v1/me")).status, 200);
    assert.deepEqual((await mobile.request("POST", ATTENTION_QUEUE_ROUTES.list, {})).body, { items: [] });
    checks.push("optional Team API routes reach the phone");
    assert.equal((await mobile.request("POST", "/v1/agents/a/messages", { text: "Hello from phone" })).status, 200);
    assert.equal(sentText, "Hello from phone");
    mobile.close();
    checks.push("encrypted LAN pairing, chat send, and Team API request work");

    const reconnect = new LocalMobileClient({
      apiUrl: payload.apiUrl,
      kind: "session",
      id: sessionId,
      token: sessionToken,
    });
    assert.equal((await reconnect.request("GET", "/v1/me")).status, 200);
    const received = new Promise<unknown>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("No live event reached the phone.")), 3_000);
      reconnect.onEvent((event) => {
        clearTimeout(timer);
        resolve(event);
      });
    });
    await reconnect.sendEvent({ type: "sync-barrier", id: "local-chat" });
    assert.deepEqual(await received, { type: "sync-barrier", id: "local-chat" });
    checks.push("encrypted live events reach the phone");
    reconnect.close();
    await gateway.stop();
    reloaded = new TeamStore(path);
    await runCauseEffect(reloaded.initialize());
    await runCauseEffect(reloaded.activateAccount(localOwner, { localOwner: true }));
    gateway = new LocalMobileGateway(reloaded, () => apiAddress.port);
    await gateway.restoreSessions();
    assert.equal(reloaded.localMobileKey("pair", payload.pairingId), null);
    const resumed = new LocalMobileClient({
      apiUrl: payload.apiUrl,
      kind: "session",
      id: sessionId,
      token: sessionToken,
    });
    assert.equal((await resumed.request("GET", "/v1/me")).status, 200);
    checks.push("phone session reconnects after host restart without a new QR");
    await runCauseEffect(reloaded.revokeSession(sessionId));
    assert.equal((await resumed.request("GET", "/v1/me")).status, 400);
    gateway.disconnectSession(sessionId);
    await assert.rejects(() => resumed.request("GET", "/v1/me"));
    resumed.close();
    checks.push("mobile reconnect works and revocation disconnects the phone");
  } finally {
    await gateway.stop();
    events.close();
    await new Promise<void>((resolve) => api.close(() => resolve()));
  }

  await mkdir(join(output, ".."), { recursive: true });
  await writeFile(output, `${JSON.stringify({ passed: checks }, null, 2)}\n`);
} finally {
  await rm(root, { recursive: true, force: true });
}
