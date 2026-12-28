import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { Effect, Result } from "effect";
import { HostedSiteInputError } from "../src/server/hosted-site-contract";
import { HostedSiteService } from "../src/server/hosted-site-service";
import { sqliteD1 } from "./sqlite-d1";

for (const scenario of ["matching", "missing", "wrong", "live-claim", "replacement"] as const) {
  const database = new DatabaseSync(":memory:");
  try {
    database.exec("PRAGMA foreign_keys = ON");
    const migrations = join(import.meta.dirname, "../migrations");
    for (const name of readdirSync(migrations).sort()) database.exec(readFileSync(join(migrations, name), "utf8"));
    const now = Date.now();
    database
      .prepare("INSERT INTO users(id, identity_key, email, name, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)")
      .run("test-owner", "email:test-owner", "test-owner@example.test", "Test owner", now, now);
    const unused = (): never => {
      throw new Error("This fixture must not use bucket content.");
    };
    const bucket: R2Bucket = {
      head: unused,
      get: unused,
      put: unused,
      createMultipartUpload: unused,
      resumeMultipartUpload: unused,
      list: async () => ({ objects: [], truncated: false, delimitedPrefixes: [] }),
      delete: async () => {},
    };
    const sites = new HostedSiteService(sqliteD1(database), bucket, () => now);
    const key = "test-upload-release-0001";
    const upload = await Effect.runPromise(
      sites.createUpload(
        { kind: "unlinked", userId: "test-owner" },
        {
          title: "Release test",
          description: "Incomplete upload",
          framework: "vanilla",
          spaFallback: false,
          siteId: null,
          files: [{ path: "index.html", size: 5, mimeType: "text/html" }],
        },
        key,
      ),
    );
    if (scenario === "live-claim") {
      database
        .prepare(
          "UPDATE site_deployments SET in_flight_uploads = 1, upload_claims = 1, upload_bytes_claimed = 5, last_upload_claim_at = ? WHERE id = ?",
        )
        .run(now, upload.uploadId);
    }
    if (scenario === "replacement") {
      database.prepare("UPDATE site_deployments SET base_deployment_id = id WHERE id = ?").run(upload.uploadId);
    }
    const releaseKey = scenario === "missing" ? null : scenario === "wrong" ? "incorrect-release-key" : key;
    const answer = await Effect.runPromise(
      sites.activate("test-owner", upload.uploadId, "test-activate-release-0001", releaseKey).pipe(Effect.result),
    );
    assert(Result.isFailure(answer));
    assert(answer.failure instanceof HostedSiteInputError);
    assert.equal(answer.failure.code, scenario === "matching" ? "upload_released" : "upload_incomplete");
    const remaining = database.prepare("SELECT status FROM hosted_sites WHERE id = ?").get(upload.site.id);
    if (scenario === "matching") {
      assert.equal(remaining, undefined);
      const list = await Effect.runPromise(sites.list({ kind: "unlinked", userId: "test-owner" }));
      assert.equal(list.used, 0);
    } else {
      assert(remaining);
    }
    console.log(`PASS ${scenario}: release only the matching incomplete new upload`);
  } finally {
    database.close();
  }
}
