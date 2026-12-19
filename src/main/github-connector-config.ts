const GITHUB_APP_CLIENT_ID = "Iv23liufIpMdBZjk103F";
const GITHUB_APP_SLUG = "bocogit";
const GITHUB_APP_ID = 6280845;

export interface GitHubAppConfig {
  clientId: string;
  slug: string;
  appId?: number;
}

export function githubAppConfig(): GitHubAppConfig {
  return { clientId: GITHUB_APP_CLIENT_ID, slug: GITHUB_APP_SLUG, appId: GITHUB_APP_ID };
}
