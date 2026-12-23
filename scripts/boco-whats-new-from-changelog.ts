import { existsSync, readFileSync, writeFileSync } from "node:fs";

const CHANGELOG = "CHANGELOG.md";
const ENGLISH = "src/renderer/src/features/updates/whats-new-releases.json";
const VIETNAMESE = "src/renderer/src/features/updates/whats-new/vi.json";
type Group = { type: "added" | "changed" | "fixed"; items: string[] };
type Release = { version: string; date: string; notices: string[]; groups: Group[] };

function section(source: string, title: string, headings: Record<string, Group["type"]>): Release[] {
  const start = source.indexOf(`\n## ${title}\n`);
  if (start < 0) throw new Error(`CHANGELOG.md has no ${title} section`);
  const body = source.slice(start + title.length + 5).split(/\n## /, 1)[0] ?? "";
  const releases: Release[] = [];
  let release: Release | undefined;
  let group: Group | undefined;
  for (const line of body.split(/\r?\n/)) {
    if (line === "### [Unreleased]") {
      release = undefined;
      group = undefined;
      continue;
    }
    const heading = /^### \[(\d+\.\d+\.\d+)\] - (\d{4}-\d{2}-\d{2})$/.exec(line);
    if (heading) {
      release = { version: heading[1] ?? "", date: heading[2] ?? "", notices: [], groups: [] };
      releases.push(release);
      group = undefined;
      continue;
    }
    if (!release) continue;
    const groupName = /^#### (.+)$/.exec(line)?.[1];
    if (groupName) {
      const type = headings[groupName];
      if (!type) throw new Error(`Unsupported ${title} group: ${groupName}`);
      group = { type, items: [] };
      release.groups.push(group);
      continue;
    }
    if (line.startsWith("- ")) {
      if (!group || line.slice(2).trim() === "") throw new Error(`Invalid ${title} item: ${line}`);
      group.items.push(line.slice(2).replaceAll("**", ""));
      continue;
    }
    if (line.trim() !== "") throw new Error(`Unsupported ${title} line: ${line}`);
  }
  return releases;
}

const source = readFileSync(CHANGELOG, "utf8");
const notes = {
  vi: section(source, "Tiếng Việt", { Mới: "added", "Cải tiến": "changed", "Sửa lỗi": "fixed" }),
  en: section(source, "English", { Added: "added", Changed: "changed", Fixed: "fixed" }),
};
if (
  JSON.stringify(
    notes.en.map(({ version, date, groups }) => [
      version,
      date,
      ...groups.map(({ type, items }) => [type, items.length]),
    ]),
  ) !==
  JSON.stringify(
    notes.vi.map(({ version, date, groups }) => [
      version,
      date,
      ...groups.map(({ type, items }) => [type, items.length]),
    ]),
  )
) {
  throw new Error("Vietnamese and English CHANGELOG sections have different versions, groups, or item counts");
}
const files = [
  { path: ENGLISH, releases: notes.en },
  { path: VIETNAMESE, releases: notes.vi },
  { path: "src/main/boco-changelog-en.json", releases: notes.en },
  { path: "src/main/boco-changelog-vi.json", releases: notes.vi },
];
const stale = files.filter(
  ({ path, releases }) =>
    !existsSync(path) || JSON.stringify(JSON.parse(readFileSync(path, "utf8"))) !== JSON.stringify(releases),
);
if (process.argv.includes("--check")) {
  if (stale.length > 0)
    throw new Error(`What's New differs from CHANGELOG.md: ${stale.map(({ path }) => path).join(", ")}`);
} else {
  for (const { path, releases } of stale) writeFileSync(path, `${JSON.stringify(releases, null, 2)}\n`);
}
