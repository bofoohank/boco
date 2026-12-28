import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { AgentSummary } from "@openbot/contracts/ipc";
import { Effect } from "effect";
import { ChannelImages } from "../src/backend/channel-images";
import { ChannelService } from "../src/backend/channel-service";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { MailboxStore } from "../src/backend/mailbox-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";

const output = resolve(import.meta.dirname, "../.boco-build/channel-backup-wait-e2e");
const root = await mkdtemp(join(tmpdir(), "boco-channel-backup-wait-"));
const database = new OpenBotDatabase(root);
const owner = { id: "fixture-owner", name: "Owner" };
const agent: AgentSummary = {
  id: "fixture-agent",
  name: "Worker",
  title: "",
  description: "",
  notifications: false,
  provider: "codex",
  model: "gpt-5.5",
  reasoningEffort: "medium",
  threadId: null,
  workspacePath: join(root, "workspace"),
  preview: "",
  updatedAt: null,
  avatarSeed: "fixture",
  avatarHue: null,
  avatarUrl: null,
};
const workers: AgentSummary[] = [];
const report: { passed: boolean; cases: { name: string; state: string; skipCalls: number }[]; error?: string } = {
  passed: false,
  cases: [],
};
let channels: ChannelService | undefined;
let skip = true;
let skipCalls = 0;

async function waitFor<T>(read: () => T | undefined): Promise<T> {
  const until = Date.now() + 5_000;
  for (;;) {
    const value = read();
    if (value !== undefined) return value;
    assert.ok(Date.now() < until, "The channel task must be assigned.");
    await new Promise<void>((done) => setImmediate(done));
  }
}

try {
  await Effect.runPromise(database.initialize());
  const service = new ChannelService(
    database,
    new MailboxStore(root, join(root, "shared"), database),
    new ChannelImages(join(root, "images")),
    {
      agents: () => workers,
      generate: () => Effect.die(new Error("This fixture uses a direct recipient.")),
      schedule: () => {},
      interrupt: () => Effect.void,
      busy: () => false,
      changed: () => {},
      skipAtLimit: () => {
        skipCalls += 1;
        return skip;
      },
      error: (error) => {
        throw error;
      },
    },
  );
  channels = service;
  for (const test of [
    {
      name: "Keep running work while its backup is not ready",
      continueWork: true,
      backupWait: true,
      skip: true,
      kept: true,
      state: "queued",
      calls: 0,
    },
    {
      name: "Requeue instead of skipping while its backup is not ready",
      continueWork: false,
      backupWait: true,
      skip: true,
      kept: true,
      state: "queued",
      calls: 0,
    },
    {
      name: "A real limit still refuses continuation under Skip",
      continueWork: true,
      backupWait: false,
      skip: true,
      kept: false,
      state: "running",
      calls: 1,
    },
    {
      name: "A real limit still skips queued work under Skip",
      continueWork: false,
      backupWait: false,
      skip: true,
      kept: true,
      state: "cancelled",
      calls: 1,
    },
    {
      name: "The wait policy keeps ordinary limit requeue",
      continueWork: false,
      backupWait: false,
      skip: false,
      kept: true,
      state: "queued",
      calls: 1,
    },
  ]) {
    const worker = { ...agent, id: randomUUID() };
    workers.push(worker);
    const channelId = randomUUID();
    await runCauseEffect(
      service.command(
        {
          type: "save",
          operationId: randomUUID(),
          channelId,
          draft: {
            name: test.name,
            title: "Backup wait",
            instructions: "",
            members: [{ agentId: worker.id }],
            leadAgentId: worker.id,
          },
        },
        owner,
      ),
    );
    await runCauseEffect(
      service.command(
        {
          type: "send",
          operationId: randomUUID(),
          channelId,
          text: "Check the report.",
          recipientAgentId: worker.id,
          replyToMessageId: null,
          attachmentDraftIds: [],
        },
        owner,
      ),
    );
    const task = await waitFor(() => service.store.tasks(channelId)[0]);
    const assignment = await waitFor(() =>
      service.store.assignments(channelId).find((item) => item.taskId === task.id),
    );
    if (test.continueWork)
      service.store.update(service.store.get(channelId), {
        tasks: [{ ...task, state: "running" }],
        assignments: [{ ...assignment, state: "running" }],
      });
    skip = test.skip;
    skipCalls = 0;
    assert.ok(assignment.deliveryId, "The task has a queued delivery.");
    const kept = await runCauseEffect(
      service.requeueForLimit(assignment.deliveryId, test.continueWork, test.backupWait),
    );
    assert.equal(kept, test.kept, test.name);
    assert.equal(skipCalls, test.calls, test.name);
    const state = service.store.tasks(channelId).find((item) => item.id === task.id)?.state;
    assert.equal(state, test.state, test.name);
    report.cases.push({ name: test.name, state: state ?? "missing", skipCalls });
  }
  report.passed = true;
} catch (error) {
  report.error = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  if (channels) await Effect.runPromise(channels.stop());
  database.close();
  await mkdir(output, { recursive: true });
  await writeFile(join(output, "report.json"), JSON.stringify(report, null, 2));
  process.stdout.write(`${JSON.stringify(report)}\n`);
  await rm(root, { recursive: true, force: true });
}
