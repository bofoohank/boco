export interface PluginSlash {
  command: string;
  args: string[];
}

export function parsePluginSlash(text: string, installed: ReadonlySet<string>): PluginSlash | null {
  const match = /^\/([a-z][a-z0-9-]*)(?:\s+([^\r\n]*))?$/u.exec(text.trim());
  if (!match || !installed.has(match[1] ?? "")) return null;
  const args: string[] = [];
  const rest = match[2] ?? "";
  const parts = /"([^"\\]*(?:\\.[^"\\]*)*)"|'([^'\\]*(?:\\.[^'\\]*)*)'|([^\s]+)/gu;
  for (const part of rest.matchAll(parts))
    args.push((part[1] ?? part[2] ?? part[3] ?? "").replace(/\\([\\"'])/gu, "$1"));
  if (args.length > 32 || args.some((arg) => arg.length > 1000)) throw new Error("Invalid plugin arguments.");
  return { command: match[1] ?? "", args };
}
