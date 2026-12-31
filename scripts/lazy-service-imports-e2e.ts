import assert from "node:assert/strict";

const started = performance.now();
await import("../src/backend/mcp-probe");
await import("../src/main/email/email-imap");
await import("../src/main/email/email-read");
await import("../src/main/email/email-send");
await import("../src/backend/messaging/messaging-service");
const modules = Object.keys(require.cache);
const eager = modules.filter((name) =>
  /node_modules\/(?:@modelcontextprotocol\/client\/|imapflow\/|nodemailer\/|postal-mime\/)|packages\/whatsapp\/(?:vendor\/baileys|src\/signal-repository)/u.test(
    name,
  ),
);
assert.deepEqual(eager, []);
process.stdout.write(
  `${JSON.stringify({
    ms: performance.now() - started,
    rss: process.memoryUsage().rss,
    heap: process.memoryUsage().heapUsed,
    modules: modules.length,
    eager,
  })}\n`,
);
