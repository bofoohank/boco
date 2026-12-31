import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Effect } from "effect";
import { MessagingCredentialStore } from "../src/main/messaging-credential-store";
import { ProviderCredentialStore } from "../src/main/provider-credential-store";

const out = resolve(import.meta.dirname, "../.boco-build/credential-read-failure-e2e");
const fixture = await mkdtemp(join(tmpdir(), "boco-credentials-"));
const cipher = {
  encrypt: (value: string) => Buffer.from(`fixture:${value}`),
  decrypt: (value: Buffer) => {
    const text = value.toString();
    if (!text.startsWith("fixture:")) throw new Error("Fixture keyring cannot read this entry.");
    return text.slice("fixture:".length);
  },
};
const checks: string[] = [];
try {
  for (const kind of ["messaging", "provider"] as const) {
    const path = join(fixture, `${kind}.json`);
    const store = (usingCipher = cipher) =>
      kind === "messaging"
        ? new MessagingCredentialStore(path, usingCipher)
        : new ProviderCredentialStore(path, usingCipher);
    const first = store();
    await Effect.runPromise(first.load());
    if (first instanceof MessagingCredentialStore)
      await Effect.runPromise(first.set("kept", { token: "fixture-old-value" }));
    else await Effect.runPromise(first.set("codex", "fixture-old-value"));
    const saved = await readFile(path, "utf8");
    await rename(path, `${path}.kept`);
    await mkdir(path);
    const failed = store();
    assert.notEqual(await Effect.runPromise(failed.load()), null);
    await rm(path, { recursive: true });
    await rename(`${path}.kept`, path);
    if (failed instanceof MessagingCredentialStore)
      await Effect.runPromise(failed.set("added", { token: "fixture-new-value" }));
    else await Effect.runPromise(failed.set("claude", "fixture-new-value"));
    const restored = store();
    assert.equal(await Effect.runPromise(restored.load()), null);
    assert.equal(
      restored instanceof MessagingCredentialStore ? restored.get("kept")?.token : restored.get("codex"),
      "fixture-old-value",
      `${kind} must keep the old entry after a transient read failure`,
    );
    checks.push(`${kind}: a recovered read keeps old entries when saving a new one`);
    await rename(path, `${path}.kept`);
    await mkdir(path);
    const unreadable = store();
    assert.notEqual(await Effect.runPromise(unreadable.load()), null);
    const blocked =
      unreadable instanceof MessagingCredentialStore
        ? await Effect.runPromise(Effect.result(unreadable.set("other", { token: "fixture-blocked" })))
        : await Effect.runPromise(Effect.result(unreadable.set("grok", "fixture-blocked")));
    assert.equal(blocked._tag, "Failure");
    await rm(path, { recursive: true });
    await rename(`${path}.kept`, path);
    checks.push(`${kind}: a persistent read failure blocks writes`);
    await writeFile(path, "not a credential envelope");
    const malformed = store();
    assert.notEqual(await Effect.runPromise(malformed.load()), null);
    const rejected =
      malformed instanceof MessagingCredentialStore
        ? await Effect.runPromise(Effect.result(malformed.set("other", { token: "fixture-blocked" })))
        : await Effect.runPromise(Effect.result(malformed.set("grok", "fixture-blocked")));
    assert.equal(rejected._tag, "Failure");
    assert.equal(await readFile(path, "utf8"), "not a credential envelope");
    await writeFile(path, saved);
    checks.push(`${kind}: a malformed envelope is kept unchanged`);
    const changedCipher = {
      encrypt: (value: string) => Buffer.from(`changed:${value}`),
      decrypt: (value: Buffer) => {
        const text = value.toString();
        if (!text.startsWith("changed:")) throw new Error("Fixture keyring cannot read this entry.");
        return text.slice("changed:".length);
      },
    };
    const changed = store(changedCipher);
    assert.notEqual(await Effect.runPromise(changed.load()), null);
    if (changed instanceof MessagingCredentialStore)
      await Effect.runPromise(changed.set("added", { token: "fixture-new-value" }));
    else await Effect.runPromise(changed.set("claude", "fixture-new-value"));
    const returned = store({
      encrypt: cipher.encrypt,
      decrypt: (value: Buffer) =>
        value.toString().startsWith("changed:") ? changedCipher.decrypt(value) : cipher.decrypt(value),
    });
    assert.equal(await Effect.runPromise(returned.load()), null);
    assert.equal(
      returned instanceof MessagingCredentialStore ? returned.get("kept")?.token : returned.get("codex"),
      "fixture-old-value",
    );
    assert.equal(
      returned instanceof MessagingCredentialStore ? returned.get("added")?.token : returned.get("claude"),
      "fixture-new-value",
    );
    if (changed instanceof MessagingCredentialStore) await Effect.runPromise(changed.clear("added"));
    else await Effect.runPromise(changed.clear("claude"));
    assert.equal(await Effect.runPromise(returned.load()), null);
    assert.equal(
      returned instanceof MessagingCredentialStore ? returned.get("kept")?.token : returned.get("codex"),
      "fixture-old-value",
    );
    checks.push(`${kind}: unreadable encrypted entries survive replacing and removing another entry`);
  }
  await mkdir(out, { recursive: true });
  await writeFile(join(out, "report.json"), `${JSON.stringify({ passed: true, checks }, null, 2)}\n`);
  process.stdout.write(`PASS ${out}/report.json\n`);
} finally {
  await rm(fixture, { recursive: true, force: true });
}
