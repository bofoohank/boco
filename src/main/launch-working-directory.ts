import { accessSync, constants } from "node:fs";
import { homedir, tmpdir, userInfo } from "node:os";
import type { CommandLine } from "electron";

export type LaunchWorkingDirectory = "kept" | "moved" | "unusable";

const FALLBACK_DIRECTORIES: readonly (() => string)[] = [homedir, () => userInfo().homedir, tmpdir];

function canEnterWorkingDirectory(): boolean {
  try {
    accessSync(process.cwd(), constants.X_OK);
    return true;
  } catch {
    return false;
  }
}

function moveTo(directory: () => string): boolean {
  try {
    process.chdir(directory());
  } catch {
    return false;
  }
  return canEnterWorkingDirectory();
}

export function leaveUnusableWorkingDirectory(): LaunchWorkingDirectory {
  if (canEnterWorkingDirectory()) return "kept";
  return FALLBACK_DIRECTORIES.some(moveTo) ? "moved" : "unusable";
}

export function pinUserDataDirectory(commandLine: Pick<CommandLine, "appendSwitch">, directory: string): void {
  commandLine.appendSwitch("user-data-dir", directory);
  process.argv = process.argv.flatMap((argument, index, args) => {
    if (index > 0 && args[index - 1] === "--user-data-dir" && !argument.startsWith("--")) return [];
    return argument === "--user-data-dir" || argument.startsWith("--user-data-dir=")
      ? [`--user-data-dir=${directory}`]
      : [argument];
  });
}
