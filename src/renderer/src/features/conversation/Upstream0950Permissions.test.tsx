import type { UiConfirmBlock } from "@openbot/contracts/ui-blocks";
import { UiBlockingBlock } from "@openbot/ui/features/conversation/ui-blocks/UiBlockingBlock";
import { cleanup, fireEvent, render, screen } from "@solidjs/testing-library";
import { afterEach, expect, it, vi } from "vitest";
import { popupOpenIn } from "../../keyboard-shortcut-preference";

afterEach(cleanup);
const spec: UiConfirmBlock = {
  type: "confirm",
  title: "Review action",
  actions: [
    { id: "approve", label: "Approve", style: "primary" },
    { id: "decline", label: "Decline", style: "secondary" },
  ],
};

it("disables an owner-only action while a member can still decline", async () => {
  const respond = vi.fn();
  render(() => (
    <UiBlockingBlock spec={spec} state={{ status: "pending" }} refusedActionIds={["approve"]} onRespond={respond} />
  ));
  const approve = screen.getByRole<HTMLButtonElement>("button", { name: "Approve" });
  expect(approve.disabled).toBe(true);
  expect(approve.getAttribute("aria-describedby")).toBeTruthy();
  expect(screen.getByText("Only the server owner or an admin can choose this action.")).toBeTruthy();
  await fireEvent.click(approve);
  expect(respond).not.toHaveBeenCalled();
  await fireEvent.click(screen.getByRole("button", { name: "Decline" }));
  expect(respond).toHaveBeenCalledWith({ actionId: "decline" }, undefined);
});

it("keeps the same action available to the owner", async () => {
  const respond = vi.fn();
  render(() => <UiBlockingBlock spec={spec} state={{ status: "pending" }} onRespond={respond} />);
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Approve" }).disabled).toBe(false);
  await fireEvent.click(screen.getByRole("button", { name: "Approve" }));
  expect(respond).toHaveBeenCalledWith({ actionId: "approve" }, undefined);
});

it("keeps the settings panel open while a popup trigger is expanded", () => {
  const root = document.createElement("section");
  root.innerHTML = '<button aria-haspopup="listbox" aria-expanded="true">Models</button>';
  expect(popupOpenIn(root)).toBe(true);
  root.querySelector("button")?.setAttribute("aria-expanded", "false");
  expect(popupOpenIn(root)).toBe(false);
});
