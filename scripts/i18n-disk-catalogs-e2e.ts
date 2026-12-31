import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";
import { build } from "vite";
import { z } from "zod";
import { languageCatalogsOnDisk } from "../packages/i18n/src/disk-catalogs-plugin";
import { TRANSLATED_LOCALES } from "../packages/i18n/src/locale";

const fixtureResult = z.object({
  used: z.string(),
  catalogs: z.record(z.string(), z.string()),
  names: z.record(z.string(), z.string()),
});

const run = promisify(execFile);
const root = resolve(import.meta.dirname, "..");
const temporary = await mkdtemp(join(tmpdir(), "boco ngôn ngữ "));
const source = join(root, "packages/i18n/src");
const fixture = `
import { createHash } from "node:crypto";
import * as languages from ${JSON.stringify(join(source, "every-language.ts"))};
import { translateFor } from ${JSON.stringify(join(source, "index.ts"))};
const used = translateFor("vi")("settings.agentModels.loadFailed");
const digest = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const catalogs = {};
for (const locale of ${JSON.stringify(TRANSLATED_LOCALES)})
  for (const [kind, read] of [["app", languages.appTranslation], ["source", languages.sourceTranslation], ["format", languages.formatTranslation], ["mobile", languages.mobileCatalog]])
    catalogs[kind + "/" + locale] = digest(read(locale));
console.log(JSON.stringify({ used, catalogs, names: languages.settingNameTable }));
`;

try {
  const entry = join(temporary, "entry.ts");
  await writeFile(entry, fixture);
  const outputs = [];
  for (const disk of [false, true]) {
    const outDir = join(temporary, disk ? "disk" : "bundled");
    await build({
      configFile: false,
      logLevel: "error",
      plugins: disk ? [languageCatalogsOnDisk()] : [],
      build: {
        outDir,
        minify: false,
        target: "esnext",
        rolldownOptions: { input: entry, external: [/^node:/], output: { entryFileNames: "entry.mjs" } },
      },
    });
    const path = join(outDir, "entry.mjs");
    const result = await run(process.execPath, [path], { timeout: 30_000, maxBuffer: 1024 * 1024 });
    const output = fixtureResult.parse(JSON.parse(result.stdout));
    outputs.push(output);
    if (disk) {
      const files = await readdir(join(outDir, "languages"));
      assert.equal(files.length, (TRANSLATED_LOCALES.length - 1) * 4);
      assert.ok(files.every((file) => /^(app|source|format|mobile)-(vi|zh)\.json$/.test(file)));
      const code = await readFile(path, "utf8");
      assert.ok(!code.includes("Không đọc được danh sách mô hình."));
    }
  }
  assert.deepEqual(outputs[1], outputs[0], "Disk catalogs preserve every supported catalog and setting name.");
  process.stdout.write(
    "Disk catalogs: parity for en/vi/zh, eight translated assets, no eager Vietnamese app catalog.\n",
  );
} finally {
  await rm(temporary, { recursive: true, force: true });
}
