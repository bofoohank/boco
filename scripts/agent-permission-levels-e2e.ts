import assert from "node:assert/strict";
import { agentPermissionLevels } from "@openbot/contracts/ipc";

assert.ok(agentPermissionLevels("codex", "full", true).includes("workspace"));
assert.ok(!agentPermissionLevels("codex", "full", false).includes("workspace"));
assert.ok(agentPermissionLevels("codex", "workspace", false).includes("workspace"));
process.stdout.write("agent-permission-levels-e2e: passed\n");
