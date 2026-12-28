import { afterEach, describe, expect, it, vi } from "vitest";
import { endRenderer } from "./browser-renderer-exit";

afterEach(() => vi.restoreAllMocks());

describe("silent browser renderer exit", () => {
  it("terminates a valid renderer without creating a crash report", () => {
    const kill = vi.spyOn(process, "kill").mockReturnValue(true);
    const crash = vi.fn();
    endRenderer({ getOSProcessId: () => process.pid + 1, forcefullyCrashRenderer: crash });
    expect(kill).toHaveBeenCalledWith(process.pid + 1, "SIGKILL");
    expect(crash).not.toHaveBeenCalled();
  });

  it.each([0, -1, process.pid])("does not terminate an invalid or own process: %s", (pid) => {
    const kill = vi.spyOn(process, "kill").mockReturnValue(true);
    const crash = vi.fn();
    endRenderer({ getOSProcessId: () => pid, forcefullyCrashRenderer: crash });
    expect(kill).not.toHaveBeenCalled();
    expect(crash).toHaveBeenCalledOnce();
  });

  it("uses the Electron fallback when termination fails", () => {
    vi.spyOn(process, "kill").mockImplementation(() => {
      throw new Error("unavailable");
    });
    const crash = vi.fn();
    endRenderer({ getOSProcessId: () => process.pid + 1, forcefullyCrashRenderer: crash });
    expect(crash).toHaveBeenCalledOnce();
  });
});
