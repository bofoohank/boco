import { mock } from "bun:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  CUSTOM_PROVIDER_ALL_MODELS_CAPABILITY,
  CUSTOM_PROVIDER_ALL_MODELS_ROUTES,
} from "@openbot/contracts/team-protocol/custom-provider-all-models-v1";
import {
  CUSTOM_PROVIDER_MODEL_SETTINGS_CAPABILITY,
  CUSTOM_PROVIDER_MODEL_SETTINGS_ROUTES,
} from "@openbot/contracts/team-protocol/custom-provider-model-settings-v1";
import {
  CUSTOM_PROVIDER_UNREADABLE_CAPABILITY,
  CUSTOM_PROVIDER_UNREADABLE_ROUTES,
} from "@openbot/contracts/team-protocol/custom-provider-unreadable-v1";
import { Effect } from "effect";
import { createCustomProviderChanges } from "../src/main/custom-provider-changes";
import { CustomProviderStore } from "../src/main/custom-provider-store";
import { McpAccessStore } from "../src/main/mcp-access-store";
import type { TeamApiAdmin } from "../src/main/team-api/dependencies";
import { xorCipher } from "./provider-fakes/host";

mock.module("electron", () => ({ ipcMain: { handle() {}, on() {} } }));
const { routeProviders } = await import("../src/main/team-api/route-providers");
const root = await mkdtemp(join(tmpdir(), "boco-provider-isolation-"));
const path = join(root, "providers.json");
const store = new CustomProviderStore({ path, cipher: xorCipher });
await Effect.runPromise(
  store.save({
    id: "healthy",
    name: "Healthy",
    baseUrl: "http://127.0.0.1:1/v1",
    apiKey: "",
    headers: [],
    models: [{ id: "one", name: "One" }],
    harness: "pi",
  }),
);
const saved = JSON.parse(await readFile(path, "utf8"));
saved.providers[0].models = Array.from({ length: 65 }, (_, i) => ({ id: `model-${i}`, name: `Model ${i}` }));
const broken = { id: "broken", name: "Broken", models: "damaged", secret: "keep-fixture-secret" };
saved.providers.push({ ...saved.providers[0], id: "bad-model", models: [{ id: "nested", name: "x".repeat(10000) }] });
saved.providers.push(broken);
await writeFile(path, JSON.stringify(saved));
await Effect.runPromise(store.load());
assert.equal(store.list().length, 1);
assert.equal(store.list()[0]?.models.length, 65);
assert.equal(store.listUnreadable().length, 2);
assert.equal(store.configs().length, 1);
await Effect.runPromise(
  store.save({
    id: "second",
    name: "Second",
    baseUrl: "http://127.0.0.1:2/v1",
    apiKey: "",
    headers: [],
    models: [{ id: "two", name: "Two" }],
    harness: "pi",
  }),
);
assert.deepEqual(JSON.parse(await readFile(path, "utf8")).providers.at(-1), broken);
const accessPath = join(root, "access.json");
await writeFile(
  accessPath,
  JSON.stringify({
    version: 1,
    revision: 1,
    servers: {
      healthy: { agents: ["agent-1"], everyone: "use", roles: {} },
      broken: { agents: "damaged", everyone: "manage" },
    },
  }),
);
const access = new McpAccessStore(accessPath);
await Effect.runPromise(access.load());
assert.deepEqual(access.get("healthy").agents, ["agent-1"]);
assert.equal(access.get("broken").everyone, "none");
assert.deepEqual(access.get("broken").agents, []);
const changes = createCustomProviderChanges({
  customProviders: store,
  service: {
    saveCustomProvider: (_id, _harness, persist) => persist(),
    updateCustomProvider: (_id, _harness, _removed, persist) => persist(),
    removeCustomProvider: (_id, persist) => persist(),
    reloadCustomProviderConfig: () => Effect.succeed("not-running"),
    startHarnessForMovedAgents: () => Effect.void,
  },
  providerRuntimes: { startCustomProviderHarness: () => Effect.void },
});
const admin = {
  providers: {
    service: {},
    credentials: {},
    runtimes: {},
    customProviders: changes,
  },
  // biome-ignore lint/nursery/noUnsafeTypeAssertion: The fixture supplies only provider administration boundaries used by these routes.
} as unknown as TeamApiAdmin;
const caps = [
  CUSTOM_PROVIDER_ALL_MODELS_CAPABILITY,
  CUSTOM_PROVIDER_MODEL_SETTINGS_CAPABILITY,
  CUSTOM_PROVIDER_UNREADABLE_CAPABILITY,
];
const server = createServer((request, response) => {
  const url = new URL(request.url ?? "/", "http://127.0.0.1");
  void routeProviders(
    {
      request,
      response,
      method: request.method ?? "",
      url,
      protocol: 10,
      capabilities: new Set(url.searchParams.has("old") ? [] : caps),
      member: {
        id: "owner",
        username: "owner",
        email: null,
        name: null,
        role: url.searchParams.has("member") ? "member" : "owner",
        createdAt: new Date().toISOString(),
        disabled: false,
      },
      token: "fixture",
      sessionId: "fixture",
      sessionExpiresAt: "",
      fromChrome: false,
      sentMessage: () => {},
      agentLevel: () => "manage",
      json: (status, body) => {
        response.writeHead(status, { "content-type": "application/json" });
        response.end(JSON.stringify(body));
        return "handled";
      },
      empty: (status) => {
        response.writeHead(status);
        response.end();
        return "handled";
      },
    },
    admin,
  ).catch((error) => {
    response.writeHead(error.status ?? 500);
    response.end(JSON.stringify({ error: String(error) }));
  });
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const address = server.address();
assert.ok(address && typeof address !== "string");
const post = (route: string, body = {}) =>
  fetch(`http://127.0.0.1:${address.port}${route}`, { method: "POST", body: JSON.stringify(body) });
try {
  const all = await post(CUSTOM_PROVIDER_ALL_MODELS_ROUTES.customList);
  assert.equal(all.status, 200);
  assert.equal((await all.json())[0].models.length, 65);
  const legacy = await post(CUSTOM_PROVIDER_MODEL_SETTINGS_ROUTES.customList);
  assert.equal(legacy.status, 200);
  const legacyRows = await legacy.json();
  assert.equal(legacyRows[0].models.length, 64);
  legacyRows[0].models[0].name = "Changed by legacy admin";
  const updated = await post(CUSTOM_PROVIDER_MODEL_SETTINGS_ROUTES.customUpdate, {
    id: "healthy",
    name: "Healthy",
    baseUrl: "http://127.0.0.1:1/v1",
    models: legacyRows[0].models,
  });
  assert.equal(updated.status, 200);
  assert.equal(store.list()[0]?.models.length, 65);
  assert.equal(store.list()[0]?.models.at(-1)?.id, "model-64");

  assert.equal((await post(`${CUSTOM_PROVIDER_ALL_MODELS_ROUTES.customList}?old`)).status, 400);
  assert.equal((await post(`${CUSTOM_PROVIDER_UNREADABLE_ROUTES.unreadableList}?member`)).status, 403);
  for (const count of [0, 65]) {
    const response = await post(CUSTOM_PROVIDER_ALL_MODELS_ROUTES.customSave, {
      id: "invalid-model-count",
      name: "Invalid",
      baseUrl: "http://127.0.0.1:1/v1",
      apiKey: null,
      headers: [],
      harness: "pi",
      models: Array.from({ length: count }, (_, i) => ({ id: `m-${i}`, name: `M ${i}` })),
    });
    assert.equal(response.status, 400);
    assert.equal(store.list().length, 2);
  }
  const unreadable = await (await post(CUSTOM_PROVIDER_UNREADABLE_ROUTES.unreadableList)).json();
  assert.equal(unreadable.length, 2);
  assert.ok(!JSON.stringify(unreadable).includes("keep-fixture-secret"));
  for (let index = 0; index < unreadable.length; index++) {
    const removed = await post(CUSTOM_PROVIDER_UNREADABLE_ROUTES.unreadableRemove, { key: unreadable[index].key });
    assert.equal(removed.status, 200);
    assert.equal((await removed.json()).length, unreadable.length - index - 1);
  }
  assert.equal(store.list().length, 2);
  assert.equal(store.list()[0]?.models.length, 65);
  process.stdout.write(
    "PASS provider isolation, raw preservation, MCP access fail-closed, Team API all-models/legacy/capability/admin/removal.\n",
  );
} finally {
  server.closeAllConnections();
  await new Promise<void>((done) => server.close(() => done()));
  await rm(root, { recursive: true, force: true });
}
