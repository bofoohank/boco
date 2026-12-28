import { LicenseSection } from "@openbot/ui/features/billing/LicenseSection";
import { createLicenseStore } from "@openbot/ui/features/billing/license-store";
import { HostedPricingPage } from "@openbot/ui/features/servers/HostedPricingPage";
import { fireEvent, render, screen, waitFor, within } from "@solidjs/testing-library";
import { expect, it, vi } from "vitest";
import { MOCK_HOSTED_SERVER_CATALOG } from "../../preview/mock-hosted-servers";
import { createMockLicense } from "../../preview/mock-license";

it("keeps a failed cancellation visible in its dialog and permits a retry", async () => {
  const calls = createMockLicense({
    license: {
      subscriptionId: "test-license",
      users: 3,
      currency: "eur",
      amount: 3000,
      tier: "team",
      interval: "month",
      bundle: false,
      status: "active",
      currentPeriodEnd: Date.now() + 86_400_000,
      cancelAtPeriodEnd: false,
    },
  });
  const renewal = vi.fn(calls.setRenewal).mockRejectedValueOnce(new Error("Cancellation failed"));
  function Harness() {
    const store = createLicenseStore(
      () => ({ ...calls, setRenewal: renewal }),
      () => true,
    );
    return <LicenseSection store={store} />;
  }
  render(() => <Harness />);
  const menu = await screen.findByRole("button", { name: "License actions" });
  await fireEvent.keyDown(menu, { key: "ArrowDown" });
  await fireEvent.keyDown(await screen.findByRole("menuitem", { name: "Cancel license" }), { key: "Enter" });
  const dialog = await screen.findByRole("alertdialog");
  await fireEvent.click(within(dialog).getByRole("button", { name: "Cancel license" }));
  await waitFor(() => expect(within(dialog).getByRole("alert")).toHaveTextContent("Cancellation failed"));
  expect(screen.getAllByRole("alert")).toHaveLength(1);
  const keep = within(dialog).getByRole("button", { name: "Keep license" });
  await waitFor(() => expect(keep).not.toBeDisabled());
  await fireEvent.click(keep);
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  expect(screen.queryByText("Cancellation failed")).toBeNull();
  await fireEvent.keyDown(screen.getByRole("button", { name: "License actions" }), { key: "ArrowDown" });
  await fireEvent.keyDown(await screen.findByRole("menuitem", { name: "Cancel license" }), { key: "Enter" });
  const retry = await screen.findByRole("alertdialog");
  await fireEvent.click(within(retry).getByRole("button", { name: "Cancel license" }));
  await waitFor(() => expect(screen.queryByRole("alertdialog")).toBeNull());
  expect(renewal).toHaveBeenCalledTimes(2);
});

it("creates a local server from the pricing page instead of only closing it", async () => {
  const createLocal = vi.fn();
  const close = vi.fn();
  render(() => (
    <HostedPricingPage
      plans={MOCK_HOSTED_SERVER_CATALOG.plans}
      thisComputer
      offerCreateLocal
      offerLicense={false}
      initialOrder={{ server: null, license: null, interval: "month", currency: "eur" }}
      busy={false}
      error={null}
      onSubmit={vi.fn()}
      onClose={close}
      onCreateLocal={createLocal}
      onOpenPrivacy={vi.fn()}
      onOpenTerms={vi.fn()}
    />
  ));
  await fireEvent.click(screen.getByRole("button", { name: "New server on this computer" }));
  expect(createLocal).toHaveBeenCalledOnce();
  expect(close).not.toHaveBeenCalled();
});
