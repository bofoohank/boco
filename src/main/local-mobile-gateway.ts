import { createHash } from "node:crypto";
import { createServer, type Server } from "node:http";
import { networkInterfaces } from "node:os";
import { createLocalMobileConnectUrl, type MobileConnectTicket } from "@openbot/contracts/mobile-connect";
import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { SIGNAL_TEAM_RELAY_PATH } from "@openbot/contracts/signal-protocol/messages";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import { TEAM_CURRENT_CAPABILITIES, teamCapabilityHeaders } from "@openbot/contracts/team-protocol/current";
import { teamHttpCodec } from "@openbot/contracts/team-protocol/http-codecs";
import { teamSideRouteCodec } from "@openbot/contracts/team-protocol/side-routes";
import { TeamRelay } from "@openbot/team-client/team-relay";
import * as Ws from "ws";
import { runCauseEffect } from "../backend/effect-boundary";
import type { TeamStore } from "./team-store";

type LocalRequest =
  | { id: string; type: "pair"; token: string }
  | { id: string; type: "auth"; token: string }
  | { id: string; type: "request"; method: string; path: string; body?: unknown };

function decodeLocalRequest(value: unknown): LocalRequest {
  if (!isDynamicRecord(value) || typeof value.id !== "string" || value.id.length > 64)
    throw new Error("Invalid request.");
  if ((value.type === "pair" || value.type === "auth") && typeof value.token === "string")
    return { id: value.id, type: value.type, token: value.token };
  if (value.type === "request" && typeof value.method === "string" && typeof value.path === "string")
    return { id: value.id, type: value.type, method: value.method, path: value.path, body: value.body };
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
  readonly #eventSockets = new Set<Ws.WebSocket>();
  #server: Server | null = null;
  #port: number | null = null;
  #address: string | null = null;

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

  async restoreSessions(): Promise<void> {
    if (this.#store.listLocalMobileSessions().length === 0) return;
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
    }
  }

  async stop(): Promise<void> {
    this.cancelPairing();
    for (const client of this.#clients) client.close();
    this.#clients.clear();
    this.#clientSessions.clear();
    this.#clientEvents.clear();
    for (const socket of this.#eventSockets) socket.close();
    this.#eventSockets.clear();
    const server = this.#server;
    this.#server = null;
    this.#port = null;
    this.#address = null;
    if (server) await new Promise<void>((resolve) => server.close(() => resolve()));
  }

  async #start(address: string, port: number): Promise<void> {
    const server = createServer((_request, response) => {
      response.writeHead(404).end();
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

  #accept(socket: Ws.WebSocket): void {
    socket.once("message", (data, binary) => {
      if (binary) return socket.close(1008);
      const grant = data.toString();
      const match = /^(pair|session):([a-f0-9-]{36})$/u.exec(grant);
      if (!match) return socket.close(1008);
      const kind = match[1] === "pair" ? "pair" : "session";
      const id = match[2];
      if (!id) return socket.close(1008);
      const key = this.#store.localMobileKey(kind, id);
      if (!key) return socket.close(1008);
      setImmediate(() => {
        let sessionToken: string | null = null;
        let events: Ws.WebSocket | null = null;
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
          },
          data: (channel, value) => {
            const eventSocket = events;
            if (channel === "events" && typeof value === "string" && eventSocket?.readyState === Ws.WebSocket.OPEN) {
              eventSocket.send(value);
            } else if (channel === "rpc" && typeof value === "string") {
              void this.#handle(
                relay,
                kind,
                id,
                value,
                () => sessionToken,
                (token, sessionId) => {
                  sessionToken = token;
                  this.#clientSessions.set(relay, sessionId);
                  events = this.#openEvents(relay, token);
                  if (events) this.#clientEvents.set(relay, events);
                },
              );
            }
          },
        });
        this.#clients.add(relay);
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
          capabilities: TEAM_CURRENT_CAPABILITIES,
        }),
      );
    });
    socket.on("message", (data, binary) => {
      if (!binary) void relay.send("events", data.toString()).catch(() => socket.close());
    });
    socket.on("error", () => undefined);
    return socket;
  }

  async #handle(
    relay: TeamRelay,
    kind: "pair" | "session",
    grantId: string,
    text: string,
    getToken: () => string | null,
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
      if (request.type === "auth" && kind === "session" && typeof request.token === "string") {
        const authenticated = this.#store.authenticateSession(request.token);
        if (!authenticated || authenticated.sessionId !== grantId) throw new Error("The mobile session has ended.");
        setToken(request.token, authenticated.sessionId);
        await relay.send("rpc", JSON.stringify({ id, status: 200, body: { ok: true } }));
        return;
      }
      const token = getToken();
      if (request.type !== "request" || !token || !this.#store.authenticateSession(token))
        throw new Error("The mobile session has ended.");
      const port = this.#apiPort();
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
          ...teamCapabilityHeaders(10, TEAM_CURRENT_CAPABILITIES),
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
