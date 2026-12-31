import assert from "node:assert/strict";
import { execFile, execFileSync, spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { copyFile, mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { TEAM_APP_VERSION_HEADER, TEAM_PROTOCOL_VERSION_HEADER } from "@openbot/contracts/team-protocol";
import { redactText } from "@openbot/logging";
import { z } from "zod";
import { withoutElectronRuntimeFlags } from "./electron-spawn-env";

const project = resolve(import.meta.dirname, "..");
const out = join(project, ".boco-build/headless-boot-e2e");
await mkdir(out, { recursive: true });
const { version } = z
  .object({ version: z.string() })
  .parse(JSON.parse(await readFile(join(project, "package.json"), "utf8")));
const protocolHeaders = { [TEAM_PROTOCOL_VERSION_HEADER]: "1", [TEAM_APP_VERSION_HEADER]: version };
const fixture = await mkdtemp(join(out, "fixture-"));
const appRoot = join(fixture, "app");
const main = join(appRoot, "main");
const profile = join(fixture, "profile");
const home = join(fixture, "home");
await mkdir(home, { recursive: true });
const buildConfig = join(fixture, "headless.vite.config.ts");
await writeFile(
  buildConfig,
  `import { defineConfig } from "electron-vite";
import base from ${JSON.stringify(join(project, "electron.vite.config.ts"))};
export default defineConfig({ main: { ...base.main, build: { ...base.main?.build, watch: null, outDir: ${JSON.stringify(main)} } } });`,
);
const execute = promisify(execFile);
await execute(
  process.execPath,
  [join(project, "node_modules/electron-vite/bin/electron-vite.js"), "build", "--config", buildConfig],
  {
    cwd: project,
    env: { ...process.env, BOCO_GOOGLE_CLIENT_ID: "", BOCO_GOOGLE_CLIENT_SECRET: "" },
    timeout: 60_000,
    maxBuffer: 8 * 1024 * 1024,
  },
);
await copyFile(join(project, "scripts/headless-boot-probe.mjs"), join(main, "probe.mjs"));
await writeFile(
  join(appRoot, "package.json"),
  JSON.stringify({ name: "boco-headless-fixture", version, type: "module", main: "main/probe.mjs" }),
);
const executable = join(
  project,
  "node_modules/electron/dist",
  (await readFile(join(project, "node_modules/electron/path.txt"), "utf8")).trim(),
);
const ownerSecret = randomBytes(32).toString("hex");
const runs = [];
for (const label of ["cold", "warm-1", "warm-2", "unusable-cwd"]) {
  const metricsPath = join(fixture, `${label}-metrics.json`);
  const env = withoutElectronRuntimeFlags({
    PATH: process.env.PATH,
    HOME: home,
    TMPDIR: process.env.TMPDIR,
    LANG: "en_US.UTF-8",
    BOCO_BOOT_FIXTURE: fixture,
    BOCO_BOOT_REPORT: metricsPath,
    BOCO_BOOT_UNUSABLE_CWD: label === "unusable-cwd" ? "1" : "0",
    OPENBOT_LOCAL_SERVER_CHILD: "1",
    OPENBOT_LOCAL_SERVER_ROOT: join(fixture, "agents"),
    OPENBOT_LOCAL_SERVER_NAME: "Headless fixture",
    OPENBOT_LOCAL_SERVER_SECRET: ownerSecret,
  });
  const started = performance.now();
  const child = spawn(executable, [appRoot, `--user-data-dir=${profile}`], {
    cwd: project,
    env,
    stdio: ["pipe", "pipe", "pipe"],
  });
  let output = "";
  let errors = "";
  let readyMs: number | null = null;
  let apiCheck: Promise<void> | null = null;
  let stopAt: number | null = null;
  const samples: {
    elapsedMs: number;
    rssKiB: number;
    pids: number[];
    processes: { pid: number; name: string; rssKiB: number }[];
  }[] = [];
  const observed = new Set<number>();
  child.stderr.on("data", (chunk) => {
    errors += chunk.toString();
  });
  child.stdout.on("data", (chunk) => {
    output += chunk.toString();
    const ready = output.split("\n").find((line) => line.startsWith("OPENBOT_LOCAL_SERVER_READY "));
    if (!ready || readyMs !== null) return;
    readyMs = performance.now() - started;
    apiCheck = (async () => {
      const { apiUrl } = z
        .object({ apiUrl: z.string().url() })
        .parse(JSON.parse(ready.slice("OPENBOT_LOCAL_SERVER_READY ".length)));
      assert(["localhost", "127.0.0.1", "[::1]"].includes(new URL(apiUrl).hostname));
      const login = await fetch(`${apiUrl}/v1/auth/login`, {
        method: "POST",
        headers: { ...protocolHeaders, "Content-Type": "application/json" },
        body: JSON.stringify({ username: "owner", password: ownerSecret }),
        signal: AbortSignal.timeout(5000),
      });
      assert.equal(login.status, 200);
      const { sessionToken } = z.object({ sessionToken: z.string() }).parse(await login.json());
      const agents = await fetch(`${apiUrl}/v1/agents`, {
        headers: { ...protocolHeaders, Authorization: `Bearer ${sessionToken}` },
        signal: AbortSignal.timeout(5000),
      });
      assert.equal(agents.status, 200);
      assert.deepEqual(await agents.json(), []);
    })();
    void apiCheck.catch(() => {});
  });
  const timer = setInterval(() => {
    const rows = execFileSync("ps", ["-axo", "pid=,ppid=,rss=,comm="], { encoding: "utf8" })
      .trim()
      .split("\n")
      .flatMap((line) => {
        const match = /^(\d+)\s+(\d+)\s+(\d+)\s+(.+)$/u.exec(line.trim());
        return match
          ? [
              {
                pid: Number(match[1]),
                parent: Number(match[2]),
                rssKiB: Number(match[3]),
                name: match[4]?.split("/").at(-1) ?? "process",
              },
            ]
          : [];
      });
    const tree = new Set(child.pid ? [child.pid] : []);
    let added = true;
    while (added) {
      added = false;
      for (const { pid, parent } of rows)
        if (tree.has(parent) && !tree.has(pid)) {
          tree.add(pid);
          added = true;
        }
    }
    for (const pid of tree) observed.add(pid);
    const processes = rows.filter(({ pid }) => tree.has(pid)).map(({ pid, name, rssKiB }) => ({ pid, name, rssKiB }));
    samples.push({
      elapsedMs: performance.now() - started,
      rssKiB: processes.reduce((sum, row) => sum + row.rssKiB, 0),
      pids: [...tree],
      processes,
    });
    if (stopAt === null && readyMs !== null && performance.now() - started - readyMs >= 15000) {
      stopAt = performance.now();
      child.stdin.end();
    }
  }, 500);
  const deadline = setTimeout(() => {
    stopAt = performance.now();
    child.kill("SIGTERM");
  }, 45_000);
  const killDeadline = setTimeout(() => child.kill("SIGKILL"), 55_000);
  const exit = await new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((done, reject) => {
    child.once("error", reject);
    child.once("exit", (code, signal) => done({ code, signal }));
  });
  clearInterval(timer);
  clearTimeout(deadline);
  clearTimeout(killDeadline);
  const stopMs = stopAt === null ? null : performance.now() - stopAt;
  await writeFile(join(fixture, `${label}-stderr.log`), redactText(errors));
  assert.equal(exit.code, 0, `Headless boot failed; see ${label}-stderr.log`);
  assert.notEqual(readyMs, null);
  assert(apiCheck);
  await apiCheck;
  const metrics = z
    .object({
      status: z.literal("stopped"),
      rendererWindows: z.literal(0),
      sqliteRuntime: z.object({
        version: z.string(),
        bytes: z.literal(Buffer.byteLength("Tiếng Việt 😀")),
        authorizer: z.boolean(),
      }),
      marks: z.record(z.string(), z.number()),
      samples: z.array(z.object({ windows: z.literal(0), contents: z.literal(0) }).passthrough()),
    })
    .passthrough()
    .parse(JSON.parse(await readFile(metricsPath, "utf8")));
  if (label === "unusable-cwd") {
    assert.equal(metrics.workingDirectory, home);
    assert(errors.includes("BO&CO could not open its start folder"));
  }
  await writeFile(join(fixture, `${label}-sampling.json`), JSON.stringify({ readyMs, stopMs, samples }, null, 2));
  const crashpadPids = new Set(
    samples.flatMap((sample) =>
      sample.processes.filter(({ name }) => name === "chrome_crashpad_handler").map(({ pid }) => pid),
    ),
  );
  const remaining = () => {
    const alive = new Set(execFileSync("ps", ["-axo", "pid="], { encoding: "utf8" }).trim().split(/\s+/u).map(Number));
    return [...observed].filter((pid) => alive.has(pid) && !crashpadPids.has(pid));
  };
  const settleDeadline = performance.now() + 5000;
  let left = remaining();
  while (left.length > 0 && performance.now() < settleDeadline) {
    await new Promise((done) => setTimeout(done, 50));
    left = remaining();
  }
  assert.deepEqual(left, [], "Owned processes remain after Stop");
  const processTreeStopMs = stopAt === null ? null : performance.now() - stopAt;
  const crashpadAliveAtExit = [...crashpadPids].filter((pid) => {
    try {
      process.kill(pid, 0);
      return true;
    } catch {
      return false;
    }
  });
  const result = {
    label,
    readyMs,
    stopMs,
    processTreeStopMs,
    crashpadAliveAtExit,
    exit,
    apiLoginAndAgents: true,
    samples,
    metrics,
  };
  runs.push(result);
  await writeFile(join(fixture, `${label}.json`), JSON.stringify(result, null, 2));
  process.stdout.write(`${JSON.stringify({ label, readyMs, stopMs, rendererWindows: metrics.rendererWindows })}\n`);
}
await writeFile(
  join(out, "report.json"),
  JSON.stringify(
    {
      passed: true,
      fixture,
      mode: "local-server-child",
      profile: "empty workspace, one new-profile, two profile-reuse boots and one unsearchable cwd boot",
      runs,
    },
    null,
    2,
  ),
);
