import { type McpInstallRequest, parseMcpInstallUrl } from "@openbot/contracts/mcp-install-links";

export type IncomingLink =
  | { kind: "invite"; url: string }
  | { kind: "pairing"; url: string }
  | { kind: "plugin"; url: string }
  | { kind: "template"; url: string; templateId: string }
  | { kind: "email"; url: string }
  | { kind: "mcpInstall"; url: string; request: McpInstallRequest }
  | { kind: "invalid" };

const requests = new Map<string, IncomingLink>();
let sequence = 0;
export function rememberIncomingLink(link: IncomingLink): string {
  if (link.kind !== "invalid") {
    for (const [id, pending] of requests) {
      if (pending.kind === link.kind && pending.url === link.url) return id;
    }
  }
  const id = String(++sequence);
  requests.set(id, link);
  if (requests.size > 8) {
    const oldest = requests.keys().next().value;
    if (oldest) requests.delete(oldest);
  }
  return id;
}

export function readIncomingLink(id: string | undefined): IncomingLink {
  return (id && requests.get(id)) || { kind: "invalid" };
}

export function forgetIncomingLink(id: string | undefined): void {
  if (id) requests.delete(id);
}

export function pendingSignInLinkId(): string | undefined {
  return [...requests]
    .reverse()
    .find(
      ([, link]) =>
        link.kind === "invite" ||
        link.kind === "template" ||
        (link.kind === "mcpInstall" && link.request.status === "ready"),
    )?.[0];
}

export function redirectIncomingLink(path: string, initial: boolean): string | null {
  if (path === "boco://" || path === "boco:") return initial ? "/" : null;
  if (/^exps?:\/\//u.test(path)) return path;
  const mcpInstall = parseMcpInstallUrl(path);
  if (mcpInstall)
    return `/incoming-link?request=${rememberIncomingLink({ kind: "mcpInstall", url: path, request: mcpInstall })}`;
  if (path.startsWith("/") && !path.startsWith("//")) {
    return path;
  }
  return `/incoming-link?request=${rememberIncomingLink({ kind: "invalid" })}`;
}
