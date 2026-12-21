import { randomUUID } from "node:crypto";
import { openAsBlob } from "node:fs";
import { type FileHandle, mkdtemp, open, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { TEAM_PROTOCOL_V2_MAX_FILE_BYTES } from "@openbot/contracts/team-protocol/v2";

const CHUNK_BYTES = 192 * 1024;
const MAX_ACTIVE = 2;

interface Transfer {
  dir: string;
  path: string;
  file: FileHandle;
  kind: "upload" | "download";
  size: number;
  offset: number;
  name: string;
  mimeType: string;
  routePath: string;
}

export class LocalMobileTransfers {
  readonly #active = new Map<string, Transfer>();

  async openUpload(size: number, routePath: string): Promise<string> {
    if (!Number.isSafeInteger(size) || size < 0 || size > TEAM_PROTOCOL_V2_MAX_FILE_BYTES)
      throw new Error("Invalid file size.");
    return this.#open("upload", size, "", "", routePath);
  }

  async #open(
    kind: Transfer["kind"],
    size: number,
    name: string,
    mimeType: string,
    routePath: string,
  ): Promise<string> {
    if (this.#active.size >= MAX_ACTIVE) throw new Error("Too many file transfers.");
    const dir = await mkdtemp(join(tmpdir(), "boco-local-transfer-"));
    const path = join(dir, "data");
    try {
      const file = await open(path, "w+");
      const id = randomUUID();
      this.#active.set(id, { dir, path, file, kind, size, offset: 0, name, mimeType, routePath });
      return id;
    } catch (error) {
      await rm(dir, { recursive: true, force: true });
      throw error;
    }
  }

  async write(id: string, offset: number, base64: string): Promise<number> {
    const transfer = this.#active.get(id);
    if (
      transfer?.kind !== "upload" ||
      offset !== transfer.offset ||
      !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/u.test(base64)
    )
      throw new Error("Invalid file transfer.");
    const bytes = Buffer.from(base64, "base64");
    if (bytes.length === 0 || bytes.length > CHUNK_BYTES || offset + bytes.length > transfer.size)
      throw new Error("Invalid file chunk.");
    const result = await transfer.file.write(bytes, 0, bytes.length, offset);
    if (result.bytesWritten !== bytes.length) throw new Error("The file write was incomplete.");
    transfer.offset += bytes.length;
    return transfer.offset;
  }

  async finishUpload(
    id: string,
    send: (routePath: string, body: Blob) => Promise<Response>,
  ): Promise<{ path: string; response: Response }> {
    const transfer = this.#active.get(id);
    if (transfer?.kind !== "upload" || transfer.offset !== transfer.size)
      throw new Error("The file upload is incomplete.");
    try {
      await transfer.file.sync();
      const response = await send(transfer.routePath, await openAsBlob(transfer.path));
      return { path: transfer.routePath, response };
    } finally {
      await this.close(id);
    }
  }

  async openDownload(response: Response): Promise<{ id: string; name: string; mimeType: string; size: number }> {
    if (!response.body) throw new Error("The file response is empty.");
    const headerName = /filename\*=UTF-8''([^;]+)/iu.exec(response.headers.get("content-disposition") ?? "")?.[1];
    const name = headerName ? decodeURIComponent(headerName) : "download";
    const mimeType = response.headers.get("content-type") ?? "application/octet-stream";
    const id = await this.#open("download", 0, name, mimeType, "");
    const transfer = this.#active.get(id);
    if (!transfer) throw new Error("The file transfer ended.");
    const reader = response.body.getReader();
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (transfer.offset + value.byteLength > TEAM_PROTOCOL_V2_MAX_FILE_BYTES)
          throw new Error("The file is too large.");
        const bytes = Buffer.from(value);
        const result = await transfer.file.write(bytes, 0, bytes.length, transfer.offset);
        if (result.bytesWritten !== bytes.length) throw new Error("The file write was incomplete.");
        transfer.offset += bytes.length;
      }
      transfer.size = transfer.offset;
      transfer.offset = 0;
      return { id, name, mimeType, size: transfer.size };
    } catch (error) {
      await reader.cancel().catch(() => undefined);
      await this.close(id);
      throw error;
    } finally {
      reader.releaseLock();
    }
  }

  async read(id: string, offset: number): Promise<{ base64: string; offset: number }> {
    const transfer = this.#active.get(id);
    if (transfer?.kind !== "download" || offset !== transfer.offset || offset >= transfer.size)
      throw new Error("Invalid file transfer.");
    const bytes = Buffer.alloc(Math.min(CHUNK_BYTES, transfer.size - offset));
    const result = await transfer.file.read(bytes, 0, bytes.length, offset);
    if (result.bytesRead !== bytes.length) throw new Error("The file read was incomplete.");
    transfer.offset += bytes.length;
    return { base64: bytes.toString("base64"), offset: transfer.offset };
  }

  async close(id: string): Promise<void> {
    const transfer = this.#active.get(id);
    if (!transfer) return;
    this.#active.delete(id);
    await transfer.file.close().catch(() => undefined);
    await rm(transfer.dir, { recursive: true, force: true });
  }

  async closeAll(): Promise<void> {
    await Promise.all([...this.#active.keys()].map((id) => this.close(id)));
  }
}
