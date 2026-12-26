### Added

- Include Claude Opus 5.6 and Claude Sonnet 5.6 in the built-in model list and estimate their token costs when the provider does not report a cost.

- Show disk usage in the server resource popover and open Storage from its disk button.

- Connect Paper Cloud through the local MCP sign-in flow without installing Paper Desktop.

- Add a Model and effort page in agent defaults to change one agent or many agents, with Undo for models that have not changed again.

- Ask before an agent solves a site security check that it has not tried, remember your permission for that agent and site, and let you revoke it by deleting the memory. Update the host too.

- Use chat questions for local desktop setup and pin the pages that match the selected tasks.
- Suggest three specialists from bounded local provider history. Create only selected specialists and wait for the user to start their first task.
- Offer a weekly task for review. Create its routine only when the user saves it, with the required server permission.
- Offer up to four first-chat actions, including supported inbox connections, and hide them while the user writes or sends a message.
- Ask about desktop notifications after the first user task.
- Show the setup balloon scene with the user name, selected agents and reduced-motion support.

### Changed

- Use Medium as the default effort for Claude Opus 5.6 and Claude Sonnet 5.6. Keep saved effort choices.
- Stop the conversation search worker after ten idle minutes and start it again for the next search.
- Stop unassigned provider processes sooner after startup. Keep their model lists and start them again when needed.
- Use Claude Sonnet 5.6 for new Claude agents. Keep saved models and use the light model for account usage checks.

- Show file-editing progress as soon as Claude starts writing the tool input. Update the host for joined-server agents.
- Show Pi file-editing progress before the complete file text arrives. Update the host for joined-server agents.

- Use the shared checkbox design across the app, web client, extension and pricing page, with the agent color in agent lists.
- Show a dash in a select-all checkbox when only some items are selected.
- Use the shared checkbox style for task lists in newly published dashboard pages.
- Give file links the message width and shorten long names in the middle while keeping their beginning and extension visible.
- Pause decorative motion after one minute without input and resume it when input returns.

- Use managed Bun 1.5.0 for MCP servers when Node is unavailable. Its download and installed size are larger.

- Load desktop main-process language catalogs when needed to reduce memory use, while keeping the English fallback.
- When product analytics is on, include the aggregate memory and CPU use of other local servers and the share of samples with each provider present.
- Animate the thinking dots above an agent smoothly while preserving reduced motion and idle animation limits.

### Fixed

- Let shared-table writes continue for up to 30 seconds on a slow disk while keeping the shorter read deadline. Update a joined server to use this fix there.
- Publish MCP attachment-name rules that ChatGPT can read while rejecting path separators and control characters. Update the MCP host to use this fix.
- Accept custom provider model IDs with spaces, such as OpenAI GPT OSS 120B. Update a joined server to use this fix there.
- Explain that a code sign-in did not finish when the provider exits with an error, instead of always blaming the code.
- Explain Pi's catalog limit when an OpenRouter model is missing and show how to add it through a custom provider.
- Give Google Meet more time to load on a slow connection, with separate deadlines for the guest form and the join request.
- Distinguish an unreadable file from an unreadable image in Gemini error guidance and suggest another model when needed.
- Keep a learned skill in the library when installation succeeded but the agent could not reload it.
- Do not suggest an update to a skill that is absent from the skill library.
- Give recovery steps for installed skills that are missing from the library, while keeping local edits and other agents' skills.
- Explain how the user can start a new task thread after a channel sends a brief to the main chat. The note does not start a task or count as approval.
- Recover a custom agent session when its saved model cannot be restored, after one retry. Keep other restore errors on their normal path.
- Name a missing custom agent program and show how to reinstall it or change its command. Show the alert once across model refreshes.
- Reset a channel's handoff budget for a user's follow-up or Continue action while keeping the limit on automatic handoffs.
- Start a new Devin or custom agent session after a bare Internal error prevents opening the saved session. Keep classified errors on their normal path.
- Cancel waiting runs when a routine is paused. Keep runs that already started and allow a new test run while paused. Update a joined server to use this fix there.
- Open an attachment in its application, or download it in the web client, when no inline preview is available.
- Show All replies in when every teammate has replied.
- Clear the settings search when a link opens Transfer or Remote desktop, so the destination is visible.
- Open a routine schedule menu for a key that would change the choice instead of saving the schedule at once.

- Let large messages from a joined server finish after a long pause on a slow connection. Keep the existing memory limits.
- Keep question cards open when a local script sends a message. Late answers still reach the agent. Update a joined server to use this fix there.
- Let boco-cli run --wait continue past questions that no longer hold the turn. Mark these questions with detached: true in pending responses.
- Show the thread menu unread dot only when a listed thread shows its unread dot.
- Show unread replies before the failed mark on a failed thread. Restore the failed mark after the replies are read.

- Recognize Pi's BO&CO tool names, including quiet runs after an emoji reaction and memory-search steps.
- Show the dictation language tip once more on a computer that uses a language other than English.
- Clear old token counts in the tail copied to a prepared Claude summary, so it does not trigger another compaction at once.
- Reopen a chat at the latest message when its earlier position only came from showing the start of a long answer.
- Keep an MCP sign-in after a temporary connection failure during token renewal. Explain when to retry without asking for a new sign-in.
- Use Google's published sign-in addresses when discovery metadata is unavailable, and clear stale discovery data before a new sign-in.
- Turn the context ring orange near the model's actual compaction point, including on mobile.
- Reset the provider-wait timer when a long step ends, so the chat does not briefly show an old no-update warning.
- Reconnect a lost local MCP server in the current Claude chat after a failed tool call.
- Return a teammate's later answer to the same Slack, Discord, Telegram or WhatsApp thread and reject BO&CO message IDs as platform reply IDs.
- Show each photo once in small image galleries and dim neighboring photos.
- Try another supported callback path when an MCP service refuses the first sign-in return address on a joined server.
- Keep the same audio or video player when an attachment or chat message updates.
- Avoid rebuilding the saved routine lookup for each character typed into long instructions.
- Keep direct WhatsApp mentions when filtering or combining group messages.
- Start a waiting message after a backup model is selected instead of leaving it in the queue.
- Distinguish extra MCP permissions from an expired sign-in and show only safe permission names.
- Fail a custom ACP turn when its whole reply says that the model did no work because of context or content limits.
- Make OpenCode Go use the key saved in BO&CO instead of an older key in OpenCode, while preserving user plugins.
- Cancel an agent's queued requests when it asks a teammate to stop, even while the teammate's turn is starting.
- Connect a saved Claude API key without waiting for a slow CLI account check. Keep gateway and key-helper checks.

- Keep two extension panels from repeatedly replacing each other's connection and connect the focused panel promptly.
- Group Pi models by their source and find them when searching for that source. Keep saved endpoint names.
- Find saved tool names and their results in chat history, including after a summary, while redacting secrets.
- Keep an empty Dynamic Island transparent on GNOME and Cinnamon X11 desktops.
- Prepare the classic reply notification without opening the audio device during startup.
- Batch layout measurements when drawing long chats to reduce repeated layout work.
- End an unresponsive browser renderer without requesting a crash report first, with the Electron fallback if needed.
- Keep Health, Vault and location card requests in side-thread events so supported clients can show the proper card. Update the host too.
- Keep a failed local or saved-server dictation recording in memory and offer Retry, including after changing chats.
- Keep typed text and offer Retry when a long recording produces only a few letters.
- Retry a temporary extension connection failure automatically while preserving the existing retry backoff.
- Name the computer or server that will run a new agent when more than one server is available.
- Keep an HTTP MCP session for tool calls from the same chat so an action can resume after browser approval. Close it when its owner ends or after idle expiry.
- Move the idle agent dock into the screen edge while BO&CO is in front so it does not cover controls.
- Show approval cards in the Chrome extension side panel and allow accepting or declining them there.
- Keep the confirmation step of an action when switching chats or reconnecting, without submitting the action automatically.
- Open links in the Browser panel for a server on this computer when it supports that panel and the setting is enabled.
- Open a unique attachment from an earlier reply in the same chat when its file path no longer exists.

- Wait for approval after an agent proposes a plan, without treating an offer to finish requested work as a new approval step. Keep automatic continuation from returning to an earlier topic outside the current request. Update the host too.
- Avoid reading the same live voice answer twice when it was already spoken as a progress update. Update the host too.
- Read new local Pi models after inactivity and reopen an idle Pi session when an existing chat selects a newly added model.
- Allow a named Computer Use session again on the next turn after the user stops it.
- Explain when Windows security blocks a provider runtime file.
- Keep and reconnect the working provider version when Windows blocks its update.
- Show lost GitHub workflow events across a restart or offline period.
- Install provider archives on Windows when the user folder contains Unicode characters.
- Show the provider reason when a server cannot create an agent, without exposing private driver details.
- Recognize a Claude spend limit that names a plan reset and keep the request through another pooled account, a backup provider or the reset wait. Keep exhausted credits as an error. Update the host too.
- Show the waiting-for-idle notice again when Restart is requested again after the notice was closed.
- Report a failed or stale MCP app sign-in when an agent tests the app, even if public tools are available.
- Keep WebGL on a Linux server after one GPU crash, and stop repeated GPU restart loops safely.
- Explain that a shared computer can be used from the agent direct chat, rather than from a channel.
- Explain a Pi write blocked by Workspace only access, while keeping the existing access setting.
- Update Computer Use settings when its driver stops and offer Try again.
- Match Slack workflow text filters for mentions in an existing linked thread without starting duplicate unfiltered runs.
- Ask before replacing a requested timer or alarm with a chat reminder.
- Capture the intended monitor through the Linux screen-sharing portal, and explain when the monitor cannot be identified.
- Retry once when an ACP provider exits before it receives the message, without replaying work that already started. Update the host too.
- Keep the Dynamic Island and agent dock background clear on scaled Hyprland displays.
- Use the callback path required by New Relic MCP sign-in on a joined server. Update the host too.

- Keep routine and channel work queued while a short rate limit waits for a backup model. Keep the Skip policy for real limits. Update the host too.
- Name a silent microphone after eight seconds of dictation and clear the notice when sound returns.
- Show WhatsApp as reconnecting after a connection loss and offer Reconnect while automatic recovery continues.
- Explain why a previous routine run remains queued when later scheduled runs are skipped.
- Show teammate reply labels and statuses in the app language while preserving the reply contents and code blocks.
- Explain when a model change waits for side threads and let the user keep the current model.
- Keep /compact and supported Claude skill commands as typed commands instead of sending them as ordinary chat text.
- Explain how to restore Chrome tab sharing when it stops before the agent uses the shared tabs, and ask before moving the work to another browser.
- Keep chat context when BO&CO automatically creates or updates a skill, while retaining manual skill refresh behavior.
- Retry a Claude routine that stopped before its message was received and show its actual queued or failed status.
- Make Steer and Stop target the Claude work shown in the chat when a routine or awaited event uses the same chat.
- Open shared file paths with spaces or brackets correctly, while preserving the existing attachment fallback.
- Show the shared folder name on its file button.
- Cancel unsupported browser prompt dialogs safely and tell the agent to check what the page did before it reports success.
- Preserve screenshot proportions when a custom browser viewport changes size during capture, and report a clipped viewport instead of returning a squeezed image.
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
- Keep the agent settings panel open when Escape closes its open model list.
- Find Remote desktop settings from questions about remote control, screen sharing or Sunshine and show where to open the page.
- Keep shared Chrome tabs through a short connection loss, resume after reconnect, and end sharing immediately on sign-out or revocation. Do not resend an action that might already have run.
- Give the correct steps for sharing a computer with agents, and distinguish the computer that sent the message from another computer.
- Update agent names in sidebar and waiting-reply previews, stopped-task cards and current chat labels after a rename, without rewriting chat history.
- Show the first message in a new thread while its provider starts, and keep the message with its error if startup fails.
- Disable owner-only card actions for server members and explain why, while keeping the actions that members can use. Update the host too.

- Keep task reports visible while allowing an agent to stay quiet when its own background tasks have no new information. Preserve reports that need an answer. Update the host too.
- Check a teammate result that ended after tool steps without an answer, then continue or show a notice. Defer the notice while a task that the agent briefed still works. Keep quiet updates quiet. Update the host too.
- Hide replies that say only "No response requested." for teammate updates and results, including after history import. Keep that text in user requests. Update the host too.
- Give the finish check the tool steps from earlier turns of the same request, including turns that ended without text. Update the host too.
- Respect event waits and unfinished tasks in the caller lane before repeating work. Let independent requests continue while an earlier task still works. Update the host too.
- Remove a chat pin only after its move to a folder succeeds. Keep the pin when the move fails.
- Keep the Dynamic Island reply preview in sync while an agent writes.
- Start sign-in code entry at the next available box after a click, and keep pasted or masked codes in sync.
- Wake the main agent when its task reports a result that already appears in the chat, without adding a repeat answer when nothing is new. Update the host too.

- Explain how to restore access after Remove server, on all devices and for other members, and show the steps again after removal.
- Reject generated image or video results that contain a web page or invalid media, and avoid charging credits for them. Configured media services remain required.
- Show only the safe CAPTCHA rectangle after password entry while keeping full-page screenshots blocked. Update the host too.
- Ignore hidden Akamai check elements so an empty page does not cause a false security-check wait. Update the host too.
- Repair a failed server update request watcher and discard expired install requests without replaying an install that already failed. Update the server helper too.

- Create a local server from the pricing page when Your computer and No license are selected, instead of only closing the page.
- Read current account details after a profile or Proactivity change on another device, and keep concurrent mobile session updates.
- Show a failed license cancellation inside its open dialog and clear the error when you close it or try again.
- Free the reserved slot after a confirmed failure of a new site upload. Keep active uploads and replacements, and explain how to resume an upload with an uncertain result.
- Keep the saved setup prompt hidden after provider history is imported again, while preserving matching text in later user messages. Update the host too.

- Keep a Gemini answer visible when a background command or timer wakes the same turn, including after a restart. Update the host too.
- Pause an agent when you type or click in its full browser page, and keep control until you release it or leave the page. Preserve explicit takeover during a pending automatic hold. Update the host for joined-server pages.
- Keep the analytics choice visible during first setup even when its saved value is on.
- Wait for an available free model before saving first setup, and show connection advice when its catalog is not ready.
- Return to the setup question after a free AI download fails, and let you cancel the download wait without saving setup.

- Protect the BO&CO setup guide from deletion while keeping hide, restore, unpin and copy available. Update joined hosts and clients for the guide flag.
- Keep the selected connected AI plan when setup is skipped.
- Keep answered setup questions in the chat, preserve answers with Back and clear a stale weekly choice after task changes.
- Show provider download and agent-save progress during setup.
- Keep setup drafts and first-chat choices across Skip and restart, scoped to the account and server.
- Allow setup to be skipped before a task is selected.
- Keep keyboard focus on the selected option when the next setup question appears.
- Do not continue an empty work plan after a setup greeting. Show first-chat choices after the greeting.
- Keep the free option in view on the first setup question in a narrow window.
- Ask the user to select a plan from the list when a typed AI name is unknown.
- Open the first chat with the full sidebar and hide promotion cards until that chat starts.
