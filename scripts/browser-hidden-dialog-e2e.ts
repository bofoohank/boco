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
const output = join(root, ".boco-build", "browser-hidden-dialog-e2e");
const reportPath = join(output, "report.json");
const fixture = await mkdtemp(join(tmpdir(), "boco-browser-hidden-dialog-"));
const runId = randomUUID();

try {
  await mkdir(output, { recursive: true });
  const entry = join(fixture, "browser-hidden-dialog.mjs");
  await run(process.execPath, [
    "build",
    join(import.meta.dirname, "browser-hidden-dialog-electron.ts"),
    "--target=node",
    "--format=esm",
    "--external=electron",
    `--outfile=${entry}`,
  ]);
  await run(
    join(root, "node_modules", ".bin", "electron"),
    [...(process.platform === "linux" ? ["--no-sandbox"] : []), entry, fixture, reportPath, runId],
    { cwd: root, timeout: 150_000, env: withoutElectronRuntimeFlags(process.env) },
  );
  const report = z
    .object({ runId: z.literal(runId), status: z.literal("passed"), cases: z.array(z.string()).length(10) })
    .parse(JSON.parse(await readFile(reportPath, "utf8")));
  assert.equal(report.cases.length, 10);
  process.stdout.write(`Browser hidden dialogs passed. Report: ${reportPath}\n`);
} finally {
  await rm(fixture, { recursive: true, force: true });
}
