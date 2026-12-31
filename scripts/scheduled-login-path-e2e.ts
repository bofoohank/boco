import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Effect } from "effect";
import { agentLaunchPath, forgetLoginPath, loginSearchPath } from "../src/backend/cli";

const ROOT_VARIABLE = "BOCO_SCHEDULED_PATH_TEST_ROOT";
const inherited = process.env[ROOT_VARIABLE];
if (!inherited) {
  const root = await mkdtemp(join(tmpdir(), "boco-scheduled-path-"));
  try {
    await mkdir(join(root, "home"));
    const env: NodeJS.ProcessEnv = {
      ...process.env,
      [ROOT_VARIABLE]: root,
      HOME: join(root, "home"),
      SHELL: "/bin/bash",
    };
    delete env.ZDOTDIR;
    const child = spawnSync(process.execPath, [...process.execArgv, import.meta.filename], {
      env,
      stdio: "inherit",
      timeout: 30_000,
    });
    assert.equal(child.status, 0);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
  process.exit(0);
}

const root = inherited;
const home = join(root, "home");
const calls = join(root, "calls");
const profile = join(home, ".bash_profile");
const pathFile = join(root, "path");
const failed = join(root, "failed");
await writeFile(
  profile,
  `printf 'call\\n' >> '${calls}'\nif [ -e '${failed}' ]; then exit 1; fi\nexport PATH="$(/bin/cat '${pathFile}'):/usr/bin:/bin"\n`,
);
await writeFile(pathFile, "/tools/first");
const nativeNow = Date.now;
let now = nativeNow();
Date.now = () => now;
const checks: string[] = [];
const count = async () => (await readFile(calls, "utf8")).trim().split("\n").length;
const read = (caller: "start" | "schedule" = "start") => Effect.runPromise(loginSearchPath(caller));
async function waitForReads(expected: number, folder: string) {
  const deadline = nativeNow() + 5_000;
  while ((await count()) < expected || !(await read("schedule")).includes(folder)) {
    assert.ok(nativeNow() < deadline, "The shell refresh completed.");
    await new Promise((done) => setTimeout(done, 10));
  }
}

try {
  const initial = await Promise.all(Array.from({ length: 12 }, () => read()));
  assert.ok(initial.every((folders) => folders.includes("/tools/first")));
  assert.equal(await count(), 1);
  checks.push("Concurrent starts share one shell.");

  now += 61_000;
  await Promise.all(Array.from({ length: 12 }, () => read("schedule")));
  assert.equal(await count(), 1);
  checks.push("Scheduled refreshes keep an unchanged profile after one minute.");

  await writeFile(pathFile, "/tools/manual");
  const manual = await Promise.all(Array.from({ length: 12 }, () => read()));
  assert.ok(manual.every((folders) => folders.includes("/tools/manual")));
  assert.equal(await count(), 2);
  checks.push("A manual start refreshes an extended cache and coalesces readers.");

  now += 61_000;
  await read("schedule");
  await writeFile(profile, `${await readFile(profile, "utf8")}\nexport PATH="/tools/profile:$PATH"\n`);
  await read("schedule");
  await waitForReads(3, "/tools/profile");
  assert.ok((await read()).includes("/tools/profile"));
  checks.push("A changed profile starts a background refresh.");

  await writeFile(pathFile, "/tools/hour");
  now += 3_601_000;
  await read("schedule");
  await waitForReads(4, "/tools/hour");
  checks.push("The scheduled cache expires after one hour.");

  assert.equal(await Effect.runPromise(agentLaunchPath("win32", "schedule")), null);
  assert.equal(await count(), 4);
  checks.push("Windows does not launch a login shell.");

  await writeFile(failed, "");
  forgetLoginPath();
  assert.ok((await read()).includes("/tools/profile"));
  assert.equal(await count(), 5);
  checks.push("A shell failure keeps the last successful PATH.");

  await rm(failed);
  await writeFile(pathFile, "/tools/recovered");
  now += 61_000;
  await read("schedule");
  await waitForReads(6, "/tools/recovered");
  assert.ok((await read()).includes("/tools/recovered"));
  checks.push("A failed read does not keep a scheduled cache for one hour.");

  const out = resolve(import.meta.dirname, "../.boco-build/scheduled-login-path-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(
    join(out, "report.json"),
    `${JSON.stringify({ passed: true, checks, shellReads: await count() }, null, 2)}\n`,
  );
  process.stdout.write(`PASS ${checks.length} checks: ${out}/report.json\n`);
} finally {
  Date.now = nativeNow;
}
