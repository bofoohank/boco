// @vitest-environment node

import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import { expect, it } from "vitest";
import { deleteSessionHistoryFiles } from "./provider-session-history";

it("deletes only the selected Claude transcript and its subagents", async () => {
  const root = await mkdtemp(join(tmpdir(), "boco-claude-delete-"));
  const id = "11111111-1111-4111-8111-111111111111";
  const project = join(root, "projects", "fixture");
  await mkdir(join(project, id, "subagents"), { recursive: true });
  await writeFile(join(project, `${id}.jsonl`), "selected");
  await writeFile(join(project, id, "subagents", "part.jsonl"), "selected");
  await writeFile(join(project, "22222222-2222-4222-8222-222222222222.jsonl"), "keep");
  try {
    const outcomes = await Effect.runPromise(
      deleteSessionHistoryFiles([
        { provider: "claude", externalSessionId: id, environments: [{ CLAUDE_CONFIG_DIR: root }] },
      ]),
    );
    expect(outcomes).toEqual([{ provider: "claude", deleted: true }]);
    await expect(readFile(join(project, `${id}.jsonl`))).rejects.toMatchObject({ code: "ENOENT" });
    await expect(readFile(join(project, id, "subagents", "part.jsonl"))).rejects.toMatchObject({ code: "ENOENT" });
    expect(await readFile(join(project, "22222222-2222-4222-8222-222222222222.jsonl"), "utf8")).toBe("keep");
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});

it("keeps Pi files outside its sessions, including a path through a symlink", async () => {
  const root = await mkdtemp(join(tmpdir(), "boco-pi-delete-"));
  const agent = join(root, "pi");
  const sessions = join(agent, "sessions");
  const outside = join(root, "outside");
  await mkdir(sessions, { recursive: true });
  await mkdir(outside);
  await writeFile(join(sessions, "selected.jsonl"), "selected");
  await writeFile(join(outside, "keep.jsonl"), "keep");
  await symlink(outside, join(sessions, "escape"), "dir");
  try {
    const request = (path: string) =>
      Effect.runPromise(
        deleteSessionHistoryFiles([
          { provider: "pi", externalSessionId: path, environments: [{ PI_CODING_AGENT_DIR: agent }] },
        ]),
      );
    expect(await request(join(sessions, "escape", "keep.jsonl"))).toEqual([{ provider: "pi", deleted: false }]);
    expect(await request(join(outside, "keep.jsonl"))).toEqual([{ provider: "pi", deleted: false }]);
    expect(await readFile(join(outside, "keep.jsonl"), "utf8")).toBe("keep");
    expect(await request(join(sessions, "selected.jsonl"))).toEqual([{ provider: "pi", deleted: true }]);
    expect(await request(join(sessions, "selected.jsonl"))).toEqual([{ provider: "pi", deleted: true }]);
    await expect(readFile(join(sessions, "selected.jsonl"))).rejects.toMatchObject({ code: "ENOENT" });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
