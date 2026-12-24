import { GOOGLE_CLIENT_ID_PATTERN, GOOGLE_TOKEN_ENDPOINT } from "@openbot/contracts/signal-protocol/google-oauth";
import { Effect } from "effect";
import type { GoogleSignIn } from "../backend/google-mcp-sign-in";
import { GoogleMcpUsage } from "../backend/google-mcp-usage";

export function bocoGoogleSignIn(
  credentials: { clientId: string | undefined; clientSecret: string | undefined },
  fetchToken: (input: string, init: RequestInit) => Promise<Response> = fetch,
): GoogleSignIn | null {
  const clientId = credentials.clientId?.trim() ?? "";
  const clientSecret = credentials.clientSecret?.trim() ?? "";
  if (!GOOGLE_CLIENT_ID_PATTERN.test(clientId) || !/^[A-Za-z0-9_-]{8,128}$/u.test(clientSecret)) return null;
  return {
    clientId,
    prepare: () => Effect.void,
    usage: new GoogleMcpUsage(() => new Date(), false),
    broker: (request, signal) => {
      const form = new URLSearchParams({ client_id: clientId, client_secret: clientSecret });
      if (request.grant === "authorization_code") {
        form.set("grant_type", "authorization_code");
        form.set("code", request.code);
        form.set("code_verifier", request.codeVerifier);
        form.set("redirect_uri", request.redirectUri);
      } else {
        form.set("grant_type", "refresh_token");
        form.set("refresh_token", request.refreshToken);
      }
      if (request.resource) form.set("resource", request.resource);
      return fetchToken(GOOGLE_TOKEN_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
        body: form,
        redirect: "error",
        signal,
      });
    },
  };
}
