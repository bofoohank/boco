import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import type { AgentBrowserHost } from "../src/backend/agent/turn-lifecycle";
import { AgentService } from "../src/backend/agent-service";
import { AgentStore } from "../src/backend/agent-store";
import { MailboxStore } from "../src/backend/mailbox-store";
import {
  type LazyWhatsAppBundle,
  type MessagingCredentials,
  MessagingService,
} from "../src/backend/messaging/messaging-service";
import { WhatsAppConnect } from "../src/backend/messaging/whatsapp/whatsapp-connect";
import { WhatsAppRuntime } from "../src/backend/messaging/whatsapp/whatsapp-runtime";
import { OpenBotDatabase } from "../src/backend/openbot-database";

const unused = () => Effect.die(new Error("Not used by this check."));
const browser: AgentBrowserHost = {
  listTabs: () => [],
  toolCanUseTab: () => false,
  beginTakeover: unused,
  endTakeover: () => {},
  resolveUploadTarget: unused,
  handleDynamicTool: unused,
  userControlTabFor: () => null,
  awaitUserControlRelease: unused,
  onChanged: () => () => {},
  onControlChanged: () => () => {},
  onDocumentChanged: () => () => {},
  clearControls: () => {},
  endControl: () => {},
  close: () => Effect.void,
  clearAgentSession: () => Effect.void,
  shareTab: () => undefined,
  unshareThread: () => undefined,
  agentTab: () => null,
};

const unreachable = () => {
  throw new Error("Not used by this check.");
};
const root = await mkdtemp(join(tmpdir(), "boco-lazy-whatsapp-"));
const checks: string[] = [];
async function fixture(name: string, loader: (runtime: WhatsAppRuntime) => Promise<LazyWhatsAppBundle>, saved = false) {
  const folder = join(root, name);
  const database = new OpenBotDatabase(folder);
  const store = new AgentStore(folder, join(folder, "home"), database);
  const mailbox = new MailboxStore(folder, store.sharedRoot, database);
  await Effect.runPromise(store.initialize());
  await Effect.runPromise(mailbox.initialize());
  const agents = new AgentService({ store, mailbox, browser });
  const runtime = new WhatsAppRuntime({
    root: join(folder, "whatsapp"),
    createSocket: unreachable,
    makeSignalRepository: unreachable,
    fetchVersion: async () => null,
  });
  const credentials: MessagingCredentials = {
    keys: () => [],
    status: () => "missing",
    get: () => null,
    set: () => Effect.void,
    clear: () => Effect.void,
    retain: () => Effect.void,
  };
  const messaging = new MessagingService({
    threads: agents.messaging,
    agents: {
      listAgents: () => agents.listAgents(),
      respondToApproval: (input) => agents.respondToApproval(input),
      approvalExecutionThreadId: (id) => agents.approvalExecutionThreadId(id),
      onEvent: () => () => {},
      createAgentProfile: (input) => agents.createAgentProfile(input),
      createMemory: (input) => agents.createMemory(input),
      ensureDeletable: (id) => agents.ensureAgentDeletable(id),
      deleteAgent: (id) => agents.deleteAgent(id),
      sidebarChatIds: () => agents.sidebarChatIds(),
    },
    credentials,
    drivers: [],
    downloadsRoot: join(folder, "downloads"),
    statusPath: join(folder, "status.json"),
    whatsappLoader: () => loader(runtime),
  });
  if (saved) {
    const record = agents.messaging.store.ensureConnection("whatsapp", "15550001111", "Saved fixture");
    agents.messaging.store.updateConnection(record.connectionId, { enabled: false });
  }
  await Effect.runPromise(messaging.start());
  return {
    messaging,
    records: () => agents.messaging.store.connections(),
    close: async () => {
      await Effect.runPromise(messaging.stop());
      await Effect.runPromise(agents.stop());
      database.close();
    },
  };
}
const bundle = (runtime: WhatsAppRuntime): LazyWhatsAppBundle => ({ runtime, driver: null, WhatsAppConnect });
try {
  let loads = 0;
  const lazy = await fixture("lazy", async (runtime) => {
    loads += 1;
    return bundle(runtime);
  });
  try {
    assert.equal(loads, 0);
    const results = await Promise.all(
      [1, 2].map(() => Effect.runPromise(Effect.result(lazy.messaging.listWhatsAppGroups("missing")))),
    );
    assert.ok(results.every((result) => result._tag === "Failure"));
    assert.equal(loads, 1);
    checks.push("an unused workspace does not load WhatsApp; concurrent calls share one load");
  } finally {
    await lazy.close();
  }

  let attempts = 0;
  const retry = await fixture("retry", (runtime) => {
    attempts += 1;
    if (attempts === 1) throw new Error("Fixture loader failure.");
    return Promise.resolve(bundle(runtime));
  });
  try {
    const first = await Effect.runPromise(Effect.result(retry.messaging.listWhatsAppGroups("missing")));
    assert.equal(first._tag, "Failure");
    assert.equal(attempts, 1);
    await Effect.runPromise(Effect.result(retry.messaging.listWhatsAppGroups("missing")));
    assert.equal(attempts, 2);
    checks.push("a synchronous loader failure stays typed and the next request can retry");
  } finally {
    await retry.close();
  }

  let restoredLoads = 0;
  const restored = await fixture(
    "restored",
    async (runtime) => {
      restoredLoads += 1;
      return bundle(runtime);
    },
    true,
  );
  try {
    assert.equal(restoredLoads, 1);
    assert.equal(restored.records().length, 1);
    assert.equal(restored.records()[0]?.enabled, false);
    checks.push("a saved WhatsApp connection loads the runtime at startup without changing its paused state");
  } finally {
    await restored.close();
  }

  let release: (() => void) | undefined;
  let loaded: (() => void) | undefined;
  let closes = 0;
  const loading = new Promise<void>((done) => {
    loaded = done;
  });
  const stopped = await fixture("stopped", (runtime) => {
    const close = runtime.closeAll.bind(runtime);
    runtime.closeAll = () => {
      closes += 1;
      close();
    };
    loaded?.();
    return new Promise<LazyWhatsAppBundle>((done) => {
      release = () => done(bundle(runtime));
    });
  });
  try {
    const request = Effect.runPromise(Effect.result(stopped.messaging.listWhatsAppGroups("missing")));
    await loading;
    await Effect.runPromise(stopped.messaging.stop());
    release?.();
    assert.equal((await request)._tag, "Failure");
    assert.equal(closes, 1);
    assert.deepEqual(stopped.messaging.whatsappOverview().accounts, []);
    checks.push("stop closes a late-loaded runtime without installing it");
  } finally {
    release?.();
    await stopped.close();
  }
  process.stdout.write(`${JSON.stringify({ passed: true, checks }, null, 2)}\n`);
} finally {
  await rm(root, { recursive: true, force: true });
}
