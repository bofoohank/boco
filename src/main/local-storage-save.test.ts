import { afterEach, expect, it, vi } from "vitest";

const flush = vi.hoisted(() => vi.fn());
vi.mock("electron", () => ({ session: { defaultSession: { flushStorageData: flush } } }));

import { saveLocalStorageSoon } from "./local-storage-save";

afterEach(() => {
  vi.useRealTimers();
});
it("coalesces writes to one disk flush and permits the next batch", () => {
  vi.useFakeTimers();
  saveLocalStorageSoon();
  saveLocalStorageSoon();
  expect(flush).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1_000);
  expect(flush).toHaveBeenCalledTimes(1);
  saveLocalStorageSoon();
  vi.advanceTimersByTime(1_000);
  expect(flush).toHaveBeenCalledTimes(2);
});
