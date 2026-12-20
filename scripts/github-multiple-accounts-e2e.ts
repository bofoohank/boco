import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Effect } from "effect";
import { GitHubConnectorService } from "../src/main/github-connector-service";
import { type GitHubConnectorRecord, GitHubConnectorStore } from "../src/main/github-connector-store";

const OUT = resolve(import.meta.dirname, "../.boco-build/github-multiple-accounts-e2e");
const API_URL = "http://boco.invalid";
const APP_CLIENT_ID = "Iv23e2e";
const FIRST_TOKEN = "ghu_first_account_e2e";
const SECOND_TOKEN = "ghu_second_account_e2e";
const requests: string[] = [];

interface Check {
  name: string;
  passed: boolean;
}

function record(login: string, userId: number, accessToken: string): GitHubConnectorRecord {
  return {
    appClientId: APP_CLIENT_ID,
    accessToken,
    accessTokenExpiresAt: null,
    refreshToken: null,
    refreshTokenExpiresAt: null,
    login,
    userId,
    avatarUrl: null,
    mcpProxy: null,
  };
}

async function fakeFetch(input: string | URL | Request): Promise<Response> {
  const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url);
  requests.push(url.href);
  return new Response("{}", { status: 404 });
}

const checks: Check[] = [];
function check(name: string, condition: boolean): void {
  checks.push({ name, passed: condition });
}

await mkdir(OUT, { recursive: true });
const root = await mkdtemp(join(tmpdir(), "boco-github-accounts-"));
const toolDirectory = join(root, "tools");
const cipher = {
  encrypt: (value: string) => Buffer.from(value, "utf8"),
  decrypt: (value: Buffer) => value.toString("utf8"),
};
const store = new GitHubConnectorStore(join(root, "github.json"), cipher);
await Effect.runPromise(store.write([record("octocat", 1, FIRST_TOKEN), record("Acme-Dev", 2, SECOND_TOKEN)]));
const service = new GitHubConnectorService({
  app: { clientId: APP_CLIENT_ID, slug: "boco-e2e" },
  store,
  toolDirectory,
  apiUrl: API_URL,
  openExternal: async () => undefined,
  fetch: fakeFetch,
});

let error: string | undefined;
try {
  await Effect.runPromise(service.load());
  const status = service.status();
  check(
    "both accounts show as connected",
    status.accounts?.map((account) => `${account.login}:${account.state}`).join(",") ===
      "octocat:connected,Acme-Dev:connected",
  );
  check("first account is the shown login", status.login === "octocat");

  const own = await Effect.runPromise(service.repositoryTokens("octocat/hello"));
  check("first account repository uses its user token", own?.user === FIRST_TOKEN && own.bot === null);
  const other = await Effect.runPromise(service.repositoryTokens("acme-org/api"));
  check("unknown owner falls back to first user token", other?.user === FIRST_TOKEN && other.bot === null);
  const ownLogin = await Effect.runPromise(service.repositoryTokens("acme-dev/notes"));
  check("second login repository uses second user token", ownLogin?.user === SECOND_TOKEN && ownLogin.bot === null);
  const unknown = await Effect.runPromise(service.repositoryTokens("someone/else"));
  check("unknown repository uses the first account", unknown?.user === FIRST_TOKEN && unknown.bot === null);

  const tokens = await Effect.runPromise(service.accessTokens());
  check("access tokens list both accounts in order", tokens.join(",") === `${FIRST_TOKEN},${SECOND_TOKEN}`);

  const repositoriesFile = await readFile(join(toolDirectory, "repositories"), "utf8");
  check("local mode has no installation tokens", repositoriesFile === "");
  const ownersFile = await readFile(join(toolDirectory, "owners"), "utf8");
  check(
    "owners file routes both logins",
    ownersFile.includes(`octocat\t${FIRST_TOKEN}`) && ownersFile.includes(`acme-dev\t${SECOND_TOKEN}`),
  );
  const hosts = await readFile(join(toolDirectory, "gh", "hosts.yml"), "utf8");
  check(
    "gh hosts file lists both users with the first as default",
    hosts.includes("user: octocat") &&
      hosts.includes("Acme-Dev") &&
      hosts.indexOf("octocat") < hosts.indexOf("Acme-Dev"),
  );

  const afterRemoval = await Effect.runPromise(service.disconnectAccount("acme-dev", false));
  check(
    "removal keeps the first account",
    afterRemoval.state === "connected" &&
      afterRemoval.accounts?.map((account) => account.login).join(",") === "octocat",
  );
  const ownersAfter = await readFile(join(toolDirectory, "owners"), "utf8");
  check("owners file drops the removed account", ownersAfter.includes(`octocat\t${FIRST_TOKEN}`));
  check("local mode did not request installation tokens", !requests.some((url) => url.includes("installation-tokens")));
  const hostsAfter = await readFile(join(toolDirectory, "gh", "hosts.yml"), "utf8");
  check("gh hosts file drops the removed user", !hostsAfter.includes("Acme-Dev"));
  const fallback = await Effect.runPromise(service.repositoryTokens("acme-org/api"));
  check(
    "removed account repositories fall back to the first account",
    fallback?.user === FIRST_TOKEN && fallback.bot === null,
  );

  const reloaded = new GitHubConnectorStore(join(root, "github.json"), cipher);
  await Effect.runPromise(reloaded.load());
  check(
    "saved file keeps only the first account",
    reloaded
      .read()
      .map((item) => item.login)
      .join(",") === "octocat",
  );

  const damagedPath = join(root, "damaged.json");
  const damaged = new GitHubConnectorStore(damagedPath, cipher);
  await Effect.runPromise(damaged.write([record("octocat", 1, FIRST_TOKEN), record("Acme-Dev", 2, SECOND_TOKEN)]));
  const envelope = JSON.parse(await readFile(damagedPath, "utf8"));
  const otherAccounts = [{ login: "broken" }, JSON.parse(Buffer.from(envelope.accounts, "base64").toString("utf8"))[0]];
  envelope.accounts = Buffer.from(JSON.stringify(otherAccounts), "utf8").toString("base64");
  await writeFile(damagedPath, JSON.stringify(envelope));
  const damagedReload = new GitHubConnectorStore(damagedPath, cipher);
  await Effect.runPromise(damagedReload.load());
  check(
    "a bad extra account entry keeps the other accounts",
    damagedReload
      .read()
      .map((item) => item.login)
      .join(",") === "octocat,Acme-Dev",
  );
} catch (cause) {
  error = cause instanceof Error ? cause.message : String(cause);
} finally {
  await Effect.runPromise(service.dispose());
  await rm(root, { recursive: true, force: true });
}

const passed = !error && checks.every((item) => item.passed);
const report = `${JSON.stringify({ passed, checks, error }, null, 2)}\n`;
await writeFile(join(OUT, "report.json"), report);
process.stdout.write(report);
assert(passed, "github-multiple-accounts-e2e failed");
