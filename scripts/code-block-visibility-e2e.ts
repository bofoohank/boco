import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright-core";
import { updateStoryArgs } from "./storybook-args";

const storybook = process.argv.find((arg) => arg.startsWith("--storybook="))?.slice("--storybook=".length);
assert.ok(storybook, "Pass the URL reported by bun run storybook.");
const story = "conversation-messagebody--markdown-review";
const source = (index: number) => `const value${index} = ${index};\nconsole.log(value${index});`;
const body = Array.from({ length: 80 }, (_, index) => `\`\`\`ts\n${source(index)}\n\`\`\``).join("\n\n");
const browser = await chromium.launch({ channel: "chrome" });
const cases: { width: number; highlighted: number }[] = [];
try {
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${storybook}/iframe.html?id=${story}&viewMode=story`);
  await page.getByRole("region", { name: "TypeScript code block" }).first().waitFor();
  await updateStoryArgs(page, story, {
    message: { id: "visibility", author: "agent", time: "10:00", body, attachments: [] },
  });
  await page.waitForFunction(() => document.querySelectorAll(".message-code-block").length === 80);
  for (const width of [840, 380]) {
    await page.setViewportSize({ width, height: 720 });
    const blocks = page.getByRole("region", { name: "TypeScript code block" });
    await blocks.first().scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector(".message-code-block [data-code-token]") !== null);
    await blocks.last().scrollIntoViewIfNeeded();
    await page.waitForFunction(
      () => document.querySelectorAll(".message-code-block")[79]?.querySelector("[data-code-token]") !== null,
    );
    const highlighted = await page.evaluate(
      () =>
        [...document.querySelectorAll(".message-code-block")].filter((block) =>
          block.querySelector("[data-code-token]"),
        ).length,
    );
    assert.ok(highlighted > 0 && highlighted < 40, `Only nearby code is highlighted at ${width}px: ${highlighted}.`);
    assert.match(await blocks.last().locator("code").innerText(), /const value79 = 79;/);
    cases.push({ width, highlighted });
  }
  assert.deepEqual(errors, []);
  const out = resolve(import.meta.dirname, "../.boco-build/code-block-visibility-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(
    resolve(out, "report.json"),
    `${JSON.stringify({ passed: true, blocks: 80, cases, errors }, null, 2)}\n`,
  );
  process.stdout.write(`PASS ${out}/report.json\n`);
} finally {
  await browser.close();
}
