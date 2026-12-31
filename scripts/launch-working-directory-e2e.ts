import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { chmodSync, rmdirSync } from "node:fs";
import { mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { leaveUnusableWorkingDirectory, pinUserDataDirectory } from "../src/main/launch-working-directory";

const mode = process.argv.find((value) => value.startsWith("--case="))?.slice(7);
if (mode) {
  const root = process.env.BOCO_CWD_FIXTURE;
  assert(root);
  const start = join(root, mode);
  process.chdir(start);
  if (mode === "unsearchable") chmodSync(start, 0o600);
  if (mode === "deleted") rmdirSync(start);
  try {
    assert.equal(leaveUnusableWorkingDirectory(), mode === "valid" ? "kept" : "moved");
    assert.equal(process.cwd(), mode === "valid" ? start : join(root, "home"));
  } finally {
    if (mode === "unsearchable") chmodSync(start, 0o700);
  }
  process.stdout.write(`${mode}: passed\n`);
} else {
  const root = await realpath(await mkdtemp(join(tmpdir(), "boco-launch-cwd-")));
  const cases: string[] = [];
  try {
    for (const name of ["home", "valid", "unsearchable", "deleted"]) await mkdir(join(root, name));
    for (const name of ["valid", "unsearchable", "deleted"]) {
      if (name === "unsearchable" && process.getuid?.() === 0) continue;
      await promisify(execFile)(process.execPath, [import.meta.filename, `--case=${name}`], {
        env: { ...process.env, BOCO_CWD_FIXTURE: root, HOME: join(root, "home") },
        timeout: 5000,
      });
      cases.push(name);
    }
    const original = process.argv;
    try {
      for (const args of [
        ["--user-data-dir=relative", "--other=value"],
        ["--user-data-dir", "relative", "--other=value"],
      ]) {
        const pinned: (string | undefined)[][] = [];
        process.argv = ["electron", "app", ...args];
        pinUserDataDirectory(
          {
            appendSwitch: (name, value) => {
              pinned.push([name, value]);
            },
          },
          join(root, "profile"),
        );
        assert.deepEqual(pinned, [["user-data-dir", join(root, "profile")]]);
        assert.deepEqual(process.argv, [
          "electron",
          "app",
          `--user-data-dir=${join(root, "profile")}`,
          "--other=value",
        ]);
        cases.push(args.length === 2 ? "pin equals argument" : "pin separate argument");
      }
    } finally {
      process.argv = original;
    }
    const out = resolve(import.meta.dirname, "../.boco-build/launch-working-directory-e2e");
    await mkdir(out, { recursive: true });
    await writeFile(join(out, "report.json"), JSON.stringify({ passed: true, cases }, null, 2));
    process.stdout.write(`${JSON.stringify({ passed: true, cases })}\n`);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}
