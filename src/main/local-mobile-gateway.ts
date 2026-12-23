import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { networkInterfaces } from "node:os";
import { extname, resolve, sep } from "node:path";
import { createLocalMobileConnectUrl, type MobileConnectTicket } from "@openbot/contracts/mobile-connect";
import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { SIGNAL_TEAM_RELAY_PATH } from "@openbot/contracts/signal-protocol/messages";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import { TEAM_CURRENT_CAPABILITIES, teamCapabilityHeaders } from "@openbot/contracts/team-protocol/current";
import { teamHttpCodec } from "@openbot/contracts/team-protocol/http-codecs";
import { OUTLOOK_MCP_CAPABILITY } from "@openbot/contracts/team-protocol/outlook-mcp-v1";
import { teamSideRouteCodec } from "@openbot/contracts/team-protocol/side-routes";
import { TeamRelay } from "@openbot/team-client/team-relay";
import * as Ws from "ws";
import { runCauseEffect } from "../backend/effect-boundary";
import { microsoftSignIn } from "../backend/microsoft-mcp-sign-in";
import { LocalMobileTransfers } from "./local-mobile-transfer";
import type { TeamStore } from "./team-store";

const localMobileCapabilities = () =>
  TEAM_CURRENT_CAPABILITIES.filter((capability) => capability !== OUTLOOK_MCP_CAPABILITY || microsoftSignIn() !== null);

type LocalRequest =
  | { id: string; type: "pair"; token: string; code?: string }
  | { id: string; type: "auth"; token: string }
  | { id: string; type: "web-pairing" }
  | { id: string; type: "request"; method: string; path: string; body?: unknown }
  | { id: string; type: "transfer"; action: "upload-open"; path: string; size: number }
  | { id: string; type: "transfer"; action: "upload-write"; transferId: string; offset: number; base64: string }
  | { id: string; type: "transfer"; action: "upload-finish" | "close"; transferId: string }
  | { id: string; type: "transfer"; action: "download-open"; path: string }
  | { id: string; type: "transfer"; action: "download-read"; transferId: string; offset: number };

function decodeLocalRequest(value: unknown): LocalRequest {
  if (!isDynamicRecord(value) || typeof value.id !== "string" || value.id.length > 64)
    throw new Error("Invalid request.");
  if ((value.type === "pair" || value.type === "auth") && typeof value.token === "string")
    return {
      id: value.id,
      type: value.type,
      token: value.token,
      ...(typeof value.code === "string" ? { code: value.code } : {}),
    };
  if (value.type === "request" && typeof value.method === "string" && typeof value.path === "string")
    return { id: value.id, type: value.type, method: value.method, path: value.path, body: value.body };
  if (value.type === "web-pairing") return { id: value.id, type: value.type };
  if (value.type === "transfer") {
    if (value.action === "upload-open" && typeof value.path === "string" && typeof value.size === "number")
      return { id: value.id, type: "transfer", action: value.action, path: value.path, size: value.size };
    if (
      value.action === "upload-write" &&
      typeof value.transferId === "string" &&
      typeof value.offset === "number" &&
      typeof value.base64 === "string"
    )
      return {
        id: value.id,
        type: "transfer",
        action: value.action,
        transferId: value.transferId,
        offset: value.offset,
        base64: value.base64,
      };
    if ((value.action === "upload-finish" || value.action === "close") && typeof value.transferId === "string")
      return { id: value.id, type: "transfer", action: value.action, transferId: value.transferId };
    if (value.action === "download-open" && typeof value.path === "string")
      return { id: value.id, type: "transfer", action: value.action, path: value.path };
    if (value.action === "download-read" && typeof value.transferId === "string" && typeof value.offset === "number")
      return {
        id: value.id,
        type: "transfer",
        action: value.action,
        transferId: value.transferId,
        offset: value.offset,
      };
  }
  throw new Error("Invalid request.");
}

function privateAddress(): string | null {
  const interfaces = networkInterfaces();
  const names = Object.keys(interfaces).sort((left, right) => Number(right === "en0") - Number(left === "en0"));
  for (const name of names) {
    for (const address of interfaces[name] ?? []) {
      if (address.family !== "IPv4" || address.internal) continue;
      const octets = address.address.split(".").map(Number);
      if (
        octets[0] === 10 ||
        (octets[0] === 172 && (octets[1] ?? 0) >= 16 && (octets[1] ?? 0) <= 31) ||
        (octets[0] === 192 && octets[1] === 168) ||
        (octets[0] === 100 && (octets[1] ?? 0) >= 64 && (octets[1] ?? 0) <= 127)
      )
        return address.address;
    }
  }
  return null;
}

function gatewayPort(hostId: string): number {
  return 20_000 + (createHash("sha256").update(hostId).digest().readUInt16BE(0) % 30_000);
}

export class LocalMobileGateway {
  readonly #store: TeamStore;
  readonly #apiPort: () => number | null;
  readonly #clients = new Set<TeamRelay>();
  readonly #clientSessions = new Map<TeamRelay, string>();
  readonly #clientEvents = new Map<TeamRelay, Ws.WebSocket>();
  readonly #transfers = new Map<TeamRelay, LocalMobileTransfers>();
  readonly #eventSockets = new Set<Ws.WebSocket>();
  #server: Server | null = null;
  #port: number | null = null;
  #address: string | null = null;
  #webEnabled = false;

  constructor(store: TeamStore, apiPort: () => number | null) {
    this.#store = store;
    this.#apiPort = apiPort;
  }

  async createPairing(): Promise<MobileConnectTicket> {
    const identity = await this.#listen();
    const pairing = this.#store.createLocalPairing();
    return {
      qrData: createLocalMobileConnectUrl({
        apiUrl: `ws://${this.#address}:${this.#port}`,
        pairingId: pairing.id,
        token: pairing.token,
        host: { hostId: identity.serverId, fingerprint: identity.fingerprint },
      }),
      expiresAt: pairing.expiresAt,
    };
  }

  async createWebPairing(): Promise<{ url: string; code: string; expiresAt: number }> {
    await this.#listen();
    const pairing = this.#store.createLocalWebPairing();
    this.#webEnabled = true;
    return {
      url: `http://${this.#address}:${this.#port}/#${pairing.id}:${pairing.token}`,
      code: pairing.code,
      expiresAt: pairing.expiresAt,
    };
  }

  cancelWebPairing(): void {
    this.#webEnabled = false;
    this.#store.cancelLocalWebPairing();
  }

  async restoreSessions(): Promise<void> {
    this.#webEnabled = this.#store.getIdentity()?.enabledOnLaunch ?? false;
    if (!this.#webEnabled && this.#store.listLocalMobileSessions().length === 0) return;
    await this.#listen();
  }

  async #listen() {
    const identity = this.#store.getIdentity();
    const apiPort = this.#apiPort();
    const address = privateAddress();
    if (!identity || apiPort === null || !address) throw new Error("A private network is required for Mobile Connect.");
    const port = gatewayPort(identity.serverId);
    if (this.#server && (this.#address !== address || this.#port !== port)) await this.stop();
    if (!this.#server) await this.#start(address, port);
    return identity;
  }

  cancelPairing(): void {
    this.#store.cancelLocalPairing();
  }

  disconnectSession(sessionId: string): void {
    for (const [relay, id] of this.#clientSessions) {
      if (id !== sessionId) continue;
      this.#clientEvents.get(relay)?.close();
      relay.close();
      this.#clients.delete(relay);
      this.#clientSessions.delete(relay);
      this.#clientEvents.delete(relay);
      void this.#transfers.get(relay)?.closeAll();
      this.#transfers.delete(relay);
    }
  }

  async stop(): Promise<void> {
    this.cancelPairing();
    this.cancelWebPairing();
    for (const client of this.#clients) client.close();
    this.#clients.clear();
    this.#clientSessions.clear();
    this.#clientEvents.clear();
    await Promise.all([...this.#transfers.values()].map((transfers) => transfers.closeAll()));
    this.#transfers.clear();
    for (const socket of this.#eventSockets) socket.close();
    this.#eventSockets.clear();
    const server = this.#server;
    this.#server = null;
    this.#port = null;
    this.#address = null;
    if (server) await new Promise<void>((resolve) => server.close(() => resolve()));
  }

  async #start(address: string, port: number): Promise<void> {
    const server = createServer((request, response) => {
      void this.#handleHttp(request, response).catch(() => {
        if (!response.headersSent) response.writeHead(400).end();
      });
    });
    const sockets = new Ws.WebSocketServer({ noServer: true, perMessageDeflate: false, maxPayload: 1024 * 1024 });
    server.on("upgrade", (request, socket, head) => {
      if (request.url !== SIGNAL_TEAM_RELAY_PATH) return socket.destroy();
      sockets.handleUpgrade(request, socket, head, (client) => this.#accept(client));
    });
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(port, address, () => {
        server.off("error", reject);
        resolve();
      });
    });
    const bound = server.address();
    if (!bound || typeof bound === "string") throw new Error("Mobile Connect did not bind to the private network.");
    this.#server = server;
    this.#port = bound.port;
    this.#address = address;
  }

  async #handleHttp(request: IncomingMessage, response: ServerResponse): Promise<void> {
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");
    response.setHeader("Referrer-Policy", "no-referrer");
    response.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    if (!this.#webEnabled || request.method !== "GET") return void response.writeHead(404).end();
    const requested = new URL(request.url ?? "/", "http://localhost");
    const pathname = requested.pathname;
    const asset = pathname === "/" ? "/local-web.html" : pathname;
    const developmentUrl = process.env.ELECTRON_RENDERER_URL;
    if (developmentUrl) {
      if (asset.startsWith("/v1/")) return void response.writeHead(404).end();
      const upstreamUrl = new URL(asset, developmentUrl);
      upstreamUrl.search = requested.search;
      const upstream = await fetch(upstreamUrl);
      if (!upstream.ok) return void response.writeHead(upstream.status).end();
      response.setHeader("Content-Type", upstream.headers.get("content-type") ?? "application/octet-stream");
      response.writeHead(200).end(Buffer.from(await upstream.arrayBuffer()));
      return;
    }
    if (asset !== "/local-web.html" && !asset.startsWith("/assets/")) return void response.writeHead(404).end();
    const root = resolve(__dirname, "../renderer");
    const path = resolve(root, `.${asset}`);
    if (!path.startsWith(`${root}${sep}`)) return void response.writeHead(404).end();
    try {
      const body = await readFile(path);
      const mime =
        extname(path) === ".html"
          ? "text/html"
          : extname(path) === ".js"
            ? "text/javascript"
            : extname(path) === ".css"
              ? "text/css"
              : "application/octet-stream";
      response.setHeader("Content-Type", `${mime}; charset=utf-8`);
      response.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; connect-src 'self' ws:; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'",
      );
      response.writeHead(200).end(body);
    } catch {
      response.writeHead(404).end();
    }
  }

  #accept(socket: Ws.WebSocket): void {
    socket.once("message", (data, binary) => {
      if (binary) return socket.close(1008);
      const grant = data.toString();
      const match = /^(pair|web|session):([a-f0-9-]{36})$/u.exec(grant);
      if (!match) return socket.close(1008);
      const kind = match[1] === "pair" ? "pair" : match[1] === "web" ? "web" : "session";
      if (kind === "web" && !this.#webEnabled) return socket.close(1008);
      const id = match[2];
      if (!id) return socket.close(1008);
      const key = this.#store.localMobileKey(kind, id);
      if (!key) return socket.close(1008);
      setImmediate(() => {
        let sessionToken: string | null = null;
        let events: Ws.WebSocket | null = null;
        const pendingEvents: string[] = [];
        const transfers = new LocalMobileTransfers();
        const relay = new TeamRelay({
          role: "host",
          signalUrl: "ws://127.0.0.1",
          connectionId: grant,
          grant,
          preSharedKey: key,
          acceptedSocket: socket,
          accept: () => true,
          connected: () => undefined,
          lost: () => {
            events?.close();
            this.#clients.delete(relay);
            this.#clientSessions.delete(relay);
            this.#clientEvents.delete(relay);
            this.#transfers.delete(relay);
            void transfers.closeAll();
          },
          data: (channel, value) => {
            const eventSocket = events;
            if (channel === "events" && typeof value === "string" && eventSocket) {
              if (eventSocket.readyState === Ws.WebSocket.OPEN) eventSocket.send(value);
              else if (eventSocket.readyState === Ws.WebSocket.CONNECTING && pendingEvents.length < 32)
                pendingEvents.push(value);
            } else if (channel === "rpc" && typeof value === "string") {
              void this.#handle(
                relay,
                kind,
                id,
                value,
                () => sessionToken,
                transfers,
                (token, sessionId) => {
                  sessionToken = token;
                  this.#clientSessions.set(relay, sessionId);
                  events = this.#openEvents(relay, token);
                  if (events) {
                    this.#clientEvents.set(relay, events);
                    events.on("open", () => {
                      for (const value of pendingEvents) events?.send(value);
                      pendingEvents.length = 0;
                    });
                  }
                },
              );
            }
          },
        });
        this.#clients.add(relay);
        this.#transfers.set(relay, transfers);
      });
    });
  }

  #openEvents(relay: TeamRelay, token: string): Ws.WebSocket | null {
    const port = this.#apiPort();
    if (port === null) return null;
    const socket = new Ws.WebSocket(`ws://127.0.0.1:${port}${TEAM_API_ROUTES.events}`, [
      "openbot-team-v1",
      `openbot-token.${token}`,
    ]);
    this.#eventSockets.add(socket);
    socket.once("close", () => {
      this.#eventSockets.delete(socket);
      this.#clients.delete(relay);
      this.#clientSessions.delete(relay);
      this.#clientEvents.delete(relay);
      relay.close();
    });
    socket.on("open", () => {
      socket.send(
        JSON.stringify({
          type: "agent-event-scope",
          includeConversations: true,
          capabilities: localMobileCapabilities(),
        }),
      );
    });
    socket.on("message", (data, binary) => {
      if (!binary) void relay.send("events", data.toString()).catch(() => socket.close());
    });
    socket.on("error", () => undefined);
    return socket;
  }

  async #handleTransfer(
    request: Extract<LocalRequest, { type: "transfer" }>,
    transfers: LocalMobileTransfers,
    token: string,
    port: number | null,
  ): Promise<{ status: number; body: unknown }> {
    if (port === null) throw new Error("The local server is unavailable.");
    const base = `http://127.0.0.1:${port}`;
    const route = (path: string) => {
      if (!path.startsWith("/v1/") || path.includes("#")) throw new Error("Invalid file route.");
      const url = new URL(path, base);
      if (url.origin !== base) throw new Error("Invalid file route.");
      return url;
    };
    const headers = {
      Authorization: `Bearer ${token}`,
      "OpenBot-Protocol-Version": "10",
      "OpenBot-App-Version": "1.4.17",
      "OpenBot-Client-Kind": "phone",
      ...teamCapabilityHeaders(10, localMobileCapabilities()),
    };
    if (request.action === "upload-open") {
      if (route(request.path).pathname !== TEAM_API_ROUTES.attachments) throw new Error("Invalid upload route.");
      return { status: 200, body: { transferId: await transfers.openUpload(request.size, request.path) } };
    }
    if (request.action === "upload-write") {
      const offset = await transfers.write(request.transferId, request.offset, request.base64);
      return { status: 200, body: { offset } };
    }
    if (request.action === "upload-finish") {
      const { path, response } = await transfers.finishUpload(request.transferId, (path, body) =>
        fetch(route(path), {
          method: "POST",
          headers: { ...headers, "Content-Type": "application/octet-stream" },
          body,
        }),
      );
      const wire = await response.json();
      return { status: response.status, body: teamHttpCodec(10).decodeResponse("POST", path, response.status, wire) };
    }
    if (request.action === "download-open") {
      const url = route(request.path);
      if (
        !/^\/v1\/attachments\/[^/]+(?:\/preview)?$/u.test(url.pathname) &&
        url.pathname !== TEAM_API_ROUTES.sharedFiles &&
        url.pathname !== TEAM_API_ROUTES.workspaceFiles
      )
        throw new Error("Invalid download route.");
      const response = await fetch(url, { headers });
      if (!response.ok) return { status: response.status, body: await response.json() };
      const file = await transfers.openDownload(response);
      return { status: 200, body: { transferId: file.id, name: file.name, mimeType: file.mimeType, size: file.size } };
    }
    if (request.action === "download-read") {
      return { status: 200, body: await transfers.read(request.transferId, request.offset) };
    }
    await transfers.close(request.transferId);
    return { status: 204, body: null };
  }

  async #handle(
    relay: TeamRelay,
    kind: "pair" | "web" | "session",
    grantId: string,
    text: string,
    getToken: () => string | null,
    transfers: LocalMobileTransfers,
    setToken: (token: string, sessionId: string) => void,
  ): Promise<void> {
    let id = "";
    try {
      const request = decodeLocalRequest(JSON.parse(text));
      id = request.id;
      if (request.type === "pair" && kind === "pair" && typeof request.token === "string") {
        const result = await runCauseEffect(this.#store.redeemLocalPairing(request.token));
        const authenticated = this.#store.authenticateSession(result.sessionToken);
        const identity = this.#store.getIdentity();
        if (!authenticated || !identity) throw new Error("The local server changed.");
        setToken(result.sessionToken, authenticated.sessionId);
        await relay.send(
          "rpc",
          JSON.stringify({
            id,
            status: 200,
            body: {
              ...result,
              sessionId: authenticated.sessionId,
              host: { hostId: identity.serverId, fingerprint: identity.fingerprint },
              name: identity.serverName,
              publicKey: identity.publicKey,
            },
          }),
        );
        return;
      }
      if (request.type === "pair" && kind === "web" && typeof request.code === "string") {
        const result = await runCauseEffect(this.#store.redeemLocalWebPairing(request.code, request.token));
        const authenticated = this.#store.authenticateSession(result.sessionToken);
        const identity = this.#store.getIdentity();
        if (!authenticated || !identity) throw new Error("The local server changed.");
        setToken(result.sessionToken, authenticated.sessionId);
        await relay.send(
          "rpc",
          JSON.stringify({
            id,
            status: 200,
            body: {
              ...result,
              sessionId: authenticated.sessionId,
              host: { hostId: identity.serverId, fingerprint: identity.fingerprint },
              name: identity.serverName,
              publicKey: identity.publicKey,
            },
          }),
        );
        return;
      }
      if (request.type === "auth" && kind === "session" && typeof request.token === "string") {
        const authenticated = this.#store.authenticateSession(request.token);
        if (!authenticated || authenticated.sessionId !== grantId) throw new Error("The mobile session has ended.");
        setToken(request.token, authenticated.sessionId);
        await relay.send("rpc", JSON.stringify({ id, status: 200, body: { ok: true } }));
        return;
      }
      const token = getToken();
      const authenticated = token ? this.#store.authenticateSession(token) : null;
      if (
        (request.type !== "request" && request.type !== "transfer" && request.type !== "web-pairing") ||
        !token ||
        !authenticated
      )
        throw new Error("The mobile session has ended.");
      if (request.type === "web-pairing") {
        if (!this.#store.isLocalWebSession(authenticated.sessionId) || authenticated.member.role !== "owner")
          throw new Error("Access denied.");
        const pairing = await this.createWebPairing();
        await relay.send("rpc", JSON.stringify({ id, status: 200, body: pairing }));
        return;
      }
      const ownSessionId = this.#clientSessions.get(relay);
      if (
        request.type === "request" &&
        request.method === "DELETE" &&
        ownSessionId &&
        request.path === TEAM_API_ROUTES.team.session(ownSessionId)
      ) {
        await runCauseEffect(this.#store.revokeSession(ownSessionId));
        await relay.send("rpc", JSON.stringify({ id, status: 204, body: null }));
        this.disconnectSession(ownSessionId);
        return;
      }
      const port = this.#apiPort();
      if (request.type === "transfer") {
        const result = await this.#handleTransfer(request, transfers, token, port);
        await relay.send("rpc", JSON.stringify({ id, ...result }));
        return;
      }
      if (
        port === null ||
        !/^(GET|POST|PUT|PATCH|DELETE)$/u.test(request.method) ||
        !/^\/v1\//u.test(request.path) ||
        request.path.includes("#")
      )
        throw new Error("Invalid Team API request.");
      const url = new URL(request.path, `http://127.0.0.1:${port}`);
      if (url.origin !== `http://127.0.0.1:${port}`) throw new Error("Invalid Team API request.");
      const sideRoute = teamSideRouteCodec(request.path);
      const response = await fetch(url, {
        method: request.method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "OpenBot-Protocol-Version": "10",
          "OpenBot-App-Version": "1.4.17",
          "OpenBot-Client-Kind": "phone",
          ...teamCapabilityHeaders(10, localMobileCapabilities()),
        },
        ...(request.method === "GET"
          ? {}
          : {
              body: sideRoute
                ? JSON.stringify(request.body ?? {})
                : teamHttpCodec(10).encodeRequest(request.method, request.path, request.body ?? {}, {}),
            }),
      });
      const wire = await response.json();
      const body = sideRoute
        ? wire
        : teamHttpCodec(10).decodeResponse(request.method, request.path, response.status, wire);
      await relay.send("rpc", JSON.stringify({ id, status: response.status, body }));
    } catch (error) {
      if (id)
        await relay
          .send(
            "rpc",
            JSON.stringify({
              id,
              status: 400,
              body: {
                error: error instanceof Error ? error.message : "Mobile Connect failed.",
              },
            }),
          )
          .catch(() => undefined);
    }
  }
}
