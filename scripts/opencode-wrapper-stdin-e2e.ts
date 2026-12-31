import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Effect, Result } from "effect";
import type { ProcessLaunch } from "../src/backend/process-launch";

Object.defineProperty(process, "platform", { value: "win32" });
const { chooseInstalledFirst, forgetWindowsLookups, resolveOpencodeCli, resolvePiCli } = await import(
  "../src/backend/cli"
);
const { launchedProcessOutput } = await import("../src/backend/process-launch-output");
const OUT = resolve(import.meta.dirname, "../.boco-build/opencode-wrapper-stdin-e2e");
const root = await mkdtemp(join(tmpdir(), "boco-wrapper-stdin-"));
const working = join(root, "working.cmd");
const waiting = join(root, "waiting.cmd");
const managed = join(root, "managed.cmd");
const pi = join(root, "pi.cmd");
for (const file of [working, waiting, managed, pi]) await writeFile(file, "fixture");
const launches: { command: string; verbatim: boolean; script: string }[] = [];
const launch: ProcessLaunch = ({ command, args, windowsVerbatimArguments }) => {
  const script = [working, waiting, managed, pi].find((file) => args.some((arg) => arg.includes(file))) ?? "direct";
  launches.push({ command, verbatim: windowsVerbatimArguments === true, script });
  const text = script === pi ? "pi 4.5.6" : "opencode 4.5.6";
  const source =
    script === waiting
      ? `process.stdin.resume(); process.stdin.on('end', () => { process.stdout.write(${JSON.stringify(text)}); });`
      : `process.stdout.write(${JSON.stringify(text)});`;
  return spawn(process.execPath, ["-e", source], { stdio: ["pipe", "pipe", "pipe"] });
};
const checks: string[] = [];
let failure: string | undefined;
try {
  forgetWindowsLookups();
  const installed = await Effect.runPromise(
    resolveOpencodeCli({ systemCandidates: [working], bundledExecutable: null, launchProcess: launch }),
  );
  assert.equal(installed.version, "4.5.6");
  checks.push("A working Windows OpenCode wrapper reports its version.");
  forgetWindowsLookups();
  const choice = await Effect.runPromise(
    chooseInstalledFirst(
      (input) =>
        resolveOpencodeCli({
          systemCandidates: [waiting],
          bundledExecutable: input.bundledExecutable ?? null,
          launchProcess: launch,
        }),
      managed,
      true,
    ),
  );
  assert.equal(choice.cli.source, "managed");
  assert.equal(choice.cli.executable, managed);
  checks.push("A wrapper that waits for stdin cannot replace the working managed OpenCode.");
  const piCli = await Effect.runPromise(
    resolvePiCli({ systemCandidates: [pi], bundledExecutable: null, launchProcess: launch }),
  );
  assert.equal(piCli.version, "4.5.6");
  checks.push("A different provider keeps its version-read behavior.");
  assert.ok(launches.every((item) => item.verbatim && item.command.toLowerCase().endsWith("cmd.exe")));
  checks.push("Version reads use the Windows command-wrapper branch.");
  const directLaunch: ProcessLaunch = () =>
    spawn(
      process.execPath,
      ["-e", "process.stdin.resume(); process.stdin.on('end', () => process.stdout.write('ended'));"],
      { stdio: ["pipe", "pipe", "pipe"] },
    );
  const options = { command: process.execPath, args: [], env: { ...process.env }, timeoutMs: 300 };
  const closed = await Effect.runPromise(launchedProcessOutput(directLaunch, options));
  assert.equal(closed.stdout, "ended");
  checks.push("The default output reader closes stdin.");
  const open = await Effect.runPromise(
    Effect.result(launchedProcessOutput(directLaunch, { ...options, ...{ keepStdinOpen: true } })),
  );
  assert.ok(Result.isFailure(open));
  const cause = open.failure.cause;
  assert.ok(cause instanceof Error && "killed" in cause && cause.killed === true);
  checks.push("The opt-in output reader keeps stdin open until its deadline.");
} catch (error) {
  failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
} finally {
  await mkdir(OUT, { recursive: true });
  await writeFile(
    join(OUT, "report.json"),
    `${JSON.stringify({ passed: !failure, checks, launches, failure, simulatedWindows: true }, null, 2)}\n`,
  );
  await rm(root, { recursive: true, force: true });
}
assert.equal(failure, undefined);
process.stdout.write(`PASS ${checks.length} wrapper stdin checks.\n`);
