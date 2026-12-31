// @vitest-environment node

import type { DatabaseSync } from "node:sqlite";
import { afterEach, describe, expect, it } from "vitest";
import {
  actualRows,
  buildDatabaseAtVersion,
  buildReleasedDatabase,
  expectedRowsAfterUpgrade,
  HARNESS_APPLIED_AT,
  healthProblems,
  latestAppliedVersion,
  openHarnessDatabase,
  query,
  readAppliedVersions,
  readNormalizedDeclarations,
  readTableRows,
  readTableShapes,
  releasedDatabaseCases,
  seedEveryTable,
  sortedRows,
} from "./migration-harness";
import { LATEST_SCHEMA_VERSION, migrateOpenBotDatabase, NewerDatabaseError } from "./openbot-database-schema";

const connections: DatabaseSync[] = [];
afterEach(() => {
  for (const connection of connections.splice(0)) connection.close();
});

function open(): DatabaseSync {
  const db = openHarnessDatabase();
  connections.push(db);
  return db;
}

const fresh = (() => {
  let shape: { tables: unknown; declarations: unknown; versions: readonly number[]; migrationsTable: unknown } | null =
    null;
  return () => {
    if (shape) return shape;
    const db = open();
    migrateOpenBotDatabase(db, { appliedAt: HARNESS_APPLIED_AT });
    shape = {
      tables: readTableShapes(db),
      declarations: readNormalizedDeclarations(db),
      versions: readAppliedVersions(db),
      migrationsTable: query(db, "PRAGMA table_info(schema_migrations)"),
    };
    return shape;
  };
})();

function expectUpgradeKeepsData(db: DatabaseSync): void {
  seedEveryTable(db);
  expect(healthProblems(db), "The seeded database is not healthy before the upgrade.").toEqual([]);
  const fromVersion = latestAppliedVersion(db);
  const before = readTableRows(db);
  const oldMarkers = readAppliedVersions(db).filter((version) => version < 8);

  migrateOpenBotDatabase(db, { appliedAt: HARNESS_APPLIED_AT });

  const latest = fresh();
  const expected = expectedRowsAfterUpgrade(before, fromVersion, latest.versions.at(-1) ?? 0);
  expect(actualRows(db, expected)).toEqual(sortedRows(expected));
  const remaining = new Set(readTableRows(db).keys());
  expect(expected.dropped.filter((table) => remaining.has(table))).toEqual([]);
  expect(healthProblems(db)).toEqual([]);
  expect(query(db, "PRAGMA foreign_keys")).toEqual([{ foreign_keys: 1 }]);
  expect(readTableShapes(db)).toEqual(latest.tables);
  expect(readNormalizedDeclarations(db)).toEqual(latest.declarations);
  expect(query(db, "PRAGMA table_info(schema_migrations)")).toEqual(latest.migrationsTable);
  expect(readAppliedVersions(db)).toEqual([...oldMarkers, ...latest.versions]);

  const afterFirst = { rows: readTableRows(db), declarations: readNormalizedDeclarations(db) };
  const appliedAt = query(db, "SELECT version, applied_at FROM schema_migrations ORDER BY version");
  migrateOpenBotDatabase(db, { appliedAt: "2026-12-01T00:00:00.000Z", closedCleanly: true });
  expect({ rows: readTableRows(db), declarations: readNormalizedDeclarations(db) }).toEqual(afterFirst);
  expect(query(db, "SELECT version, applied_at FROM schema_migrations ORDER BY version")).toEqual(appliedAt);
}

const releasedCases = releasedDatabaseCases();

describe("upgrade from the database of each shipped release", () => {
  it("has a released schema for each release", () => {
    expect(releasedCases.length).toBeGreaterThan(0);
  });

  it.each(releasedCases)("upgrades $name and keeps every row", (released) => {
    const db = open();
    buildReleasedDatabase(db, released);
    expectUpgradeKeepsData(db);
  });
});

const shippedVersions = [
  ...new Set(releasedCases.map((released) => released.migrations.at(-1) ?? 0).filter((version) => version >= 8)),
];

describe("upgrade from each shipped version made by this build", () => {
  it.each(shippedVersions)("upgrades version %i and keeps every row", (version) => {
    const db = open();
    buildDatabaseAtVersion(db, version);
    expect(latestAppliedVersion(db)).toBe(version);
    expectUpgradeKeepsData(db);
  });
});

describe("BOCO 0.3.2 source baseline upgrade", () => {
  it("keeps every table and is idempotent from schema 85", () => {
    const db = open();
    buildDatabaseAtVersion(db, 85);
    expectUpgradeKeepsData(db);
  });

  it("rolls back a failed migration marker and retries without losing rows", () => {
    const db = open();
    buildDatabaseAtVersion(db, 85);
    seedEveryTable(db);
    const before = readTableRows(db);
    db.exec(`CREATE TRIGGER fixture_migration_failure BEFORE INSERT ON schema_migrations
      WHEN NEW.version = 87 BEGIN SELECT RAISE(ABORT, 'fixture marker failure'); END`);
    expect(() => migrateOpenBotDatabase(db, { appliedAt: HARNESS_APPLIED_AT })).toThrow("version 87 failed");
    expect(latestAppliedVersion(db)).toBe(86);
    const partial = expectedRowsAfterUpgrade(before, 85, 86);
    expect(actualRows(db, partial)).toEqual(sortedRows(partial));
    expect(healthProblems(db)).toEqual([]);
    expect(query(db, "PRAGMA foreign_keys")).toEqual([{ foreign_keys: 1 }]);
    db.exec("DROP TRIGGER fixture_migration_failure");
    migrateOpenBotDatabase(db, { appliedAt: HARNESS_APPLIED_AT });
    const expected = expectedRowsAfterUpgrade(before, 85, LATEST_SCHEMA_VERSION);
    expect(actualRows(db, expected)).toEqual(sortedRows(expected));
    expect(latestAppliedVersion(db)).toBe(LATEST_SCHEMA_VERSION);
    expect(healthProblems(db)).toEqual([]);
  });

  it("refuses a newer database before changing stored data", () => {
    const db = open();
    buildDatabaseAtVersion(db, 85);
    seedEveryTable(db);
    migrateOpenBotDatabase(db, { appliedAt: HARNESS_APPLIED_AT });
    db.prepare("INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)").run(
      LATEST_SCHEMA_VERSION + 1,
      HARNESS_APPLIED_AT,
    );
    const before = readTableRows(db);
    expect(() => migrateOpenBotDatabase(db)).toThrow(NewerDatabaseError);
    expect(readTableRows(db)).toEqual(before);
  });
});
