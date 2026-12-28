import { render, waitFor } from "@solidjs/testing-library";
import { createSignal } from "solid-js";
import { describe, expect, it } from "vitest";
import { ThreadStatusMark, threadShowsUnread } from "./ThreadStatusMark";
import type { ThreadStatus } from "./thread-types";

describe("thread unread marks", () => {
  it("shows unread only for settled threads", () => {
    const settled: ThreadStatus[] = [{ kind: "idle" }, { kind: "awaiting" }, { kind: "failed" }];
    const active: ThreadStatus[] = [{ kind: "working" }, { kind: "queued" }, { kind: "waiting", reason: "question" }];
    for (const status of settled) {
      expect(threadShowsUnread(status, 1)).toBe(true);
      expect(threadShowsUnread(status, 0)).toBe(false);
      expect(threadShowsUnread(status, undefined)).toBe(false);
    }
    for (const status of active) expect(threadShowsUnread(status, 1)).toBe(false);
  });

  it("shows unread before the failed mark and restores failure after reading", async () => {
    let markRead: (() => void) | undefined;
    const view = render(() => {
      const [unread, setUnread] = createSignal(1);
      markRead = () => setUnread(0);
      return ThreadStatusMark({
        status: { kind: "failed" },
        get unread() {
          return unread();
        },
      });
    });
    expect(view.container.querySelector('[data-kind="unread"]')).not.toBeNull();
    expect(view.container.querySelector('[data-kind="failed"]')).toBeNull();
    markRead?.();
    await waitFor(() => expect(view.container.querySelector('[data-kind="failed"]')).not.toBeNull());
    expect(view.container.querySelector('[data-kind="unread"]')).toBeNull();
  });
});
