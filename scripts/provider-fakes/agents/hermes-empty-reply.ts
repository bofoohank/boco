import { logEntry, serveFakeAcpAgent } from "../acp-agent";

const EMPTY_REPLY =
  "scripted didn't produce a reply this time, even after retries. Send `continue` to try again, or switch models with /model.";
const NOTICES: Readonly<Record<string, string>> = {
  NOTICE: `⚠️ No reply: ${EMPTY_REPLY}`,
  GERMAN:
    "⚠️ Keine Antwort: scripted hat diesmal auch nach mehreren Versuchen keine Antwort erzeugt. Senden Sie `continue`, um es erneut zu versuchen, oder wechseln Sie das Modell mit /model.",
  PREFIXLESS: `⚠️ ${EMPTY_REPLY}`,
};
const PARTIAL_ANSWER = "The release notes";
const BLOCK_ANSWER = "The answer is 42.";
const CODE_BLOCK = "💭 **Reasoning:**\n```\nweigh it\n```";
const BLOCK_REPLIES: Readonly<Record<string, readonly string[]>> = {
  STREAMED: ["The answer ", "is 42.", `\n\n${CODE_BLOCK}\n\n${BLOCK_ANSWER}`],
  SINGLE: [BLOCK_ANSWER, `\n\n💭 **推理：**\n\`\`\`\nweigh it\n\`\`\`\n\n${BLOCK_ANSWER}`],
  UNSTREAMED: [
    `\n\n💭 **Raisonnement :**\n\`\`\`\nline 1\n\n\\\`\\\`\\\`js\nlet x = 1\n\\\`\\\`\\\`\n_... (3 more lines)_\n\`\`\`\n\n${BLOCK_ANSWER}`,
  ],
  QUOTE: [BLOCK_ANSWER, `\n\n> 💭 **Reasoning:**\n> weigh it\n>\n> again\n\n${BLOCK_ANSWER}`],
  SUBTEXT: [`-# 💭 Reasoning\n-# weigh it\n-#\n-# again\n\n${BLOCK_ANSWER}`],
  THOUGHT: ["The answer ", "is 42.", `\n\n${CODE_BLOCK}\n\n${BLOCK_ANSWER}`],
  NEW_TEXT: ["Checked.", `\n\n${CODE_BLOCK}\n\nSomething else.`],
  NOT_BLOCK: ["💭 **Idea:** cache the result.\n\nThen reuse it."],
  INDENTED: ["    bun", " install", "\n\n    bun install"],
  BLOCK_INDENTED: ["    bun install", `\n\n${CODE_BLOCK}\n\n    bun install`],
};

let sessions = 0;
serveFakeAcpAgent(
  {
    initialize: (request, peer) =>
      peer.reply(request, {
        protocolVersion: 1,
        agentInfo: { name: "hermes", version: "0.23.3" },
        agentCapabilities: { loadSession: true },
      }),
    "session/new": (request, peer) => {
      sessions += 1;
      peer.reply(request, {
        sessionId: `s-${process.pid}-${sessions}`,
        models: { availableModels: [{ modelId: "scripted", name: "Scripted" }], currentModelId: "scripted" },
      });
    },
    "session/prompt": (request, peer) => {
      const sessionId = request.params.sessionId;
      const words = (request.params.prompt ?? [])
        .filter((block) => block.type === "text")
        .map((block) => block.text ?? "")
        .join(" ")
        .split(/\s+/u);
      if (words.includes("UNEXPLAINED"))
        return peer.fail(request, { code: -32603, message: "Turn failed", data: { details: "admitted_turn_failed" } });
      if (words.includes("TOOL")) {
        const toolCallId = `call-${Date.now()}`;
        peer.update(sessionId, {
          sessionUpdate: "tool_call",
          toolCallId,
          title: "send_message",
          kind: "other",
          status: "in_progress",
        });
        peer.update(sessionId, { sessionUpdate: "tool_call_update", toolCallId, status: "completed" });
      }
      if (words.includes("PARTIAL")) {
        peer.say(sessionId, PARTIAL_ANSWER);
        peer.say(sessionId, `\n\n${NOTICES.NOTICE}`);
      }
      const block = words.find((word) => word.startsWith("BLOCK:"))?.slice(6);
      if (block === "NOTICE") {
        peer.say(sessionId, `\n\n${CODE_BLOCK}\n\n${NOTICES.NOTICE}`);
        peer.reply(request, { stopReason: "end_turn" });
        return;
      }
      if (block) {
        if (block === "THOUGHT")
          peer.update(sessionId, { sessionUpdate: "agent_thought_chunk", content: { type: "text", text: "weigh it" } });
        const messageId = `m-${block}-${Date.now()}`;
        for (const text of BLOCK_REPLIES[block] ?? [])
          peer.update(sessionId, { sessionUpdate: "agent_message_chunk", messageId, content: { type: "text", text } });
        peer.reply(request, { stopReason: "end_turn" });
        return;
      }
      const notice = words.map((word) => NOTICES[word]).find(Boolean);
      if (notice) peer.say(sessionId, notice);
      if (words.includes("ANSWER")) peer.say(sessionId, "Done.");
      peer.reply(request, { stopReason: "end_turn" });
    },
  },
  { onRequest: (request) => logEntry({ method: request.method }) },
);
