import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { z } from "zod";
import { withoutElectronRuntimeFlags } from "./electron-spawn-env";

const execute = promisify(execFile);
const project = resolve(import.meta.dirname, "..");
const out = join(project, ".boco-build/browser-headless-e2e");
const fixture = await mkdtemp(join(tmpdir(), "boco-headless-"));
await mkdir(out, { recursive: true });
const entry = join(out, "browser-headless.mjs");
const reportSchema = z.object({
  status: z.literal("passed"),
  desktop: z.boolean(),
  cases: z.array(z.string()).length(8),
  idle: z.object({
    setupMs: z.number(),
    mainRss: z.number(),
    webContents: z.number(),
    processes: z.array(z.object({ type: z.string(), workingSetSize: z.number() })),
  }),
});
try {
  await execute(process.execPath, [
    "build",
    join(project, "scripts/browser-headless-electron.ts"),
    "--target=node",
    "--format=esm",
    "--external=electron",
    "--external=quickjs-emscripten-core",
    "--external=@jitl/quickjs-wasmfile-release-sync",
    `--outfile=${entry}`,
  ]);
  for (const mode of ["headless", "desktop"]) {
    const reportPath = join(out, `${mode}.json`);
    await execute(
      join(project, "node_modules/.bin/electron"),
      [
        ...(process.platform === "linux" ? ["--no-sandbox"] : []),
        entry,
        `--fixture-root=${join(fixture, mode)}`,
        `--report-path=${reportPath}`,
        `--mode=${mode}`,
      ],
      { timeout: 60_000, env: withoutElectronRuntimeFlags(process.env) },
    );
    const report = reportSchema.parse(JSON.parse(await readFile(reportPath, "utf8")));
    assert.equal(report.desktop, mode === "desktop");
    process.stdout.write(`${JSON.stringify({ mode, ...report })}\n`);
  }
} finally {
  await rm(fixture, { recursive: true, force: true });
}
