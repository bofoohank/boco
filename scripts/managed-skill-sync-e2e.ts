import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, stat, symlink, utimes, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { MANAGED_SKILL_FOLDERS } from "@openbot/contracts/agent-providers";
import type { AgentSummary } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import { ManagedSkillService } from "../src/main/managed-skill-service";

const root = await mkdtemp(join(tmpdir(), "boco-managed-sync-"));
const workspace = join(root, "workspace");
const source = join(root, "SKILL.md");
const slug = "openbot-site-hosting";
const content = `---\nname: ${slug}\n---\nFixture skill\n`;
const agent: AgentSummary = {
  id: "fixture",
  name: "Fixture",
  title: "",
  description: "",
  notifications: false,
  provider: "codex",
  model: "fake",
  reasoningEffort: "medium",
  threadId: null,
  workspacePath: workspace,
  preview: "",
  updatedAt: null,
  avatarSeed: "fixture",
  avatarHue: null,
  avatarUrl: null,
};
const collisions: string[] = [];
const failures: unknown[] = [];
try {
  await mkdir(workspace);
  await writeFile(source, content);
  const service = new ManagedSkillService(
    source,
    (path) => collisions.push(path),
    (_path, error) => failures.push(error),
  );
  await Effect.runPromise(service.syncAll([agent]));
  const targets = MANAGED_SKILL_FOLDERS.map((folder) => join(workspace, folder, slug, "SKILL.md"));
  const old = new Date("2000-01-01T00:00:00.000Z");
  for (const target of targets) await utimes(target, old, old);
  await Effect.runPromise(service.syncAll([agent]));
  for (const target of targets) {
    assert.equal(await readFile(target, "utf8"), content);
    assert.equal((await stat(target)).mtimeMs, old.getTime(), "An identical managed skill was rewritten.");
  }
  await writeFile(targets[0] ?? "", "changed");
  await Effect.runPromise(service.syncAgent(agent));
  assert.equal(await readFile(targets[0] ?? "", "utf8"), content);
  assert.deepEqual(collisions, []);
  assert.deepEqual(failures, []);
  const outside = join(root, "outside");
  await mkdir(outside);
  await rm(join(workspace, ".claude"), { recursive: true });
  await symlink(outside, join(workspace, ".claude"), "dir");
  await Effect.runPromise(service.syncAll([agent]));
  assert.equal(failures.length, 1, "A symlink escape was not refused.");
  await assert.rejects(readFile(join(outside, "skills", slug, "SKILL.md")), { code: "ENOENT" });
  process.stdout.write(
    "PASS identical skills keep mtime, changed skills are restored, and symlink escape is refused.\n",
  );
} finally {
  await rm(root, { recursive: true, force: true });
}
