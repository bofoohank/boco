import { createHash } from "node:crypto";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { isDeepStrictEqual } from "node:util";
import {
  ErrorCode,
  isJSONRPCErrorResponse,
  isJSONRPCNotification,
  isJSONRPCRequest,
  isJSONRPCResultResponse,
  type JSONRPCErrorResponse,
  type JSONRPCMessage,
  type JSONRPCRequest,
  type JSONRPCResultResponse,
  type RequestId,
} from "@modelcontextprotocol/sdk/types.js";
import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { Effect } from "effect";

export type ServerAnswer = JSONRPCResultResponse | JSONRPCErrorResponse;

export type LearnedAnswer = Pick<JSONRPCResultResponse, "result"> | Pick<JSONRPCErrorResponse, "error">;

interface Learned<T> {
  value: T;
  at: number;
}

interface LearnedServer {
  initialize: Learned<JSONRPCResultResponse["result"]> | null;
  lists: Map<string, Learned<LearnedAnswer>>;
  alwaysStarts: boolean;
}

export interface ServerLearner {
  sent: (message: JSONRPCMessage) => void;
  received: (message: JSONRPCMessage) => void;
}

const LIST_CHANGES: ReadonlyMap<string, string> = new Map([
  ["tools/list", "notifications/tools/list_changed"],
  ["prompts/list", "notifications/prompts/list_changed"],
  ["resources/list", "notifications/resources/list_changed"],
  ["resources/templates/list", "notifications/resources/list_changed"],
]);

const LISTED_CAPABILITIES = ["tools", "prompts", "resources"];

const LEARNED_FOR_MS = 60 * 60_000;

const LEARNED_SERVERS_MAX = 64;

const learnedServers = new Map<string, LearnedServer>();

export const learnedServerKey = Effect.fn("McpStdioLists.key")(function* (
  launch: {
    command: string;
    args: readonly string[];
    env: Record<string, string>;
    cwd: string;
    launchProcess?: unknown;
  },
  initialize: JSONRPCRequest,
) {
  const environment = Object.entries(launch.env).sort(([left], [right]) => (left < right ? -1 : 1));
  const identity = [
    launch.command,
    launch.args,
    environment,
    launch.cwd,
    Boolean(launch.launchProcess),
    yield* fileVersion(resolve(launch.cwd, launch.command)),
    yield* argumentFileVersions(launch.args, launch.cwd),
    initialize.params,
  ];
  return createHash("sha256").update(JSON.stringify(identity)).digest("hex");
});

const argumentFileVersions = Effect.fn("McpStdioLists.argumentVersions")(function* (
  args: readonly string[],
  cwd: string,
) {
  const values = args.map((part) => (part.startsWith("-") ? part.slice(part.indexOf("=") + 1) : part));
  const folders = [cwd];
  for (const value of values) {
    const folder = resolve(cwd, value);
    if ((yield* fileStatus(folder))?.isDirectory()) folders.push(folder);
  }
  const versions: string[] = [];
  for (const folder of folders) {
    for (const value of values) {
      const version = yield* fileVersion(resolve(folder, value));
      if (version !== null) versions.push(`${folder}:${value}:${version}`);
    }
  }
  return versions;
});

const fileVersion = Effect.fn("McpStdioLists.fileVersion")(function* (path: string) {
  const status = yield* fileStatus(path);
  return status?.isFile() ? `${status.mtimeMs}:${status.size}` : null;
});

const fileStatus = (path: string) => Effect.try(() => statSync(path)).pipe(Effect.orElseSucceed(() => null));

export function learnedInitialize(key: string): JSONRPCResultResponse["result"] | null {
  const server = learnedServers.get(key);
  const tools = learnedList(key, "tools/list");
  if (!server || !tools || !("result" in tools) || !server.initialize || !isFresh(server.initialize)) return null;
  if (!Array.isArray(tools.result.tools) || tools.result.tools.length === 0) return null;
  return withListChanges(server.initialize.value);
}

export function learnedList(key: string, method: string): LearnedAnswer | null {
  const server = learnedServers.get(key);
  const list = server?.lists.get(method);
  return server && !server.alwaysStarts && list && isFresh(list) ? list.value : null;
}

export function forgetLearnedServer(key: string): void {
  if (!learnedServers.get(key)?.alwaysStarts) learnedServers.delete(key);
}

export function forgetLearnedServers(): void {
  learnedServers.clear();
}

export function isFirstPage({ params }: JSONRPCRequest): boolean {
  return Object.keys(params ?? {}).every((name) => name === "_meta");
}

export function listChangeOf(method: string): string | undefined {
  return LIST_CHANGES.get(method);
}

export function answerBody(answer: ServerAnswer): LearnedAnswer {
  return isJSONRPCErrorResponse(answer) ? { error: answer.error } : { result: answer.result };
}

export function sameAnswer(left: LearnedAnswer, right: LearnedAnswer): boolean {
  return isDeepStrictEqual(left, right);
}

export function learnServer(key: string): ServerLearner {
  const asked = new Map<RequestId, string>();
  let used = false;
  return {
    sent: (message) => {
      if (!isJSONRPCRequest(message) || message.method === "ping") return;
      if ((message.method === "initialize" && !used) || (LIST_CHANGES.has(message.method) && isFirstPage(message)))
        asked.set(message.id, message.method);
      else if (!LIST_CHANGES.has(message.method)) used = true;
    },
    received: (message) => {
      if (isJSONRPCRequest(message) || isJSONRPCNotification(message)) {
        if (!used) alwaysStart(key);
        else if (message.method.endsWith("/list_changed")) forgetLearnedServer(key);
        return;
      }
      const method = message.id === undefined ? undefined : asked.get(message.id);
      if (message.id === undefined || method === undefined) return;
      asked.delete(message.id);
      if (used) {
        const known = learnedList(key, method);
        if (known && !sameAnswer(known, answerBody(message))) forgetLearnedServer(key);
        return;
      }
      if (method !== "initialize") learnList(key, method, answerBody(message));
      else if (isJSONRPCResultResponse(message)) learnInitialize(key, message.result);
    },
  };
}

function learnInitialize(key: string, result: JSONRPCResultResponse["result"]): void {
  const known = learnedServers.get(key);
  const initialize = { value: result, at: performance.now() };
  if (known && (!known.initialize || isDeepStrictEqual(known.initialize.value, result))) {
    remember(key, { ...known, initialize });
    return;
  }
  const sameRelease = isDeepStrictEqual(known?.initialize?.value.serverInfo, result.serverInfo);
  remember(key, { initialize, lists: new Map(), alwaysStarts: sameRelease });
}

function learnList(key: string, method: string, answer: LearnedAnswer): void {
  const server = learnedServers.get(key);
  if (!server) return;
  if ("error" in answer) {
    if (answer.error.code !== ErrorCode.MethodNotFound) {
      server.lists.delete(method);
      return;
    }
  } else if (answer.result.nextCursor !== undefined) {
    alwaysStart(key);
    return;
  }
  server.lists.set(method, { value: answer, at: performance.now() });
}

function alwaysStart(key: string): void {
  const initialize = learnedServers.get(key)?.initialize ?? null;
  remember(key, { initialize, lists: new Map(), alwaysStarts: true });
}

function remember(key: string, server: LearnedServer): void {
  learnedServers.delete(key);
  learnedServers.set(key, server);
  for (const oldest of learnedServers.keys()) {
    if (learnedServers.size <= LEARNED_SERVERS_MAX) return;
    learnedServers.delete(oldest);
  }
}

function isFresh({ at }: Learned<unknown>): boolean {
  return performance.now() - at < LEARNED_FOR_MS;
}

function withListChanges(result: JSONRPCResultResponse["result"]): JSONRPCResultResponse["result"] {
  const declared = isDynamicRecord(result.capabilities) ? result.capabilities : {};
  const capabilities = Object.fromEntries(
    Object.entries(declared).map(([name, value]) => [
      name,
      LISTED_CAPABILITIES.includes(name) && isDynamicRecord(value) ? { ...value, listChanged: true } : value,
    ]),
  );
  return { ...result, capabilities };
}
