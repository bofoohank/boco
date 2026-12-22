import { integerInRange, isBoundedString, isIdentifier } from "./ipc-bounded-values";
import { isBoolean, isDynamicRecord } from "./runtime-values";

export const TERMINAL_SCROLLBACK_LIMIT = 512 * 1024;
export const TERMINAL_INPUT_LIMIT = 64 * 1024;
export const TERMINAL_OUTPUT_LIMIT = 256 * 1024;
const COLUMNS_LIMIT = 1_000;
const ROWS_LIMIT = 500;
const PATH_LIMIT = 4_096;

export interface TerminalSize {
  cols: number;
  rows: number;
}

export interface TerminalTarget {
  agentId: string;
  terminalId?: string;
}

export interface TerminalOpenInput extends TerminalTarget, TerminalSize {
  cwd?: string;
}

export interface TerminalWriteInput extends TerminalTarget {
  data: string;
}

export interface TerminalResizeInput extends TerminalTarget, TerminalSize {}

export type TerminalCloseInput = TerminalTarget;

export interface TerminalSnapshot extends TerminalTarget {
  cwd: string;
  data: string;
  seq: number;
  running: boolean;
}

export interface TerminalOutput extends TerminalTarget {
  data: string;
  seq: number;
}

export interface TerminalExit extends TerminalTarget {
  exitCode: number;
}

function isSize(value: unknown): boolean {
  return (
    isDynamicRecord(value) && integerInRange(value.cols, 2, COLUMNS_LIMIT) && integerInRange(value.rows, 1, ROWS_LIMIT)
  );
}

function isTarget(value: unknown): value is TerminalTarget {
  return (
    isDynamicRecord(value) &&
    isIdentifier(value.agentId) &&
    (value.terminalId === undefined || isIdentifier(value.terminalId))
  );
}

export function isTerminalOpenInput(value: unknown): value is TerminalOpenInput {
  return (
    isDynamicRecord(value) &&
    isTarget(value) &&
    isSize(value) &&
    (value.cwd === undefined || isBoundedString(value.cwd, PATH_LIMIT))
  );
}

export function isTerminalResizeInput(value: unknown): value is TerminalResizeInput {
  return isTarget(value) && isSize(value);
}

export function isTerminalWriteInput(value: unknown): value is TerminalWriteInput {
  return isDynamicRecord(value) && isTarget(value) && isBoundedString(value.data, TERMINAL_INPUT_LIMIT);
}

export function isTerminalCloseInput(value: unknown): value is TerminalCloseInput {
  return isTarget(value);
}

function isSeq(value: unknown): value is number {
  return integerInRange(value, 0, Number.MAX_SAFE_INTEGER);
}

export function isTerminalSnapshot(value: unknown): value is TerminalSnapshot {
  return (
    isDynamicRecord(value) &&
    isTarget(value) &&
    isBoundedString(value.cwd, PATH_LIMIT) &&
    isBoundedString(value.data, TERMINAL_SCROLLBACK_LIMIT) &&
    isSeq(value.seq) &&
    isBoolean(value.running)
  );
}

export function isTerminalOutput(value: unknown): value is TerminalOutput {
  return (
    isDynamicRecord(value) && isTarget(value) && isBoundedString(value.data, TERMINAL_OUTPUT_LIMIT) && isSeq(value.seq)
  );
}

export function isTerminalExit(value: unknown): value is TerminalExit {
  return (
    isDynamicRecord(value) &&
    isTarget(value) &&
    integerInRange(value.exitCode, Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER)
  );
}
