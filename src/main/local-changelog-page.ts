import { createServer, type Server } from "node:http";
import { translateFor } from "@openbot/i18n";
import english from "./boco-changelog-en.json";
import vietnamese from "./boco-changelog-vi.json";
import { listenLoopback } from "./listen-loopback";

type Release = {
  version: string;
  date: string;
  notices: readonly string[];
  groups: readonly { type: string; items: readonly string[] }[];
};

const releases: Record<"vi" | "en", readonly Release[]> = { vi: vietnamese, en: english };
const groupKeys = {
  added: "update.whatsNew.group.added",
  changed: "update.whatsNew.group.changed",
  fixed: "update.whatsNew.group.fixed",
} as const;

function groupKey(type: string) {
  if (type === "added" || type === "changed" || type === "fixed") return groupKeys[type];
  return groupKeys.changed;
}

const styles = `
:root{color-scheme:dark;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:#121212;color:#f5f5f5}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;min-width:320px}
a{color:inherit;text-decoration:none}
a:focus-visible{outline:2px solid #aaa;outline-offset:4px}
.shell{max-width:1180px;margin:auto;padding:32px 32px 96px}
.top{display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:1px solid #343434;padding-bottom:24px}
.brand{font-size:24px;font-weight:750;letter-spacing:-.04em}
.languages{display:flex;gap:8px}
.languages a{border:1px solid #363636;border-radius:999px;padding:8px 14px;color:#aaa}
.languages a[aria-current]{background:#f5f5f5;color:#151515;border-color:#f5f5f5}
.hero{padding:62px 0 46px}
.hero p{color:#a8a8a8;font-size:14px;text-transform:uppercase;letter-spacing:.16em;margin:0 0 14px}
.hero h1{font-size:clamp(38px,5vw,64px);letter-spacing:-.055em;line-height:1.06;margin:0}
.layout{display:grid;grid-template-columns:240px minmax(0,1fr);gap:58px}
.index{align-self:start;position:sticky;top:28px}
.index-title{display:flex;justify-content:space-between;color:#a8a8a8;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;padding:0 14px 16px}
.index a{display:flex;justify-content:space-between;align-items:center;gap:12px;border-left:2px solid #343434;padding:14px;color:#aaa}
.index a[aria-current]{border-color:#e271b9;color:#fff;background:#232023}
.index a:hover{color:#fff;background:#1c1c1c}
.index small{color:#888;white-space:nowrap}
.release{min-width:0}
.release-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;border-bottom:1px solid #343434;padding-bottom:28px}
.release-head h2{font-size:clamp(30px,4vw,46px);letter-spacing:-.045em;margin:0}
.release-head time{color:#999;white-space:nowrap}
.group{margin:38px 0 0}
.group h3{font-size:15px;text-transform:uppercase;letter-spacing:.1em;color:#8db9ff;margin:0 0 18px}
.group[data-kind="added"] h3{color:#d49aeb}
.group[data-kind="fixed"] h3{color:#79caa7}
.group ul{list-style:none;padding:0;margin:0}
.group li{position:relative;padding:0 0 18px 22px;line-height:1.6;color:#dedede;overflow-wrap:anywhere}
.group li:before{content:"—";position:absolute;left:0;color:#777}
@media(max-width:700px){.shell{padding:22px 20px 72px}.top{align-items:flex-start}.hero{padding:42px 0 34px}.layout{display:block}.index{position:static;display:flex;gap:2px;overflow:auto;margin:0 0 28px;border-bottom:1px solid #343434}.index-title{display:none}.index a{border-left:0;border-bottom:2px solid transparent;white-space:nowrap;padding:12px}.index a[aria-current]{border-color:#e271b9}.index small{display:none}.release-head{display:block}.release-head time{display:block;margin-top:12px}}
`;

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function page(locale: "vi" | "en", requestedVersion: string | null): string {
  const t = translateFor(locale);
  const list = releases[locale];
  const selected = list.find((release) => release.version === requestedVersion) ?? list[0];
  const version = selected?.version ?? "";
  const date = selected?.date
    ? new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
        dateStyle: "long",
        timeZone: "UTC",
      }).format(new Date(`${selected.date}T00:00:00Z`))
    : "";
  const link = (language: "vi" | "en") => `/changelog?lang=${language}&version=${encodeURIComponent(version)}`;
  const versions = list
    .map(
      (release) =>
        `<a href="/changelog?lang=${locale}&version=${encodeURIComponent(release.version)}"${release.version === version ? ' aria-current="page"' : ""}><span>${escapeHtml(release.version)}</span><small>${escapeHtml(release.date)}</small></a>`,
    )
    .join("");
  const groups = (selected?.groups ?? [])
    .map(
      (group) =>
        `<section class="group" data-kind="${escapeHtml(group.type)}"><h3>${escapeHtml(t(groupKey(group.type)))}</h3><ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`,
    )
    .join("");
  const notices = selected?.notices.length
    ? `<section class="group"><h3>${escapeHtml(t("update.whatsNew.notices"))}</h3><ul>${selected.notices.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>`
    : "";
  return `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(t("update.whatsNew.changelog"))} · BO&CO</title><style>${styles}</style></head><body><div class="shell"><header class="top"><span class="brand">BO&CO</span><nav class="languages" aria-label="${escapeHtml(t("update.changelog.language"))}"><a href="${link("vi")}"${locale === "vi" ? ' aria-current="page"' : ""}>Tiếng Việt</a><a href="${link("en")}"${locale === "en" ? ' aria-current="page"' : ""}>English</a></nav></header><div class="hero"><p>BO&CO</p><h1>${escapeHtml(t("update.whatsNew.changelog"))}</h1></div><main class="layout"><nav class="index" aria-label="${escapeHtml(t("update.changelog.releases"))}"><div class="index-title"><span>${escapeHtml(t("update.changelog.releases"))}</span><span>${list.length}</span></div>${versions}</nav><article class="release"><header class="release-head"><h2>${escapeHtml(t("update.whatsNew.version", { version }))}</h2><time datetime="${selected?.date ?? ""}">${escapeHtml(date)}</time></header>${notices}${groups}</article></main></div></body></html>`;
}

export class LocalChangelogPage {
  #server: Server | null = null;
  #starting: Promise<string> | null = null;
  #port = 0;

  async url(): Promise<string> {
    if (this.#server) return `http://127.0.0.1:${this.#port}/changelog`;
    if (this.#starting) return this.#starting;
    this.#starting = this.#start();
    try {
      return await this.#starting;
    } finally {
      this.#starting = null;
    }
  }

  async #start(): Promise<string> {
    const server = createServer((request, response) => {
      const host = request.headers.host;
      if (host !== `127.0.0.1:${this.#port}` && host !== `localhost:${this.#port}`) {
        response.writeHead(403).end();
        return;
      }
      const target = new URL(request.url ?? "/", `http://${host}`);
      if ((request.method !== "GET" && request.method !== "HEAD") || target.pathname !== "/changelog") {
        response.writeHead(404).end();
        return;
      }
      const locale = target.searchParams.get("lang") === "en" ? "en" : "vi";
      const body = page(locale, target.searchParams.get("version"));
      response.writeHead(200, {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "content-security-policy":
          "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        "x-content-type-options": "nosniff",
        "referrer-policy": "no-referrer",
      });
      response.end(request.method === "HEAD" ? undefined : body);
    });
    try {
      this.#port = await listenLoopback(server, () => new Error("The local changelog page is unavailable."));
      this.#server = server;
      return `http://127.0.0.1:${this.#port}/changelog`;
    } catch (error) {
      server.close();
      throw error;
    }
  }

  async close(): Promise<void> {
    await this.#starting?.catch(() => undefined);
    const server = this.#server;
    this.#server = null;
    if (!server) return;
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

export const localChangelogPage = new LocalChangelogPage();
