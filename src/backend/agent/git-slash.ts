import { sourceText } from "@openbot/i18n/source";

export const GIT_SLASH_STEPS = ["branch", "stage", "commit", "push", "pr", "merge", "tag", "release"] as const;
export type GitSlashStep = (typeof GIT_SLASH_STEPS)[number];
export type GitSlashCommand = "help" | "audit" | "plan" | "approve" | GitSlashStep;

export interface ParsedGitSlash {
  command: GitSlashCommand;
  scopes: GitSlashStep[];
}

function isGitSlashStep(value: string): value is GitSlashStep {
  return GIT_SLASH_STEPS.some((step) => step === value);
}

function isGitSlashCommand(value: string): value is GitSlashCommand {
  return value === "help" || value === "audit" || value === "plan" || value === "approve" || isGitSlashStep(value);
}

export function parseGitSlash(text: string): ParsedGitSlash | null {
  const trimmed = text.trim();
  if (!/^\/git(?:\s|$)/iu.test(trimmed)) return null;
  const match = /^\/git(?:\s+([a-z]+))?(?:\s+([^\r\n]+))?$/iu.exec(trimmed);
  if (!match) throw new Error(sourceText("status.agent.gitSlashInvalid"));
  const command = (match[1] ?? "help").toLowerCase();
  const rest = match[2]?.trim() ?? "";
  if (!isGitSlashCommand(command)) throw new Error(sourceText("status.agent.gitSlashInvalid"));
  if (command !== "approve" && rest && command !== "plan") throw new Error(sourceText("status.agent.gitSlashInvalid"));
  if (command !== "approve") return { command, scopes: [] };
  if (!rest) return { command: "approve", scopes: [] };
  const scopes: GitSlashStep[] = [];
  for (const part of rest.split(",")) {
    const scope = part.trim().toLowerCase();
    if (!isGitSlashStep(scope) || scopes.includes(scope))
      throw new Error(sourceText("status.agent.gitSlashInvalidScope"));
    scopes.push(scope);
  }
  return { command: "approve", scopes };
}

interface GitSlashPlan {
  requestedBy: string;
  approved: Set<GitSlashStep>;
  done: Set<GitSlashStep>;
}

export class GitSlashSessions {
  readonly #plans = new Map<string, GitSlashPlan>();

  check(key: string, requestedBy: string, parsed: ParsedGitSlash): void {
    if (parsed.command === "help" || parsed.command === "audit" || parsed.command === "plan") return;
    const plan = this.#plans.get(key);
    if (!plan || plan.requestedBy !== requestedBy) throw new Error(sourceText("status.agent.gitSlashPlanRequired"));
    if (parsed.command === "approve") return;
    if (!plan.approved.has(parsed.command)) throw new Error(sourceText("status.agent.gitSlashApprovalRequired"));
    const before: Partial<Record<GitSlashStep, GitSlashStep>> = {
      commit: "stage",
      push: "commit",
      pr: "push",
      merge: plan.approved.has("pr") || plan.done.has("pr") ? "pr" : "push",
      tag: plan.approved.has("merge") || plan.done.has("merge") ? "merge" : "push",
      release: "tag",
    };
    const prior = before[parsed.command];
    if (prior && !plan.done.has(prior)) throw new Error(sourceText("status.agent.gitSlashOrderRequired"));
  }

  record(key: string, requestedBy: string, parsed: ParsedGitSlash): void {
    if (parsed.command === "plan") {
      this.#plans.set(key, { requestedBy, approved: new Set(), done: new Set() });
      return;
    }
    const plan = this.#plans.get(key);
    if (!plan || plan.requestedBy !== requestedBy) return;
    if (parsed.command === "approve") {
      if (parsed.scopes.length > 0) {
        plan.approved = new Set(parsed.scopes);
        plan.done.clear();
      }
      return;
    }
    if (isGitSlashStep(parsed.command)) {
      plan.done.add(parsed.command);
      plan.approved.delete(parsed.command);
    }
  }
}

export const GIT_SLASH_INSTRUCTIONS = [
  "A message that starts with /git is one BO&CO Git workflow step. Follow the user's git_manager process: analyze, propose, wait for explicit approval, then execute only the approved step. Never turn one slash command into later commands.",
  "Prefer English for Git-facing text, including proposed and final commit subjects and bodies, pull request titles and descriptions, release notes, and GitHub comments. Keep the user's language for chat replies. Follow an explicit language request from the user when there is one.",
  "/git audit: read status, current branch, diff, recent commits, current version, release notes, relevant check results, and possible secrets. Make no Git or file writes.",
  "/git plan: use actual changes to propose MAJOR/MINOR/PATCH, version, branch, Conventional Commit, exact files, release note, target branch, and the requested Git operations. Make no writes. Ask the user to approve specific operations with /git approve followed by comma-separated names.",
  "/git approve: with no names, explain the operation list and ask the user to select it; with names, acknowledge exactly those operations. Make no writes.",
  "/git branch, /git stage, /git commit, /git push, /git pr, /git merge, /git tag, /git release: do only the named operation. Recheck repo state and the approved plan before a write. If it changed materially, stop and ask for a new /git plan. Never force-push, reset hard, bypass hooks, or stage unrelated files. Do not continue to another operation in the same turn.",
  "For /git commit, confirm the Git author name and email before committing if they were not explicitly approved. Ask whether to add the BoCoGit co-author trailer or none. Do not infer either choice. Use the correct BoCoGit identity: BoCoGit <370635666+bocogit[bot]@users.noreply.github.com>. If the user does not answer, stop. Keep the configured repository identity unchanged unless the user explicitly asks to update it.",
  "Use a draft PR for /git pr unless the user asked for a ready PR. A PR is not a merge. /git tag and /git release require an approved version. In this repository, use changelog.d for release notes and respect the existing branch model; do not create develop solely because a generic Git workflow suggests it.",
].join("\n");
