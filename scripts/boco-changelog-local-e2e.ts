import { strict as assert } from "node:assert";
import { mkdirSync, writeFileSync } from "node:fs";
import { LocalChangelogPage } from "../src/main/local-changelog-page";

const page = new LocalChangelogPage();

try {
  const url = await page.url();
  const vietnamese = await fetch(url);
  const vietnameseBody = await vietnamese.text();
  assert.equal(vietnamese.status, 200);
  assert.match(vietnameseBody, /lang="vi"/u);
  assert.match(vietnameseBody, /Phiên bản 0\.3\.1/u);
  assert.match(vietnameseBody, /version=0\.2\.0/u);
  assert.match(vietnameseBody, /version=0\.1\.0/u);

  const english = await fetch(`${url}?lang=en&version=0.2.0`);
  const englishBody = await english.text();
  assert.equal(english.status, 200);
  assert.match(englishBody, /lang="en"/u);
  assert.match(englishBody, /Version 0\.2\.0/u);
  assert.match(englishBody, /New|Improved|Fixed/u);

  const blockedHost = await fetch(url, { headers: { Host: "elsewhere.invalid" } });
  assert.equal(blockedHost.status, 403);
  const blockedMethod = await fetch(url, { method: "POST" });
  assert.equal(blockedMethod.status, 404);

  const report = {
    address: "127.0.0.1",
    vietnameseStatus: vietnamese.status,
    englishStatus: english.status,
    blockedHostStatus: blockedHost.status,
    blockedMethodStatus: blockedMethod.status,
    versions: ["0.3.1", "0.3.0", "0.2.0", "0.1.0"],
  };
  mkdirSync(".boco-build/boco-changelog-local", { recursive: true });
  writeFileSync(".boco-build/boco-changelog-local/report.json", `${JSON.stringify(report, null, 2)}\n`);
} finally {
  await page.close();
}
