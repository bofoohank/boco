import type { AttachmentSummary } from "@openbot/contracts/ipc";
import { AttachmentCards } from "@openbot/ui/features/conversation/AttachmentCards";
import { AwaitingReplies, type AwaitingReplyItem } from "@openbot/ui/features/conversation/AwaitingReplies";
import { ContextUsageMeter, type ContextUsageView } from "@openbot/ui/features/conversation/ContextUsage";
import { fireEvent, render, screen, waitFor } from "@solidjs/testing-library";
import { createSignal } from "solid-js";
import { describe, expect, it, vi } from "vitest";
import { claimVoiceLanguageNotice } from "./voice-language-notice";

const file: AttachmentSummary = {
  id: "presentation",
  name: "deck.pptx",
  size: 128,
  kind: "file",
  mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  previewKind: "none",
  previewUrl: null,
};

describe("OpenBot 0.95.0 shared chat controls", () => {
  it("warns near the actual automatic compaction point", async () => {
    let update = (_tokens: number) => {};
    function Harness() {
      const [used, setUsed] = createSignal(400_000);
      update = setUsed;
      const usage = (): ContextUsageView => ({
        usedTokens: used(),
        windowTokens: 1_000_000,
        autoCompactAt: 0.8,
        compacting: false,
      });
      return <ContextUsageMeter usage={usage()} />;
    }
    const view = render(() => <Harness />);
    expect(view.container.querySelector('[data-level="warning"]')).toBeNull();
    update(710_000);
    await waitFor(() => expect(view.container.querySelector('[data-level="warning"]')).not.toBeNull());
  });

  it("keeps the same media player when an attachment object updates", async () => {
    let refresh = () => {};
    function Harness() {
      const [attachments, setAttachments] = createSignal<AttachmentSummary[]>([
        { ...file, id: "audio", name: "recording.wav", mimeType: "audio/wav", previewUrl: "file:///tmp/recording.wav" },
      ]);
      refresh = () => setAttachments((items) => items.map((item) => ({ ...item, size: item.size + 1 })));
      return <AttachmentCards attachments={attachments()} onAction={() => {}} onPreview={() => {}} />;
    }
    const view = render(() => <Harness />);
    const player = view.container.querySelector("audio");
    expect(player).not.toBeNull();
    refresh();
    await waitFor(() => expect(view.container.querySelector("audio")).toBe(player));
  });

  it("shows the dictation language notice once more for a non-English computer", () => {
    window.localStorage.setItem("openbot:voice-language-notice", "shown");
    window.localStorage.removeItem("openbot:voice-language-notice:other-language");
    const languages = vi.spyOn(navigator, "languages", "get").mockReturnValue(["vi-VN"]);
    try {
      expect(claimVoiceLanguageNotice()).toBe(true);
      expect(claimVoiceLanguageNotice()).toBe(false);
    } finally {
      languages.mockRestore();
      window.localStorage.removeItem("openbot:voice-language-notice");
      window.localStorage.removeItem("openbot:voice-language-notice:other-language");
    }
  });

  it("opens a file with no inline preview through the platform action", () => {
    const onAction = vi.fn();
    const onPreview = vi.fn();
    render(() => <AttachmentCards attachments={[file]} onAction={onAction} onPreview={onPreview} />);
    const button = screen
      .getAllByRole("button", { name: "Open deck.pptx" })
      .find((element) => element.classList.contains("attachment-preview-button"));
    expect(button).toBeDefined();
    if (!button) throw new Error("The attachment card button is missing.");
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(onAction).toHaveBeenCalledWith(file, "open");
    expect(onPreview).not.toHaveBeenCalled();
  });

  it("changes the waiting title when all teammates reply", async () => {
    let complete = () => {};
    function Harness() {
      const [items, setItems] = createSignal<AwaitingReplyItem[]>([{ id: "reply", name: "Agent", state: "asked" }]);
      complete = () => setItems([{ id: "reply", name: "Agent", state: "replied" }]);
      return <AwaitingReplies items={items()} />;
    }
    render(() => <Harness />);
    expect(screen.getByText("Waiting for replies")).toBeInTheDocument();
    complete();
    await waitFor(() => expect(screen.getByText("All replies in")).toBeInTheDocument());
    expect(screen.queryByText("Waiting for replies")).not.toBeInTheDocument();
  });
});
