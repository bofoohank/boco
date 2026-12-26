import { type AvatarMimeType, isValidAvatarImage } from "@openbot/contracts/avatar-images";
import { decodeFollowUpPreferences, type FollowUpPreferences } from "@openbot/contracts/follow-up-preferences";
import { AVATAR_IMAGE_LIMITS } from "@openbot/contracts/input-limits";
import { type AvatarColor, type CentralAuthUser, isAvatarColor } from "@openbot/contracts/ipc";
import {
  isMobileConnectHostBinding,
  type MobileConnectHostBinding,
  parseLocalMobileConnectUrl,
  parseMobileConnectUrl,
  validateMobileConnectHostBinding,
} from "@openbot/contracts/mobile-connect";
import { type DynamicRecord, isBoolean, isDynamicRecord, isString } from "@openbot/contracts/runtime-values";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import { validateProfileName } from "@openbot/contracts/validation";
import { accountBookmarkHeaders, rememberAccountBookmark } from "@openbot/team-client/account-bookmark";
import { LocalMobileClient, type LocalMobileReply } from "@openbot/team-client/local-mobile-client";
import * as Crypto from "expo-crypto";
import { z } from "zod";
import { StrictUtf8Decoder } from "@/features/workspace/model/strict-utf8-decoder";
import { currentText } from "@/shared/lib/text";
import * as LockedKeychain from "../../../shared/lib/locked-keychain";
import { fetch } from "../../support/model/logged-fetch";
import { fetchMobileAccount, forgetMobileAccountAccess } from "./account-fetch";

const MOBILE_SESSION_KEY = "boco.mobile.session.v1";
const MOBILE_REVOCATIONS_KEY = "boco.mobile.pending-revocations.v1";
const MOBILE_AUTH_REQUEST_TIMEOUT_MS = 10_000;

const serializeMobileSessionStorage = serialQueue();
const serializeMobileProfile = serialQueue();
let mobileConnectInFlight = false;

export class MobileSessionExpiredError extends Error {
  constructor() {
    super(currentText().t("mobile.auth.error.sessionEnded"));
  }
}

export class MobileAccountRequestError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export interface MobileSession {
  apiUrl: string;
  sessionToken: string;
  user: CentralAuthUser;
  host?: MobileConnectHostBinding;
  signIn?: AccountSignIn;
  local?: true;
  localSessionId?: string;
  localHostName?: string;
  localHostPublicKey?: string;
}

type AccountSignIn = "email" | "company";
type MobileCredential = Pick<MobileSession, "apiUrl" | "sessionToken" | "local" | "localSessionId">;

export function installLocalMobileRuntime(): void {
  const runtime: { crypto?: object; TextDecoder?: unknown } = globalThis;
  const nativeCrypto: { getRandomValues?: unknown } = runtime.crypto ?? {};
  if (typeof nativeCrypto.getRandomValues !== "function")
    Object.defineProperty(globalThis, "crypto", {
      configurable: true,
      value: { ...nativeCrypto, getRandomValues: Crypto.getRandomValues },
    });
  if (typeof runtime.TextDecoder !== "function")
    Object.defineProperty(globalThis, "TextDecoder", { configurable: true, writable: true, value: StrictUtf8Decoder });
}

export function redeemMobileConnectUrl(value: string): Promise<MobileSession> {
  if (!parseLocalMobileConnectUrl(value))
    return Promise.reject(new Error(currentText().t("mobile.auth.error.invalidCode")));
  return exclusiveSignIn(() => redeemLocalMobileConnectSession(value));
}

async function redeemLocalMobileConnectSession(value: string): Promise<MobileSession> {
  const payload = parseLocalMobileConnectUrl(value);
  if (!payload) throw new Error(currentText().t("mobile.auth.error.invalidCode"));
  const current = await serializeMobileSessionStorage(() => readStoredSessionAndRevokeInvalid(true));
  if (current) throw new Error(currentText().t("mobile.auth.error.alreadySignedIn"));
  installLocalMobileRuntime();
  const client = new LocalMobileClient({
    apiUrl: payload.apiUrl,
    kind: "pair",
    id: payload.pairingId,
    token: payload.token,
  });
  let result: LocalMobileReply;
  try {
    result = await client.pair();
  } finally {
    client.close();
  }
  const body = result.body;
  if (result.status >= 400)
    throw new Error(
      apiErrorMessage(isDynamicRecord(body) ? body : null) ?? currentText().t("mobile.auth.error.codeExpired"),
    );
  if (
    !isDynamicRecord(body) ||
    !isString(body.sessionToken) ||
    !isString(body.sessionId) ||
    !isString(body.name) ||
    !isString(body.publicKey) ||
    !isDynamicRecord(body.member) ||
    !isString(body.member.id)
  )
    throw new Error(currentText().t("mobile.auth.error.invalidCode"));
  const host = validateMobileConnectHostBinding(payload.host, body.host);
  const session: MobileSession = {
    apiUrl: payload.apiUrl,
    sessionToken: body.sessionToken,
    user: {
      id: body.member.id,
      email: "",
      name: isString(body.member.name) ? body.member.name : "BO&CO",
      avatarUrl: null,
      analyticsEnabled: false,
    },
    host,
    local: true,
    localSessionId: body.sessionId,
    localHostName: body.name,
    localHostPublicKey: body.publicKey,
  };
  await saveMobileSession(session);
  return session;
}

async function exclusiveSignIn<T>(operation: () => Promise<T>): Promise<T> {
  if (mobileConnectInFlight) throw new Error(currentText().t("mobile.auth.error.connectionInProgress"));
  mobileConnectInFlight = true;
  try {
    return await operation();
  } finally {
    mobileConnectInFlight = false;
  }
}

export async function readMobileSession(): Promise<MobileSession | null> {
  void retryMobileSessionRevocations();
  return serializeMobileSessionStorage(() => readStoredSessionAndRevokeInvalid(false));
}

async function readStoredSessionAndRevokeInvalid(requireRevocation: boolean): Promise<MobileSession | null> {
  const stored = await LockedKeychain.getItemAsync(MOBILE_SESSION_KEY);
  if (!stored) return null;
  const storedRevocations = await LockedKeychain.getItemAsync(MOBILE_REVOCATIONS_KEY);
  let credential: MobileCredential | null = null;
  try {
    const value = JSON.parse(stored);
    credential = decodeStoredMobileCredential(value);
    if (!credential.local) return null;
    const storedCredential = credential;
    if (decodePendingRevocations(storedRevocations).some((pending) => sameCredential(pending, storedCredential))) {
      await LockedKeychain.deleteItemAsync(MOBILE_SESSION_KEY);
      return null;
    }
    return decodeStoredMobileSession(value);
  } catch {
    if (credential?.local) {
      try {
        await revokeMobileCredential(credential);
      } catch {
        if (requireRevocation) {
          throw new Error(currentText().t("mobile.auth.error.revokePreviousFailed"));
        }
        return null;
      }
    }
    await LockedKeychain.deleteItemAsync(MOBILE_SESSION_KEY);
    return null;
  }
}

export function validateMobileSession(
  session: MobileSession,
  onValidated?: (validated: MobileSession | null) => void,
): Promise<MobileSession | null> {
  void retryMobileSessionRevocations();
  return serializeMobileProfile(async () => {
    const validated = await refreshMobileProfile(session);
    onValidated?.(validated);
    return validated;
  });
}

async function refreshMobileProfile(session: MobileSession): Promise<MobileSession | null> {
  if (!session.local || !normalizeLocalApiUrl(session.apiUrl)) return null;
  if (session.local) {
    if (!session.localSessionId) throw new Error("The local mobile session is invalid.");
    installLocalMobileRuntime();
    const client = new LocalMobileClient({
      apiUrl: session.apiUrl,
      kind: "session",
      id: session.localSessionId,
      token: session.sessionToken,
    });
    let response: LocalMobileReply;
    try {
      response = await client.request("GET", TEAM_API_ROUTES.me);
    } catch {
      throw new Error(currentText().t("mobile.auth.error.verifyFailed"));
    } finally {
      client.close();
    }
    if (response.status === 401) {
      await deleteMobileSessionIfCurrent(session.sessionToken);
      return null;
    }
    if (response.status >= 400) throw new Error(currentText().t("mobile.auth.error.verifyFailed"));
    return session;
  }
  const { response, body } = await withMobileAuthRequestTimeout(async (signal) => {
    const url = new URL("/v1/mobile-auth/session", session.apiUrl).toString();
    const request = await fetch(url, {
      headers: { ...accountBookmarkHeaders(url), Authorization: `Bearer ${session.sessionToken}` },
      signal,
    });
    rememberAccountBookmark(url, request);
    return { response: request, body: await readResponseBody(request, signal) };
  });
  if (response.status === 401) {
    await deleteMobileSessionIfCurrent(session.sessionToken);
    return null;
  }
  if (!response.ok) {
    throw new Error(apiErrorMessage(body) ?? currentText().t("mobile.auth.error.verifyFailed"));
  }
  const user = decodeUser(body);
  if (user.id !== session.user.id) throw new Error("The account service returned an invalid user.");
  const updated = await saveMobileSessionIfCurrent({ ...session, user });
  return sameUser(updated.user, session.user) ? session : updated;
}

const accountSessionSchema = z.object({
  sessionId: z.string().uuid(),
  name: z.string(),
  kind: z.enum(["desktop", "mobile"]),
  current: z.boolean(),
  connectedAt: z.number().finite(),
  lastActiveAt: z.number().finite(),
  hostedServer: z.boolean().optional(),
});
export type MobileAccountSession = z.infer<typeof accountSessionSchema>;

export async function listMobileAccountSessions(
  session: MobileSession,
  signal?: AbortSignal,
): Promise<MobileAccountSession[]> {
  return withMobileAuthRequestTimeout(async (signal) => {
    const response = await fetch(new URL("/v1/mobile-auth/devices?includeDesktop=true", session.apiUrl).toString(), {
      headers: { Authorization: `Bearer ${session.sessionToken}` },
      signal,
    });
    await checkMobileAuthorization(response, session);
    if (!response.ok) throw new Error(currentText().t("mobile.auth.error.sessionsLoadFailed"));
    return z.object({ sessions: z.array(accountSessionSchema) }).parse(await response.json()).sessions;
  }, signal);
}

export async function revokeMobileAccountSession(session: MobileSession, target: MobileAccountSession): Promise<void> {
  if (target.current) throw new Error(currentText().t("mobile.auth.error.useSignOut"));
  if (target.kind === "desktop") throw new Error(currentText().t("mobile.auth.error.desktopSession"));
  await withMobileAuthRequestTimeout(async (signal) => {
    const response = await fetch(
      new URL(
        `/v1/mobile-auth/devices/${encodeURIComponent(target.sessionId)}?includeDesktop=true`,
        session.apiUrl,
      ).toString(),
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.sessionToken}` },
        signal,
      },
    );
    await checkMobileAuthorization(response, session);
    if (!response.ok) throw new Error(currentText().t("mobile.auth.error.disconnectFailed"));
  });
}

type MobileProfileFieldChange = { name: string } | { avatar: { bytes: Uint8Array; mimeType: AvatarMimeType } | null };
export type MobileProfileChange =
  | MobileProfileFieldChange
  | { analyticsEnabled: boolean; ageMs: number }
  | { followUpPreferences: FollowUpPreferences }
  | { chatColor: AvatarColor | null };

export function updateMobileProfile(
  session: MobileSession,
  change: MobileProfileChange,
  onUpdated?: (updated: MobileSession) => void,
): Promise<MobileSession> {
  return serializeMobileProfile(async () => {
    const updated =
      "analyticsEnabled" in change
        ? await writeMobileAnalytics(session, change.analyticsEnabled, change.ageMs)
        : "followUpPreferences" in change
          ? await writeMobileFollowUpPreferences(session, change.followUpPreferences)
          : "chatColor" in change
            ? await writeMobileChatColor(session, change.chatColor)
            : await writeMobileProfile(session, change);
    onUpdated?.(updated);
    return updated;
  });
}

async function writeMobileAnalytics(session: MobileSession, enabled: boolean, ageMs: number): Promise<MobileSession> {
  const { response, body } = await withMobileAuthRequestTimeout(async (signal) => {
    const request = await fetchMobileAccount(session, "/v1/me/analytics", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled, ageMs }),
      signal,
    });
    return { response: request, body: await readResponseBody(request, signal) };
  });
  await checkMobileAuthorization(response, session);
  if (!response.ok) {
    if (response.status === 429) throw new Error(currentText().t("mobile.auth.error.tooManyChanges"));
    throw new Error(currentText().t("mobile.auth.error.profileSaveFailed"));
  }
  return saveUpdatedUser(session, body);
}

async function writeMobileFollowUpPreferences(
  session: MobileSession,
  preferences: FollowUpPreferences,
): Promise<MobileSession> {
  const { response, body } = await withMobileAuthRequestTimeout(async (signal) => {
    const request = await fetchMobileAccount(session, "/v1/me/follow-ups", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ preferences }),
      signal,
    });
    return { response: request, body: await readResponseBody(request, signal) };
  });
  await checkMobileAuthorization(response, session);
  if (!response.ok)
    throw new Error(
      currentText().t(response.status === 409 ? "error.agent.followUpsStale" : "error.agent.followUpsChange"),
    );
  return saveUpdatedUser(session, body);
}

export async function recordMobileAnalyticsRegion(session: MobileSession): Promise<void> {
  const response = await withMobileAuthRequestTimeout((signal) =>
    fetchMobileAccount(session, "/v1/me/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone }),
      signal,
    }),
  );
  await checkMobileAuthorization(response, session);
  if (!response.ok) throw new Error(currentText().t("mobile.auth.error.profileSaveFailed"));
}

async function writeMobileChatColor(session: MobileSession, chatColor: AvatarColor | null): Promise<MobileSession> {
  const { response, body } = await withMobileAuthRequestTimeout(async (signal) => {
    const request = await fetchMobileAccount(session, "/v1/me/chat-color", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatColor }),
      signal,
    });
    return { response: request, body: await readResponseBody(request, signal) };
  });
  await checkMobileAuthorization(response, session);
  if (!response.ok) {
    if (response.status === 429) throw new Error(currentText().t("mobile.auth.error.tooManyChanges"));
    throw new Error(currentText().t("mobile.auth.error.profileSaveFailed"));
  }
  return saveUpdatedUser(session, body);
}

async function writeMobileProfile(session: MobileSession, change: MobileProfileFieldChange): Promise<MobileSession> {
  if ("name" in change && validateProfileName(change.name).error) {
    throw new Error(currentText().t("mobile.auth.error.nameLength"));
  }
  if ("avatar" in change && change.avatar) {
    if (change.avatar.bytes.byteLength > AVATAR_IMAGE_LIMITS.storedBytes)
      throw new Error(currentText().t("mobile.auth.error.photoTooLarge"));
    if (!isValidAvatarImage(change.avatar.mimeType, change.avatar.bytes)) {
      throw new Error(currentText().t("mobile.auth.error.photoInvalid"));
    }
  }
  const isName = "name" in change;
  const { response, body } = await withMobileAuthRequestTimeout(async (signal) => {
    const request = await fetchMobileAccount(session, isName ? "/v1/me/profile" : "/v1/me/avatar", {
      method: isName ? "PATCH" : change.avatar ? "PUT" : "DELETE",
      headers: {
        ...(isName
          ? { "Content-Type": "application/json" }
          : change.avatar
            ? { "Content-Type": change.avatar.mimeType }
            : {}),
      },
      body: isName
        ? JSON.stringify({ name: validateProfileName(change.name).name })
        : change.avatar
          ? new Uint8Array(change.avatar.bytes).buffer
          : undefined,
      signal,
    });
    return { response: request, body: await readResponseBody(request, signal) };
  });
  await checkMobileAuthorization(response, session);
  if (!response.ok) {
    if (response.status === 429) throw new Error(currentText().t("mobile.auth.error.tooManyChanges"));
    if (response.status === 409) throw new Error(currentText().t("mobile.auth.error.photoConflict"));
    throw new Error(currentText().t("mobile.auth.error.profileSaveFailed"));
  }
  return saveUpdatedUser(session, body);
}

export async function logoutMobileSession(session: MobileSession): Promise<void> {
  forgetMobileAccountAccess(session.sessionToken);
  await serializeMobileSessionStorage(async () => {
    const pending = await readPendingRevocations();
    if (session.local && !pending.some((item) => sameCredential(item, session))) {
      pending.push({
        apiUrl: session.apiUrl,
        sessionToken: session.sessionToken,
        ...(session.local ? { local: true } : {}),
        ...(session.localSessionId ? { localSessionId: session.localSessionId } : {}),
      });
      await LockedKeychain.setItemAsync(MOBILE_REVOCATIONS_KEY, JSON.stringify(pending));
      revocationRetryRequested = true;
    }
    const stored = await LockedKeychain.getItemAsync(MOBILE_SESSION_KEY);
    if (stored && sameCredential(decodeStoredMobileCredential(JSON.parse(stored)), session)) {
      await LockedKeychain.deleteItemAsync(MOBILE_SESSION_KEY);
    }
  });
  void retryMobileSessionRevocations();
}

async function saveUpdatedUser(session: MobileSession, body: DynamicRecord | null): Promise<MobileSession> {
  const user = decodeUser(body);
  if (user.id !== session.user.id) throw new Error("The account service returned an invalid user.");
  return saveMobileSessionIfCurrent({ ...session, user });
}

export function sameCredential(left: MobileCredential, right: MobileCredential): boolean {
  return left.apiUrl === right.apiUrl && left.sessionToken === right.sessionToken;
}

async function readPendingRevocations(): Promise<MobileCredential[]> {
  return decodePendingRevocations(await LockedKeychain.getItemAsync(MOBILE_REVOCATIONS_KEY));
}

function decodePendingRevocations(stored: string | null): MobileCredential[] {
  if (!stored) return [];
  return z.array(z.unknown()).parse(JSON.parse(stored)).map(decodeStoredMobileCredential);
}

let revocationRetry: Promise<void> | null = null;
let revocationRetryRequested = false;

export function retryMobileSessionRevocations(): Promise<void> {
  if (revocationRetry) return revocationRetry;
  revocationRetry = (async () => {
    const attempted: MobileCredential[] = [];
    try {
      do {
        revocationRetryRequested = false;
        const pending = (await serializeMobileSessionStorage(readPendingRevocations)).filter(
          (credential) => credential.local && !attempted.some((item) => sameCredential(item, credential)),
        );
        attempted.push(...pending);
        await Promise.all(
          pending.map(async (credential) => {
            try {
              await revokeMobileCredential(credential);
              await serializeMobileSessionStorage(async () => {
                const remaining = (await readPendingRevocations()).filter((item) => !sameCredential(item, credential));
                if (remaining.length === 0) {
                  await LockedKeychain.deleteItemAsync(MOBILE_REVOCATIONS_KEY);
                } else {
                  await LockedKeychain.setItemAsync(MOBILE_REVOCATIONS_KEY, JSON.stringify(remaining));
                }
              });
            } catch {}
          }),
        );
      } while (revocationRetryRequested);
    } catch {
    } finally {
      revocationRetry = null;
    }
  })();
  return revocationRetry;
}

async function revokeMobileCredential(session: MobileCredential): Promise<void> {
  if (session.local) {
    if (!session.localSessionId) return;
    installLocalMobileRuntime();
    const client = new LocalMobileClient({
      apiUrl: session.apiUrl,
      kind: "session",
      id: session.localSessionId,
      token: session.sessionToken,
    });
    let response: LocalMobileReply;
    try {
      response = await client.request("POST", TEAM_API_ROUTES.auth.logout);
    } finally {
      client.close();
    }
    if (response.status >= 400 && response.status !== 401)
      throw new Error(currentText().t("mobile.auth.error.signOutUnconfirmed"));
    return;
  }
  try {
    await withMobileAuthRequestTimeout(async (signal) => {
      const response = await fetch(new URL("/v1/mobile-auth/session", session.apiUrl).toString(), {
        method: "DELETE",
        headers: { Authorization: `Bearer ${session.sessionToken}` },
        signal,
      });
      if (!response.ok) throw new Error("The account service did not confirm revocation.");
    });
  } catch {
    try {
      const revoked = await withMobileAuthRequestTimeout(async (signal) => {
        const response = await fetch(new URL("/v1/mobile-auth/session", session.apiUrl).toString(), {
          headers: { Authorization: `Bearer ${session.sessionToken}` },
          signal,
        });
        return response.status === 401;
      });
      if (revoked) return;
    } catch {}
    throw new Error(currentText().t("mobile.auth.error.signOutUnconfirmed"));
  }
}

function serialQueue() {
  let tail = Promise.resolve();
  return <T>(operation: () => Promise<T>): Promise<T> => {
    const result = tail.then(operation, operation);
    tail = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  };
}

export async function requestMobileAccount<T>(
  session: MobileSession,
  path: string,
  init: { method?: "GET" | "POST" | "DELETE"; body?: string; headers?: Record<string, string> },
  decode: (value: unknown) => T | null,
  failure: string,
  timeoutMs?: number,
): Promise<T> {
  return withMobileAuthRequestTimeout(
    async (signal) => {
      let response: Response;
      try {
        response = await fetchMobileAccount(session, path, {
          method: init.method ?? "GET",
          headers: {
            ...(init.body === undefined ? {} : { "Content-Type": "application/json" }),
            ...init.headers,
          },
          ...(init.body === undefined ? {} : { body: init.body }),
          signal,
        });
      } catch {
        throw new Error(failure);
      }
      await checkMobileAuthorization(response, session);
      const body = await readResponseBody(response, signal).catch(() => null);
      if (!response.ok) throw new MobileAccountRequestError(apiErrorMessage(body) ?? failure, response.status);
      const value = decode(body);
      if (value === null) throw new Error(failure);
      return value;
    },
    undefined,
    timeoutMs,
  );
}

async function checkMobileAuthorization(response: Response, session: MobileSession): Promise<void> {
  if (response.status !== 401) return;
  forgetMobileAccountAccess(session.sessionToken);
  await deleteMobileSessionIfCurrent(session.sessionToken);
  throw new MobileSessionExpiredError();
}

async function withMobileAuthRequestTimeout<T>(
  operation: (signal: AbortSignal) => Promise<T>,
  signal?: AbortSignal,
  timeoutMs = MOBILE_AUTH_REQUEST_TIMEOUT_MS,
): Promise<T> {
  const controller = new AbortController();
  const abort = () => controller.abort();
  signal?.addEventListener("abort", abort, { once: true });
  if (signal?.aborted) controller.abort();
  const timeout = setTimeout(abort, timeoutMs);
  try {
    return await operation(controller.signal);
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
  }
}

async function readResponseBody(response: Response, signal: AbortSignal): Promise<DynamicRecord | null> {
  try {
    const body = await response.json();
    return isDynamicRecord(body) ? body : null;
  } catch (error) {
    if (signal.aborted) throw error;
    return null;
  }
}

async function saveMobileSession(session: MobileSession): Promise<void> {
  await serializeMobileSessionStorage(() => LockedKeychain.setItemAsync(MOBILE_SESSION_KEY, JSON.stringify(session)));
}

async function saveMobileSessionIfCurrent(session: MobileSession): Promise<MobileSession> {
  return serializeMobileSessionStorage(async () => {
    const stored = await LockedKeychain.getItemAsync(MOBILE_SESSION_KEY);
    if (!stored) return session;
    let saved: MobileSession;
    try {
      saved = decodeStoredMobileSession(JSON.parse(stored));
    } catch {
      return session;
    }
    if (saved.sessionToken !== session.sessionToken) return session;
    const updated = { ...session, user: withNewestFollowUpPreferences(session.user, saved.user) };
    await LockedKeychain.setItemAsync(MOBILE_SESSION_KEY, JSON.stringify(updated));
    return updated;
  });
}

function withNewestFollowUpPreferences(user: CentralAuthUser, saved: CentralAuthUser): CentralAuthUser {
  const known = saved.followUpPreferences;
  if (!known || user.id !== saved.id || (user.followUpPreferences?.revision ?? 0) >= known.revision) return user;
  return { ...user, followUpPreferences: known };
}

async function deleteMobileSessionIfCurrent(sessionToken: string): Promise<void> {
  await serializeMobileSessionStorage(async () => {
    const stored = await LockedKeychain.getItemAsync(MOBILE_SESSION_KEY);
    if (!stored) return;
    try {
      if (decodeStoredMobileCredential(JSON.parse(stored)).sessionToken !== sessionToken) return;
    } catch {}
    await LockedKeychain.deleteItemAsync(MOBILE_SESSION_KEY);
  });
}

function decodeMobileSession(value: unknown, apiUrl: string, signIn: AccountSignIn | null): MobileSession {
  if (!isDynamicRecord(value) || !isString(value.sessionToken) || value.sessionToken.length > 512) {
    throw new Error("The account service returned an invalid mobile session.");
  }
  const user = decodeUser(value.user);
  if (signIn) {
    if (value.host !== undefined) throw new Error("The mobile session host is invalid.");
    return { apiUrl, sessionToken: value.sessionToken, user, signIn };
  }
  if (!isMobileConnectHostBinding(value.host)) throw new Error("The mobile session host is invalid.");
  return { apiUrl, sessionToken: value.sessionToken, user, host: value.host };
}

function decodeStoredMobileSession(value: unknown): MobileSession {
  const credential = decodeStoredMobileCredential(value);
  if (isDynamicRecord(value) && value.local === true) {
    if (!isMobileConnectHostBinding(value.host)) throw new Error("Invalid local mobile host.");
    if (!isString(value.localSessionId) || !isString(value.localHostName) || !isString(value.localHostPublicKey))
      throw new Error("Invalid local mobile server.");
    return {
      ...decodeMobileSession(value, credential.apiUrl, null),
      local: true,
      localSessionId: value.localSessionId,
      localHostName: value.localHostName,
      localHostPublicKey: value.localHostPublicKey,
    };
  }
  const signIn =
    isDynamicRecord(value) && (value.signIn === "email" || value.signIn === "company") ? value.signIn : null;
  return decodeMobileSession(value, credential.apiUrl, signIn);
}

function decodeStoredMobileCredential(value: unknown): MobileCredential {
  if (
    !isDynamicRecord(value) ||
    !isString(value.apiUrl) ||
    !isString(value.sessionToken) ||
    !value.sessionToken ||
    value.sessionToken.length > 512
  )
    throw new Error("Invalid stored mobile credential.");
  const apiUrl = value.local === true ? normalizeLocalApiUrl(value.apiUrl) : normalizeAccountApiUrl(value.apiUrl);
  if (!apiUrl) throw new Error("Invalid stored account API.");
  return {
    apiUrl,
    sessionToken: value.sessionToken,
    ...(value.local === true
      ? { local: true, localSessionId: isString(value.localSessionId) ? value.localSessionId : undefined }
      : {}),
  };
}

function normalizeLocalApiUrl(value: string): string | null {
  const test = parseLocalMobileConnectUrl(
    `boco://mobile-connect?api=${encodeURIComponent(value)}&pairing=00000000-0000-0000-0000-000000000000&token=${"x".repeat(43)}&host=local&fingerprint=${"x".repeat(43)}`,
  );
  return test?.apiUrl ?? null;
}

function normalizeAccountApiUrl(value: string): string | null {
  return (
    parseMobileConnectUrl(`boco://mobile-connect?api=${encodeURIComponent(value)}&ticket=${"x".repeat(32)}`)?.apiUrl ??
    null
  );
}

function decodeUser(value: unknown): CentralAuthUser {
  if (!isDynamicRecord(value) || !isString(value.id) || !isString(value.email)) {
    throw new Error("The account service returned an invalid user.");
  }
  if (value.name !== null && !isString(value.name)) throw new Error("The account service returned an invalid user.");
  if (value.avatarUrl !== null && !isString(value.avatarUrl)) {
    throw new Error("The account service returned an invalid user.");
  }
  const analyticsEnabled = value.analyticsEnabled ?? null;
  if (analyticsEnabled !== null && !isBoolean(analyticsEnabled)) {
    throw new Error("The account service returned an invalid user.");
  }
  const chatColor = isAvatarColor(value.chatColor) ? value.chatColor : null;
  return {
    id: value.id,
    email: value.email,
    name: value.name,
    avatarUrl: value.avatarUrl,
    analyticsEnabled,
    ...decodeFollowUpPreferences(value.followUpPreferences),
    chatColor,
  };
}

function sameUser(left: CentralAuthUser, right: CentralAuthUser): boolean {
  return (
    left.id === right.id &&
    left.email === right.email &&
    left.name === right.name &&
    left.avatarUrl === right.avatarUrl &&
    (left.analyticsEnabled ?? null) === (right.analyticsEnabled ?? null) &&
    (left.chatColor ?? null) === (right.chatColor ?? null) &&
    left.followUpPreferences?.revision === right.followUpPreferences?.revision
  );
}

function apiErrorMessage(value: unknown): string | null {
  if (!isDynamicRecord(value) || !isDynamicRecord(value.error) || !isString(value.error.message)) return null;
  return value.error.message.length <= 240 ? value.error.message : null;
}
