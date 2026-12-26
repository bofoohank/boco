import type { DraftAttachment } from "@openbot/contracts/ipc";
import { createRoot, createSignal } from "solid-js";
import { afterEach, describe, expect, it, vi } from "vitest";
import { readStoredComposerDrafts, writeComposerDraftsOnChange } from "./composer-draft-storage";
import type { ComposerDraft } from "./conversation-types";
import { checkRestoredAttachments } from "./restored-draft-attachments";
import { createAttachmentUploadStore } from "./stores/attachment-upload-store";

const attachment: DraftAttachment = {
  id: "file-1",
  name: "notes.txt",
  size: 12,
  kind: "file",
  mimeType: "text/plain",
  previewKind: "text",
  previewUrl: null,
};

afterEach(() => {
  window.localStorage.clear();
  vi.unstubAllGlobals();
});

describe("stored composer drafts", () => {
  it("keeps an agent draft attachment across a reload", async () => {
    const [drafts, setDrafts] = createSignal<Record<string, ComposerDraft>>({});
    const dispose = createRoot((cleanup) => {
      writeComposerDraftsOnChange({
        drafts,
        channelDrafts: () => ({}),
        threadDrafts: () => ({}),
        editingAgentId: () => null,
        editingServerId: () => null,
        editingDraftBackup: () => null,
        threadQueueEdit: () => null,
        unsentDrafts: () => ({}),
      });
      return cleanup;
    });
    setDrafts({ agent: { text: "Read this file", attachments: [attachment], replyToMessageId: null } });
    await Promise.resolve();
    window.dispatchEvent(new Event("pagehide"));

    expect(readStoredComposerDrafts().agents.agent?.attachments).toEqual([attachment]);
    expect(readStoredComposerDrafts(false).agents.agent?.attachments).toEqual([]);
    dispose();
  });

  it("marks a missing attachment for reattachment before send", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(null, { status: 404 })),
    );
    const draft: ComposerDraft = { text: "Read this file", attachments: [attachment], replyToMessageId: null };
    let drafts: Record<string, ComposerDraft> = { agent: draft };
    const uploads = createAttachmentUploadStore();

    await checkRestoredAttachments({
      target: { agentId: "agent", serverId: "local" },
      pendingKeys: new Set(["agent"]),
      drafts: () => drafts,
      setDrafts: (update) => {
        drafts = update(drafts);
      },
      uploads,
    });

    expect(drafts.agent?.attachments).toEqual([]);
    expect(uploads.list("agent")[0]?.error).toBeTruthy();
  });
});
