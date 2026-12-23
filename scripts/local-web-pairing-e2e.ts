import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import { decodeTeamProtocolV1CurrentClientEvent } from "@openbot/contracts/team-protocol/v1-adapter";
import { LocalMobileClient } from "@openbot/team-client/local-mobile-client";
import * as Ws from "ws";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { LocalMobileGateway } from "../src/main/local-mobile-gateway";
import { TeamStore } from "../src/main/team-store";

const root = await mkdtemp(join(tmpdir(), "boco-local-web-pairing-"));
const output = resolve(import.meta.dirname, "../.boco-build/local-web-pairing-e2e/report.json");
const checks: string[] = [];

try {
  const path = join(root, "team.json");
  const store = new TeamStore(path);
  await runCauseEffect(store.initialize());
  const owner = { id: "boco-local-owner", email: "", name: "BO&CO", avatarUrl: null, analyticsEnabled: false };
  await runCauseEffect(store.configureWithAccount("BO&CO", owner, undefined, { localOwner: true }));

  const first = store.createLocalWebPairing();
  assert.match(first.code, /^\d{6}$/u);
  await assert.rejects(() =>
    runCauseEffect(store.redeemLocalWebPairing("999999" === first.code ? "888888" : "999999", first.token)),
  );
  const session = await runCauseEffect(store.redeemLocalWebPairing(first.code, first.token));
  assert.equal(store.authenticateSession(session.sessionToken)?.member.role, "owner");
  await assert.rejects(() => runCauseEffect(store.redeemLocalWebPairing(first.code, first.token)));
  checks.push("six-digit code creates one owner session and cannot be reused");

  const locked = store.createLocalWebPairing();
  const wrong = locked.code === "999999" ? "888888" : "999999";
  for (let attempt = 0; attempt < 5; attempt += 1)
    await assert.rejects(() => runCauseEffect(store.redeemLocalWebPairing(wrong, locked.token)));
  await assert.rejects(() => runCauseEffect(store.redeemLocalWebPairing(locked.code, locked.token)));
  checks.push("five wrong codes lock the pairing");

  const expired = store.createLocalWebPairing();
  const realNow = Date.now;
  try {
    Date.now = () => expired.expiresAt;
    await assert.rejects(() => runCauseEffect(store.redeemLocalWebPairing(expired.code, expired.token)));
  } finally {
    Date.now = realNow;
  }
  checks.push("expired code cannot create a session");

  const cancelled = store.createLocalWebPairing();
  store.cancelLocalWebPairing();
  await assert.rejects(() => runCauseEffect(store.redeemLocalWebPairing(cancelled.code, cancelled.token)));
  checks.push("cancelled code cannot create a session");

  const mobile = store.createLocalPairing();
  store.createLocalWebPairing();
  const mobileSession = await runCauseEffect(store.redeemLocalPairing(mobile.token));
  assert.equal(store.authenticateSession(mobileSession.sessionToken)?.member.role, "owner");
  checks.push("web code does not replace the mobile QR pairing");

  const reloaded = new TeamStore(path);
  await runCauseEffect(reloaded.initialize());
  await runCauseEffect(reloaded.activateAccount(owner, { localOwner: true }));
  assert.equal(reloaded.authenticateSession(session.sessionToken)?.member.role, "owner");
  checks.push("browser session survives a host restart");
  const sessionId = reloaded.authenticateSession(session.sessionToken)?.sessionId;
  assert.ok(sessionId);
  assert.ok(reloaded.localMobileKey("session", sessionId));
  await runCauseEffect(reloaded.revokeSession(sessionId));
  assert.equal(reloaded.authenticateSession(session.sessionToken), null);
  checks.push("browser session can be revoked");

  let sentText: string | null = null;
  let uploaded: Buffer | null = null;
  const fileBytes = Buffer.alloc(9 * 1024 * 1024, 77);
  const api = createServer(async (request, response) => {
    const token = request.headers.authorization?.replace(/^Bearer /u, "") ?? "";
    if (
      request.url?.startsWith(`${TEAM_API_ROUTES.attachments}?`) &&
      request.method === "POST" &&
      reloaded.authenticateSession(token)
    ) {
      const chunks: Buffer[] = [];
      for await (const chunk of request) chunks.push(Buffer.from(chunk));
      uploaded = Buffer.concat(chunks);
      return response.writeHead(201, { "Content-Type": "application/json" }).end(
        JSON.stringify({
          id: "attachment-a1",
          name: "sample.bin",
          size: uploaded.length,
          kind: "file",
          mimeType: "application/octet-stream",
          previewKind: "none",
          previewUrl: null,
        }),
      );
    }
    if (
      request.url === TEAM_API_ROUTES.attachment("attachment-a1") &&
      request.method === "GET" &&
      reloaded.authenticateSession(token)
    )
      return response
        .writeHead(200, {
          "Content-Type": "application/octet-stream",
          "Content-Length": String(fileBytes.length),
          "Content-Disposition": "attachment; filename*=UTF-8''sample.bin",
        })
        .end(fileBytes);
    if (request.url === TEAM_API_ROUTES.agents.all && reloaded.authenticateSession(token))
      return response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify([]));
    if (
      request.url === TEAM_API_ROUTES.agent.messages("a") &&
      request.method === "POST" &&
      reloaded.authenticateSession(token)
    ) {
      let body = "";
      for await (const chunk of request) body += chunk.toString();
      sentText = JSON.parse(body).text;
      return response
        .writeHead(202, { "Content-Type": "application/json" })
        .end(JSON.stringify({ messageId: "m1", deliveries: [] }));
    }
    response.writeHead(404).end();
  });
  const events = new Ws.WebSocketServer({ noServer: true });
  let eventUpgradeReady: (release: () => void) => void = () => undefined;
  const eventUpgrade = new Promise<() => void>((resolve) => {
    eventUpgradeReady = resolve;
  });
  api.on("upgrade", (request, socket, head) => {
    if (request.url !== "/v1/events") return socket.destroy();
    eventUpgradeReady(() =>
      events.handleUpgrade(request, socket, head, (connection) => events.emit("connection", connection, request)),
    );
  });
  await new Promise<void>((resolve) => api.listen(0, "127.0.0.1", resolve));
  const address = api.address();
  assert.ok(address && typeof address !== "string");
  const page = createServer((_request, response) =>
    response.writeHead(200, { "Content-Type": "text/html" }).end("<title>BO&CO</title>"),
  );
  await new Promise<void>((resolve) => page.listen(0, "127.0.0.1", resolve));
  const pageAddress = page.address();
  assert.ok(pageAddress && typeof pageAddress !== "string");
  const previousRendererUrl = process.env.ELECTRON_RENDERER_URL;
  process.env.ELECTRON_RENDERER_URL = `http://127.0.0.1:${pageAddress.port}/`;
  const identity = reloaded.getIdentity();
  assert.ok(identity);
  await runCauseEffect(reloaded.setEnabledOnLaunch(identity.serverId, true));
  let gateway = new LocalMobileGateway(reloaded, () => address.port);
  try {
    const pairing = await gateway.createWebPairing();
    const homepage = await fetch(pairing.url);
    assert.equal(homepage.status, 200);
    assert.match(await homepage.text(), /BO&CO/u);
    checks.push("private-network browser page opens only while web access is enabled");
    const link = new URL(pairing.url);
    const [id, token] = link.hash.slice(1).split(":");
    assert.ok(id && token);
    assert.equal((await fetch(new URL("v1/local-web/pair", pairing.url), { method: "POST" })).status, 404);
    const client = new LocalMobileClient({
      apiUrl: link.origin.replace(/^http/u, "ws"),
      kind: "web",
      id,
      token,
      code: pairing.code,
    });
    const paired = await client.pair();
    assert.equal(paired.status, 200);
    assert.ok(paired.body && typeof paired.body === "object" && "sessionToken" in paired.body);
    assert.equal(reloaded.authenticateSession(String(paired.body.sessionToken))?.member.role, "owner");
    const receivedEvent = new Promise<string>((resolve) =>
      events.once("connection", (socket) =>
        socket.on("message", (data) => {
          if (JSON.parse(data.toString()).type === "local-web-sync-check") resolve(data.toString());
        }),
      ),
    );
    await client.sendEvent({ type: "local-web-sync-check" });
    (await eventUpgrade)();
    assert.deepEqual(JSON.parse(await receivedEvent), { type: "local-web-sync-check" });
    checks.push("sync events sent before the Team API socket opens are delivered");
    const eventSocket = events.clients.values().next().value;
    assert.ok(eventSocket);
    const typingEvent = new Promise<unknown>((resolve, reject) =>
      eventSocket.once("message", (data) => {
        try {
          resolve(decodeTeamProtocolV1CurrentClientEvent(JSON.parse(data.toString())));
        } catch (error) {
          eventSocket.close(1003);
          reject(error);
        }
      }),
    );
    await client.setTyping("a", true);
    assert.deepEqual(await typingEvent, { type: "team-typing", agentId: "a", typing: true });
    checks.push("typing uses the Team API wire event and keeps the local browser connected");
    const firstRequest = await client.request("GET", TEAM_API_ROUTES.agents.all);
    assert.equal(firstRequest.status, 200, JSON.stringify(firstRequest.body));
    assert.equal(
      (await client.request("POST", TEAM_API_ROUTES.agent.messages("a"), { text: "Hello from browser" })).status,
      202,
    );
    assert.equal(sentText, "Hello from browser");
    const uploadedReply = await client.upload(
      `${TEAM_API_ROUTES.attachments}?name=sample.bin&mime=application%2Foctet-stream`,
      {
        name: "sample.bin",
        mimeType: "application/octet-stream",
        base64: "",
        bytes: fileBytes,
        maxBytes: fileBytes.length,
      },
    );
    assert.equal(uploadedReply.status, 201, JSON.stringify(uploadedReply.body));
    assert.deepEqual(uploaded, fileBytes);
    const downloadedReply = await client.download(TEAM_API_ROUTES.attachment("attachment-a1"));
    assert.equal(downloadedReply.status, 200);
    assert.ok(downloadedReply.body && typeof downloadedReply.body === "object" && "base64" in downloadedReply.body);
    assert.deepEqual(Buffer.from(String(downloadedReply.body.base64), "base64"), fileBytes);
    checks.push("encrypted local relay transfers files larger than its JSON assembly limit");
    const nextWebPairing = await client.createWebPairing();
    assert.match(nextWebPairing.code, /^\d{6}$/u);
    const mobileSessionId = reloaded.authenticateSession(mobileSession.sessionToken)?.sessionId;
    assert.ok(mobileSessionId);
    const mobileClient = new LocalMobileClient({
      apiUrl: link.origin.replace(/^http/u, "ws"),
      kind: "session",
      id: mobileSessionId,
      token: mobileSession.sessionToken,
    });
    await assert.rejects(() => mobileClient.createWebPairing());
    mobileClient.close();
    checks.push("only a paired web owner can issue another six-digit web code");
    assert.ok("sessionId" in paired.body);
    const reconnect = new LocalMobileClient({
      apiUrl: link.origin.replace(/^http/u, "ws"),
      kind: "session",
      id: String(paired.body.sessionId),
      token: String(paired.body.sessionToken),
    });
    const abandoned = assert.rejects(reconnect.connect(), /local connection ended/u);
    reconnect.close();
    await Promise.all([reconnect.connect(), reconnect.connect(), abandoned]);
    assert.equal((await reconnect.request("GET", TEAM_API_ROUTES.agents.all)).status, 200);
    checks.push("closing a pending connection cannot close its replacement");
    await reconnect
      .request("DELETE", TEAM_API_ROUTES.team.session(String(paired.body.sessionId)))
      .catch(() => undefined);
    assert.equal(reloaded.authenticateSession(String(paired.body.sessionToken)), null);
    reconnect.close();
    client.close();
    checks.push("web code, chat session, reconnect, and revocation use the encrypted local relay");
    await gateway.stop();
    gateway = new LocalMobileGateway(reloaded, () => address.port);
    await gateway.restoreSessions();
    assert.equal((await fetch(link.origin)).status, 200);
    checks.push("the private-network page returns after the local host restarts");
  } finally {
    await gateway.stop();
    events.close();
    if (previousRendererUrl === undefined) delete process.env.ELECTRON_RENDERER_URL;
    else process.env.ELECTRON_RENDERER_URL = previousRendererUrl;
    await new Promise<void>((resolve) => page.close(() => resolve()));
    await new Promise<void>((resolve) => api.close(() => resolve()));
  }

  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify({ checks }, null, 2));
} finally {
  await rm(root, { recursive: true, force: true });
}
