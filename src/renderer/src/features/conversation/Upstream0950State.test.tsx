import type { ClientAgentModelOption } from "@openbot/contracts/ipc";
import type { UiConfirmBlock as UiConfirmSpec } from "@openbot/contracts/ui-blocks";
import { Checkbox } from "@openbot/ui";
import { pickerModels } from "@openbot/ui/components/provider-model-options";
import { UiConfirmBlock } from "@openbot/ui/features/conversation/ui-blocks/UiConfirmBlock";
import { createRecentInput } from "@openbot/ui/recent-input";
import { fireEvent, render, screen, waitFor } from "@solidjs/testing-library";
import { createSignal, flush } from "solid-js";
import { describe, expect, it, vi } from "vitest";

describe("OpenBot 0.95.0 retained UI state", () => {
  it("updates a mixed checkbox and preserves its tint", async () => {
    let selectAll = () => {};
    function Harness() {
      const [mixed, setMixed] = createSignal(true);
      selectAll = () => setMixed(false);
      return <Checkbox aria-label="All agents" mixed={mixed()} checked={!mixed()} tint="#ffcc00" />;
    }
    const view = render(() => <Harness />);
    const input = screen.getByRole<HTMLInputElement>("checkbox", { name: "All agents" });
    await waitFor(() => expect(input.indeterminate).toBe(true));
    expect(view.container.querySelector('[data-tint-mark="dark"]')).not.toBeNull();
    selectAll();
    await waitFor(() => expect(input.indeterminate).toBe(false));
    expect(input).toBeChecked();
  });

  it("rests after no input and resumes on pointer input and window focus", async () => {
    vi.useFakeTimers();
    let now = 0;
    const clock = vi.spyOn(performance, "now").mockImplementation(() => now);
    let unmount = () => {};
    try {
      function Harness() {
        const inUse = createRecentInput({
          area: () => document.documentElement,
          events: ["pointermove", "keydown"],
          inUseAtStart: true,
          inputOutsideAreaStops: false,
          restMs: 60_000,
          windowFocusStarts: true,
        });
        return <output>{String(inUse())}</output>;
      }
      const view = render(() => <Harness />);
      unmount = view.unmount;
      await Promise.resolve();
      expect(view.container.textContent).toBe("true");
      now = 60_001;
      await vi.advanceTimersByTimeAsync(60_001);
      expect(view.container.textContent).toBe("false");
      fireEvent.pointerMove(document.documentElement);
      flush();
      expect(view.container.textContent).toBe("true");
      fireEvent.blur(window);
      flush();
      expect(view.container.textContent).toBe("false");
      fireEvent.focus(window);
      flush();
      expect(view.container.textContent).toBe("true");
    } finally {
      unmount();
      clock.mockRestore();
      vi.useRealTimers();
    }
  });

  it("restores a confirmation step without sending the action", async () => {
    const spec: UiConfirmSpec = {
      type: "confirm",
      title: "Send email?",
      actions: [{ id: "send", label: "Send", confirm: true }],
    };
    const answer = vi.fn();
    let kept: string | undefined;
    const first = render(() => (
      <UiConfirmBlock
        spec={spec}
        onRespond={answer}
        onConfirmingChange={(id) => {
          kept = id;
        }}
      />
    ));
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() => expect(screen.getByRole("group", { name: "Confirm: Send?" })).toBeInTheDocument());
    expect(kept).toBe("send");
    expect(answer).not.toHaveBeenCalled();
    first.unmount();
    render(() => (
      <UiConfirmBlock
        spec={spec}
        onRespond={answer}
        confirmingActionId={kept}
        onConfirmingChange={(id) => {
          kept = id;
        }}
      />
    ));
    expect(screen.getByRole("group", { name: "Confirm: Send?" })).toBeInTheDocument();
    expect(answer).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(kept).toBeUndefined();
    expect(screen.queryByRole("group", { name: "Confirm: Send?" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(answer).toHaveBeenCalledWith({ actionId: "send" }, undefined);
    expect(kept).toBeUndefined();
  });

  it("groups Pi models by source and preserves a saved endpoint name", () => {
    const options: ClientAgentModelOption[] = [
      {
        provider: "pi",
        id: "openai/gpt",
        name: "GPT",
        description: "",
        defaultReasoningEffort: "medium",
        supportedReasoningEfforts: [],
      },
      {
        provider: "pi",
        id: "opencode-go/model",
        name: "Model",
        description: "",
        defaultReasoningEffort: "medium",
        supportedReasoningEfforts: [],
      },
    ];
    const models = pickerModels(options);
    expect(models.map((model) => model.service)).toEqual(["OpenAI", "OpenCode Go"]);
    const endpoint = pickerModels(options.slice(0, 1), [
      {
        id: "openai",
        name: "Saved endpoint",
        baseUrl: "https://example.invalid",
        hasApiKey: true,
        models: [],
        harness: "pi",
      },
    ]);
    expect(endpoint[0]?.service).toBe("Saved endpoint");
  });
});
