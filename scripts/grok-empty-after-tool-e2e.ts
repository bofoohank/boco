import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { localizeSourceText, matchingSourceKeys, sourceText } from "@openbot/i18n/source";
import { QUIET_TURN_EMPTY_ANSWER_METHOD } from "../src/backend/agent/routine-quiet-runs";
import type { AgentClient } from "../src/backend/agent-client";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { type AppServerNotification, getRecord, getString } from "../src/backend/protocol";
import { NO_PROVIDER_CREDENTIALS, requireProviderDriver } from "../src/backend/provider-drivers";
import { installFakeAgent, runTurn, startThread, stopClients, type TurnResult } from "./provider-fakes/host";

const OUT = resolve(import.meta.dirname, "../.boco-build/grok-empty-after-tool-e2e");

interface Report {
  passed: boolean;
  afterTool?: TurnResult;
  noOutput?: TurnResult;
  retries?: { prompt: string; statuses: string[]; quietEvents: number }[];
  failure?: string;
}

const root = await mkdtemp(join(tmpdir(), "openbot-grok-empty-after-tool-e2e-"));
const report: Report = { passed: false };
const clients: AgentClient[] = [];

try {
  const executable = join(root, "bin", "grok");
  await installFakeAgent(executable, "grok-empty-after-tool", { FAKE_LOG: join(root, "agent.jsonl") });
  const client = requireProviderDriver("grok").createClient(
    { executable, version: "1.0.92", source: "managed" },
    10_000,
    NO_PROVIDER_CREDENTIALS,
  );
  clients.push(client);
  client.start();

  const pageThread = await startThread(client, { cwd: root });
  report.afterTool = await runTurn(client, pageThread, { text: "show the page", timeoutMs: 20_000 });
  assert.equal(report.afterTool.status, "completed", "A turn that showed a tool result must complete.");
  assert.equal(report.afterTool.error, null, "A turn that showed a tool result must not show the no-answer error.");

  const emptyThread = await startThread(client, { cwd: root });
  report.noOutput = await runTurn(client, emptyThread, { text: "say nothing", timeoutMs: 20_000 });
  assert.equal(report.noOutput.status, "failed", "A turn with no output must still fail.");
  assert.equal(report.noOutput.error, sourceText("error.provider.acpNoAnswer", { provider: "Grok" }));

  client.on("request", (request) => {
    if (request.method !== "item/tool/call") return;
    const tool = getString(request.params, "tool");
    assert.ok(tool === "routine_no_update" || tool === "routine_report_failure");
    client.respond(request.id, {
      success: true,
      contentItems: [
        { type: "inputText", text: JSON.stringify({ status: tool === "routine_no_update" ? "quiet" : "failed" }) },
      ],
    });
  });
  report.retries = [];
  for (const prompt of ["empty retry", "http retry", "api retry", "quiet empty retry", "quiet failure empty retry"]) {
    const response = await runCauseEffect(
      client.request(
        "thread/start",
        {
          cwd: root,
          dynamicTools: [
            {
              type: "namespace",
              name: "openbot",
              tools: ["routine_no_update", "routine_report_failure"].map((name) => ({
                type: "function",
                name,
                description: name,
                inputSchema: { type: "object", properties: {} },
              })),
            },
          ],
        },
        (value) => value,
      ),
    );
    const thread = getString(getRecord(response, "thread"), "id");
    assert.ok(thread);
    const notifications: AppServerNotification[] = [];
    const listener = (notification: AppServerNotification) => {
      if (getString(notification.params, "threadId") === thread) notifications.push(notification);
    };
    client.on("notification", listener);
    try {
      const turn = await runTurn(client, thread, { text: prompt, timeoutMs: 10_000 });
      assert.equal(turn.status, "completed", prompt);
      const statuses = notifications
        .filter((item) => item.method === "openbot/turn-progress")
        .map((item) => getString(item.params, "detail") ?? "");
      const quietEvents = notifications.filter((item) => item.method === QUIET_TURN_EMPTY_ANSWER_METHOD).length;
      report.retries.push({ prompt, statuses, quietEvents });
      if (prompt === "quiet empty retry") {
        assert.equal(quietEvents, 3);
        assert.equal(statuses.length, 0, "Quiet retries show no status or recovered notice.");
      } else {
        assert.equal(quietEvents, 0);
        const key = prompt.includes("http")
          ? "status.provider.retryUnreachable"
          : prompt.includes("api")
            ? "status.provider.retryServerError"
            : "status.provider.retryEmptyAnswer";
        for (let attempt = 1; attempt <= 3; attempt++)
          assert.ok(
            statuses.includes(sourceText(key, { provider: "Grok", attempt, maxAttempts: 15 })),
            `${prompt}: retry ${attempt}`,
          );
      }
    } finally {
      client.off("notification", listener);
    }
  }

  for (const key of ["status.provider.retryEmptyAnswer", "status.provider.retryEmptyAnswerAgain"] as const) {
    const text = sourceText(key, { provider: "Grok", attempt: 2, maxAttempts: 15 });
    assert.deepEqual(matchingSourceKeys(text), [key]);
    for (const locale of ["vi", "zh"] as const) {
      const translated = localizeSourceText(text, locale);
      assert.notEqual(translated, text);
      assert.ok(translated.includes("Grok"));
      if (key === "status.provider.retryEmptyAnswer") assert.ok(translated.includes("2") && translated.includes("15"));
    }
  }

  report.passed = true;
} catch (error) {
  report.failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  await stopClients(clients);
  await mkdir(OUT, { recursive: true });
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
