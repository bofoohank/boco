import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { Effect } from "effect";
import { z } from "zod";
import { McpAccess } from "../src/main/openbot-mcp-access";
import { OpenBotMcpTools } from "../src/main/openbot-mcp-tools";

const unused = (): never => {
  throw new Error("Schema discovery must not use agent data or write files.");
};
const access = new McpAccess(".", {
  agents: {
    listAgents: unused,
    listQueue: unused,
    startTask: unused,
    sendMessage: unused,
    stopTask: unused,
    closeTask: unused,
    reopenTask: unused,
    taskWaitsForPerson: unused,
    on: unused,
    off: unused,
  },
  mailbox: {
    getDelivery: unused,
    deliveryForKey: unused,
    taskIdForDelivery: unused,
    senderMember: unused,
    deliveriesForMember: unused,
    prepareImportedAttachments: unused,
    discardDraft: unused,
    resolveAttachment: unused,
  },
  turnAnswer: unused,
});
const server = new OpenBotMcpTools(access).server(
  { name: "Schema check", actions: ["tasks"], agentIds: [], resourceIds: [], expiresAt: null, runsPerHour: 1 },
  "schema-check",
  () => Effect.succeed(true),
);
const client = new Client({ name: "schema-check", version: "1" });
const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
const schema = z.object({
  properties: z.object({
    files: z.object({ items: z.object({ properties: z.object({ name: z.object({ pattern: z.string() }) }) }) }),
  }),
});

try {
  await server.connect(serverTransport);
  await client.connect(clientTransport);
  const { tools } = await client.listTools();
  for (const name of ["start_task", "send_task_message"]) {
    const pattern = schema.parse(tools.find((tool) => tool.name === name)?.inputSchema).properties.files.items
      .properties.name.pattern;
    assert.doesNotMatch(pattern, /\\[pP]\{/);
    const matcher = new RegExp(pattern);
    assert.match("report-📄 (final).csv", matcher);
    for (const value of ["a/b", "a\\b", "a\x00b", "a\x1fb", "a\x7fb", "a\x85b", "a\x9fb", "a\n"])
      assert.doesNotMatch(value, matcher);
  }
  process.stdout.write(
    "Passed: published MCP attachment patterns accept Unicode names and reject paths and control characters.\n",
  );
} finally {
  await client.close();
  await server.close();
}
