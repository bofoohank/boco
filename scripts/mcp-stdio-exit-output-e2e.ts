import assert from "node:assert/strict";
import { chmod, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { INPUT_LIMITS } from "@openbot/contracts/input-limits";
import type { McpServerConfig } from "@openbot/contracts/ipc";
import { matchingSourceKeys, sourceText } from "@openbot/i18n/source";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { testMcpServer } from "../src/backend/mcp-probe";

const SECRET = "wp-secret-7f3a9c1e5b";

const SERVER = `
const mode = process.env.MODE;
if (mode === "reason") {
  process.stderr.write("Loading config\\n");
  process.stderr.write("Error: WP_URL is not set (token " + process.env.WP_TOKEN + ")\\n");
  process.exit(1);
}
if (mode === "silent") process.exit(1);
if (mode === "split") {
  process.stderr.write("site " + process.env.WP_TOKEN + "\\n" + "y".repeat(990));
  process.exit(1);
}
if (mode === "ansi") {
  process.stderr.write("\\u001b[31mError: colored failure\\u001b[0m\\n");
  process.exit(1);
}
const hangs = mode.startsWith("hang");
if (mode === "hang") process.stderr.write('npm warn Unknown cli config "--y @infisical/mcp" (token ' + process.env.WP_TOKEN + ")\\n");
if (mode === "long") {
  process.stderr.write("first line that is cut away\\n" + "x".repeat(5000) + "\\nlast line: missing WP_URL\\n");
  process.exit(1);
}
if (!hangs) process.stderr.write("log line\\n".repeat(25000));
let buffer = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  if (hangs) return;
  buffer += chunk;
  let newline;
  while ((newline = buffer.indexOf("\\n")) !== -1) {
    const message = JSON.parse(buffer.slice(0, newline));
    buffer = buffer.slice(newline + 1);
    if (message.id === undefined) continue;
    const result =
      message.method === "initialize"
        ? { protocolVersion: message.params.protocolVersion, capabilities: { tools: {} }, serverInfo: { name: "fake", version: "1" } }
        : message.method === "tools/list"
          ? { tools: [{ name: "publish", inputSchema: { type: "object" } }] }
          : {};
    setTimeout(() => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: message.id, result }) + "\\n"), 1000);
  }
});
`;

function stdioConfig(path: string, mode: string): McpServerConfig {
  return {
    id: `exit-${mode}`,
    name: `exit_${mode}`,
    transport: "stdio",
    enabled: true,
    command: process.execPath,
    args: [path],
    env: [
      { key: "MODE", value: mode },
      { key: "WP_TOKEN", value: SECRET },
    ],
    envPassthrough: [],
    workingDirectory: "",
    url: "",
    headers: [],
  };
}

interface FakeDocker {
  helper?: string;
  imageStart?: string;
}

async function startedArguments(
  directory: string,
  server: string,
  command: string,
  args: string[],
  { helper = "0.19.0", imageStart }: FakeDocker = {},
): Promise<string[]> {
  const launcher = join(directory, command);
  const written = join(directory, `${command}-arguments`);
  await writeFile(
    launcher,
    `#!/bin/sh
if [ "$1" = version ]; then echo "${helper}"; exit 0; fi
if [ "$1 $2" = "image inspect" ]; then
  for image; do :; done
  [ "$image" = image ] || exit 1
  ${imageStart === undefined ? "exit 1" : `echo "${imageStart}"; exit 0`}
fi
printf '%s\\n' "$@" > "${written}"
exec "${process.execPath}" "${server}"
`,
  );
  await chmod(launcher, 0o755);
  const result = await runCauseEffect(
    testMcpServer({ ...stdioConfig(server, "banner"), command: launcher, args }, 30_000),
  );
  assert.deepEqual(result, { toolCount: 1, error: null });
  return (await readFile(written, "utf8")).trimEnd().split("\n");
}

const directory = await mkdtemp(join(tmpdir(), "openbot-mcp-exit-"));
try {
  const server = join(directory, "server.mjs");
  await writeFile(server, SERVER);
  const test = (mode: string, timeoutMs = 30_000) =>
    runCauseEffect(testMcpServer(stdioConfig(server, mode), timeoutMs));

  const reason = await test("reason");
  assert.equal(reason.toolCount, 0);
  assert.ok(reason.error, "a stopped server fails");
  assert.deepEqual(matchingSourceKeys(reason.error), ["error.backend.mcpServerExitedWithOutput"]);
  assert.match(reason.error, /WP_URL is not set/u);
  assert.ok(!reason.error.includes(SECRET), "a configured value is masked");

  const silent = await test("silent");
  assert.equal(silent.error, sourceText("error.backend.mcpServerExited"));

  const long = await test("long");
  assert.ok(long.error);
  assert.match(long.error, /…/u);
  assert.match(long.error, /last line: missing WP_URL/u);
  assert.ok(!long.error.includes("first line that is cut away"));
  assert.ok(long.error.length <= INPUT_LIMITS.mcpErrorText);

  const split = await test("split");
  assert.ok(split.error);
  assert.deepEqual(matchingSourceKeys(split.error), ["error.backend.mcpServerExitedWithOutput"]);
  for (let start = 1; start < SECRET.length - 4; start++)
    assert.ok(!split.error.includes(SECRET.slice(start)), "no end of the secret value is shown");

  const color = await test("ansi");
  assert.ok(color.error);
  assert.match(color.error, /It wrote: Error: colored failure$/u);
  assert.ok(!color.error.includes("\u001b"));

  const hang = await test("hang", 3_000);
  assert.equal(hang.toolCount, 0);
  assert.ok(hang.error, "a server that never answers fails");
  assert.deepEqual(matchingSourceKeys(hang.error), ["error.backend.mcpServerNoAnswerWithOutput"]);
  assert.match(hang.error, /^The server did not answer in 3 seconds\. It wrote: npm warn Unknown cli config/u);
  assert.ok(!hang.error.includes(SECRET), "a configured value is masked");

  const hangSilent = await test("hang-silent", 3_000);
  assert.equal(hangSilent.error, sourceText("error.backend.mcpServerNoAnswer", { seconds: 3 }));

  const startedAt = Date.now();
  const slow = await test("slow");
  const slowMs = Date.now() - startedAt;
  assert.deepEqual(slow, { toolCount: 1, error: null });

  const containers: Record<string, string[]> = {};
  if (process.platform !== "win32") {
    const withInit = async (at: number, command: string, args: string[], docker?: FakeDocker) => {
      const received = await startedArguments(directory, server, command, args, docker);
      assert.deepEqual(received, at === 0 ? args : [...args.slice(0, at), "--init", ...args.slice(at)]);
      containers[`${[command, ...args].join(" ")} ${JSON.stringify(docker ?? {})}`] = received;
    };
    const flags = ["-i", "--rm", "-e", "KEY", "-v/data:/data", "-it", "--network", "none", "--name=db"];
    const script = { imageStart: "/app/docker-entrypoint.sh" };
    await withInit(1, "docker", ["run", "-i", "--rm", "image"], script);
    await withInit(1, "docker", ["run", ...flags, "image", "--entrypoint", "/init"], script);
    await withInit(2, "docker", ["container", "run", "-i", "image"], script);
    await withInit(0, "docker", ["run", "-i", "image"]);
    await withInit(1, "docker", ["run", "-i", "--entrypoint=python3", "image"]);
    await withInit(0, "docker", ["run", ...flags, "image"], { imageStart: "/init" });
    await withInit(0, "docker", ["run", "-i", "image"], { imageStart: "/usr/bin/tini" });
    await withInit(0, "docker", ["run", "-i", "--entrypoint", "/init", "image"], script);
    await withInit(1, "docker", ["run", "-i", "--entrypoint=python3", "image"], { imageStart: "/init" });
    await withInit(0, "docker", ["run", "-i", "image"], { ...script, helper: "N/A" });
    await withInit(0, "docker", ["run", "-i", "image"], { ...script, helper: "" });
    await withInit(0, "docker", ["run", "--init=false", "-i", "image"], script);
    await withInit(0, "docker", ["run", "-i", "--init", "image"], script);
    await withInit(0, "docker", ["mcp", "gateway", "run"], script);
    await withInit(0, "podman", ["run", "-i", "image"], script);
  }

  const report = {
    reason: reason.error,
    silent: silent.error,
    long: long.error,
    split: split.error,
    color: color.error,
    hang: hang.error,
    hangSilent: hangSilent.error,
    slow: { ...slow, ms: slowMs },
    containers,
  };
  const out = resolve(".boco-build/mcp-stdio-exit-output-e2e.json");
  await mkdir(resolve(".boco-build"), { recursive: true });
  await writeFile(out, `${JSON.stringify(report, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(report, null, 2)}\nPASS - ${out}\n`);
} finally {
  await rm(directory, { recursive: true, force: true });
}
