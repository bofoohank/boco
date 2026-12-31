import { type AcpParams, type AcpPeer, type AcpRequest, logEntry, serveFakeAcpAgent } from "../acp-agent";

const MODELS = [{ modelId: "grok-fake", name: "Grok Fake" }];
const EMPTY_RESPONSE = { code: -32603, message: "Internal error", data: "empty response from model (reasoning_only)" };
let count = 0;

const servers = new Map<string, NonNullable<AcpParams["mcpServers"]>>();

async function retryTurn(request: AcpRequest, peer: AcpPeer, prompt: string) {
  const sessionId = request.params.sessionId ?? "";
  if (prompt.includes("quiet")) {
    const server = servers.get(sessionId)?.find((entry) => entry.type === "http" && entry.name === "openbot");
    if (!server?.url) throw new Error("No dynamic tool server.");
    let id = 0;
    const call = async (tool: "routine_no_update" | "routine_report_failure" | null) => {
      const response = await fetch(server.url ?? "", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json, text/event-stream",
          ...Object.fromEntries((server.headers ?? []).map(({ name, value }) => [name, value])),
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: ++id,
          method: tool === null ? "initialize" : "tools/call",
          params:
            tool === null
              ? { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "fake-grok", version: "1" } }
              : { name: tool, arguments: tool === "routine_report_failure" ? { reason: "The check failed." } : {} },
        }),
      });
      const text = await response.text();
      const value = JSON.parse(text.startsWith("{") ? text : (/^data: (.*)$/mu.exec(text)?.[1] ?? "{}"));
      if (value.error || value.result?.isError) throw new Error("Dynamic tool failed.");
    };
    await call(null);
    await call("routine_no_update");
    if (prompt.includes("failure")) await call("routine_report_failure");
  }
  const errorType = prompt.includes("http") ? "http" : prompt.includes("api") ? "api" : "empty_response";
  for (let attempt = 1; attempt <= 3; attempt++) {
    peer.notify("_x.ai/session_notification", {
      sessionId,
      update: { sessionUpdate: "retry_state", type: "retrying", error_type: errorType, attempt, max_retries: 15 },
    });
    await new Promise((done) => setTimeout(done, 20));
    peer.say(sessionId, "Reply after retry. ");
  }
  peer.reply(request, { stopReason: "end_turn" });
}

serveFakeAcpAgent({
  initialize: (request, peer) =>
    peer.reply(request, {
      protocolVersion: 1,
      agentInfo: { name: "grok", version: "1.0.92" },
      agentCapabilities: { loadSession: true },
      authMethods: [],
    }),
  "session/new": (request, peer) => {
    count += 1;
    servers.set(`grok-${process.pid}-${count}`, request.params.mcpServers ?? []);
    peer.reply(request, {
      sessionId: `grok-${process.pid}-${count}`,
      models: { availableModels: MODELS, currentModelId: "grok-fake" },
    });
  },
  "session/prompt": (request, peer) => {
    const sessionId = request.params.sessionId ?? "";
    const prompt = (request.params.prompt ?? []).map((block) => block.text ?? "").join("");
    if (prompt.includes("retry")) {
      void retryTurn(request, peer, prompt).catch(() =>
        peer.fail(request, { code: -32603, message: "Retry fixture failed." }),
      );
      return;
    }
    const afterTool = prompt.includes("show the page");
    logEntry({ event: "prompt", sessionId, afterTool });
    if (afterTool) {
      peer.update(sessionId, {
        sessionUpdate: "tool_call",
        toolCallId: "page-1",
        title: "html_render",
        kind: "other",
        status: "in_progress",
      });
      peer.update(sessionId, { sessionUpdate: "tool_call_update", toolCallId: "page-1", status: "completed" });
    }
    peer.fail(request, EMPTY_RESPONSE);
  },
});
