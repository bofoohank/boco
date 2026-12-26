import { translateFor } from "@openbot/i18n";
import { messageFileReferences } from "@openbot/ui/features/conversation/FileReference";
import { localizeTeammateReply } from "@openbot/ui/features/conversation/teammate-reply-labels";
import { startVoiceMeter as startLevelMeter } from "@openbot/ui/voice-recording";
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("shared path references", () => {
  it.each(["logo final.ai", "logo (final).ai", "[final] logo.ai", "Client Files/logo.md"])(
    "keeps the complete path %s",
    (name) => {
      const path = `~/OpenBot/Shared/${name}`;
      const references = messageFileReferences(`Open ${path}`);
      expect(references).toHaveLength(1);
      expect(references[0]).toMatchObject({ kind: "shared", path });
    },
  );

  it("uses the shared folder name as its label", () => {
    expect(messageFileReferences("`~/OpenBot/Shared/Client Files/`")[0]).toMatchObject({
      kind: "shared",
      name: "Client Files",
    });
  });

  it("does not consume the next independent shared path", () => {
    const references = messageFileReferences("~/OpenBot/Shared/first.md and ~/OpenBot/Shared/second.md");
    expect(references.map((reference) => reference.name)).toEqual(["first.md", "second.md"]);
  });
});

describe("teammate reply labels", () => {
  it("translates labels and status while preserving the result text", () => {
    const body = "Status: done\nResult: Keep this text\nEvidence: log.txt\nNext: None";
    expect(localizeTeammateReply(body, translateFor("vi"))).toBe(
      "Trạng thái: hoàn tất\nKết quả: Keep this text\nBằng chứng: log.txt\nTiếp theo: None",
    );
  });

  it("keeps fenced code unchanged", () => {
    const body = "Status: partial\n```text\nStatus: done\nResult: code\n```";
    expect(localizeTeammateReply(body, translateFor("vi"))).toContain("```text\nStatus: done\nResult: code\n```");
  });
});

describe("silent microphone notice", () => {
  it("shows the notice after eight seconds of digital silence and clears it when sound resumes", () => {
    vi.useFakeTimers();
    let amplitude = 0;
    const close = vi.fn();
    class Audio {
      state = "running";
      createAnalyser() {
        return { fftSize: 512, getFloatTimeDomainData: (samples: Float32Array) => samples.fill(amplitude) };
      }
      createMediaStreamSource() {
        return { connect: vi.fn() };
      }
      close() {
        close();
        return Promise.resolve();
      }
    }
    vi.stubGlobal("AudioContext", Audio);
    const silent = vi.fn();
    vi.stubGlobal("MediaStream", class {});
    const stop = startLevelMeter(new MediaStream(), vi.fn(), silent);
    expect(stop).not.toBeNull();
    vi.advanceTimersByTime(7_900);
    expect(silent).not.toHaveBeenCalled();
    vi.advanceTimersByTime(100);
    expect(silent).toHaveBeenLastCalledWith(true);
    amplitude = 0.2;
    vi.advanceTimersByTime(100);
    expect(silent).toHaveBeenLastCalledWith(false);
    stop?.();
    expect(close).toHaveBeenCalledOnce();
  });
});
