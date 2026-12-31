import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright-core";

const storybook = process.argv.find((arg) => arg.startsWith("--storybook="))?.slice("--storybook=".length);
assert.ok(storybook, "Pass the URL reported by bun run storybook.");
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error" && message.text().includes("REACTIVITY_HALTED")) errors.push(message.text());
  });
  await page.goto(
    `${storybook}/iframe.html?id=settings-serversettingsmodal-providers--provider-update-available&viewMode=story`,
  );
  await page.getByRole("button", { name: "Default provider ChatGPT", exact: true }).waitFor();
  await page.getByRole("button", { name: "Open Custom provider", exact: true }).click();
  await page.getByRole("button", { name: "Add custom provider", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Add a custom provider", exact: true });
  await dialog.getByRole("textbox", { name: "Provider ID", exact: true }).fill("fixture-models");
  await dialog.getByRole("textbox", { name: "Display name", exact: true }).fill("Fixture models");
  await dialog.getByRole("textbox", { name: "Base URL", exact: true }).fill("https://models.example.test/v1");
  await dialog.getByRole("textbox", { name: "Model 1 ID", exact: true }).fill("text-embedding-3-small");
  await dialog.getByRole("textbox", { name: "Model 1 context window", exact: true }).fill("32768");
  await dialog.getByRole("textbox", { name: "Model 1 max output", exact: true }).fill("4096");
  await dialog.getByRole("button", { name: "Add model", exact: true }).click();
  await dialog.getByRole("textbox", { name: "Model 2 ID", exact: true }).fill("chat-040");
  await dialog.getByRole("textbox", { name: "Model 2 context window", exact: true }).fill("32768");
  await dialog.getByRole("textbox", { name: "Model 2 max output", exact: true }).fill("4096");
  await dialog.getByRole("button", { name: "Submit", exact: true }).click();
  await dialog.waitFor({ state: "hidden" });
  await page.getByRole("button", { name: "Providers", exact: true }).click();
  const selected = page.getByRole("button", { name: "Default provider ChatGPT", exact: true });
  await selected.waitFor();
  const label = await selected.innerText();
  assert.equal(label.trim(), "ChatGPT");
  assert.deepEqual(errors, []);
  const out = resolve(import.meta.dirname, "../.boco-build/provider-default-save-e2e");
  await mkdir(out, { recursive: true });
  await writeFile(
    resolve(out, "report.json"),
    `${JSON.stringify({ passed: true, defaultProvider: label, enteredModels: ["text-embedding-3-small", "chat-040"], errors }, null, 2)}\n`,
  );
  process.stdout.write(`PASS ${out}/report.json\n`);
} finally {
  await browser.close();
}
