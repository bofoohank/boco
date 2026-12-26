import { readFileSync } from "node:fs";
import type { McpServerConfig } from "@openbot/contracts/ipc";
import { isMcpAppAccount } from "@openbot/contracts/mcp-accounts";
import { expect, it } from "vitest";
import { isPaperDesktopServer } from "../src/backend/mcp-provider-shapes";
import {
  createPluginAppConfig,
  MARKETPLACE_PLUGINS,
} from "../src/renderer/src/features/settings/marketplace-plugin-catalog";

function listing(slug: string) {
  const app = MARKETPLACE_PLUGINS.find((plugin) => plugin.slug === slug)?.apps[0];
  if (!app) throw new Error(`Missing catalog app: ${slug}`);
  return app;
}

it("keeps Paper Desktop and Paper Cloud as separate connections", () => {
  const desktop = createPluginAppConfig(listing("paper"));
  const cloud = createPluginAppConfig(listing("paper-cloud"));
  expect(isPaperDesktopServer(desktop)).toBe(true);
  expect(isPaperDesktopServer(cloud)).toBe(false);
  expect(cloud.transport).toBe("http");
  expect(cloud.url).toBe("https://mcp.paper.design");
  expect(listing("paper-cloud").server.auth).toEqual([{ id: "paper-oauth", kind: "link", label: "Sign in" }]);
  expect(isPaperDesktopServer({ ...desktop, args: ["other"] })).toBe(false);
  expect(isPaperDesktopServer({ ...desktop, command: "other" })).toBe(false);
});

it("recognizes equivalent Paper Cloud account URLs without accepting other paths or hosts", () => {
  const cloud = createPluginAppConfig(listing("paper-cloud"));
  const match = (url: string) => isMcpAppAccount({ name: "renamed", url }, cloud, () => false);
  expect(match("https://mcp.paper.design/")).toBe(true);
  expect(match("https://mcp.paper.design#account-another")).toBe(true);
  expect(match("https://mcp.paper.design/other")).toBe(false);
  expect(match("https://paper.example.com/")).toBe(false);
  expect(match("https://mcp.paper.design/?secret=other")).toBe(false);
});

it("ships the same Paper Cloud transport in the offline catalog", () => {
  const detail = JSON.parse(
    readFileSync(new URL("../resources/plugin-catalog/paper-cloud/1.0.0.json", import.meta.url), "utf8"),
  );
  const expected = createPluginAppConfig(listing("paper-cloud"));
  const server: Pick<McpServerConfig, "transport" | "url"> = detail.apps[0].server;
  expect(server.transport).toBe(expected.transport);
  expect(server.url).toBe(expected.url);
});
