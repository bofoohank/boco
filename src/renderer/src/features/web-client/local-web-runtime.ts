import { isDynamicRecord } from "@openbot/contracts/runtime-values";
import { TEAM_API_ROUTES } from "@openbot/contracts/team-api-routes";
import { TEAM_BROWSER_VIEW_CAPABILITY } from "@openbot/contracts/team-protocol/browser-view-v1";
import { decodeSyncServerMessage } from "@openbot/contracts/team-protocol/sync-v1";
import { decodeTeamProtocolV8BaseCurrentEvent } from "@openbot/contracts/team-protocol/v8-base-adapter";
import { decodeTeamProtocolV2Json } from "@openbot/contracts/team-protocol/webrtc-framing";
import { sourceText } from "@openbot/i18n";
import { verifyEd25519Base64Url } from "@openbot/team-client/ed25519";
import type { LocalMobileClient, LocalMobileReply } from "@openbot/team-client/local-mobile-client";
import {
  RemoteTeamDirectoryClient,
  type RemoteTeamHost,
  type RemoteTeamInvite,
  type RemoteTeamMember,
} from "@openbot/team-client/remote-directory";
import type { createRemoteTeamPeer } from "@openbot/team-client/remote-peer";
import { Effect } from "effect";
import type { WebRuntimeFactory } from "./web-client-context";
import { createWebWorkspaceRuntime } from "./web-runtime";

export function createLocalWebRuntime(client: LocalMobileClient, host: RemoteTeamHost): WebRuntimeFactory {
  return (accountId, events, accountFetch) => {
    const read = async (path: string): Promise<LocalMobileReply> => {
      const reply = await client.request("GET", path);
      if (reply.status >= 400) throw new Error(sourceText("error.remote.invalidData"));
      return reply;
    };
    const mutate = async (method: string, path: string, body?: unknown): Promise<LocalMobileReply> => {
      const reply = await client.request(method, path, body);
      if (reply.status >= 400) throw new Error(sourceText("error.remote.invalidData"));
      return reply;
    };
    const directory = Object.assign(
      new RemoteTeamDirectoryClient({
        apiUrl: window.location.origin,
        authentication: { kind: "browser" },
        fetch: accountFetch,
        verifyHostKeySignature: verifyEd25519Base64Url,
      }),
      {
        listHosts: () => Effect.succeed([host]),
        listMembers: () =>
          Effect.tryPromise({
            try: async (): Promise<RemoteTeamMember[]> => {
              const value = (await read(TEAM_API_ROUTES.team.members)).body;
              if (!Array.isArray(value)) throw new Error();
              return value.map((member) => {
                if (
                  !isDynamicRecord(member) ||
                  typeof member.id !== "string" ||
                  (member.role !== "owner" && member.role !== "admin" && member.role !== "member")
                )
                  throw new Error();
                return {
                  membershipId: member.id,
                  email: typeof member.email === "string" ? member.email : "",
                  name: typeof member.name === "string" ? member.name : null,
                  role: member.role,
                  status: member.disabled === true ? "revoked" : "active",
                  avatarUrl: typeof member.avatarUrl === "string" ? member.avatarUrl : null,
                  createdAt: typeof member.createdAt === "string" ? Date.parse(member.createdAt) : 0,
                };
              });
            },
            catch: () => new Error(sourceText("error.remote.invalidData")),
          }),
        listInvites: () =>
          Effect.tryPromise({
            try: async (): Promise<RemoteTeamInvite[]> => {
              const value = (await read(TEAM_API_ROUTES.team.invites)).body;
              if (!Array.isArray(value)) throw new Error();
              return value.map((invite) => {
                if (
                  !isDynamicRecord(invite) ||
                  typeof invite.id !== "string" ||
                  (invite.role !== "admin" && invite.role !== "member") ||
                  typeof invite.expiresAt !== "string"
                )
                  throw new Error();
                return {
                  inviteId: invite.id,
                  email: typeof invite.email === "string" ? invite.email : null,
                  role: invite.role,
                  expiresAt: Date.parse(invite.expiresAt),
                  usedAt: typeof invite.usedAt === "string" ? Date.parse(invite.usedAt) : null,
                  revokedAt: null,
                  permanent: invite.permanent === true,
                  useCount: typeof invite.useCount === "number" ? invite.useCount : 0,
                };
              });
            },
            catch: () => new Error(sourceText("error.remote.invalidData")),
          }),
        createInvite: (
          _host: RemoteTeamHost,
          input: { role: "admin" | "member"; email?: string; permanent?: boolean },
        ) =>
          Effect.tryPromise({
            try: async () => {
              const value = (await mutate("POST", TEAM_API_ROUTES.team.invites, input)).body;
              if (
                !isDynamicRecord(value) ||
                typeof value.id !== "string" ||
                typeof value.inviteUrl !== "string" ||
                typeof value.expiresAt !== "string"
              )
                throw new Error();
              return { inviteId: value.id, inviteUrl: value.inviteUrl, expiresAt: Date.parse(value.expiresAt) };
            },
            catch: () => new Error(sourceText("error.remote.invalidData")),
          }),
        updateMember: (_hostId: string, memberId: string, role: "admin" | "member", enable: boolean) =>
          Effect.tryPromise({
            try: async () => mutate("PATCH", TEAM_API_ROUTES.team.member(memberId), { role, disabled: !enable }),
            catch: () => new Error(sourceText("error.remote.invalidData")),
          }),
        leaveHost: (_hostId: string, memberId: string) =>
          Effect.tryPromise({
            try: async () => mutate("DELETE", TEAM_API_ROUTES.team.member(memberId)),
            catch: () => new Error(sourceText("error.remote.invalidData")),
          }),
        revokeInvite: (inviteId: string) =>
          Effect.tryPromise({
            try: async () => mutate("DELETE", TEAM_API_ROUTES.team.invite(inviteId)),
            catch: () => new Error(sourceText("error.remote.invalidData")),
          }),
        incomingOwnerTransfers: () => Effect.succeed([]),
        listedOwnerTransfersKey: () => null,
        endSession: () => Effect.void,
      },
    );
    const createPeer: typeof createRemoteTeamPeer = (actions) => {
      let connectedHostId: string | null = null;
      client.onEvent((value) => {
        if (!connectedHostId) return;
        const sync = decodeSyncServerMessage(value);
        if (sync) {
          void actions.current.onSyncEvent?.(connectedHostId, sync);
          return;
        }
        const decoded = decodeTeamProtocolV8BaseCurrentEvent(value);
        if (decoded.kind === "known") void actions.current.onTeamEvent(connectedHostId, decoded.event);
      });
      client.onLost(() => {
        if (connectedHostId)
          void actions.current.onConnectionUpdate({ hostId: connectedHostId, state: "offline", message: null });
      });
      return {
        async execute(command: Parameters<ReturnType<typeof createRemoteTeamPeer>["execute"]>[0]) {
          if (command.type === "connect") {
            await client.connect();
            connectedHostId = command.hostId;
            await actions.current.onConnectionUpdate({ hostId: command.hostId, state: "online", message: null });
            return { commandId: command.id, ok: true };
          }
          if (command.type === "disconnect") {
            connectedHostId = null;
            return { commandId: command.id, ok: true };
          }
          const reply = command.upload
            ? await client.upload(command.path, command.upload, (sent, total) => {
                void actions.current.onUploadProgress?.({ commandId: command.id, sent, total });
              })
            : command.largeDownload
              ? await client.download(command.path, (received, total) => {
                  void actions.current.onDownloadProgress?.({ commandId: command.id, received, total });
                })
              : await client.request(command.method, command.path, command.body);
          return { commandId: command.id, ok: true, status: reply.status, body: decodeTeamProtocolV2Json(reply.body) };
        },
        sendSync: (message: unknown) => client.sendEvent(message),
        sendHostStreamData: async () => undefined,
        cancelUpload: async () => client.cancelUpload(),
        setTyping: (agentId: string | null, typing: boolean) => {
          void client.setTyping(agentId, typing).catch(() => undefined);
        },
        setWorkflowSpot: (input: unknown) => {
          void client.sendEvent(input).catch(() => undefined);
        },
        setWaitForHost: () => undefined,
        setActive: () => undefined,
        networkRestored: () => undefined,
        eventsFailed: () => undefined,
        networkMoved: () => undefined,
        networkChanged: () => undefined,
        dispose: async () => undefined,
      };
    };
    return createWebWorkspaceRuntime(accountId, events, accountFetch, {
      createPeer,
      acquireHostLock: async () => () => undefined,
      directory,
      hiddenCapabilities: [TEAM_BROWSER_VIEW_CAPABILITY],
    });
  };
}
