import assert from "node:assert/strict";
import { type ChildProcess, spawn } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createInterface } from "node:readline";
import { registerSecretValue } from "@openbot/logging";
import { Effect } from "effect";
import { z } from "zod";
import { handleDataTool, QUERY_PAGE_BYTES } from "../src/backend/agent/data-tools";
import {
  AGENT_DATABASE_LIMITS,
  type AgentDatabaseHostMessage,
  type AgentDatabaseHostProcess,
} from "../src/backend/agent-data/agent-database-protocol";
import {
  type AgentDatabaseOutcome,
  AgentDatabaseSupervisor,
} from "../src/backend/agent-data/agent-database-supervisor";
import { AgentTables } from "../src/backend/agent-data/agent-tables";
import { AgentStore } from "../src/backend/agent-store";
import { OpenBotDatabase } from "../src/backend/openbot-database";

const OUT = resolve(import.meta.dirname, "../.boco-build/agent-database-host-start-e2e");
const HOST = resolve(import.meta.dirname, "../src/backend/agent-data/agent-database-host.ts");
const STATEMENT_DEADLINE_MS = 1_000;
const WRITE_DEADLINE_MS = 4_000;
const SLOW_REPLY_MS = 2_000;
const READY_DELAY_MS = 2_000;
const START_DEADLINE_MS = 3_000;
const NOT_STARTED = "The database process did not start. Nothing was run. Try the call again.";
const UNAVAILABLE =
  "The database process could not start, so shared tables are not available now. Nothing was run. Do not retry now: keep these records in a file in your workspace, and try shared tables again later.";

interface Case {
  ok: boolean;
  failure: string | null;
  starts: number;
  settledMs: number[];
  aliveAfter: number;
}

interface TriggerStep {
  agent: string;
  sql: string;
  result: string;
}

interface Report {
  passed: boolean;
  slowStart?: Case;
  neverReady?: Case & { elapsedMs: number };
  exitBeforeReady?: Case;
  prewarm?: Case;
  repeatedFailure?: { failures: string[]; starts: number; reasons: string[]; recovered: string[] };
  triggers?: TriggerStep[];
  pages?: Awaited<ReturnType<typeof checkQueryPages>>;
  deadlines?: Awaited<ReturnType<typeof checkDeadlines>>;
  concurrentCatalog?: { createdOwner: string | null; afterRemoval: number };
  deletedOwner?: { protectedWhilePresent: boolean; availableAfterDeletion: boolean };
  twoProfiles?: { protectedWhilePresent: boolean; availableAfterDeletion: boolean };
  wholeTableWrites?: Awaited<ReturnType<typeof checkWholeTableWrites>>;
  failure?: string;
}

const root = await mkdtemp(join(tmpdir(), "openbot-agent-database-host-start-e2e-"));
const report: Report = { passed: false };
const children: ChildProcess[] = [];

const queryPage = z.object({
  rows: z.array(z.tuple([z.number(), z.string()])),
  returnedRows: z.number(),
  truncated: z.boolean(),
  limit: z.enum(["bytes", "rows"]).optional(),
  note: z.string().optional(),
});

async function checkTwoProfiles(home: string) {
  const openProfile = async (name: string) => {
    const userData = join(home, name);
    await mkdir(userData, { recursive: true });
    const store = new AgentStore(userData, home, new OpenBotDatabase(userData));
    await Effect.runPromise(store.initialize());
    const tables = new AgentTables({
      sharedRoot: store.sharedRoot,
      agentExists: (agentId) => store.mayExistInAnyProfile(agentId),
      supervisor: new AgentDatabaseSupervisor({
        spawnHost: () => stdioHost(["--disable-warning=ExperimentalWarning", HOST]),
      }),
    });
    return { store, tables };
  };
  const first = await openProfile("first");
  const second = await openProfile("second");
  try {
    const owner = await Effect.runPromise(first.store.getOrCreate("owner"));
    const caller = await Effect.runPromise(second.store.getOrCreate("caller"));
    assert.ok(!second.store.has(owner.id));
    const created = await Effect.runPromise(
      first.tables.execute(owner.id, "CREATE TABLE kept (id INTEGER PRIMARY KEY)", []),
    );
    assert.ok(created.ok);
    const protectedResult = await Effect.runPromise(second.tables.remove(caller.id, "kept"));
    assert.ok(!protectedResult.ok);
    await Effect.runPromise(first.store.deleteAgent(owner.id));
    const availableResult = await Effect.runPromise(second.tables.remove(caller.id, "kept"));
    assert.ok(availableResult.ok);
    return { protectedWhilePresent: !protectedResult.ok, availableAfterDeletion: availableResult.ok };
  } finally {
    for (const profile of [first, second]) {
      profile.tables.dispose();
      profile.store.database.close();
    }
  }
}

async function checkAddedColumns(execute: (agent: string, sql: string) => Promise<string>, otherAgent: string) {
  const addDone = "ADD COLUMN done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1))";
  assert.equal(await execute("A", 'CREATE TABLE "Added ""columns""" (id INTEGER PRIMARY KEY)'), "ok");
  assert.equal(await execute("A", 'INSERT INTO "Added ""columns""" (id) VALUES (1)'), "ok");
  assert.match(await execute("B", `ALTER TABLE "Added ""columns""" ${addDone}`), new RegExp(otherAgent));
  assert.equal(
    await execute("A", `ALTER TABLE "added ""COLUMNS""" ${addDone}`),
    "ok",
    "an agent could not add a column with a CHECK to its own table",
  );
  assert.match(await execute("A", 'UPDATE "Added ""columns""" SET done = 2 WHERE true'), /CHECK constraint failed/);
  assert.equal(
    await execute(
      "A",
      'ALTER TABLE "Added ""columns""" ADD COLUMN next_id INTEGER NOT NULL GENERATED ALWAYS AS (id + 1)',
    ),
    "ok",
  );
  assert.match(
    await execute("A", 'ALTER TABLE "Added ""columns""" ADD COLUMN bad INTEGER DEFAULT 5 CHECK (bad IN (0, 1))'),
    /CHECK constraint failed/,
    "rows that break the new CHECK did not give the reason",
  );
  for (const argument of ["", "(5)", "('Added \"columns\"')", "('b_table')", "('openbot_metadata')"])
    assert.match(
      await execute("A", `INSERT INTO "Added ""columns""" (id) SELECT 9 FROM pragma_quick_check${argument}`),
      /PRAGMA/,
      `an agent ran a database check: ${argument}`,
    );
  assert.equal(await execute("A", 'DROP TABLE "Added ""columns"""'), "ok");
}

async function checkWholeTableWrites(tables: AgentTables, execute: (agent: string, sql: string) => Promise<string>) {
  const notes = async () => {
    const result = await Effect.runPromise(tables.query("SELECT note FROM shared_notes ORDER BY id", []));
    assert.ok(result.ok, "the notes could not be read");
    return result.value.rows.flat();
  };
  assert.equal(await execute("A", "CREATE TABLE shared_notes (id INTEGER PRIMARY KEY, note TEXT NOT NULL)"), "ok");
  assert.equal(await execute("A", "INSERT INTO shared_notes (note) VALUES ('a'), ('b'), ('c')"), "ok");
  const refused = [
    "UPDATE shared_notes SET note = 'x'",
    "DELETE FROM shared_notes",
    "UPDATE shared_notes SET note = 'WHERE id = 1' -- WHERE id = 1",
    "UPDATE shared_notes SET note = (SELECT note FROM shared_notes WHERE id = 1)",
    "WITH one AS (SELECT id FROM shared_notes WHERE id = 1) DELETE FROM shared_notes",
  ];
  for (const sql of refused) assert.match(await execute("B", sql), /has no WHERE clause/, sql);
  assert.deepEqual(await notes(), ["a", "b", "c"], "a refused statement changed rows");
  assert.equal(await execute("B", "UPDATE shared_notes SET note = 'one' WHERE id = 1"), "ok");
  const oneRow = await notes();
  assert.deepEqual(oneRow, ["one", "b", "c"]);
  assert.equal(
    await execute(
      "B",
      "INSERT INTO shared_notes (id, note) VALUES (2, 'two') ON CONFLICT (id) DO UPDATE SET note = excluded.note",
    ),
    "ok",
    "an upsert needs no WHERE",
  );
  assert.equal(await execute("B", "UPDATE shared_notes SET note = 'all' WHERE true"), "ok");
  const everyRow = await notes();
  assert.deepEqual(everyRow, ["all", "all", "all"]);
  assert.equal(await execute("B", "DELETE FROM shared_notes WHERE true"), "ok");
  assert.deepEqual(await notes(), []);
  return { refused, oneRow, everyRow };
}

async function checkQueryPages(tables: AgentTables) {
  const sql =
    "WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq WHERE n<501) SELECT n, ? AS body FROM seq ORDER BY n LIMIT -1 OFFSET ?";
  const run = async (statement: string, params: (number | string)[], success = true) => {
    const reply = await Effect.runPromise(handleDataTool("query_data", { sql: statement, params }, "A", tables));
    const text = reply?.contentItems[0]?.text;
    assert.ok(text);
    assert.equal(reply?.success, success, text.slice(0, 200));
    assert.ok(Buffer.byteLength(text) <= QUERY_PAGE_BYTES);
    return text;
  };
  const body = "文".repeat(2_000);
  const host = await Effect.runPromise(tables.query(sql, [body, 0]));
  assert.ok(host.ok && host.value.truncated);
  const hostBytes = Buffer.byteLength(JSON.stringify(host.value));
  assert.ok(hostBytes <= AGENT_DATABASE_LIMITS.maxResultBytes);
  const reads = [];
  for (const value of ["a", body, '🪶"\\\n'.repeat(540)]) {
    let offset = 0;
    let pages = 0;
    let largestPageBytes = 0;
    for (;;) {
      const text = await run(sql, [value, offset]);
      const page = queryPage.parse(JSON.parse(text));
      largestPageBytes = Math.max(largestPageBytes, Buffer.byteLength(text));
      pages += 1;
      assert.equal(page.returnedRows, page.rows.length);
      assert.ok(page.returnedRows > 0 && offset + page.returnedRows <= 501);
      for (const [index, [id, field]] of page.rows.entries()) {
        assert.equal(id, offset + index + 1);
        assert.equal(field, value);
      }
      offset += page.returnedRows;
      if (!page.truncated) {
        assert.equal(page.note, undefined);
        break;
      }
      assert.equal(page.limit, value === "a" ? "rows" : "bytes");
      assert.ok(page.note?.includes(`add ${page.returnedRows} to the SQL OFFSET`));
    }
    assert.equal(offset, 501);
    reads.push({ valueBytes: Buffer.byteLength(value), rows: offset, pages, largestPageBytes });
  }
  const empty = queryPage.parse(JSON.parse(await run(sql, [body, 501])));
  assert.equal(empty.returnedRows, 0);
  assert.equal(empty.truncated, false);
  const huge = "文".repeat(QUERY_PAGE_BYTES);
  assert.match(await run(sql, [huge, 0], false), /first row.*substr/);
  const manyColumns = Array.from({ length: 64 }, (_, index) => `body AS col${index}`).join(",");
  assert.match(
    await run(`WITH data AS (SELECT ? AS body) SELECT ${manyColumns} FROM data`, [body], false),
    /first row.*substr/,
  );
  assert.match(await run(`SELECT 1 AS "${"文".repeat(11_000)}"`, [], false), /column names/);
  const mixed = "SELECT 1 AS id, 'small' AS body UNION ALL SELECT 2, ? ORDER BY id LIMIT -1 OFFSET ?";
  const partial = queryPage.parse(JSON.parse(await run(mixed, [huge, 0])));
  assert.deepEqual(partial.rows, [[1, "small"]]);
  assert.equal(partial.truncated, true);
  assert.match(await run(mixed, [huge, partial.returnedRows], false), /first row.*substr/);
  const definition = (name: string) => `CREATE TABLE ${name} (value TEXT DEFAULT '${"文".repeat(1_950)}')`;
  const names = Array.from({ length: 46 }, (_, index) => `wide_${index.toString().padStart(2, "0")}`);
  for (const name of names) {
    const written = await Effect.runPromise(tables.execute("A", definition(name), []));
    assert.ok(written.ok);
  }
  const shared = (await Effect.runPromise(tables.listShared())).filter(({ name }) => name.startsWith("wide_"));
  assert.deepEqual(
    shared.map(({ name }) => name),
    names,
  );
  assert.ok(shared.every((table) => table.ownerAgentId === "A" && table.rowCount === 0));
  const catalog = await Effect.runPromise(handleDataTool("list_tables", {}, "B", tables));
  const text = catalog?.contentItems[0]?.text;
  assert.ok(catalog?.success && text && Buffer.byteLength(text) <= QUERY_PAGE_BYTES);
  const summary = z
    .object({ tables: z.array(z.object({ name: z.string() })), note: z.string() })
    .parse(JSON.parse(text));
  assert.match(summary.note, /query_data/u);
  assert.deepEqual(
    summary.tables.map(({ name }) => name).filter((name) => name.startsWith("wide_")),
    names,
  );
  const last = names.at(-1);
  assert.ok(last);
  const schema = await run("SELECT sql FROM sqlite_master WHERE type='table' AND name=?", [last]);
  assert.deepEqual(JSON.parse(schema).rows, [[definition(last)]]);
  const secret = "5nH2sL7m";
  registerSecretValue(secret);
  const prefix = "example ".repeat(300);
  const stored = prefix + secret;
  const write = await Effect.runPromise(tables.execute("A", "INSERT INTO wide_00 (value) VALUES (?)", [stored]));
  assert.ok(write.ok);
  const select = "SELECT 1 AS id, value FROM wide_00";
  const sent = queryPage.parse(JSON.parse(await run(select, [])));
  assert.ok(sent.rows[0]?.[1] === `${prefix}[redacted]`, "The tool must mask a saved secret after character 2,000.");
  const saved = await Effect.runPromise(tables.query(select, []));
  assert.ok(saved.ok && saved.value.rows[0]?.[1] === stored, "Masking a reply must not change the stored value.");
  const expanded = queryPage.parse(JSON.parse(await run(sql, [`${secret} `.repeat(20), 0])));
  assert.ok(expanded.truncated && expanded.returnedRows === expanded.rows.length && expanded.returnedRows > 0);
  assert.ok(expanded.rows.every(([, value]) => value === "[redacted] ".repeat(20)));
  return { hostBytes, reads, wideTables: shared.length, maskedRows: expanded.returnedRows };
}

function stdioHost(args: string[], readyDelayMs = 0, replyDelayMs = 0): AgentDatabaseHostProcess {
  const child = spawn(process.platform === "win32" ? "node.exe" : "node", args, {
    stdio: ["pipe", "pipe", "inherit"],
  });
  children.push(child);
  const listeners: ((message: AgentDatabaseHostMessage) => void)[] = [];
  createInterface({ input: child.stdout }).on("line", (line) => {
    const message: AgentDatabaseHostMessage = JSON.parse(line);
    const deliver = () => {
      for (const listener of listeners) listener(message);
    };
    const delayMs = "kind" in message ? readyDelayMs : replyDelayMs;
    if (delayMs > 0) setTimeout(deliver, delayMs);
    else deliver();
  });
  return {
    send: (request) => child.stdin.write(`${JSON.stringify(request)}\n`),
    onMessage: (listener) => listeners.push(listener),
    onExit: (listener) => child.once("exit", (code) => listener(code)),
    kill: () => child.kill("SIGKILL"),
  };
}

function select(supervisor: AgentDatabaseSupervisor): Promise<AgentDatabaseOutcome> {
  return Effect.runPromise(
    supervisor.send({
      kind: "statement",
      databasePath: join(root, "agent-data.db"),
      mode: "write",
      provision: true,
      protectedTables: [],
      sql: "CREATE TABLE IF NOT EXISTS probe (id INTEGER PRIMARY KEY)",
      parameters: [],
      limits: AGENT_DATABASE_LIMITS,
    }),
  );
}

async function checkDeadlines() {
  const openSupervisor = (replyDelayMs: number) =>
    new AgentDatabaseSupervisor({
      spawnHost: () => stdioHost(["--disable-warning=ExperimentalWarning", HOST], 0, replyDelayMs),
      statementDeadlineMs: STATEMENT_DEADLINE_MS,
      writeDeadlineMs: WRITE_DEADLINE_MS,
    });
  const send = async (supervisor: AgentDatabaseSupervisor, mode: "read" | "write", sql: string) => {
    const outcome = await Effect.runPromise(
      supervisor.send({
        kind: "statement",
        databasePath: join(root, "deadlines.db"),
        mode,
        provision: mode === "write",
        protectedTables: [],
        sql,
        parameters: [],
        limits: AGENT_DATABASE_LIMITS,
      }),
    );
    return outcome.ok ? `ok ${JSON.stringify(outcome.result.rows)}` : outcome.failure.message;
  };
  const endless = "WITH RECURSIVE seq(n) AS (VALUES(1) UNION ALL SELECT n+1 FROM seq)";

  const slow = openSupervisor(SLOW_REPLY_MS);
  const slowWrite = await send(slow, "write", "CREATE TABLE notes (id INTEGER PRIMARY KEY)");
  const slowRead = await send(slow, "read", "SELECT count(*) FROM notes");
  slow.dispose();

  const normal = openSupervisor(0);
  const [stoppedWrite, queuedRead] = await Promise.all([
    send(normal, "write", `${endless} INSERT INTO notes (id) SELECT n FROM seq WHERE n < 0`),
    send(normal, "read", "SELECT count(*) FROM notes"),
  ]);
  normal.dispose();
  await waitForExits();

  assert.equal(slowWrite, "ok []", "a write that is slower than the read limit was stopped");
  assert.match(slowRead, /ran longer than allowed/, "a read got the write limit");
  assert.match(stoppedWrite, /may have been saved.*read the rows it writes.*disk can be slow/);
  assert.equal(queuedRead, "ok [[0]]", "a call that waited behind a stopped write failed");
  assert.ok(
    AGENT_DATABASE_LIMITS.queueWaitMs >
      AGENT_DATABASE_LIMITS.writeDeadlineMs + AGENT_DATABASE_LIMITS.hostStartDeadlineMs,
    "a call can be refused as busy behind one stopped write and a new start",
  );
  return { slowWrite, slowRead, stoppedWrite, queuedRead };
}

function alive(): number {
  return children.filter((child) => child.exitCode === null && child.signalCode === null).length;
}

async function waitForExits(): Promise<void> {
  await Promise.all(
    children
      .filter((child) => child.exitCode === null && child.signalCode === null)
      .map((child) => new Promise((done) => child.once("exit", done))),
  );
}

async function run(
  args: string[],
  options: { readyDelayMs?: number; prewarm?: boolean; dispose?: boolean },
): Promise<Case> {
  children.length = 0;
  let starts = 0;
  const settledMs: number[] = [];
  const supervisor = new AgentDatabaseSupervisor({
    spawnHost: () => {
      starts += 1;
      return stdioHost(args, options.readyDelayMs);
    },
    statementDeadlineMs: STATEMENT_DEADLINE_MS,
    hostStartDeadlineMs: START_DEADLINE_MS,
    onStatementSettled: (durationMs) => settledMs.push(durationMs),
  });
  if (options.prewarm) {
    supervisor.prewarm();
    assert.equal(starts, 1, "the prewarm did not start a host");
  }
  const outcome = await select(supervisor);
  if (options.dispose !== false) supervisor.dispose();
  await waitForExits();
  return {
    ok: outcome.ok,
    failure: outcome.ok ? null : outcome.failure.message,
    starts,
    settledMs,
    aliveAfter: alive(),
  };
}

try {
  await mkdir(OUT, { recursive: true });

  const slowStart = await run(["--disable-warning=ExperimentalWarning", HOST], { readyDelayMs: READY_DELAY_MS });
  report.slowStart = slowStart;
  assert.equal(slowStart.failure, null, "the slow start ended the first statement");
  assert.equal(slowStart.starts, 1);
  assert.equal(slowStart.settledMs.length, 1);
  assert.ok(
    (slowStart.settledMs[0] ?? Number.POSITIVE_INFINITY) < READY_DELAY_MS,
    "the reported statement time includes the start",
  );

  const startedAt = performance.now();
  const neverReady = await run(["-e", "setInterval(() => {}, 1000)"], { dispose: false });
  report.neverReady = { ...neverReady, elapsedMs: Math.round(performance.now() - startedAt) };
  assert.equal(neverReady.failure, NOT_STARTED);
  assert.equal(neverReady.starts, 1);
  assert.deepEqual(neverReady.settledMs, [], "a start failure was reported as statement time");
  assert.equal(neverReady.aliveAfter, 0, "the host that never became ready was not ended");
  assert.ok(report.neverReady.elapsedMs >= START_DEADLINE_MS, "the start deadline fired early");

  const exitBeforeReady = await run(["-e", "process.exit(1)"], { dispose: false });
  report.exitBeforeReady = exitBeforeReady;
  assert.equal(exitBeforeReady.failure, NOT_STARTED);
  assert.equal(exitBeforeReady.starts, 1, "a host that cannot start was started again");

  const prewarm = await run(["--disable-warning=ExperimentalWarning", HOST], { prewarm: true });
  report.prewarm = prewarm;
  assert.equal(prewarm.failure, null);
  assert.equal(prewarm.starts, 1, "the statement after a prewarm started a second host");

  children.length = 0;
  let failingStarts = 0;
  const reasons: string[] = [];
  const failing = new AgentDatabaseSupervisor({
    spawnHost: () => {
      failingStarts += 1;
      return stdioHost(["-e", "process.exit(3)"]);
    },
    hostStartDeadlineMs: START_DEADLINE_MS,
    hostStartRetryDelayMs: 60_000,
    onHostStartFailed: (failure) => reasons.push(`${failure.reason}; retry after ${failure.retryAfterMs} ms`),
  });
  const failures: string[] = [];
  for (let call = 0; call < 3; call += 1) {
    const outcome = await select(failing);
    failures.push(outcome.ok ? "ok" : outcome.failure.message);
  }
  failing.prewarm();
  const startsInDelay = failingStarts;
  failing.dispose();
  await waitForExits();

  children.length = 0;
  report.deadlines = await checkDeadlines();

  children.length = 0;
  const hosts = [
    ["-e", "process.exit(3)"],
    ["-e", "process.exit(3)"],
  ];
  const recovering = new AgentDatabaseSupervisor({
    spawnHost: () => stdioHost(hosts.shift() ?? ["--disable-warning=ExperimentalWarning", HOST]),
    hostStartRetryDelayMs: 0,
  });
  const recovered: string[] = [];
  for (let call = 0; call < 3; call += 1) {
    const outcome = await select(recovering);
    recovered.push(outcome.ok ? "ok" : outcome.failure.message);
  }
  recovering.dispose();
  await waitForExits();

  report.repeatedFailure = { failures, starts: startsInDelay, reasons, recovered };
  assert.deepEqual(failures, [NOT_STARTED, UNAVAILABLE, UNAVAILABLE]);
  assert.equal(startsInDelay, 2, "a call or a prewarm inside the retry delay started a host");
  assert.deepEqual(reasons, [
    "exited with code 3 before it reported ready; retry after 0 ms",
    "exited with code 3 before it reported ready; retry after 60000 ms",
  ]);
  assert.equal(recovered.at(-1), "ok", "the host did not answer after the failed starts");

  const steps: TriggerStep[] = [];
  report.triggers = steps;
  children.length = 0;
  let onStatement: (() => void) | undefined;
  const deletedAgents = new Set<string>();
  const tables = new AgentTables({
    sharedRoot: join(root, "triggers"),
    agentExists: (agentId) => !deletedAgents.has(agentId),
    supervisor: new AgentDatabaseSupervisor({
      spawnHost: () => stdioHost(["--disable-warning=ExperimentalWarning", HOST]),
      onStatementSettled: () => onStatement?.(),
    }),
  });
  const execute = async (agent: string, sql: string): Promise<string> => {
    const result = await Effect.runPromise(tables.execute(agent, sql, []));
    const text = result.ok ? "ok" : result.message;
    steps.push({ agent, sql, result: text });
    return text;
  };
  const OTHER_AGENT = "a table another agent created cannot";
  try {
    report.wholeTableWrites = await checkWholeTableWrites(tables, execute);
    assert.equal(await execute("A", "CREATE TABLE item_revisions (id INTEGER PRIMARY KEY, body TEXT NOT NULL)"), "ok");
    assert.equal(
      await execute(
        "A",
        "CREATE TRIGGER item_revision_no_update BEFORE UPDATE ON item_revisions BEGIN SELECT RAISE(ABORT, 'Revisions are immutable'); END",
      ),
      "ok",
      "a trigger was refused",
    );
    assert.equal(await execute("A", "INSERT INTO item_revisions (body) VALUES ('a')"), "ok");
    assert.match(await execute("B", "UPDATE item_revisions SET body = 'b' WHERE id = 1"), /Revisions are immutable/);
    assert.match(
      await execute(
        "A",
        "CREATE TRIGGER second AFTER INSERT ON item_revisions BEGIN SELECT 1; END; DELETE FROM item_revisions",
      ),
      /^Send one SQL statement per call/,
      "a statement after a trigger was let through",
    );
    assert.match(
      await execute("B", "CREATE TRIGGER b_lock AFTER INSERT ON item_revisions BEGIN SELECT 1; END"),
      new RegExp(OTHER_AGENT),
    );
    assert.match(await execute("B", "DROP TRIGGER item_revision_no_update"), new RegExp(OTHER_AGENT));
    assert.notEqual(
      await execute("A", "CREATE TRIGGER owners AFTER INSERT ON openbot_metadata BEGIN SELECT 1; END"),
      "ok",
      "a trigger was added to the owner record",
    );
    assert.match(
      await execute("A", "CREATE TEMP TRIGGER temp_lock AFTER INSERT ON main.item_revisions BEGIN SELECT 1; END"),
      /TEMP triggers/,
    );

    assert.equal(await execute("B", "CREATE TABLE b_table (id INTEGER PRIMARY KEY)"), "ok");
    await checkAddedColumns(execute, OTHER_AGENT);
    assert.equal(await execute("A", "CREATE TABLE parent (id INTEGER PRIMARY KEY)"), "ok");
    assert.equal(
      await execute(
        "A",
        "CREATE TABLE child (id INTEGER PRIMARY KEY, parent_id INTEGER REFERENCES parent(id) ON DELETE CASCADE)",
      ),
      "ok",
    );
    assert.equal(
      await execute(
        "A",
        "CREATE TRIGGER take AFTER DELETE ON child BEGIN UPDATE openbot_metadata SET owner_agent_id = 'A' WHERE table_name = 'b_table'; END",
      ),
      "ok",
    );
    assert.equal(await execute("A", "INSERT INTO parent (id) VALUES (1)"), "ok");
    assert.equal(await execute("A", "INSERT INTO child (id, parent_id) VALUES (1, 1)"), "ok");
    const removed = await Effect.runPromise(tables.remove("A", "parent"));
    steps.push({ agent: "A", sql: "remove parent", result: removed.ok ? "ok" : removed.message });
    const listed = await Effect.runPromise(tables.list());
    assert.ok(listed.ok, "the tables could not be listed");
    const owner = listed.value.find((table) => table.name === "b_table")?.ownerAgentId;
    assert.equal(owner, "B", "a trigger in OpenBot's own DROP TABLE reassigned the owner of another agent's table");
    report.pages = await checkQueryPages(tables);
    const listDuring = async (change: () => Promise<string>) => {
      const started = Promise.withResolvers<void>();
      onStatement = started.resolve;
      const changed = change();
      await Promise.race([started.promise, changed]);
      onStatement = undefined;
      const [outcome, entries] = await Promise.all([changed, Effect.runPromise(tables.listShared())]);
      assert.equal(outcome, "ok");
      return entries;
    };
    const before = await Effect.runPromise(tables.listShared());
    const created = await listDuring(() => execute("B", "CREATE TABLE a_first (id INTEGER PRIMARY KEY)"));
    const added = created[0];
    assert.ok(added && added.name === "a_first" && added.ownerAgentId === "B");
    assert.deepEqual(created.slice(1), before);
    const after = await listDuring(async () => {
      const result = await Effect.runPromise(tables.remove("B", "a_first"));
      return result.ok ? "ok" : result.message;
    });
    assert.deepEqual(after, before);
    report.concurrentCatalog = { createdOwner: added.ownerAgentId, afterRemoval: after.length };
    assert.equal(await execute("GONE", "CREATE TABLE left_by_agent (id INTEGER PRIMARY KEY)"), "ok");
    const protectedResult = await Effect.runPromise(tables.remove("A", "left_by_agent"));
    assert.ok(!protectedResult.ok);
    deletedAgents.add("GONE");
    const orphaned = await Effect.runPromise(tables.list());
    assert.ok(orphaned.ok && orphaned.value.find((table) => table.name === "left_by_agent")?.ownerDeleted);
    const availableResult = await Effect.runPromise(tables.remove("A", "left_by_agent"));
    assert.ok(availableResult.ok);
    report.deletedOwner = {
      protectedWhilePresent: !protectedResult.ok,
      availableAfterDeletion: availableResult.ok,
    };
    report.twoProfiles = await checkTwoProfiles(join(root, "profiles"));
  } finally {
    tables.dispose();
  }

  report.passed = true;
} catch (error) {
  report.failure = error instanceof Error ? (error.stack ?? error.message) : String(error);
  process.exitCode = 1;
} finally {
  for (const child of children) child.kill("SIGKILL");
  await writeFile(join(OUT, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await rm(root, { recursive: true, force: true });
  process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
}
