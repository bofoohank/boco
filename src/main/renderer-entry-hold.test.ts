import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import { afterEach, beforeEach, expect, it } from "vitest";
import { holdRendererEntry } from "./renderer-entry-hold";

let root: string;
beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "boco-entry-"));
});
afterEach(async () => {
  await rm(root, { recursive: true, force: true });
});
it("finds the packaged module and releases its waiter", async () => {
  await writeFile(
    join(root, "index.html"),
    '<html><script type="module" crossorigin src="./assets/entry.js"></script></html>',
  );
  const hold = await Effect.runPromise(holdRendererEntry(root));
  expect(hold?.entryPath).toBe(join(root, "assets/entry.js"));
  expect(hold).not.toBeNull();
  hold?.release();
  await expect(hold?.released).resolves.toBeUndefined();
});
it.each([
  '<html><script src="./assets/entry.js"></script></html>',
  '<html><script type="module" src="./assets/a.js"></script><script type="module" src="./assets/b.js"></script></html>',
  '<html><script type="module" src="https://example.test/entry.js"></script></html>',
])("keeps the regular loader for an unsupported entry: %s", async (page) => {
  await writeFile(join(root, "index.html"), page);
  expect(await Effect.runPromise(holdRendererEntry(root))).toBeNull();
});
it("keeps the regular loader when no built page exists", async () => {
  expect(await Effect.runPromise(holdRendererEntry(root))).toBeNull();
});
