import { UI_BLOCK_VERSION } from "@openbot/contracts/ui-blocks";
import { MarkdownMessageText } from "@openbot/ui/features/conversation/MarkdownMessageText";
import { render, waitFor } from "@solidjs/testing-library";
import { expect, it, vi } from "vitest";
import {
  parseChatMarkdownDocument,
  parseFinishedChatMarkdown,
  parseInlineChatMarkdown,
} from "../../../../../apps/mobile/src/features/chat/model/chat-markdown-parser";
import { markdownPreviewSeries } from "../../../../../apps/mobile/src/features/chat/model/markdown-preview-parts";
import { UiBlockPrompt } from "./UiBlockPrompt";

const command = `Run \${HOME} and \${PATH}.`;
const preview = `${command}\n\n**Review**\n\n- Keep [the guide](https://example.test/guide).`;

it("shows the exact command and Markdown in a confirmation card", async () => {
  const warm = render(() => (
    <MarkdownMessageText agents={[]} onSelectAgent={vi.fn()} onOpenLink={vi.fn()} body="$x + y$" />
  ));
  await waitFor(() => expect(warm.queryByRole("math")).not.toBeNull());
  warm.unmount();
  const view = render(() => (
    <UiBlockPrompt
      agents={[]}
      onSelectAgent={vi.fn()}
      onOpenLink={vi.fn()}
      block={{
        version: UI_BLOCK_VERSION,
        blockId: "confirm-literal",
        state: { status: "pending" },
        spec: { type: "confirm", title: "Review command", preview, actions: [{ id: "approve", label: "Approve" }] },
      }}
    />
  ));
  await waitFor(() => expect(view.container.textContent).toContain(command));
  expect(view.queryByRole("math")).toBeNull();
  expect(view.container.querySelector("strong")?.textContent).toBe("Review");
  expect(view.getByRole("link", { name: "the guide" }).getAttribute("href")).toBe("https://example.test/guide");
});

it("keeps ordinary chat math after the same text has been drawn without math", async () => {
  const literal = render(() => (
    <MarkdownMessageText agents={[]} onSelectAgent={vi.fn()} onOpenLink={vi.fn()} body="$x + y$" math={false} />
  ));
  expect(literal.container.textContent).toBe("$x + y$");
  literal.unmount();
  const normal = render(() => (
    <MarkdownMessageText agents={[]} onSelectAgent={vi.fn()} onOpenLink={vi.fn()} body="$x + y$" />
  ));
  await waitFor(() => expect(normal.queryByRole("math")).not.toBeNull());
});

it("keeps mobile confirmation parsers and preview parts separate from chat math", () => {
  expect(JSON.stringify(parseFinishedChatMarkdown("$x + y$"))).toContain('"type":"inlineMath"');
  expect(JSON.stringify(parseFinishedChatMarkdown("$x + y$", false, false))).not.toContain('"type":"inlineMath"');
  expect(JSON.stringify(parseFinishedChatMarkdown("$x + y$"))).toContain('"type":"inlineMath"');
  expect(JSON.stringify(parseInlineChatMarkdown(preview, false))).not.toContain('"type":"inlineMath"');
  expect(JSON.stringify(parseChatMarkdownDocument(preview, false))).not.toContain('"type":"inlineMath"');
  const series = markdownPreviewSeries(preview, 0, {}, false);
  expect(series.parts.some((part) => part.kind === "markdown" && part.source.includes(`\${HOME}`))).toBe(true);
});
