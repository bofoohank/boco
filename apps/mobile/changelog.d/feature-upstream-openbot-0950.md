### Added

- Connect Paper Cloud through the local MCP sign-in flow without installing Paper Desktop.
- Ask before an agent solves a site security check that it has not tried, remember your permission for that agent and site, and let you revoke it by deleting the memory. Update the host too.

### Changed

- Use Claude Sonnet 5.6 for new Claude agents when the host supports it. Existing agents keep their model.

### Fixed

- Accept custom provider model IDs with spaces when the host supports them. Update the joined server to use this fix.
- Show clearer provider code sign-in and unreadable-file errors from an updated host.
- Keep learned skills after an agent reload failure and explain how to recover a skill missing from the library. Update the host to use these fixes.
- Show the recovery guidance of an updated host for a missing custom agent program and a channel brief sent to the main chat.
- Give channel follow-up requests a fresh handoff budget on an updated host.
- Cancel waiting runs when a routine is paused on an updated host, while keeping work that already started.

- Let large messages from a joined server finish after a long pause on a slow connection. Keep the existing memory limits.
- Keep question cards open when a local script sends a message to an updated host, including questions that can still receive a late answer.

- Show file-editing progress as soon as Claude starts writing the tool input. Update the host for joined-server agents.
- Show Pi file-editing progress before the complete file text arrives. Update the host for joined-server agents.
- Recognize Pi's BO&CO tool names, including quiet runs after an emoji reaction and memory-search steps.
- Clear old token counts in the tail copied to a prepared Claude summary, so it does not trigger another compaction at once.
- Keep an MCP sign-in after a temporary connection failure during token renewal. Explain when to retry without asking for a new sign-in.
- Use Google's published sign-in addresses when discovery metadata is unavailable, and clear stale discovery data before a new sign-in.
- Turn the context ring orange near the model's actual compaction point, including on mobile.
- Reconnect a lost local MCP server in the current Claude chat after a failed tool call.
- Return a teammate's later answer to the same Slack, Discord, Telegram or WhatsApp thread and reject BO&CO message IDs as platform reply IDs.
- Try another supported callback path when an MCP service refuses the first sign-in return address on a joined server.
- Keep direct WhatsApp mentions when filtering or combining group messages.
- Start a waiting message after a backup model is selected instead of leaving it in the queue.
- Distinguish extra MCP permissions from an expired sign-in and show only safe permission names.
- Fail a custom ACP turn when its whole reply says that the model did no work because of context or content limits.
- Make OpenCode Go use the key saved in BO&CO instead of an older key in OpenCode, while preserving user plugins.
- Cancel an agent's queued requests when it asks a teammate to stop, even while the teammate's turn is starting.
- Connect a saved Claude API key without waiting for a slow CLI account check. Keep gateway and key-helper checks.

- Use the updated shared checkbox style in the embedded chart document.
- Keep Health, Vault and location card requests from an updated host in side-thread events, so the native client can show the proper card.
- Find tool names and results in history through an updated host.
- Resume an MCP tool request after browser approval on an updated host by keeping its chat session.

- Wait for approval after an agent proposes a plan, without treating an offer to finish requested work as a new approval step.
- Avoid reading the same live voice answer twice when it was already spoken as a progress update. Update the host too.
- Read new local Pi models after inactivity and reopen an idle Pi session when an existing chat selects a newly added model.
- Show lost GitHub workflow events across a restart or offline period.
- Show the provider reason when a server cannot create an agent, without exposing private driver details.
- Treat a Claude spend limit with a reset time as a usage limit so the existing pool or backup logic can continue.
- Report a failed or stale MCP app sign-in when an agent tests the app, even if public tools are available.
- Explain that a shared computer can be used from the agent direct chat, rather than from a channel.
- Explain a Pi write blocked by Workspace only access, while keeping the existing access setting.
- Match Slack workflow text filters for mentions in an existing linked thread without starting duplicate unfiltered runs.
- Ask before replacing a requested timer or alarm with a chat reminder.
- Retry once when an ACP provider exits before it receives the message, without replaying work that already started. Update the host too.
- Use the callback path required by New Relic MCP sign-in on a joined server. Update the host too.

- Keep a routine queued during a short rate limit while its backup model is not ready, instead of skipping it as a usage limit.
- Show WhatsApp as reconnecting after a connection loss and offer Reconnect while automatic recovery continues.
- Explain why a previous routine run remains queued when later scheduled runs are skipped.
- Explain when a model change waits for side threads and let the user keep the current model.
- Keep /compact and supported Claude skill commands as typed commands instead of sending them as ordinary chat text.
- Keep chat context when BO&CO automatically creates or updates a skill, while retaining manual skill refresh behavior.
- Retry a Claude routine that stopped before its message was received and show its actual queued or failed status.
- Make Steer and Stop target the Claude work shown in the chat when a routine or awaited event uses the same chat.
- Cancel unsupported browser prompt dialogs safely and tell the agent to check what the page did before it reports success.
- Remember a failed backup model for the current turn so the agent does not repeatedly return to it.

- Explain how to install and open Paper Desktop when its command is missing, and offer Paper Cloud as an alternative. Update the host too.
- Process activity retention and imported-history compaction in short batches so other requests can run between them.
- Yield during long provider-history imports and reuse database reads to reduce pauses in the app and joined server.
- Open channels with unreadable stored messages by repairing readable fields or skipping only the damaged messages. Keep the stored rows until history is deleted. Update the host too.
- Compact large Codex and Claude turns in bounded batches to reduce memory use during history import and resume cleanup. Update the host too.
- Keep command and file-edit approvals working when OpenCode resumes from background work, and stop commands in those turns. Update the host too.
- Refresh a ChatGPT chat with stale or empty MCP tools after a successful Test connection, while preserving work already in progress. Update the host too.
- Show a refused Claude account credential and the recovery steps in provider settings, while keeping Disconnect available. Update the host too.
- Reopen a Hermes session once when its tools did not load, and show one warning if the tools are still missing. Update the host too.

- Show Marketplace app cards in channels, keep them out of unread counts and previews, and hide them from older clients. Update the host too.
- Stop agents on an expired Claude plan sign-in instead of silently moving them to a saved Anthropic API key. Explain when Disconnect switches agents to API credit.
- Find the phone settings for CarPlay and Only my voice when an agent searches for them, and give their phone-only setup steps.
- Find Remote desktop settings from questions about remote control, screen sharing or Sunshine and show where to open the page.
- Keep shared Chrome tabs through a short connection loss, resume after reconnect, and end sharing immediately on sign-out or revocation. Do not resend an action that might already have run.
- Give the correct steps for sharing a computer with agents, and distinguish the computer that sent the message from another computer.
- Update agent names in sidebar and waiting-reply previews, stopped-task cards and current chat labels after a rename, without rewriting chat history.
- Show the first message in a new thread while its provider starts, and keep the message with its error if startup fails.
- Disable owner-only card actions for server members and explain why, while keeping the actions that members can use. Update the host too.

- Keep task reports visible while allowing an agent to stay quiet when its own background tasks have no new information. Preserve reports that need an answer. Update the host too.
- Check a teammate result that ended after tool steps without an answer, then continue the work or show a notice. Keep quiet updates quiet. Update the host too.
- Hide replies that say only "No response requested." for teammate updates and results, including after history import. Keep that text in user requests. Update the host too.
- Give the finish check the tool steps from earlier turns of the same request, including turns that ended without text. Update the host too.
- Check an open event wait before repeating a plan step, and continue work that does not depend on that event. Update the host too.
- Wake the main agent when its task reports a result that already appears in the chat, without adding a repeat answer when nothing is new. Update the host too.
- Keep the Live Activity reply preview in sync while an agent writes.

- Explain how to restore access after Remove server, on all devices and for other members, and show the steps again after removal.
- Reject generated image or video results that contain a web page or invalid media, and avoid charging credits for them. Configured media services remain required.
- Show only the safe CAPTCHA rectangle after password entry while keeping full-page screenshots blocked. Update the host too.
- Ignore hidden Akamai check elements so an empty page does not cause a false security-check wait. Update the host too.

- Read current account details after a profile or Proactivity change on another device, without overwriting concurrent session changes.
- Keep the saved setup prompt hidden when the host imports provider history again. Update the host too.

- Keep a Gemini answer visible when a background command or timer wakes its turn, including after a host restart. Update the host too.

- Hide Delete for a desktop setup guide when the host sends its guide flag. Keep hide, restore and copy available. Update the host to use this flag; older hosts keep their existing controls.

- Keep host requests through a temporary backup wait or a Claude plan spend limit. Keep task waits scoped to their caller and defer a no-answer notice while its task still works. Update the host to use these fixes.
