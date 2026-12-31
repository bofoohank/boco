import { isFreeOpencodeModel, OPENCODE_RECOMMENDED_FREE_MODELS } from "@openbot/contracts/agent-providers";
import type { ClientAgentModelOption } from "@openbot/contracts/ipc";

export async function waitForSetupFreeModel(
  read: () => Promise<readonly ClientAgentModelOption[]>,
): Promise<string | null> {
  const deadline = Date.now() + 30_000;
  for (;;) {
    const listed = (await read()).filter((option) => option.provider === "opencode" && option.listing !== "kept");
    const model =
      OPENCODE_RECOMMENDED_FREE_MODELS.find((id) => listed.some((option) => option.id === id)) ??
      listed.find((option) => isFreeOpencodeModel(option.id, option.name))?.id;
    if (model) return model;
    if (listed.length > 0 || Date.now() >= deadline) return null;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}
