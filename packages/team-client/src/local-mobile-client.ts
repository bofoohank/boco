import { sha256 } from "@noble/hashes/sha2.js";
import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { TeamRelay } from "./team-relay";

export interface LocalMobileReply {
  status: number;
  body: unknown;
}

export class LocalMobileClient {
  readonly #apiUrl: string;
  readonly #kind: "pair" | "session";
  readonly #id: string;
  readonly #token: string;
  readonly #pending = new Map<string, { resolve: (reply: LocalMobileReply) => void; reject: (error: Error) => void }>();
  #relay: TeamRelay | null = null;
  #ready: Promise<void> | null = null;
  #event: ((value: unknown) => void) | null = null;
  #lost: (() => void) | null = null;
  #nextId = 0;

  constructor(input: { apiUrl: string; kind: "pair" | "session"; id: string; token: string }) {
    this.#apiUrl = input.apiUrl;
    this.#kind = input.kind;
    this.#id = input.id;
    this.#token = input.token;
  }

  onEvent(listener: ((value: unknown) => void) | null): void {
    this.#event = listener;
  }

  onLost(listener: (() => void) | null): void {
    this.#lost = listener;
  }

  async connect(): Promise<void> {
    if (this.#ready) return this.#ready;
    const grant = `${this.#kind}:${this.#id}`;
    this.#ready = new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.close();
        reject(new Error("The local server did not respond."));
      }, 15_000);
      const relay = new TeamRelay({
        role: "client",
        signalUrl: this.#apiUrl,
        connectionId: grant,
        grant,
        preSharedKey: sha256(new TextEncoder().encode(this.#token)),
        accept: () => true,
        connected: () => {
          void this.#send(this.#kind === "pair" ? "pair" : "auth", { token: this.#token }).then(
            (reply) => {
              clearTimeout(timeout);
              if (this.#kind === "pair") this.#pairReply = reply;
              if (reply.status >= 400) reject(new Error(replyError(reply.body)));
              else resolve();
            },
            (error) => {
              clearTimeout(timeout);
              reject(error);
            },
          );
        },
        data: (channel, value) => {
          if (typeof value !== "string") return;
          try {
            const data = JSON.parse(value);
            if (channel === "events") this.#event?.(data);
            if (
              channel !== "rpc" ||
              !isDynamicRecord(data) ||
              typeof data.id !== "string" ||
              typeof data.status !== "number"
            )
              return;
            const pending = this.#pending.get(data.id);
            if (!pending) return;
            this.#pending.delete(data.id);
            pending.resolve({ status: data.status, body: data.body });
          } catch {}
        },
        lost: () => {
          clearTimeout(timeout);
          const error = new Error("The local server connection ended.");
          for (const pending of this.#pending.values()) pending.reject(error);
          this.#pending.clear();
          this.#relay = null;
          this.#ready = null;
          this.#lost?.();
          reject(error);
        },
      });
      this.#relay = relay;
    });
    return this.#ready;
  }

  async pair(): Promise<LocalMobileReply> {
    if (this.#kind !== "pair") throw new Error("A pairing code is required.");
    await this.connect();
    return this.#pairReply;
  }

  #pairReply: LocalMobileReply = { status: 500, body: null };

  async request(method: string, path: string, body?: unknown): Promise<LocalMobileReply> {
    await this.connect();
    return this.#send("request", { method, path, body });
  }

  sendEvent(value: unknown): void {
    if (this.#relay?.open) void this.#relay.send("events", JSON.stringify(value));
  }

  close(): void {
    this.#relay?.close();
    this.#relay = null;
    this.#ready = null;
    for (const pending of this.#pending.values()) pending.reject(new Error("The local connection ended."));
    this.#pending.clear();
  }

  #send(
    type: "pair" | "auth" | "request",
    fields: { token: string } | { method: string; path: string; body?: unknown },
  ): Promise<LocalMobileReply> {
    const relay = this.#relay;
    if (!relay?.open) return Promise.reject(new Error("The local server is disconnected."));
    const id = `${++this.#nextId}`;
    const result = new Promise<LocalMobileReply>((resolve, reject) => this.#pending.set(id, { resolve, reject }));
    void relay.send("rpc", JSON.stringify({ id, type, ...fields })).catch((error) => {
      this.#pending.get(id)?.reject(error instanceof Error ? error : new Error("Request failed."));
      this.#pending.delete(id);
    });
    return result;
  }
}

function replyError(body: unknown): string {
  return body && typeof body === "object" && "error" in body && typeof body.error === "string"
    ? body.error
    : "The local server refused the connection.";
}
