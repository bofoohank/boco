import { isLocalPlugin, type LocalPlugin } from "@openbot/contracts/local-plugins";

export function decodeLocalPlugin(value: unknown): LocalPlugin {
  if (!isLocalPlugin(value)) throw new Error("Invalid plugin response.");
  return value;
}

export function decodeLocalPlugins(value: unknown): LocalPlugin[] {
  if (!Array.isArray(value) || !value.every(isLocalPlugin)) throw new Error("Invalid plugin list response.");
  return value;
}
