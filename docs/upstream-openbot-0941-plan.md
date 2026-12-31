# OpenBot 0.94.1 import plan for BO&CO

## Source boundary

The OpenBot changelog lists 0.94.1 on December 22, 2026. The upstream Git remote and GitHub Releases have no `v0.94.1` tag or release. Commit `6d70e888edf0856c87deb914bf1db5b4f2a4406f` is `release: prepare v0.94.1` and sets the source version to `0.94.1`. Use it as the review boundary. Do not state that it is a published release tag.

Compare `v0.94.0^{}` with `6d70e888ed`. This range has 147 first-parent commits and changes 804 paths. The changelog names two improvements, two removals and 142 fixes. The 0.94.0 tag is not an ancestor of BO&CO `dev`: BO&CO imported that version with its own commits. A normal Git merge would also compare older OpenBot history against BO&CO.

An in-memory merge with `v0.94.0^{}` as the explicit base reports 357 conflicting paths. Of these, 272 are translations for 17 languages that BO&CO does not ship. The other conflicts include 25 renderer paths, 24 backend paths, 17 scripts, and 5 main-process paths. Do not accept the upstream side of these conflicts as a group.

## First visible changes to review

| Change | Upstream commit | BO&CO state at this review |
| --- | --- | --- |
| Point CRM access help to Server settings > Permissions | `9454e3e0d1` | The agent tool reply still names the old Roles settings. |
| Explain backup model use after a started turn reaches a usage limit | `cdd2b6a68b` | Compare the current fallback status and translated text before import. |
| Remove Excalidraw from the default Apps catalog and show diagrams in chat | `cad9d9f719` | Excalidraw is still in the source catalog. Keep existing user connections. |
| Remove HeyReach from the default Apps catalog | `b92e9de2f2` | HeyReach is still in the source catalog. Keep existing user connections. |
| Name valid colors when an agent chooses an invalid color | Source change to locate | The agent store still has generic color errors. Check all agent creation and edit paths. |

The public page labels the section "Fixed 142". The `CHANGELOG.md` in the candidate source commit has 143 bullets under `### Fixed`. The cause of this count difference is not confirmed. The local numbered source index is `.boco-build/upstream-0941-fix-index.txt`. Its numbers are review aids, not release identifiers.

## Applicability screen

This screen covers the release descriptions. A source and test review is still needed before any fix is called imported. The source checks below use BO&CO `dev` at `f4908491a8` and OpenBot `6d70e888ed`.

| Area | Source fix numbers | BO&CO decision | Evidence and next check |
| --- | --- | --- | --- |
| Data and chat integrity | 4, 6, 34, 39, 57, 70, 78, 88, 94, 101, 113, 118, 133, 134 | High priority. Keep data and queued work. | BO&CO draft storage still saves drafts with `attachments: []`. Upstream `fe64402efc` adds draft attachment restore. Upstream `57757e7da2` resumes joined-server uploads. Review local and joined-server paths and old data. |
| Access and browser safety | 9, 20, 26, 64, 73, 74, 76, 77, 83, 98, 103, 106, 110, 111 | High priority. Keep browser profiles, approval and OAuth rules. | Upstream `fe9816a6e5` limits address matches to one browser profile. `94428ef9fa` warns about changed Gmail links. BO&CO has its own Google OAuth client; review the Google paths separately. |
| Agent work and provider recovery | 2, 3, 7, 11, 12, 13, 17, 18, 21, 23, 24, 27, 28, 29, 30, 31, 35, 40, 41, 43, 44, 45, 46, 47, 51, 55, 61, 62, 63, 65, 67, 68, 69, 75, 79, 85, 90, 91, 92, 101, 102, 104, 109, 114, 116, 119, 120, 121, 124, 125, 126, 127, 128, 130, 132, 135, 136, 137, 138, 143 | Relevant where BO&CO ships the provider or task. Check one provider and action at a time. | The source range changes agent, provider and scheduler code. Do not replace BO&CO agent rules or released Team API messages as a group. |
| Apps and network connections | 14, 19, 26, 60, 72, 83, 86, 98, 103, 105, 107, 112, 131 | Relevant. Give Google Workspace and MCP sign-in focused review. | BO&CO has four Google apps and local OAuth. Upstream `799ecae10d` extends the MCP connection deadline. BO&CO has no `connection-attempt-timeout.ts` yet. Keep its local OAuth identity and scopes. |
| Desktop, web and OS interface | 1, 5, 8, 10, 15, 16, 22, 25, 32, 33, 37, 38, 42, 52, 53, 56, 58, 59, 66, 80, 81, 82, 84, 87, 89, 93, 97, 99, 100, 108, 115, 117, 122, 129, 139, 140, 142 | Relevant where the feature exists. Check macOS, then affected desktop, web or server paths. | BO&CO already notes a partial pause for its Your Year plush. Fix 1 also changes hover and startup load; check that delta before applying it. |
| Permissions | 123 | Relevant where BO&CO uses team CRM. | The current agent tool reply points to the old Roles settings. Upstream `9454e3e0d1` points to Permissions. |
| OpenBot account, payments and hosting | 36, 48, 49, 50, 54, 71, 95, 96, 141 | Conditional. Confirm BO&CO's own service and billing behavior first. | BO&CO still has credit and feedback code. This does not prove that OpenBot account, payment or hosted-server endpoints work for BO&CO. Keep service-specific changes out until verified. |

Some numbers appear in two areas because one fix crosses a boundary. This screen does not claim that all listed fixes are absent in BO&CO. The code-level state of the other fixes is not confirmed; the review used the release text and a sample of source files.

## Confirmed gaps and first port candidates

| Change | BO&CO evidence | Upstream evidence | Decision |
| --- | --- | --- | --- |
| CRM permission help | `src/backend/agent/openbot-tool-router.ts` named `Roles settings`. | `9454e3e0d1` points to Server settings > Permissions. | Ported to the branch. |
| Excalidraw catalog | `marketplace/plugin-catalog/catalog.json` listed `excalidraw`. | `cad9d9f719` removes the default listing and tells Codex to draw a visible diagram. | Ported to the branch. Installed app data stays. |
| HeyReach catalog | The source catalog listed `heyreach`. | `b92e9de2f2` removes the default listing. | Ported to the branch. Installed app data stays. |
| Draft attachments | `composer-draft-storage.ts` restored saved drafts with no attachments. | `fe64402efc` restores draft attachments or shows that the file is unavailable. | Ported to the branch with a focused renderer test. |
| Slow MCP sign-in | No `src/main/connection-attempt-timeout.ts` existed in BO&CO. | `799ecae10d` adds a longer connection deadline. | Ported to the branch. A live OAuth check remains open. |
| Joined-server upload recovery | No `team-webrtc-held-uploads.ts` existed in BO&CO. | `57757e7da2` resumes transfers after a connection change. | Ported to the branch with a loopback Team API test. |
| Browser profile match | BO&CO had cross-profile browser address suggestions. | `fe9816a6e5` limits a suggested tab to the same profile. | Ported to the branch with a focused browser test. |

The invalid-color change still needs its source path. BO&CO `agent-store.ts` has generic errors, but the candidate upstream `agent-store.ts` also has them. Do not name that change as confirmed until the call path is found.

## Import order

1. Use only the `v0.94.0^{}` to `6d70e888ed` range. Do not import any 0.95.0 or 0.96.x change.
2. Review source changes by area. Keep BO&CO branding, its three languages, local account behavior, Google OAuth, Graphify, data migrations and released Team API contracts.
3. Add the applicable code and focused tests to `feature/upstream-openbot-0941`. Keep the BO&CO source version at `0.3.1` on this branch.
4. Put visible desktop notes in `changelog.d/feature-upstream-openbot-0941.md` and `changelog.d/vi/feature-upstream-openbot-0941.md`, with the same groups and item order. Add mobile notes under `apps/mobile/changelog.d/` when mobile code changes.
5. Run the narrow tests for each changed area, then review the full diff and secret risk. Prepare a separate Git delivery proposal for this one upstream version. Do not merge into `dev` or set the next BO&CO version until that review is complete.

Local review evidence is in `.boco-build/upstream-0941-commits.txt`, `.boco-build/upstream-0941-paths.txt` and `.boco-build/merge-preview.txt` in this worktree.

## Worktree progress

The worktree now removes Excalidraw and HeyReach from the default desktop, Worker and mobile catalogs. It keeps installed app data. It adds a Codex host note when an MCP tool claims that it showed a view that BO&CO does not render. It updates the CRM permission hint, increases the Node connection attempt timeout for slow networks, and limits browser tab suggestions to the active profile. These are adapted source changes from `cad9d9f719`, `b92e9de2f2`, `9454e3e0d1`, `799ecae10d` and `fe9816a6e5`.

The first focused checks pass: `scripts/plugin-catalog-e2e.ts`, `scripts/browser-suggestions.test.ts`, `scripts/tool-view-note.test.ts`, `typecheck:node`, `typecheck:renderer`, and the release note fragment check. No app build or manual OAuth test has run. The mobile generated catalog has not had a mobile typecheck or device check.

The worktree also restores attached files in unsent messages after a renderer reload. It checks file availability on local and joined servers and asks the user to attach a missing file again. The focused draft test covers both states. The joined-server transfer change holds partial uploads across connection replacement and removes them after session revocation. The local loopback test passes with repeated connection drops and verifies file bytes, one logical session, session revocation and cleanup. This test uses a paced bridge so each drop happens during an active upload. No test with a real remote server has run.

These two changes adapt `fe64402efc` and `57757e7da2`. The worktree also adapts `cdd2b6a68b`: when Ask before switching is on, a model switch note says why started work continued on a backup model. Its focused assertion passed in the backup model failover script. That script completed all 62 checks. The draft test, joined-server transfer test, Node and renderer typechecks, and the release note fragment check also pass. No app build, real remote server test or manual Google OAuth test has run. The mobile catalog has no mobile typecheck or device check.

The other 0.94.1 fixes remain at the applicability screen stage. Do not treat this worktree as a complete 0.94.1 import.

## Second selected group

| Change | Source commit | BO&CO check |
| --- | --- | --- |
| Do not expose the start of a long routine instruction as if it were the full text | `c32d320c78` | The local webhook routine E2E passed. The agent must read a long instruction by routine ID before it changes it. |
| Clear a stale channel page after Delete history on a joined server | `a0ba7d0dd1` | Two focused sync page tests passed. A real joined-server session remains untested. |
| Restore a long Claude instruction file after compaction | `95002f0180` | The Claude compaction instruction E2E passed with 480 rules. |
| Warn when Gmail changed draft links to redirect links | `94428ef9fa` | The Gmail draft E2E passed 24 steps. No live Gmail account was used. |
| Unlock a shared table after its owner agent is deleted | `9474ee371b` | The agent database host E2E passed. It keeps a live owner's table protected, permits removal after deletion, and checks two profiles. The released shared database schema test also passed. |

These changes affect the backend, desktop, web and joined-server sync. The sync client package is also used by mobile; a mobile typecheck and device test have not run.

## Performance review

| 0.94.1 item | BO&CO evidence | Decision |
| --- | --- | --- |
| 1, idle CPU and GPU use | `packages/ui/src/features/wrapped/wrapped.css` already pauses the plush body and eyes with `--wrapped-promo-play`. The source commit `cdf6e8fe78` is already in the 0.94.0 base. | Already present. |
| 3, OpenCode MCP server memory | `src/backend/opencode-agent-defaults.ts` already sets `location_idle_timeout` to 10 minutes for OpenCode 2.4.3 and later. It matches the 0.94.1 candidate source. | Already present. |
| 117, Schedule page with many runs | `SchedulePanel.tsx` still stored the full calendar and workflow lists in a Solid store. Source commit `2b91b021cc` keeps these lists in signals. | Ported. Renderer typecheck passed. No large-calendar UI benchmark ran. |
| 135, custom ACP agent first reply | `acp-configuration.ts` still probed the effort levels of every model before a chat. Source commit `cb4e92b527` skips this probe for a custom agent with its own folder. | Ported. The custom ACP startup E2E passed and checked the selected model and effort. |
| 141, hosted-server temporary files | Source commit `0eb285ae71` changes hosted-server service and provisioning scripts. This worktree has no hosted-server deployment test or approved service change. | Deferred from this local desktop batch. |

Item 47 concerns a slow read of command folders and provider availability. It is not an idle CPU or startup probe change; it remains in the broader 0.94.1 review. The two ported changes do not alter the BO&CO version in `package.json`.

## Remaining-fix audit

This audit recorded the BO&CO worktree state before the eight fixes below were ported. They were absent from the worktree and from `dev` at that point. The numbers refer to `.boco-build/upstream-0941-fix-index.txt`.

| Fix | Evidence in BO&CO | Upstream source |
| --- | --- | --- |
| 28, agent deletion can wait on a provider step | `src/backend/agent/agent-removal.ts` calls `releaseAgentSessions` and `stopAgentProcess` without a step deadline. | `30504f7306` adds a 15-second provider-step limit. |
| 15, update result during window load | `src/main/renderer-forwarders.ts` sends an update event once and does not retain it during main-frame loading. | `030e6c1198` retains and resends the last status after loading. |
| 85, no answer after automatic context compaction | `src/backend/agent/turn-lifecycle.ts` still exits early for `running.compacted`. | `f7daf2b838` distinguishes automatic compaction from a user `/compact` command. |
| 88, reply to an old chat message | `src/backend/agent/queue-controls.ts` does not pass `referencedMessage` into the turn context. | `90afac5f33` loads the replied-to message, including its text and file names. |
| 94, teammate message during a new chat | `src/backend/agent-service.ts` still checks only `#waitsForTeammateNewChat` before joining a running turn. | `de729de526` also checks a self-requested new chat. |
| 103, newer MCP handshake | `src/backend/mcp-probe.ts` retries the modern handshake only after HTTP 400. | `2dfe01f713` also retries on a protocol mismatch. |
| 105, new-email workflow trigger | `src/main/email/email-service.ts` still resolves an arrival by UID or message ID before reading it. | `ef2dc36180` adds `readArrivalMessage` for an arrival that changed while messages came close together. |
| 133, long connected-chat messages | `src/backend/messaging/messaging-tools.ts` still cuts every history message at 2,000 characters. | `9965ef32b4` raises and bounds the message limit for connected chats. |

The source comparison found additional candidates, including channel queue status, missed joined-server replies, and browser recovery. Their BO&CO behavior is not yet confirmed by a focused source and test review. Commit `e9e21cdac3` also adds cancellation of queued runs when a routine is paused, but this behavior could not be matched to one of the numbered release notes. This is a confirmed-gap list, not a claim that every 0.94.1 note has been fully reviewed.

## Eight selected fixes ported

The worktree now contains all eight fixes in the table. Fix 105 needed a BO&CO-specific change in `src/main/application-services.ts`; the other source patches applied without conflicts. The English and Vietnamese branch release note fragments list the same eight user-visible changes. The package version remains `0.3.1`, and nothing has been merged into `dev`.

Focused checks passed: newer MCP handshake (9 cases), stale IMAP arrival (5 steps), update status during window load (Electron probe), agent deletion, connected-chat history, Codex mid-turn compaction, queue window, history question status, Node typecheck, Biome on the changed code and release note fragment validation. The channel context E2E stopped while waiting for a member packet. The new-chat history E2E requires the ID of a signed-in agent and did not start. These two checks do not verify fixes 88 and 94 end to end. No real joined-server, live email service, or packaged app check has run.

## Second remaining-fix audit

This pass compares the 0.94.1 source range again after the eight fixes were ported. Of 147 first-parent commits after `v0.94.0`, 15 scoped source patches are present exactly, 50 apply forward without conflicts, 77 differ from both sides, and 5 have no patch in the selected product source folders. A forward-applicable commit is a review candidate, not proof that every change in it is missing. A diverged commit may be partly ported, changed by BO&CO, or absent. The following release-note items have a specific source behavior that remains absent in this worktree.

| Fix | BO&CO evidence | OpenBot source |
| --- | --- | --- |
| 7, retry Gemini usage after account verification | `src/backend/agent/usage-read-gate.ts` has only the normal retry schedule and no `retriesSoon` path. | `a1408f31d1ef` adds the short retry path. |
| 8, skip silent Whisper segments | `src/main/voice-transcription-host.ts` transcribes every part and has no silent-part check. | `7f933275b92c` skips a silent Whisper part. |
| 9, restart shared Computer Use after idle end | `src/main/client-computer-use.ts` reuses its old driver session ID and closes the client without preserving a restart path. | `bcf6115bb160` starts a new session on the next action. |
| 10, put the full browser message box below the page | `BrowserFullView.tsx` still renders the dock over the page. | `834b257b820c` moves it into a separate strip. |
| 11, avoid a second Claude channel reply | `src/backend/claude-client.ts` still treats a waiting channel tool result as a terminal refusal. | `ffd58d52801c` handles that result and directs the terminal tool call. |
| 14, hide Give while a webhook secret is visible | `RoutineWebhookEndpoint.tsx` still shows Give with `props.agentSecret` while the new secret is on screen. | `d8830b4470d5` hides it until the new secret is dismissed. |
| 86, accept `application/*+json` webhook bodies | `remote/api/src/app.ts` accepts only `application/json` or form data at the webhook route. | `4d6304019fc1` accepts structured JSON media types. Confirm the BO&CO service route before porting. |
| 87, use computer certificates for online video | `src/main/video-reader.ts` does not pass a system certificate file to its downloader. | `ed0ff0089528` passes the file and disables the downloader's own certificate bundle. |
| 92, keep changes when a skill is disabled | `src/main/skill-marketplace-service.ts` still refuses a modified skill with `disableModified`. | `d2fbc5e668ec` preserves a changed copy when the skill is disabled. |
| 98, use MCP tools after an initialized HTTP 200 | `src/backend/mcp-oauth-proxy.ts` does not convert a successful initialized notification response to 204. | `a6f844d880f5` adds that response handling. |
| 102, end a wide search after no new sources | `src/backend/agent/turn-lifecycle.ts` has no `searchTurns` or `onlyMoreSources` check. | `7f69fc4ac5d5` stops the repeated finish check. |
| 106, keep a browser page open for the user | `src/backend/browser-state.ts` has no persisted `kept` tab state. | `f513e8b05596` adds the kept-tab path. |
| 111, accept Chrome tab element references | `src/backend/browser-tool-input.ts` accepts only numbered page references; it has no `eN` Chrome reference path. | `dfbdcdb4ac3e` accepts Chrome tab element references. |
| 139 and 140, HTML preview text size and continuation | `CodePreview.tsx` has no chat-text style bridge or continuation indicator for tall HTML previews. | `50945ae01ca7` adds both. |
| 143, explain queued channel messages | `ChannelConversationParts.tsx` has no `queue-held` wait reason; the new Team API wait state is also absent. | `77f4af3ff026` adds the reason through host, clients and UI. |

Fix 95, approval before spending connected-app credits, needs a separate policy review: BO&CO has a general payment-confirmation instruction, but it does not name connected-app credits or a single batch card as the source does in `17e149cf938f`. Other forward-applicable and diverged commits still need individual behavior review. The table is a confirmed missing-behavior list, not a complete disposition of all 143 numbered release-note bullets. No code was ported in this second audit.
