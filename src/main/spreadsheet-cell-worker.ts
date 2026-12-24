import { randomUUID } from "node:crypto";
import { type BigIntStats, createReadStream, renameSync, statSync } from "node:fs";
import { chmod, readFile, rm, stat, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";
import { parentPort } from "node:worker_threads";
import { initWasm, openWorkbook, type WorkbookHandle } from "@betteroffice/xlsx";
import { SPREADSHEET_PREVIEW_LIMITS } from "@openbot/contracts/ipc";
import type {
  SpreadsheetWorkerRefusal,
  SpreadsheetWorkerReply,
  SpreadsheetWorkerRequest,
} from "./spreadsheet-cell-worker-protocol";

const MAX_WORKBOOK_BYTES = SPREADSHEET_PREVIEW_LIMITS.bytes;
const MAX_PREVIEW_HANDLES = 4;

class EngineRefused extends Error {
  constructor(readonly reason: SpreadsheetWorkerRefusal) {
    super(reason);
  }
}

let engine: Promise<void> | null = null;
const previewHandles = new Map<string, WorkbookHandle>();

function startEngine(): Promise<void> {
  engine ??= initWasm(undefined, { png: false }).catch((error: unknown) => {
    engine = null;
    throw error;
  });
  return engine;
}

function engineStep<T>(run: () => T): T {
  try {
    return run();
  } catch {
    throw new EngineRefused("not-editable");
  }
}

function touchPreviewHandle(handleId: string): WorkbookHandle | null {
  const handle = previewHandles.get(handleId);
  if (!handle) return null;
  previewHandles.delete(handleId);
  previewHandles.set(handleId, handle);
  return handle;
}

function disposePreviewHandle(handleId: string): void {
  const handle = previewHandles.get(handleId);
  if (!handle) return;
  previewHandles.delete(handleId);
  try {
    handle.dispose();
  } catch {
    return;
  }
}

function storePreviewHandle(workbook: WorkbookHandle): string {
  while (previewHandles.size >= MAX_PREVIEW_HANDLES) {
    const oldest = previewHandles.keys().next().value;
    if (!oldest) break;
    disposePreviewHandle(oldest);
  }
  const handleId = randomUUID();
  previewHandles.set(handleId, workbook);
  return handleId;
}

async function withWorkbook<T>(path: string, sheet: string, use: (workbook: WorkbookHandle, index: number) => T) {
  if (extname(path).toLowerCase() !== ".xlsx") throw new EngineRefused("not-editable");
  const metadata = await stat(path, { bigint: true });
  if (metadata.size > MAX_WORKBOOK_BYTES) throw new EngineRefused("too-large");
  await startEngine().catch(() => {
    throw new EngineRefused("not-editable");
  });
  const original = await readFile(path);
  const bytes = new Uint8Array(original);
  const workbook = engineStep(() => openWorkbook(bytes));
  try {
    const index = workbook.sheetInfo().sheetNames.indexOf(sheet);
    if (index < 0) throw new EngineRefused("sheet-missing");
    return { result: engineStep(() => use(workbook, index)), metadata, original };
  } finally {
    workbook.dispose();
  }
}

async function replaceFile(path: string, bytes: Uint8Array, metadata: BigIntStats, original: Buffer) {
  const temporary = join(dirname(path), `.${basename(path)}.${randomUUID()}.tmp`);
  try {
    await writeFile(temporary, bytes, { mode: 0o600, flag: "wx" });
    await chmod(temporary, Number(metadata.mode) & 0o7777);
    let offset = 0;
    for await (const chunk of createReadStream(path)) {
      if (!original.subarray(offset, offset + chunk.length).equals(chunk)) throw new EngineRefused("not-editable");
      offset += chunk.length;
    }
    const current = statSync(path, { bigint: true });
    if (
      offset !== original.length ||
      current.dev !== metadata.dev ||
      current.ino !== metadata.ino ||
      current.size !== metadata.size ||
      current.mtimeNs !== metadata.mtimeNs ||
      current.ctimeNs !== metadata.ctimeNs
    )
      throw new EngineRefused("not-editable");
    renameSync(temporary, path);
  } catch (error) {
    await rm(temporary, { force: true });
    throw error;
  }
}

async function openPreview(bytes: Uint8Array) {
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_WORKBOOK_BYTES) throw new EngineRefused("too-large");
  await startEngine().catch(() => {
    throw new EngineRefused("not-editable");
  });
  const workbook = engineStep(() => openWorkbook(bytes));
  try {
    const sheetInfo = engineStep(() => workbook.sheetInfo());
    if (sheetInfo.sheetNames.length === 0) throw new EngineRefused("not-editable");
    const handleId = storePreviewHandle(workbook);
    return { handleId, sheetInfo };
  } catch (error) {
    workbook.dispose();
    throw error;
  }
}

function renderPreview(
  handleId: string,
  sheetIndex: number,
  viewport: { x: number; y: number; width: number; height: number },
) {
  const workbook = touchPreviewHandle(handleId);
  if (!workbook) throw new EngineRefused("preview-closed");
  const count = engineStep(() => workbook.sheetCount());
  if (sheetIndex < 0 || sheetIndex >= count) throw new EngineRefused("sheet-missing");
  const current = engineStep(() => workbook.sheetInfo());
  if (current.activeSheet !== sheetIndex) engineStep(() => workbook.setActiveSheet(sheetIndex));
  const sheetInfo = current.activeSheet === sheetIndex ? current : engineStep(() => workbook.sheetInfo());
  const displayList = engineStep(() => workbook.displayList(viewport));
  return { sheetInfo, displayList };
}

function readPreviewMedia(handleId: string, assetId: string): Uint8Array | null {
  const workbook = touchPreviewHandle(handleId);
  if (!workbook) return null;
  try {
    return workbook.mediaBytes(assetId);
  } catch {
    return null;
  }
}

function readPreviewCell(
  handleId: string,
  sheetIndex: number,
  row: number,
  column: number,
): { input: string; formula: boolean } | null {
  const workbook = touchPreviewHandle(handleId);
  if (!workbook) return null;
  try {
    const count = workbook.sheetCount();
    if (sheetIndex < 0 || sheetIndex >= count) return null;
    const cell = workbook.cell(sheetIndex, row, column);
    return { input: cell.input, formula: cell.isFormula };
  } catch {
    return null;
  }
}

async function run(request: SpreadsheetWorkerRequest): Promise<SpreadsheetWorkerReply> {
  try {
    if (request.kind === "preview-open") return { id: request.id, value: await openPreview(request.bytes) };
    if (request.kind === "preview-render")
      return { id: request.id, value: renderPreview(request.handleId, request.sheetIndex, request.viewport) };
    if (request.kind === "preview-media")
      return { id: request.id, value: readPreviewMedia(request.handleId, request.assetId) };
    if (request.kind === "preview-cell")
      return {
        id: request.id,
        value: readPreviewCell(request.handleId, request.sheetIndex, request.row, request.column),
      };
    if (request.kind === "preview-close") {
      disposePreviewHandle(request.handleId);
      return { id: request.id, value: null };
    }
    if (request.kind === "read") {
      const { result } = await withWorkbook(request.path, request.sheet, (workbook, index) =>
        workbook.cell(index, request.row, request.column),
      );
      return { id: request.id, value: { input: result.input, formula: result.isFormula } };
    }
    const { result, metadata, original } = await withWorkbook(request.path, request.sheet, (workbook, index) => {
      const edit = workbook.editCell(index, request.row, request.column, request.input);
      return edit.applied ? workbook.save() : null;
    });
    if (result) await replaceFile(request.path, result, metadata, original);
    return { id: request.id, value: null };
  } catch (error) {
    if (error instanceof EngineRefused) return { id: request.id, refusal: error.reason };
    return { id: request.id, failure: error instanceof Error ? error.message : String(error) };
  }
}

const port = parentPort;
if (!port) throw new Error("The spreadsheet worker must run in a worker thread.");
port.on("message", (request: SpreadsheetWorkerRequest) => {
  void run(request).then((reply) => port.postMessage(reply));
});
