import assert from "node:assert/strict";
import { Effect } from "effect";
import { AgentInterruptTool, type AgentInterruptToolOptions } from "../src/backend/agent/agent-interrupt-tool";
import type { DynamicToolCallParams } from "../src/backend/protocol";

for (const failing of [false, true]) {
  let mainReads = 0;
  const tool = new AgentInterruptTool({
    store: {},
    conversation: {},
    channels: {},
    mailboxSync: {},
    mailbox: {
      listQueue: () => ({ deliveries: [] }),
      startingDeliveryForAgent: () => ({ id: "starting" }),
    },
    drain: {
      mainLaneTaskFor: () => {
        mainReads++;
        return failing ? Effect.fail(new Error("Fixture start failed")) : Effect.never;
      },
      taskFor: () => assert.fail("An unrelated lane must not be awaited."),
    },
    hooks: { listAgents: () => [{ id: "target" }], interrupt: () => assert.fail("The turn has not started.") },
    // biome-ignore lint/nursery/noUnsafeTypeAssertion: The fixture supplies only boundaries reached while a turn is starting.
  } as unknown as AgentInterruptToolOptions);
  const started = performance.now();
  const result = await Effect.runPromise(
    tool.handle(
      {
        threadId: "caller-thread",
        turnId: "caller-turn",
        callId: "interrupt-test",
        namespace: null,
        tool: "interrupt_agent",
        arguments: { agentId: "target" },
      } satisfies DynamicToolCallParams,
      "caller",
      [],
    ),
  );
  const elapsed = performance.now() - started;
  assert.equal(result.success, false);
  assert.equal(mainReads, 1);
  assert.ok(elapsed < 32000);
  if (!failing) assert.ok(elapsed >= 29500);
}
process.stdout.write(
  "PASS interrupt waits at most 30 seconds for the main lane, ignores start failure and never waits for another lane.\n",
);
