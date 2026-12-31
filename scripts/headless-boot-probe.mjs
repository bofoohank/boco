import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { app, BrowserWindow, webContents } from "electron";

const started = performance.now();
const root = process.env.BOCO_BOOT_FIXTURE;
app.setPath("home", join(root, "home"));
app.commandLine.appendSwitch("use-mock-keychain");
const badDirectory = process.env.BOCO_BOOT_UNUSABLE_CWD === "1" ? join(root, "unusable-start") : null;
if (badDirectory) {
  mkdirSync(badDirectory, { recursive: true });
  process.chdir(badDirectory);
  chmodSync(badDirectory, 0o600);
}

const marks = new Set();
const sqlite = new DatabaseSync(":memory:");
let sqliteRuntime;
try {
  const row = sqlite.prepare("SELECT sqlite_version() AS version, octet_length(?) AS bytes").get("Tiếng Việt 😀");
  sqliteRuntime = { ...row, authorizer: typeof sqlite.setAuthorizer === "function" };
} finally {
  sqlite.close();
}
const report = { status: "running", samples: [], marks: {}, rendererWindows: 0, workingDirectory: null, sqliteRuntime };
app.on("browser-window-created", () => {
  report.rendererWindows += 1;
});
const sample = () => {
  if (!app.isReady()) return;
  for (const entry of performance.getEntriesByType("mark")) {
    if (!marks.has(entry.name)) {
      marks.add(entry.name);
      report.marks[entry.name] = entry.startTime - started;
    }
  }
  if (marks.has("openbot:services-built")) {
    report.samples.push({
      elapsedMs: performance.now() - started,
      windows: BrowserWindow.getAllWindows().length,
      contents: webContents.getAllWebContents().length,
      processes: app
        .getAppMetrics()
        .map(({ pid, type, name, memory }) => ({ pid, type, name, rssKiB: memory.workingSetSize })),
    });
  }
  report.workingDirectory = process.cwd();
  writeFileSync(process.env.BOCO_BOOT_REPORT, JSON.stringify(report, null, 2));
};
const timer = setInterval(sample, 500);
timer.unref();
app.on("will-quit", () => {
  sample();
  clearInterval(timer);
  report.status = "stopped";
  if (badDirectory) chmodSync(badDirectory, 0o700);
  writeFileSync(process.env.BOCO_BOOT_REPORT, JSON.stringify(report, null, 2));
});
void import("./start.js");
