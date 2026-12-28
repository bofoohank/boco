import assert from "node:assert/strict";
import { vaultRequestFormSpec } from "../src/backend/agent/prompts";

const request = { kind: "login" as const, title: "Sign in" };
const nonWeb = vaultRequestFormSpec({ ...request, website: "ssh://10.100.10.94" });
assert.ok(typeof nonWeb === "string");
assert.match(nonWeb, /HTTP or HTTPS/);
const credentials = vaultRequestFormSpec({ ...request, website: "https://ada:secret@example.com" });
assert.ok(typeof credentials === "string");
assert.match(credentials, /user name or password/);
assert.equal(typeof vaultRequestFormSpec({ ...request, website: "https://example.com" }), "object");
process.stdout.write("vault-request-website-e2e: passed\n");
