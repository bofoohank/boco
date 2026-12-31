import assert from "node:assert/strict";
import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import type { SyncCollectionSpec } from "@openbot/contracts/team-protocol/sync-collections";
import { createSyncClient } from "@openbot/team-client/sync-client";

interface Entity {
  id: string;
  text: string;
}

const values = [
  { id: "a", text: "first" },
  { id: "b", text: "second" },
];
const checks: { target: string; mode: string; batchCalls: number; singleCalls: number }[] = [];
for (const target of ["collection", "rows", "references"] as const) {
  for (const mode of ["single", "batch", "short", "wrong-key", "throws"] as const) {
    const errors: unknown[] = [];
    let singleCalls = 0;
    let batchCalls = 0;
    const decode = (value: unknown): Entity => {
      if (!isDynamicRecord(value) || typeof value.id !== "string" || typeof value.text !== "string")
        throw new Error("Invalid entity.");
      return { id: value.id, text: value.text };
    };
    const spec: SyncCollectionSpec<Entity> = {
      name: "items",
      key: (entity) => entity.id,
      decode(value) {
        singleCalls += 1;
        return decode(value);
      },
      ...(mode === "single"
        ? {}
        : {
            decodeBatch(rows: readonly unknown[]) {
              batchCalls += 1;
              if (mode === "throws") throw new Error("Invalid batch.");
              const decoded = rows.map(decode);
              if (mode === "short") return decoded.slice(1);
              if (mode === "wrong-key") return decoded.map((entity) => ({ ...entity, id: "wrong" }));
              return decoded;
            },
          }),
    };
    const client = createSyncClient({ send: async () => {}, onError: (error) => errors.push(error) });
    try {
      const valid = mode === "single" || mode === "batch";
      if (target === "collection") {
        const collection = client.collection(spec);
        client.resubscribe();
        client.receive({
          type: "sync-changes",
          collection: collection.name,
          upserts: values.map((value) => ({ key: value.id, version: "v1", value })),
          deletes: [],
          synced: true,
        });
        assert.equal(collection.status(), valid ? "synced" : "unavailable");
        assert.deepEqual(collection.values(), valid ? values : []);
        if (valid) {
          const before = batchCalls + singleCalls;
          client.receive({
            type: "sync-changes",
            collection: collection.name,
            upserts: [],
            deletes: ["a"],
            synced: true,
          });
          assert.deepEqual(collection.values(), values.slice(1));
          assert.equal(batchCalls + singleCalls, before);
        }
      } else {
        const log = client.log(spec, "agent");
        client.resubscribe();
        client.receive({
          type: "sync-log-changes",
          log: log.name,
          rows: target === "rows" ? values.map((value) => ({ key: value.id, order: value.id, value })) : [],
          references: target === "references" ? values.map((value) => ({ key: value.id, value })) : [],
          deletes: [],
          cursor: "cursor1",
          reset: true,
          olderCursor: null,
          synced: true,
        });
        assert.equal(log.status(), valid ? "synced" : "unavailable");
        assert.deepEqual(
          target === "rows" ? log.rows().map((row) => row.entity) : [...log.references().values()],
          valid ? values : [],
        );
      }
      assert.equal(errors.length, valid ? 0 : 1);
      assert.equal(singleCalls, mode === "single" ? 2 : 0);
      assert.equal(batchCalls, mode === "single" ? 0 : 1);
      checks.push({ target, mode, batchCalls, singleCalls });
    } finally {
      client.dispose();
    }
  }
}
process.stdout.write(`${JSON.stringify({ passed: true, checks }, null, 2)}\n`);
