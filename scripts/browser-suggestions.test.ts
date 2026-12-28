import type { BrowserTab } from "@openbot/contracts/ipc";
import { describe, expect, it } from "vitest";
import { browserSuggestions, browserTabsInProfile } from "../packages/ui/src/features/browser/browser-suggestions";

describe("browser address suggestions", () => {
  it("does not suggest a tab in another browser profile", () => {
    const tabs: BrowserTab[] = [
      {
        id: "one",
        title: "Project",
        url: "https://example.com/project",
        loading: false,
        ownerThreadId: null,
        ownerAgentId: "a",
      },
      {
        id: "two",
        title: "Project",
        url: "https://example.com/project-2",
        loading: false,
        ownerThreadId: null,
        ownerAgentId: "b",
      },
      {
        id: "three",
        title: "Project notes",
        url: "https://example.com/project-3",
        loading: false,
        ownerThreadId: null,
        ownerAgentId: "a",
      },
    ];
    const current = browserTabsInProfile(tabs, tabs[0], (tab) => ({
      tabId: tab.id,
      name: tab.id === "two" ? "personal" : "work",
      hue: null,
    }));
    const rows = browserSuggestions({
      typed: "project",
      completion: undefined,
      tabs: current,
      activeTabId: "one",
      history: [],
    });

    expect(rows.some((row) => row.tabId === "two")).toBe(false);
    expect(rows.some((row) => row.tabId === "three")).toBe(true);
  });
});
