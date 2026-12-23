import {
  isTerminalCloseInput,
  isTerminalOpenInput,
  isTerminalResizeInput,
  isTerminalWriteInput,
  type TerminalCloseInput,
  type TerminalOpenInput,
  type TerminalResizeInput,
  type TerminalWriteInput,
} from "@openbot/contracts/ipc";
import type { IpcMainInvokeEvent } from "electron";
import { runCauseEffect } from "../../backend/effect-boundary";
import type { AgentTerminals } from "../agent-terminals";
import { authorizedHandler, type IpcGroupHandlers } from "./define-ipc-group";

export interface TerminalIpcDependencies {
  terminals: Pick<AgentTerminals, "write" | "resize"> & {
    open: OmitThisParameter<AgentTerminals["open"]>;
    close: OmitThisParameter<AgentTerminals["close"]>;
  };
  mainRendererId: () => number | null;
}

function decodeOpen(value: unknown): TerminalOpenInput {
  if (!isTerminalOpenInput(value)) throw new Error("Invalid terminal open input.");
  return {
    agentId: value.agentId,
    ...(value.terminalId ? { terminalId: value.terminalId } : {}),
    cols: value.cols,
    rows: value.rows,
    ...(value.cwd ? { cwd: value.cwd } : {}),
  };
}

function decodeResize(value: unknown): TerminalResizeInput {
  if (!isTerminalResizeInput(value)) throw new Error("Invalid terminal resize input.");
  return {
    agentId: value.agentId,
    ...(value.terminalId ? { terminalId: value.terminalId } : {}),
    cols: value.cols,
    rows: value.rows,
  };
}

function decodeWrite(value: unknown): TerminalWriteInput {
  if (!isTerminalWriteInput(value)) throw new Error("Invalid terminal write input.");
  return { agentId: value.agentId, ...(value.terminalId ? { terminalId: value.terminalId } : {}), data: value.data };
}

function decodeClose(value: unknown): TerminalCloseInput {
  if (!isTerminalCloseInput(value)) throw new Error("Invalid terminal close input.");
  return { agentId: value.agentId, ...(value.terminalId ? { terminalId: value.terminalId } : {}) };
}

export function terminalIpcHandlers({
  terminals,
  mainRendererId,
}: TerminalIpcDependencies): Pick<IpcGroupHandlers, "terminal"> {
  const fromMainRenderer = (event: IpcMainInvokeEvent) => {
    if (event.sender.id !== mainRendererId()) throw new Error("Rejected terminal IPC request outside the main window.");
  };
  return {
    terminal: {
      open: authorizedHandler(fromMainRenderer, decodeOpen, (_event, input) => runCauseEffect(terminals.open(input))),
      write: authorizedHandler(fromMainRenderer, decodeWrite, (_event, input) =>
        terminals.write(input.agentId, input.data, input.terminalId),
      ),
      resize: authorizedHandler(fromMainRenderer, decodeResize, (_event, input) =>
        terminals.resize(input.agentId, input, input.terminalId),
      ),
      close: authorizedHandler(fromMainRenderer, decodeClose, (_event, input) =>
        runCauseEffect(terminals.close(input.agentId, input.terminalId)),
      ),
    },
  };
}
