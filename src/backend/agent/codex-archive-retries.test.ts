// @vitest-environment node

import { EventEmitter } from "node:events";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import { expect, it } from "vitest";
import type { AgentClient } from "../agent-client";
import { CodexArchiveRetries } from "./codex-archive-retries";

const transport = () =>
  Object.assign(new EventEmitter(), {
    start: () => {},
    stop: () => Effect.void,
    request: () => Effect.die(new Error("Unused request")),
    notify: () => {},
    respond: () => {},
    respondError: () => {},
  });

it("archives a deleted chat after restart only if no other app continued it", async () => {
  const root = await mkdtemp(join(tmpdir(), "boco-codex-archive-"));
  const path = join(root, "pending.json");
  const create = () =>
    new CodexArchiveRetries({
      path: () => path,
      logFailure: () => {
        throw new Error("Unexpected archive failure");
      },
    });
  const archived: string[] = [];
  const client: AgentClient = Object.assign(transport(), {
    provider: "codex" as const,
    running: true,
    newestTurnId: (id: string) => Effect.succeed(id === "unchanged" ? "own-turn" : "new-external-turn"),
    archiveThread: (id: string) =>
      Effect.sync(() => {
        archived.push(id);
      }),
  });
  try {
    const before = create();
    await Effect.runPromise(before.archiveUnlessContinued("unchanged", "own-turn"));
    await Effect.runPromise(before.archiveUnlessContinued("continued", "own-turn"));
    await Effect.runPromise(create().retry(client));
    expect(archived).toEqual(["unchanged"]);
    expect(JSON.parse(await readFile(path, "utf8"))).toEqual({});
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

it("keeps a newer pending archive recorded while a retry completes", async () => {
  const root = await mkdtemp(join(tmpdir(), "boco-codex-archive-race-"));
  const path = join(root, "pending.json");
  const retry = new CodexArchiveRetries({
    path: () => path,
    logFailure: () => {
      throw new Error("Unexpected archive failure");
    },
  });
  const client: AgentClient = Object.assign(transport(), {
    provider: "codex" as const,
    running: true,
    newestTurnId: () => Effect.succeed("first"),
    archiveThread: () => retry.archiveUnlessContinued("chat", "second"),
  });
  try {
    await Effect.runPromise(retry.archiveUnlessContinued("chat", "first"));
    await Effect.runPromise(retry.retry(client));
    expect(JSON.parse(await readFile(path, "utf8"))).toEqual({ chat: "second" });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
