import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { z } from "zod";
import { withoutElectronRuntimeFlags } from "./electron-spawn-env";

const run = promisify(execFile);
const root = resolve(import.meta.dirname, "..");
const output = join(root, ".boco-build", "browser-restore-stall-e2e");
const reportPath = join(output, "report.json");
const fixture = await mkdtemp(join(tmpdir(), "boco-browser-restore-"));
const runId = randomUUID();

try {
  await mkdir(output, { recursive: true });
  const entry = join(fixture, "browser-restore-stall.mjs");
  await run(process.execPath, [
    "build",
    join(import.meta.dirname, "browser-restore-stall-electron.ts"),
    "--target=node",
    "--format=esm",
    "--external=electron",
    `--outfile=${entry}`,
  ]);
  await run(
    join(root, "node_modules", ".bin", "electron"),
    [...(process.platform === "linux" ? ["--no-sandbox"] : []), entry, fixture, reportPath, runId],
    { cwd: root, timeout: 110_000, env: withoutElectronRuntimeFlags(process.env) },
  );
  const report = z
    .object({ runId: z.literal(runId), stoppedLoading: z.literal(true), snapshotTaken: z.literal(true), url: z.url() })
    .parse(JSON.parse(await readFile(reportPath, "utf8")));
  assert.equal(new URL(report.url).pathname, "/after");
  process.stdout.write(`Browser restore check passed. Report: ${reportPath}\n`);
} finally {
  await rm(fixture, { recursive: true, force: true });
}
