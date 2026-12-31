import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { readFileSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Effect } from "effect";
import { z } from "zod";
import { ConversationRuntime } from "../src/backend/agent/conversation-runtime";
import { ProviderRuntime } from "../src/backend/agent/provider-runtime";
import type { AgentClient, AgentProvider } from "../src/backend/agent-client";
import { AgentStore } from "../src/backend/agent-store";
import { runCauseEffect } from "../src/backend/effect-boundary";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import type { ResponseDecoder } from "../src/backend/protocol";
import { ProviderClientOperationError } from "../src/backend/provider-client-effects";
import { BUILT_IN_PROVIDER_DRIVERS, NO_PROVIDER_CREDENTIALS } from "../src/backend/provider-drivers";

const root = await mkdtemp(join(tmpdir(), "boco-model-files-"));
const out = resolve(import.meta.dirname, "../.boco-build/provider-model-files-e2e");
const active = new Set<FixtureClient>();
const cases: string[] = [];
class FixtureClient extends EventEmitter implements AgentClient {
  running = false;
  models: string[] = [];
  constructor(
    readonly provider: AgentProvider,
    readonly file: string,
  ) {
    super();
  }
  start() {
    this.models = z.array(z.string()).parse(JSON.parse(readFileSync(this.file, "utf8")));
    this.running = true;
    active.add(this);
  }
  stop() {
    return Effect.sync(() => {
      this.running = false;
      active.delete(this);
    });
  }
  request<T>(method: string, _params: unknown, decode: ResponseDecoder<T>) {
    return Effect.try({
      try: () =>
        decode(
          method === "account/read"
            ? { account: { type: "chatgpt", email: "fixture@example.test" } }
            : method === "model/list"
              ? { data: this.models.map((model) => ({ model, displayName: model })) }
              : {},
        ),
      catch: (cause) => new ProviderClientOperationError({ cause }),
    });
  }
  notify() {}
  respond() {}
  respondError() {}
}
const until = async (check: () => boolean) => {
  const deadline = Date.now() + 20_000;
  while (!check()) {
    assert(Date.now() < deadline, "Model file change did not reach the stopped provider catalog");
    await new Promise((done) => setTimeout(done, 25));
  }
};
const names = ["OPENBOT_PI_PATH", "OPENBOT_OPENCODE_PATH"] as const;
const saved = names.map((name) => [name, process.env[name]] as const);
try {
  for (const provider of ["pi", "opencode"] as const) {
    const folder = join(root, provider);
    await mkdir(folder, { recursive: true });
    const cli = join(folder, provider);
    await writeFile(
      cli,
      `#!${process.execPath}\nprocess.stdout.write(${JSON.stringify(provider === "pi" ? "1.2.0\n" : "2.4.0\n")});\n`,
      { mode: 0o700 },
    );
    process.env[provider === "pi" ? "OPENBOT_PI_PATH" : "OPENBOT_OPENCODE_PATH"] = cli;
    const models = join(folder, provider === "pi" ? "models.json" : "opencode.json");
    await writeFile(models, JSON.stringify(["fixture/original"]));
    const database = new OpenBotDatabase(join(folder, "profile"));
    const store = new AgentStore(join(folder, "profile"), join(folder, "home"), database);
    const runtime = new ProviderRuntime({
      offProviders: BUILT_IN_PROVIDER_DRIVERS.map(({ id }) => id).filter((id) => id !== provider),
      conversation: new ConversationRuntime(
        store,
        () => undefined,
        () => store.list(),
      ),
      hooks: {
        bindClient: () => undefined,
        onProvidersReady: () => Effect.void,
        onProviderLost: () => undefined,
        onClientStopped: () => Effect.void,
        isStopping: () => false,
        isProviderBusy: () => false,
        isAgentBusy: () => false,
        isProviderAssigned: () => false,
        onAgentClientLost: () => Effect.void,
        sharedRoot: () => join(folder, "shared"),
        onProviderResumed: () => undefined,
        onProviderActivated: () => Effect.void,
        captureConfigRevision: () => 0,
      },
      emit: () => undefined,
      emitError: (_code, cause) => {
        throw cause;
      },
      requestTimeoutMs: 1000,
      preferredProvider: provider,
      clientFactory: () => new FixtureClient(provider, models),
      bundledExecutables: {},
      credentials: {
        ...NO_PROVIDER_CREDENTIALS,
        agentEnvironment: () => ({ OPENCODE_CONFIG: models, PI_CODING_AGENT_DIR: folder, XDG_CONFIG_HOME: folder }),
      },
      redactMcp: (text) => text,
      releaseUnassignedAfterDiscovery: true,
    });
    try {
      await runCauseEffect(runtime.start());
      await until(() => runtime.wakesAfterIdleStop(provider));
      assert.equal(active.size, 0);
      cases.push(`${provider}: discovery client stops with catalog kept`);
      await writeFile(models, JSON.stringify(["fixture/changed-longer"]));
      await until(() =>
        runtime.listModels().some((model) => model.provider === provider && model.id === "fixture/changed-longer"),
      );
      assert(!runtime.listModels().some((model) => model.provider === provider && model.id === "fixture/original"));
      assert.equal(active.size, 0);
      cases.push(`${provider}: file change replaces models and closes temporary client`);
      await runCauseEffect(runtime.ensureProvider(provider));
      assert(runtime.currentClient(provider)?.running);
      assert(
        runtime.listModels().some((model) => model.provider === provider && model.id === "fixture/changed-longer"),
      );
      cases.push(`${provider}: explicit wake keeps the new model`);
    } finally {
      for (const client of await runCauseEffect(runtime.dispose())) await runCauseEffect(client.stop());
      database.close();
      assert.equal(active.size, 0);
    }
  }
} finally {
  for (const [name, value] of saved) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "report.json"), JSON.stringify({ passed: cases.length === 6, cases }, null, 2));
  await rm(root, { recursive: true, force: true });
}
process.stdout.write(`${JSON.stringify({ passed: true, cases })}\n`);
