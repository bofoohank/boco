import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import { formatLocale, loadLocale, resolveLocale, translateFor } from "@openbot/i18n";
import { LocalMobileClient } from "@openbot/team-client/local-mobile-client";
import type { RemoteTeamHost } from "@openbot/team-client/remote-directory";
import { Button, Input } from "@openbot/ui";
import { render } from "@solidjs/web";
import { createSignal, Loading, lazy, Show } from "solid-js";
import "./local-web.css";

const LocalWebWorkspace = lazy(() => import("./local-web-workspace"));

const requestedLanguage = new URLSearchParams(location.search).get("lang");
const language =
  requestedLanguage === "vi" || requestedLanguage === "en" || requestedLanguage === "zh" ? requestedLanguage : "system";
const locale = resolveLocale(language, navigator.language);
await loadLocale(locale);
const t = translateFor(locale);
const savedSessionKey = "boco-local-web-session";

interface SavedSession {
  id: string;
  token: string;
  publicKey?: string;
}

function readSavedSession(): SavedSession | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(savedSessionKey) ?? "null");
    return parsed &&
      typeof parsed === "object" &&
      "id" in parsed &&
      "token" in parsed &&
      typeof parsed.id === "string" &&
      typeof parsed.token === "string"
      ? {
          id: parsed.id,
          token: parsed.token,
          ...(typeof parsed.publicKey === "string" ? { publicKey: parsed.publicKey } : {}),
        }
      : null;
  } catch {
    return null;
  }
}

function LocalWebApp() {
  const pairing = /^#([a-f0-9-]{36}):([A-Za-z0-9_-]{43})$/u.exec(location.hash);
  if (pairing) history.replaceState(null, "", `${location.pathname}${location.search}`);
  const initialSession = pairing ? null : readSavedSession();
  const [session, setSession] = createSignal<SavedSession | null>(null);
  const [code, setCode] = createSignal("");
  const [busy, setBusy] = createSignal(false);
  const [error, setError] = createSignal("");
  const [workspaceHost, setWorkspaceHost] = createSignal<RemoteTeamHost | null>(null);
  let client: LocalMobileClient | null = null;

  async function loadHost(saved: SavedSession): Promise<RemoteTeamHost> {
    const [identity, member] = await Promise.all([
      client?.request("GET", TEAM_API_ROUTES.identity),
      client?.request("GET", TEAM_API_ROUTES.me),
    ]);
    if (
      identity?.status !== 200 ||
      !isDynamicRecord(identity.body) ||
      typeof identity.body.serverId !== "string" ||
      typeof identity.body.serverName !== "string" ||
      typeof identity.body.publicKey !== "string" ||
      (saved.publicKey && saved.publicKey !== identity.body.publicKey) ||
      member?.status !== 200 ||
      !isDynamicRecord(member.body) ||
      typeof member.body.id !== "string" ||
      (member.body.role !== "owner" && member.body.role !== "admin" && member.body.role !== "member")
    )
      throw new Error(t("server.localWeb.unavailable"));
    const upgraded = { ...saved, publicKey: identity.body.publicKey };
    localStorage.setItem(savedSessionKey, JSON.stringify(upgraded));
    return {
      hostId: identity.body.serverId,
      name: identity.body.serverName,
      logoKey: null,
      devicePublicKey: identity.body.publicKey,
      membershipId: member.body.id,
      role: member.body.role,
    };
  }

  function attach(next: LocalMobileClient) {
    client?.close();
    client = next;
    client.onLost(() => setError(t("server.localWeb.unavailable")));
  }

  async function connectSaved(saved: SavedSession) {
    setBusy(true);
    try {
      attach(
        new LocalMobileClient({ apiUrl: `ws://${location.host}`, kind: "session", id: saved.id, token: saved.token }),
      );
      setWorkspaceHost(await loadHost(saved));
      setSession(saved);
      setError("");
    } catch {
      client?.close();
      client = null;
      localStorage.removeItem(savedSessionKey);
      setSession(null);
      setWorkspaceHost(null);
      setError(t("server.localWeb.unavailable"));
    } finally {
      setBusy(false);
    }
  }

  async function pair() {
    if (!pairing?.[1] || !pairing[2] || !/^\d{6}$/u.test(code())) return;
    setBusy(true);
    try {
      attach(
        new LocalMobileClient({
          apiUrl: `ws://${location.host}`,
          kind: "web",
          id: pairing[1],
          token: pairing[2],
          code: code(),
        }),
      );
      const reply = await client?.pair();
      const body = reply?.body;
      if (!isDynamicRecord(body) || typeof body.sessionId !== "string" || typeof body.sessionToken !== "string")
        throw new Error();
      const saved = {
        id: body.sessionId,
        token: body.sessionToken,
        ...(typeof body.publicKey === "string" ? { publicKey: body.publicKey } : {}),
      };
      localStorage.setItem(savedSessionKey, JSON.stringify(saved));
      setWorkspaceHost(await loadHost(saved));
      setSession(saved);
      setError("");
    } catch {
      client?.close();
      client = null;
      localStorage.removeItem(savedSessionKey);
      setSession(null);
      setWorkspaceHost(null);
      setError(t("server.localWeb.invalid"));
    } finally {
      setBusy(false);
    }
  }

  async function disconnect() {
    const current = session();
    if (current) await client?.request("DELETE", TEAM_API_ROUTES.team.session(current.id)).catch(() => undefined);
    client?.close();
    client = null;
    localStorage.removeItem(savedSessionKey);
    setSession(null);
    setWorkspaceHost(null);
  }

  queueMicrotask(() => {
    if (initialSession) void connectSaved(initialSession);
  });

  const connected = () => {
    const currentHost = workspaceHost();
    return session() && currentHost && client ? { host: currentHost, client } : null;
  };

  return (
    <Show
      when={connected()}
      fallback={
        <main class="local-web">
          <section class="local-web-connect">
            <h1>{t("server.localWeb.brand")}</h1>
            <h2>{t("server.localWeb.connect")}</h2>
            <Show
              when={pairing}
              fallback={<p>{busy() ? t("server.localWeb.connecting") : t("server.localWeb.unavailable")}</p>}
            >
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void pair();
                }}
              >
                <label for="pair-code">{t("server.localWeb.code")}</label>
                <Input
                  id="pair-code"
                  inputmode="numeric"
                  autocomplete="one-time-code"
                  maxlength="6"
                  value={code()}
                  onValueChange={(value) => setCode(value.replace(/\D/gu, "").slice(0, 6))}
                />
                <Button type="submit" disabled={busy() || code().length !== 6}>
                  {busy() ? t("server.localWeb.connecting") : t("server.localWeb.submit")}
                </Button>
              </form>
            </Show>
            <Show when={error()}>
              <p role="alert">{error()}</p>
            </Show>
          </section>
        </main>
      }
    >
      {(connection) => (
        <Loading
          fallback={
            <main class="local-web">
              <section class="local-web-connect">
                <h1>{t("server.localWeb.brand")}</h1>
                <p>{t("server.localWeb.connecting")}</p>
              </section>
            </main>
          }
        >
          <LocalWebWorkspace
            client={connection().client}
            host={connection().host}
            language={language}
            locale={locale}
            formatLocale={formatLocale(language, navigator.language)}
            onLogout={disconnect}
          />
        </Loading>
      )}
    </Show>
  );
}

const root = document.getElementById("root");
if (root) render(() => <LocalWebApp />, root);
