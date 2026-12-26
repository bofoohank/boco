import { afterEach, describe, expect, it, vi } from "vitest";
import { isWindowsFileBlock, reportsWindowsFileBlock } from "./windows-file-block";

afterEach(() => vi.unstubAllGlobals());

describe("Windows provider file blocks", () => {
  it.each([
    "Application Control policy has blocked this file",
    "error: 4551 loading provider.node",
    "error: 4551 loading runtime.dll",
  ])("recognizes a blocked runtime on Windows: %s", (output) => {
    vi.stubGlobal("process", { ...process, platform: "win32" });
    expect(reportsWindowsFileBlock(output)).toBe(true);
  });

  it("does not misclassify other errors or error numbers", () => {
    vi.stubGlobal("process", { ...process, platform: "win32" });
    expect(reportsWindowsFileBlock("error: 45510 loading runtime.dll")).toBe(false);
    expect(isWindowsFileBlock({ code: "ENOENT", syscall: "spawn runtime" })).toBe(false);
    expect(isWindowsFileBlock(null)).toBe(false);
  });

  it("recognizes a Windows spawn block and a blocked native module", () => {
    vi.stubGlobal("process", { ...process, platform: "win32" });
    expect(isWindowsFileBlock({ code: "UNKNOWN", syscall: "spawn runtime" })).toBe(true);
    expect(isWindowsFileBlock({ stderr: "error: 4551 loading provider.node" })).toBe(true);
  });

  it.each(["darwin", "linux"])("does not label failures on %s as Windows blocks", (platform) => {
    vi.stubGlobal("process", { ...process, platform });
    expect(isWindowsFileBlock({ code: "UNKNOWN", syscall: "spawn runtime" })).toBe(false);
    expect(reportsWindowsFileBlock("Application Control policy has blocked this file")).toBe(false);
  });
});
