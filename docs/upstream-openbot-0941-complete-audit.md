# OpenBot 0.94.1 complete note inventory

This table accounts for every note in the [OpenBot 0.94.1 changelog](https://openbot.run/changelog#v0-94-1): 2 Changed, 2 Removed, and 143 Fixed. The Fixed IDs match `.boco-build/upstream-0941-fix-index.txt`. The source boundary is `6d70e888edf0856c87deb914bf1db5b4f2a4406f`, the commit that prepares 0.94.1; no published 0.94.1 Git tag was found. Seven note source commits precede the `v0.94.0` Git boundary and were checked separately. The note text matched its source changelog fragment exactly for all 147 entries.

**Already present** means the source behavior was verified in BO&CO before this branch. **Ported here** means this worktree contains the adapted change, but `dev` does not yet contain it. **Open** means no import of the note is recorded; the source patch state is only a review signal, and equivalent BO&CO behavior or product applicability still needs a focused review. **Deferred** means the hosted-server change is outside this local desktop batch. **Not applicable** means the OpenBot account feature is disabled in BO&CO. No Open row is a claim that every detail of the behavior has been tested.

| Item | BO&CO status | Source commit | Patch signal | First source path |
| --- | --- | --- | --- | --- |
| Changed 1 | Already present | `bd8640977043` | Present patch | `src/backend/agent/profile-tools.ts` |
| Changed 2 | Ported here | `cdd2b6a68be2` | Different source | `src/backend/agent-service.ts` |
| Removed 1 | Ported here | `cad9d9f719dd` | Different source | `apps/auth-api/src/lib/plugin-catalog.generated.ts` |
| Removed 2 | Ported here | `b92e9de2f2e0` | Different source | `apps/auth-api/src/lib/plugin-catalog.generated.ts` |
| Fixed 1 | Already present | `cdf6e8fe7845` | Present patch | `packages/ui/src/features/wrapped/wrapped.css` |
| Fixed 2 | Already present | `819373d1c8b9` | Present patch | `src/backend/acp-client.ts` |
| Fixed 3 | Already present | `e86cf2920fd6` | Present patch | `src/backend/opencode-agent-defaults.ts` |
| Fixed 4 | Already present | `815f1445ccda` | Present behavior | `src/backend/channel-memory-store.ts` |
| Fixed 5 | Already present | `c3542a729b0a` | Present patch | `apps/browser-extension/src/x-content.ts` |
| Fixed 6 | Already present | `e567aa0925f9` | Present patch | `src/backend/agent-tasks/agent-tasks.ts` |
| Fixed 7 | Ported here | `a1408f31d1ef` | Patch applies | `src/backend/agent/account-usage.ts` |
| Fixed 8 | Ported here | `7f933275b92c` | Patch applies | `src/main/voice-transcription-host.ts` |
| Fixed 9 | Ported here | `bcf6115bb160` | Patch applies | `src/main/client-computer-use.ts` |
| Fixed 10 | Ported here | `834b257b820c` | Patch applies | `packages/contracts/src/ipc-browser-dock.ts` |
| Fixed 11 | Ported here | `ffd58d52801c` | Patch applies | `src/backend/channel-service.ts` |
| Fixed 12 | Ported here | `a85e454af1e9` | Different source | `src/backend/acp-client.ts` |
| Fixed 13 | Ported here | `787e1b0df04f` | Different source | `src/backend/agent/openbot-personality.ts` |
| Fixed 14 | Ported here | `d8830b4470d5` | Patch applies | `packages/ui/src/features/conversation/RoutineWebhookEndpoint.tsx` |
| Fixed 15 | Ported here | `030e6c1198d8` | Present patch | `src/main/renderer-forwarders.ts` |
| Fixed 16 | Ported here | `170d62ff0dd8` | Patch applied; node typecheck passed; Linux E2E skipped on macOS | `src/main/cua-driver-action-tap.ts`, `src/main/cua-driver-runtime.ts`, `scripts/computer-use-wayland-input-restart-e2e.ts` |
| Fixed 17 | Ported here | `949aa85d931a` | Different source | `src/backend/agent/usage-limit-gate.ts` |
| Fixed 18 | Ported here | `d6b037392b1a` | Different source | `src/backend/agent-tasks/agent-tasks.ts` |
| Fixed 19 | Ported here | `f660ecc83e40` | Different source | `src/backend/agent/data-tools.ts` |
| Fixed 20 | Ported here | `bf8ede325871` | Adapted protected-page recovery wait and stopped-turn handling; node type check, lint and existing takeover E2E passed; recovery timing check pending | `src/backend/agent/attention-registry.ts` |
| Fixed 21 | Ported here | `578316be7c96` | Different source | `src/backend/acp-client.ts` |
| Fixed 22 | Ported here | `9a5c43553797` | Different source | `src/backend/agent/routine-check-script.ts` |
| Fixed 23 | Ported here | `0c34770f344c` | Patch applies | `src/backend/agent/thread-lifecycle.ts` |
| Fixed 24 | Ported here | `7d4cd5c73c1a` | Patch applies | `src/backend/agent/provider-diagnostics.ts` |
| Fixed 25 | Ported here | `726c6e0f7fa2` | Adapted; node and renderer typechecks passed; manual download check pending | `src/main/ipc/attachment-handlers.ts`, `src/renderer/src/features/conversation/attachment-downloads.ts` |
| Fixed 26 | Ported here | `94428ef9fa3b` | Different source | `src/backend/agent/attention-registry.ts` |
| Fixed 27 | Ported here | `c8f71b1a442e` | Different source | `src/backend/acp-client.ts` |
| Fixed 28 | Ported here | `30504f730623` | Present patch | `src/backend/agent/agent-removal.ts` |
| Fixed 29 | Ported here | `6f3670f72a0f` | Patch applies | `src/backend/agent-service.ts` |
| Fixed 30 | Ported here | `853011196190` | Different source | `src/backend/agent/finish-check.ts` |
| Fixed 31 | Ported here | `99608345eb9b` | Different source | `packages/ui/src/components/ProviderModelPicker.tsx` |
| Fixed 32 | Ported here | `b395dd2e7240` | Patch applied; renderer typecheck and mobile chart generation passed; visual check pending | `packages/charts/src/SankeyChart.tsx`, `packages/ui/src/features/dashboard/dashboard-chart-height.ts`, `apps/mobile/src/shared/components/chart-view-document.generated.ts` |
| Fixed 33 | Ported here | `981c8983af06` | Patch applied; node typecheck passed; Linux E2E skipped on macOS | `src/backend/provider-process-group.ts`, `scripts/provider-parent-death-e2e.ts` |
| Fixed 34 | Ported here | `b6ae3951ca72` | Different source | `src/main/application-services.ts` |
| Fixed 35 | Ported here | `5a098b60a399` | Different source | `src/backend/acp-client.ts` |
| Fixed 36 | Ported here | `4f4fac29144d` | Patch applies | `packages/ui/src/features/credits/BuyCreditsPage.tsx` |
| Fixed 37 | Ported here | `8a07b31661ab` | Patch applies | `apps/mobile/src/features/agents/components/agent-access-fields.tsx` |
| Fixed 38 | Ported here | `60de79ccb5d7` | Different source | `packages/ui/src/features/agent-dock/AgentDockChat.tsx` |
| Fixed 39 | Ported here | `9474ee371bf7` | Present patch | `src/backend/agent-data/agent-database-version.test.ts` |
| Fixed 40 | Ported here | `95002f018077` | Present patch | `src/backend/agent/turn-context.ts` |
| Fixed 41 | Ported here | `8f26f3bd2654` | Patch applies | `src/backend/acp-flavor-opencode.ts` |
| Fixed 42 | Ported here | `34b132778954` | Different source | `packages/ui/src/features/conversation/DirectConversation.tsx` |
| Fixed 43 | Ported here | `4ec39dcceddd` | Patch applies | `src/backend/acp-flavor-opencode.ts` |
| Fixed 44 | Ported here | `9ffc05accab5` | Adapted and focused E2E passed | `src/backend/agent/turn-lifecycle.ts`, `scripts/antigravity-refused-history-e2e.ts` |
| Fixed 45 | Ported here | `4b183e08deaf` | Patch applies | `src/backend/agent-service.ts` |
| Fixed 46 | Ported here | `139579b55f68` | Different source | `src/backend/acp-client.ts` |
| Fixed 47 | Ported here | `e58b9e5688f0` | Patch applies | `src/backend/agent/provider-runtime.ts` |
| Fixed 48 | Ported here | `599aa0fe84a6` | Adapted owner card release; browser takeover test passed; messaging test stops at an older tool assertion | `src/backend/agent-service.ts` |
| Fixed 49 | Ported here | `599aa0fe84a6` | Adapted feedback retry; browser takeover test passed; messaging test stops at an older tool assertion | `src/backend/agent-service.ts` |
| Fixed 50 | Ported here | `599aa0fe84a6` | Adapted queued Claude steer; focused late-steer test passed | `src/backend/agent-service.ts` |
| Fixed 51 | Ported here | `7dbf858b7a3e` | Source patch applied; node type check and lint passed; provider refusal needs an agent check | `src/backend/acp-client.ts` |
| Fixed 52 | Ported here | `5b13263e4f81` | Different source | `packages/ui/src/features/account/app-loading-screen.css` |
| Fixed 53 | Ported here | `5b13263e4f81` | Different source | `packages/ui/src/features/account/app-loading-screen.css` |
| Fixed 54 | Not applicable | `ac0e00b70729` | BO&CO sets desktop feedback to null and has no OpenBot account session; see `docs/boco-migration.md` | `src/main/application-services.ts` |
| Fixed 55 | Ported here | `61d921cf8e32` | Different source | `src/backend/agent/attention-registry.ts` |
| Fixed 56 | Ported here | `e2eeeaa950c8` | Adapted local and live browser focus; node and renderer type checks passed; visual check pending | `packages/contracts/src/ipc-browser.ts` |
| Fixed 57 | Ported here | `d9c97f8dcff3` | Different source | `src/backend/agent/attention-registry.ts` |
| Fixed 58 | Ported here | `3da438b7a255` | Different source | `src/main/remote-server-event-refresh.ts` |
| Fixed 59 | Ported here | `da863968b643` | Patch applies | `src/main/dynamic-island-window.ts` |
| Fixed 60 | Ported here | `14845c7eac88` | Adapted desktop and mobile choices; consent-language E2E, node and renderer type checks, and lint passed; mobile visual check pending | `apps/mobile/src/features/chat/components/chat-question-prompt.tsx` |
| Fixed 61 | Ported here | `d182898ee856` | Patch applies | `src/backend/acp-client.ts` |
| Fixed 62 | Ported here | `d182898ee856` | Patch applies | `src/backend/acp-client.ts` |
| Fixed 63 | Ported here | `b0f4655b50dc` | Patch applies | `apps/mobile/src/features/servers/screens/server-provider-screen.tsx` |
| Fixed 64 | Ported here | `e805f6c99e92` | Adapted skipped Bitwarden login reasons; node type check, lint and existing 44-step takeover E2E passed; skipped-reason cases pending | `src/backend/agent/attention-registry.ts` |
| Fixed 65 | Ported here | `d27a7494007b` | Patch applies | `src/backend/agent/model-tools.ts` |
| Fixed 66 | Ported here | `ce15cb3400cd` | Adapted; focused E2E and node typecheck passed | `src/backend/agent/developer-instructions.ts`, `src/backend/agent/thread-lifecycle.ts` |
| Fixed 67 | Ported here | `5e9a945d6831` | Patch applies | `src/main/devin-desktop-environment.ts` |
| Fixed 68 | Ported here | `e815b1cfe63e` | Adapted; focused E2E and node typecheck passed | `src/main/provider-runtime-manager.ts`, `scripts/provider-runtime-damaged-e2e.ts` |
| Fixed 69 | Ported here | `84760615e139` | Patch applies | `src/backend/acp-client.ts` |
| Fixed 70 | Ported here | `537aa8e9d431` | Source patch applied; report-files E2E, node type check, and lint passed | `src/backend/agent-tasks/agent-tasks.ts` |
| Fixed 71 | Ported here | `33245642f892` | Adapted desktop and web progress UI; renderer type check and lint passed; visual check pending | `packages/ui/src/features/conversation/ConversationPrompts.tsx` |
| Fixed 72 | Ported here | `2b14074069e4` | Patch applies | `src/backend/agent/mcp-tools.ts` |
| Fixed 73 | Ported here | `5674b7f23db8` | Different source | `src/backend/agent/attention-registry.ts` |
| Fixed 74 | Ported here | `5674b7f23db8` | Different source | `src/backend/agent/attention-registry.ts` |
| Fixed 75 | Ported here | `4f69b79e27a2` | Other files | `packages/i18n/src/messages/en/error/provider.ts` |
| Fixed 76 | Ported here | `fe9816a6e5e6` | Different source | `packages/ui/src/features/browser/BrowserAddressRow.tsx` |
| Fixed 77 | Ported here | `cafdc6b34702` | Patch applies | `src/backend/agent/openbot-tool-router.ts` |
| Fixed 78 | Ported here | `fe64402efc9b` | Different source | `packages/ui/src/features/conversation/ComposerAttachmentRow.tsx` |
| Fixed 79 | Ported here | `402016fe1cc8` | Patch applies | `src/backend/acp-flavor.ts` |
| Fixed 80 | Ported here | `9d5046605ad5` | Driver pin updated; Windows runtime check pending | `native-runtime.lock.json`, `docs/architecture/computer-use.md` |
| Fixed 81 | Ported here | `b8288c17ad5d` | Download progress added for desktop and web joined-server export; node and renderer type checks and lint passed; UI and Team API checks pending | `packages/contracts/src/ipc-endpoints.ts` |
| Fixed 82 | Ported here | `b8288c17ad5d` | Workspace-only file-size label corrected on desktop and mobile; node and renderer type checks and lint passed; mobile visual check pending | `packages/contracts/src/ipc-endpoints.ts` |
| Fixed 83 | Ported here | `4f1ddd80119b` | Different source | `src/backend/mcp-oauth-provider.ts` |
| Fixed 84 | Ported here | `adda2dc44442` | Patch applies | `src/backend/acp-client.ts` |
| Fixed 85 | Ported here | `f7daf2b83869` | Present patch | `src/backend/agent/turn-lifecycle.ts` |
| Fixed 86 | Ported here | `4d6304019fc1` | Patch applies | `remote/api/src/app.ts` |
| Fixed 87 | Ported here | `ed0ff0089528` | Patch applies | `src/main/application-services.ts` |
| Fixed 88 | Ported here | `90afac5f3310` | Present patch | `src/backend/agent/conversation-runtime.ts` |
| Fixed 89 | Ported here | `12b9d317e45d` | Patch applies | `src/backend/agent/provider-runtime.ts` |
| Fixed 90 | Ported here | `a45153278a47` | Different source | `src/backend/agent/developer-instructions.ts` |
| Fixed 91 | Ported here | `3848473023b9` | Adapted and focused E2E passed | `src/backend/agent-service.ts`, `src/backend/agent/boot-recovery.ts`, `src/backend/agent/routine-scheduler.ts`, `scripts/routine-restart-retry-e2e.ts` |
| Fixed 92 | Ported here | `d2fbc5e668ec` | Adapted; 11 focused scenarios and node typecheck passed | `src/main/skill-marketplace-service.ts`, `scripts/skill-disable-local-changes-e2e.ts` |
| Fixed 93 | Ported here | `8aef964d3428` | Added optional account-usage capability across host and joined clients; contracts and node type checks, lint and focused codec check passed; Team API E2E pending | `packages/contracts/package.json` |
| Fixed 94 | Ported here | `de729de52643` | Present patch | `src/backend/agent-service.ts` |
| Fixed 95 | Ported here | `17e149cf938f` | Adapted; node typecheck passed; agent behavior pending | `src/backend/agent/developer-instructions.ts` |
| Fixed 96 | Ported here | `17e149cf938f` | Adapted; node typecheck passed; agent behavior pending | `src/backend/agent/finish-check.ts` |
| Fixed 97 | Ported here | `3309a2463a61` | Patch applies | `src/renderer/src/styles/window-glass.css` |
| Fixed 98 | Ported here | `a6f844d880f5` | Patch applies | `src/backend/mcp-oauth-proxy.ts` |
| Fixed 99 | Ported here | `3fb671cfa990` | Source UI patch applied; renderer type check and changed-file lint passed; mobile visual check pending | `apps/mobile/src/features/agents/components/agent-record-editor.tsx` |
| Fixed 100 | Ported here | `31eeb3dff672` | Patch applies | `packages/ui/src/features/conversation/styles/agent-settings.css` |
| Fixed 101 | Ported here | `c32d320c78cd` | Present patch | `src/backend/agent/routine-scheduler.ts` |
| Fixed 102 | Ported here | `7f69fc4ac5d5` | Different source | `src/backend/agent/finish-check.ts` |
| Fixed 103 | Ported here | `2dfe01f71393` | Present patch | `src/backend/mcp-probe.ts` |
| Fixed 104 | Ported here | `89a6d7ea84b8` | Patch applies | `src/backend/cli.ts` |
| Fixed 105 | Ported here | `ef2dc361805a` | Different source | `src/main/application-services.ts` |
| Fixed 106 | Ported here | `f513e8b05596` | Different source | `src/backend/agent/tool-catalog.ts` |
| Fixed 107 | Ported here | `e3f40a130811` | Adapted; node typecheck passed; WhatsApp E2E stopped on an older BO&CO text assertion | `src/backend/messaging/whatsapp/whatsapp-events.ts`, `scripts/messaging-whatsapp-e2e.ts` |
| Fixed 108 | Ported here | `5c5a3f7ca867` | Different source | `packages/ui/src/features/conversation/styles/ui-blocks.css` |
| Fixed 109 | Ported here | `e3e7d62ce15b` | Different source | `src/backend/acp-client.ts` |
| Fixed 110 | Ported here | `56f5b13d8e79` | Focused fake-driver check passed (7 refusals); live Chrome or Edge setup needs a manual check | `src/main/cua-driver-browser-setup.ts` |
| Fixed 111 | Ported here | `dfbdcdb4ac3e` | Adapted ref validation; focused parser check passed; Chrome extension flow needs a manual check | `src/backend/browser-tool-input.ts` |
| Fixed 112 | Ported here | `799ecae10de8` | Present patch | `src/main/connection-attempt-timeout.ts` |
| Fixed 113 | Ported here | `a0ba7d0dd104` | Present patch | `packages/team-client/src/client-sync.ts` |
| Fixed 114 | Ported here | `6f5736b8ab36` | Added Claude background Stop across desktop, joined server and web; node, renderer and contracts type checks passed; live Claude and narrow-window checks pending | `packages/contracts/src/ipc-endpoints.ts` |
| Fixed 115 | Ported here | `59b6954a6e59` | Adapted; node and renderer typechecks passed; transfer export check pending | `src/main/instance-transfer-service.ts`, `src/main/transfer-zip-writer.ts`, `packages/ui/src/features/transfer/InstanceTransferView.tsx` |
| Fixed 116 | Ported here | `451d2af0019b` | Patch applies | `src/backend/agent/thread-items.ts` |
| Fixed 117 | Ported here | `2b91b021cc18` | Present patch | `src/renderer/src/features/schedule/SchedulePanel.tsx` |
| Fixed 118 | Ported here | `57757e7da2c8` | Different source | `src/main/team-webrtc-file-transfer.ts` |
| Fixed 119 | Ported here | `5223b1787287` | Adapted; node typecheck and damaged-runtime regression E2E passed; Gemini case pending | `src/main/provider-runtime-manager.ts` |
| Fixed 120 | Ported here | `fbc90b75b67b` | Patch applies | `src/backend/agent/delivery-content.ts` |
| Fixed 121 | Ported here | `ca8acdf4af24` | Different source | `src/backend/agent-service.ts` |
| Fixed 122 | Ported here | `2073a859caf1` | Patch applies | `src/backend/claude-client.ts` |
| Fixed 123 | Ported here | `9454e3e0d1ae` | Present patch | `src/backend/agent/openbot-tool-router.ts` |
| Fixed 124 | Ported here | `b3dfd0de4888` | Different source | `src/backend/acp-client.ts` |
| Fixed 125 | Ported here | `3d3625003da1` | Different source | `src/backend/agent-tasks/agent-tasks.ts` |
| Fixed 126 | Ported here | `8067de39e9a1` | Adapted OpenCode routine setup retries; node type check, lint and focused failure classification passed; full routine test pending | `src/backend/acp-client.ts` |
| Fixed 127 | Ported here | `589ed8e9da01` | Adapted Claude background subagent finish check; node type check and lint passed; live Claude check pending | `src/backend/agent-client.ts` |
| Fixed 128 | Ported here | `d92a4a7e2fe3` | Source patch applied; node type check and lint passed; provider response needs an agent check | `src/backend/acp-client.ts` |
| Fixed 129 | Ported here | `9c43bbe8c3b1` | Adapted names for BO&CO settings; focused name check, node type check, and lint passed; agent wording needs a manual check | `src/backend/agent/openbot-tool-router.ts` |
| Fixed 130 | Ported here | `5b8003754896` | Adapted stopped-chat guidance for main, side and linked conversations; node type check and lint passed; live provider check pending | `src/backend/agent/turn-lifecycle.ts` |
| Fixed 131 | Ported here | `593ccd89f50c` | Adapted desktop, web, mobile, Team API and locale paths; Telegram workflow E2E passed 17 checks; node, renderer, contracts and i18n type checks and changed-file lint passed; live Telegram needs manual check | `src/backend/workflows/telegram-matching.ts` |
| Fixed 132 | Ported here | `1638c2bb0e59` | Adapted Gemini sign-in log refusal and retry state; node type check, lint and focused log check passed; live Google sign-in pending | `src/backend/acp-flavor-antigravity.ts` |
| Fixed 133 | Ported here | `9965ef32b4a1` | Present patch | `src/backend/agent/handoff-history.ts` |
| Fixed 134 | Ported here | `9965ef32b4a1` | Present patch | `src/backend/agent/handoff-history.ts` |
| Fixed 135 | Ported here | `cb4e92b5272a` | Present patch | `src/backend/acp-client.ts` |
| Fixed 136 | Ported here | `43a2bba7cd88` | Adapted; focused E2E stopped before the new cases | `src/backend/agent/delivery-content.ts`, `src/backend/agent/turn-lifecycle.ts`, `scripts/codex-empty-lead-turn-e2e.ts` |
| Fixed 137 | Ported here | `589e8d3e6f86` | Different source | `src/backend/acp-client.ts` |
| Fixed 138 | Ported here | `096ac4fb667a` | Patch applies | `src/backend/channel-replies.ts` |
| Fixed 139 | Ported here | `50945ae01ca7` | Patch applies | `packages/contracts/src/chat-preview.ts` |
| Fixed 140 | Ported here | `50945ae01ca7` | Patch applies | `packages/contracts/src/chat-preview.ts` |
| Fixed 141 | Deferred | `0eb285ae71f7` | Other files | `scripts/hosting/openbot-hosted-update` |
| Fixed 142 | Ported here | `8fa0d85c4d03` | Patch applies | `packages/team-client/src/browser-view.ts` |
| Fixed 143 | Ported here | `77f4af3ff026` | Adapted mobile channel screen; channel notification E2E passed, including capability-gated queue waits; node, renderer, contracts and i18n type checks and changed-file lint passed; mobile device UI needs manual check | `src/backend/channel-service.ts` |

## Status count

- Already present: 6 notes.
- Ported here: 135 notes.
- Open: 0 notes.
- Deferred hosted-server change: 1 note.
- Not applicable: 1 note.

The status count is by release-note item, not by commit. One commit can serve more than one note. The preceding [import plan](upstream-openbot-0941-plan.md) records the focused checks for the ported work and direct evidence for selected open fixes. Keep this inventory until every Open item has an applicability and implementation decision.

The Telegram direct-chat workflow E2E passed 17 checks. The channel notification E2E passed its queue-wait and capability checks. Live Telegram and mobile device checks remain open for manual verification.

## Latest focused checks

- Passed: `scripts/agent-mcp-tools-e2e.ts`, `scripts/mcp-sign-in-client-metadata-document-e2e.ts`, `scripts/ask-user-option-fields-e2e.ts`, `scripts/workflow-builder-e2e.ts`, `scripts/antigravity-usage-verify-retry-e2e.ts`, `scripts/antigravity-update-steps-e2e.ts`, `scripts/claude-background-wake-language-e2e.ts`, `scripts/usage-limit-blind-recheck-e2e.ts`, `scripts/codex-usage-reset-e2e.ts`, `scripts/grok-idle-close-start-e2e.ts`, `scripts/channel-request-self-return-e2e.ts`, `scripts/start-task-queued-e2e.ts`, `scripts/routine-check-script-e2e.ts`, `scripts/opencode-json-tool-call-e2e.ts`, `scripts/mcp-oauth-e2e.ts`, `scripts/acp-turn-stall-e2e.ts`, `scripts/opencode-service-failure-e2e.ts`, and `scripts/slow-login-shell-e2e.ts`.
- Passed: `src/main/ipc/browser-dock-handlers.test.ts` (12 tests), `typecheck:node`, and `typecheck:renderer`.
- Could not run `scripts/client-computer-use-e2e.ts`: this worktree has no built `cua-driver` executable.
- `scripts/opencode-custom-model-e2e.ts` stopped because the installed OpenCode CLI does not support `service set port`. Its product assertion did not run.
- `scripts/codex-empty-lead-turn-e2e.ts` timed out on the earlier report-held task case before the new channel-return cases. Its fake provider still matched `Task report from OpenBot` instead of the emitted BO&CO text. The classifier is corrected; the full regression remains unverified.
- `scripts/messaging-whatsapp-e2e.ts` had stale OpenBot assertions for failed sends, saved post authors and the duplicate-instance notice. These assertions now match BO&CO. See the integration review for the latest rerun result.
- Voice model download behavior passes focused node and renderer type checks and changed-file lint. The download and cancel flow still needs a manual check.
- Browser takeover focus passes node and renderer type checks and changed-file lint. `scripts/browser-dock-takeover-e2e.ts` needs a running Storybook URL, so the focus behavior still needs a visual check.
- The feedback owner-card change passes the 44-step browser takeover test and the Claude late-steer test. `scripts/messaging-owner-card-e2e.ts` cannot exercise its feedback cases in BO&CO local because `UNAVAILABLE_LOCAL_TOOLS` deliberately excludes `send_feedback` and `withdraw_feedback`; no feedback-card coverage is claimed.
- Paid media approval progress passes renderer type checks and changed-file lint. A direct Bun UI import cannot run because the Solid web package needs a browser runtime; the card needs a visual check.
- `scripts/channel-result-repeat-e2e.ts` stopped in channel setup before the changed assertion.
- Passed: `scripts/agent-api-keys-e2e.ts` (23 steps) after its old OpenBot text assertion was updated to BO&CO.
- Passed: `scripts/vault-request-website-e2e.ts`. The larger Team API route test for the Vault HTTP 400 response remains unverified locally.
- Passed: `typecheck:renderer` after the confirmation card layout change. Its visual layout remains unverified locally.
- Passed: `typecheck:renderer` after the web server selection change. `scripts/web-offline-server-switch-e2e.ts` needs a running Storybook URL, so its browser assertions remain unverified locally.
- Passed: `scripts/remote-chat-refresh-retry-e2e.ts`, `typecheck:node`, and `typecheck:renderer` for the joined-server chat refresh.
- Passed: `scripts/plan-continuation-e2e.ts` including the wide-search finish check.
- Passed: `scripts/codex-lost-steer-e2e.ts` and `scripts/held-teammate-answer-e2e.ts` for queued teammate messages.
- Passed: `scripts/backup-model-failover-e2e.ts`, `typecheck:node`, and `typecheck:renderer` for the selected backup model.
- Passed: `typecheck:renderer`, the `packages/i18n` typecheck, and lint of the changed provider settings files. Mobile typecheck and device UI checks remain unverified locally.
- Passed: `scripts/agent-permission-levels-e2e.ts`, `typecheck:node`, `typecheck:renderer`, and lint of the changed access files. Windows, Linux, and mobile UI checks remain unverified locally.
