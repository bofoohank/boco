import { GOOGLE_TOKEN_ENDPOINT } from "@openbot/contracts/signal-protocol/google-oauth";
import { Effect } from "effect";
import { bocoGoogleSignIn } from "../src/main/boco-google-sign-in";

const clientId = "123456-test.apps.googleusercontent.com";
const clientSecret = "test-secret-123";
const requests: URLSearchParams[] = [];
const fetchToken = async (input: string, init: RequestInit) => {
  if (input !== GOOGLE_TOKEN_ENDPOINT || init?.method !== "POST" || init.redirect !== "error")
    throw new Error("Google token request used the wrong endpoint or method");
  if (!(init.body instanceof URLSearchParams)) throw new Error("Google token request did not use a form");
  requests.push(init.body);
  return Response.json({ access_token: "test-token" });
};

if (bocoGoogleSignIn({ clientId: "fake-client-id", clientSecret }, fetchToken) !== null)
  throw new Error("Invalid BO&CO client ID was accepted");
if (bocoGoogleSignIn({ clientId, clientSecret: "" }, fetchToken) !== null)
  throw new Error("Missing BO&CO client secret was accepted");

const signIn = bocoGoogleSignIn({ clientId, clientSecret }, fetchToken);
if (!signIn) throw new Error("Valid BO&CO client was refused");
Effect.runSync(signIn.prepare());
const signal = new AbortController().signal;
await signIn.broker(
  {
    grant: "authorization_code",
    clientId,
    code: "test-code",
    codeVerifier: "test-verifier",
    redirectUri: "http://127.0.0.1:8888/mcp-auth",
    resource: "https://drivemcp.googleapis.com/mcp/v1",
  },
  signal,
);
await signIn.broker({ grant: "refresh_token", clientId, refreshToken: "test-refresh" }, signal);
if (
  requests.length !== 2 ||
  requests[0]?.get("client_id") !== clientId ||
  requests[0]?.get("client_secret") !== clientSecret ||
  requests[0]?.get("code_verifier") !== "test-verifier" ||
  requests[0]?.get("resource") !== "https://drivemcp.googleapis.com/mcp/v1" ||
  requests[1]?.get("grant_type") !== "refresh_token" ||
  requests[1]?.get("refresh_token") !== "test-refresh"
)
  throw new Error("BO&CO token exchange did not forward the expected form");
const meter = signIn.usage.meter("https://drivemcp.googleapis.com/mcp/v1", "test-account", true);
if (!meter || (await Effect.runPromise(meter.take(Array(600).fill("read")))) !== null)
  throw new Error("BO&CO applied the OpenBot broker quota to a local Google client");
process.stdout.write("BO&CO Google client: code exchange, refresh and local quota checks passed.\n");
