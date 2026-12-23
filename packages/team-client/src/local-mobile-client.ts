import { sha256 } from "@noble/hashes/sha2.js";
import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { toWireTeamProtocolV1ClientEvent } from "@openbot/contracts/team-protocol/v1-adapter";
import { TEAM_PROTOCOL_V2_MAX_FILE_BYTES } from "@openbot/contracts/team-protocol/v2";
import { sourceText } from "@openbot/i18n/source";
import { base64ToBytes, bytesToBase64 } from "./base64";
import type { RemoteFileUploadSource } from "./file-upload";
import { TeamRelay } from "./team-relay";

const FILE_CHUNK_BYTES = 192 * 1024;

export interface LocalMobileReply {
  status: number;
  body: unknown;
}

export class LocalMobileClient {
  readonly #apiUrl: string;
  readonly #kind: "pair" | "web" | "session";
  readonly #id: string;
  readonly #token: string;
  readonly #code: string | null;
  readonly #pending = new Map<string, { resolve: (reply: LocalMobileReply) => void; reject: (error: Error) => void }>();
  #relay: TeamRelay | null = null;
  #ready: Promise<void> | null = null;
  #cancelConnect: (() => void) | null = null;
  #event: ((value: unknown) => void) | null = null;
  #lost: (() => void) | null = null;
  #nextId = 0;
  #uploadGeneration = 0;

  constructor(input: { apiUrl: string; kind: "pair" | "web" | "session"; id: string; token: string; code?: string }) {
    this.#apiUrl = input.apiUrl;
    this.#kind = input.kind;
    this.#id = input.id;
    this.#token = input.token;
    this.#code = input.code ?? null;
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
      const finish = () => {
        clearTimeout(timeout);
        this.#cancelConnect = null;
      };
      const timeout = setTimeout(() => {
        finish();
        reject(new Error("The local server did not respond."));
        this.close();
      }, 15_000);
      this.#cancelConnect = () => {
        finish();
        reject(new Error("The local connection ended."));
      };
      const relay = new TeamRelay({
        role: "client",
        signalUrl: this.#apiUrl,
        connectionId: grant,
        grant,
        preSharedKey: sha256(new TextEncoder().encode(this.#token)),
        accept: () => true,
        connected: () => {
          void this.#send(this.#kind === "session" ? "auth" : "pair", {
            token: this.#token,
            ...(this.#code ? { code: this.#code } : {}),
          }).then(
            (reply) => {
              if (this.#relay !== relay) return;
              finish();
              if (this.#kind !== "session") this.#pairReply = reply;
              if (reply.status >= 400) {
                reject(new Error(replyError(reply.body)));
                this.close();
              } else resolve();
            },
            (error) => {
              if (this.#relay !== relay) return;
              finish();
              reject(error);
              this.close();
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
          if (this.#relay !== relay) return;
          finish();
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
    if (this.#kind === "session") throw new Error("A pairing code is required.");
    await this.connect();
    return this.#pairReply;
  }

  #pairReply: LocalMobileReply = { status: 500, body: null };

  async request(method: string, path: string, body?: unknown): Promise<LocalMobileReply> {
    await this.connect();
    return this.#send("request", { method, path, body });
  }

  async createWebPairing(): Promise<{ url: string; code: string; expiresAt: number }> {
    await this.connect();
    const reply = await this.#send("web-pairing", {});
    const value = reply.body;
    if (
      reply.status !== 200 ||
      !isDynamicRecord(value) ||
      typeof value.url !== "string" ||
      typeof value.code !== "string" ||
      typeof value.expiresAt !== "number"
    )
      throw new Error("The web pairing code is unavailable.");
    return { url: value.url, code: value.code, expiresAt: value.expiresAt };
  }

  async upload(
    path: string,
    source: RemoteFileUploadSource,
    onProgress?: (sent: number, total: number) => void,
  ): Promise<LocalMobileReply> {
    await this.connect();
    if (source.file) throw new Error("The local file is unavailable.");
    const bytes = source.bytes ?? base64ToBytes(source.base64);
    const limit = Math.min(source.maxBytes ?? TEAM_PROTOCOL_V2_MAX_FILE_BYTES, TEAM_PROTOCOL_V2_MAX_FILE_BYTES);
    if (bytes.length > limit) throw new Error("The file is too large.");
    const opened = await this.#send("transfer", { action: "upload-open", path, size: bytes.length });
    const transferId = isDynamicRecord(opened.body) ? opened.body.transferId : null;
    if (opened.status !== 200 || typeof transferId !== "string") return opened;
    const generation = this.#uploadGeneration;
    let finished = false;
    try {
      for (let offset = 0; offset < bytes.length; offset += FILE_CHUNK_BYTES) {
        if (generation !== this.#uploadGeneration) throw new Error(sourceText("error.remote.uploadCancelled"));
        const chunk = bytes.subarray(offset, offset + FILE_CHUNK_BYTES);
        const reply = await this.#send("transfer", {
          action: "upload-write",
          transferId,
          offset,
          base64: bytesToBase64(chunk),
        });
        if (reply.status !== 200) return reply;
        if (!isDynamicRecord(reply.body) || reply.body.offset !== offset + chunk.length)
          throw new Error("Invalid file transfer.");
        onProgress?.(Math.min(offset + chunk.length, bytes.length), bytes.length);
      }
      if (generation !== this.#uploadGeneration) throw new Error(sourceText("error.remote.uploadCancelled"));
      const result = await this.#send("transfer", { action: "upload-finish", transferId });
      finished = true;
      return result;
    } finally {
      if (!finished) await this.#send("transfer", { action: "close", transferId }).catch(() => undefined);
    }
  }

  cancelUpload(): void {
    this.#uploadGeneration += 1;
  }

  async download(path: string, onProgress?: (received: number, total: number) => void): Promise<LocalMobileReply> {
    await this.connect();
    const opened = await this.#send("transfer", { action: "download-open", path });
    const body = opened.body;
    if (opened.status !== 200 || !isDynamicRecord(body)) return opened;
    const { transferId, name, mimeType, size } = body;
    if (
      typeof transferId !== "string" ||
      typeof name !== "string" ||
      typeof mimeType !== "string" ||
      typeof size !== "number" ||
      !Number.isSafeInteger(size) ||
      size < 0 ||
      size > TEAM_PROTOCOL_V2_MAX_FILE_BYTES
    )
      throw new Error("Invalid file transfer.");
    const chunks: string[] = [];
    let offset = 0;
    try {
      while (offset < size) {
        const reply = await this.#send("transfer", { action: "download-read", transferId, offset });
        if (reply.status !== 200 || !isDynamicRecord(reply.body)) return reply;
        const next = reply.body.offset;
        const base64 = reply.body.base64;
        if (
          typeof next !== "number" ||
          typeof base64 !== "string" ||
          !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/u.test(base64) ||
          next <= offset ||
          next > size ||
          base64ToBytes(base64).length !== next - offset
        )
          throw new Error("Invalid file transfer.");
        chunks.push(base64);
        offset = next;
        onProgress?.(offset, size);
      }
      return { status: 200, body: { name, mimeType, base64: chunks.join("") } };
    } finally {
      await this.#send("transfer", { action: "close", transferId }).catch(() => undefined);
    }
  }

  sendEvent(value: unknown): Promise<void> {
    return this.#relay?.open
      ? this.#relay.send("events", JSON.stringify(value))
      : Promise.reject(new Error("The local server is disconnected."));
  }

  setTyping(agentId: string | null, typing: boolean): Promise<void> {
    return this.sendEvent(toWireTeamProtocolV1ClientEvent({ type: "team-typing", agentId, typing }));
  }

  close(): void {
    this.cancelUpload();
    this.#cancelConnect?.();
    this.#relay?.close();
    this.#relay = null;
    this.#ready = null;
    for (const pending of this.#pending.values()) pending.reject(new Error("The local connection ended."));
    this.#pending.clear();
  }

  #send(
    type: "pair" | "auth" | "request" | "transfer" | "web-pairing",
    fields:
      | Record<string, never>
      | { token: string; code?: string }
      | { method: string; path: string; body?: unknown }
      | { action: string; path?: string; size?: number; transferId?: string; offset?: number; base64?: string },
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
