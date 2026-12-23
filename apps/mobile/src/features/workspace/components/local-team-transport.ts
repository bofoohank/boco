import { optionalTeamEvent, optionalTeamEventToCurrent } from "@openbot/contracts/team-protocol/optional-events";
import { decodeSyncServerMessage } from "@openbot/contracts/team-protocol/sync-v1";
import { decodeTeamProtocolV1CurrentEvent } from "@openbot/contracts/team-protocol/v1-adapter";
import { LocalMobileClient } from "@openbot/team-client/local-mobile-client";
import type { RemoteTeamEvent } from "@openbot/team-client/remote-peer";
import type { MobileSession } from "@/features/auth/api/mobile-auth";
import { installLocalMobileRuntime } from "@/features/auth/api/mobile-auth";
import type { RemoteTeamTransportRef } from "./remote-team-transport";

export function createLocalTeamTransport(
  session: MobileSession,
  onTeamEvent: (event: RemoteTeamEvent) => void,
  onSyncEvent: (event: unknown) => void,
  onDisconnected: () => void,
): { client: RemoteTeamTransportRef; close: () => void } {
  if (!session.localSessionId) throw new Error("The local mobile session is invalid.");
  installLocalMobileRuntime();
  const connection = new LocalMobileClient({
    apiUrl: session.apiUrl,
    kind: "session",
    id: session.localSessionId,
    token: session.sessionToken,
  });
  connection.onEvent((value) => {
    const sync = decodeSyncServerMessage(value);
    if (sync) return onSyncEvent(sync);
    const optional = optionalTeamEvent(value);
    if (optional) return onTeamEvent(optionalTeamEventToCurrent(optional));
    const decoded = decodeTeamProtocolV1CurrentEvent(value);
    if (decoded.kind === "known") onTeamEvent(decoded.event);
  });
  connection.onLost(onDisconnected);
  const raw = async (method: string, path: string, body?: unknown) => connection.request(method, path, body);
  const client: RemoteTeamTransportRef = {
    async connect(hostId, publicKey) {
      if (hostId !== session.host?.hostId || publicKey !== session.localHostPublicKey)
        throw new Error("The local server identity changed.");
      await connection.connect();
      return { kept: false };
    },
    async disconnect() {
      connection.close();
    },
    networkChanged() {
      connection.close();
      onDisconnected();
    },
    newPage() {
      connection.close();
    },
    async request(method, path, decode, body, upload) {
      if (upload) throw new Error("Mobile Connect does not support this file transfer.");
      const reply = await raw(method, path, body);
      if (reply.status >= 400) throw new Error(replyError(reply.body));
      return decode(reply.body);
    },
    openBrowserView() {
      return null;
    },
    fetchRaw(method, path, body, upload) {
      if (upload) return Promise.reject(new Error("Mobile Connect does not support this file transfer."));
      return raw(method, path, body);
    },
    openRemoteDesktopStream() {
      return null;
    },
    sendSync(message) {
      void connection.sendEvent(message).catch(() => undefined);
    },
  };
  return { client, close: () => connection.close() };
}

function replyError(body: unknown): string {
  return body && typeof body === "object" && "error" in body && typeof body.error === "string"
    ? body.error
    : "The local server refused the request.";
}
