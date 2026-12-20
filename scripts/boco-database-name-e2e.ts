import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Effect } from "effect";
import { OpenBotDatabase } from "../src/backend/openbot-database";
import { readDatabaseSchemaVersion } from "../src/main/start-recovery-release";

const root = await mkdtemp(join(tmpdir(), "boco-database-name-"));
const output = resolve(".boco-build/boco-database-name-e2e/report.json");
const legacyPath = join(root, "openbot.db");
const newPath = join(root, "boco.db");

try {
  const legacy = new DatabaseSync(legacyPath);
  legacy.exec("CREATE TABLE legacy_marker (value TEXT NOT NULL)");
  legacy.prepare("INSERT INTO legacy_marker (value) VALUES (?)").run("keep this file");
  legacy.close();
  const legacyBytes = await readFile(legacyPath);
  assert.equal(readDatabaseSchemaVersion(root), 0);

  const database = new OpenBotDatabase(root);
  assert.equal(database.path, newPath);
  await Effect.runPromise(database.initialize());
  assert.ok(database.connection.prepare("SELECT 1 FROM schema_migrations LIMIT 1").get());
  assert.ok((readDatabaseSchemaVersion(root) ?? 0) > 0);
  assert.equal(
    database.connection.prepare("SELECT 1 FROM sqlite_master WHERE name = 'legacy_marker'").get(),
    undefined,
  );
  database.close();

  assert.deepEqual(await readFile(legacyPath), legacyBytes);
  const reopened = new OpenBotDatabase(root);
  await Effect.runPromise(reopened.initialize());
  assert.equal(reopened.path, newPath);
  reopened.close();

  await mkdir(resolve(".boco-build/boco-database-name-e2e"), { recursive: true });
  await writeFile(output, JSON.stringify({ status: "pass", newFile: "boco.db", oldFileUntouched: true }, null, 2));
} finally {
  await rm(root, { recursive: true, force: true });
}
