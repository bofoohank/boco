import {
  isTerminalExit,
  isTerminalOutput,
  isTerminalSnapshot,
  type TerminalExit,
  type TerminalOutput,
  type TerminalSnapshot,
} from "@openbot/contracts/ipc";

export function decodeTerminalSnapshot(value: unknown): TerminalSnapshot {
  if (!isTerminalSnapshot(value)) throw new Error("Invalid terminal snapshot.");
  const { agentId, terminalId, cwd, data, seq, running } = value;
  return { agentId, ...(terminalId ? { terminalId } : {}), cwd, data, seq, running };
}

export function decodeTerminalOutput(value: unknown): TerminalOutput | null {
  if (!isTerminalOutput(value)) return null;
  return {
    agentId: value.agentId,
    ...(value.terminalId ? { terminalId: value.terminalId } : {}),
    data: value.data,
    seq: value.seq,
  };
}

export function decodeTerminalExit(value: unknown): TerminalExit | null {
  if (!isTerminalExit(value)) return null;
  return {
    agentId: value.agentId,
    ...(value.terminalId ? { terminalId: value.terminalId } : {}),
    exitCode: value.exitCode,
  };
}
