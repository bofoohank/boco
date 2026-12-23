# Changelog

All notable changes to BO&CO will be documented here. The project follows
[Semantic Versioning](https://semver.org/). Notes for the next release are in
[`changelog.d/`](changelog.d/README.md).

BO&CO starts its own version history at `0.1.0`. The OpenBot history before the fork is in
[the upstream changelog archive](docs/upstream-openbot-changelog.md).

## [Unreleased]

## [0.3.0] - 2026-12-23

### Added

- Archive a finished agent thread after 14 days without activity. When an agent reaches 50 open threads, archive its oldest finished thread before opening another one.
- Start or stop chat dictation with Cmd/Ctrl+Shift+D. Move to the previous or next visible agent with Cmd+Option/Ctrl+Alt+Up or Down.
- Suggest matching unconnected apps in the chat @ menu.
- Set how many agents can work in a channel at once, from 1 to 8. The default is 2. Update a joined server to change this setting there.
- Set status messages for each messaging connection. Empty fields use the default text. Update a joined server to edit them there.
- Show one warning in an agent chat after three scheduled provider failures in a row. The schedule stays active.
- Send WhatsApp group failure notices to “Message yourself” when enabled for a linked number. Choose the notice language for each number. Update a joined server to use this setting.
- Let Computer Use access a signed-in Chrome profile when the user grants access in Settings.
- Save attachments from a Gmail thread or message to the agent's workspace when that agent can use the signed-in Gmail app. Update a joined server to use this tool.
- Rename the first account of an app in Apps. BO&CO keeps the account connected and lets agents find it by its new name.
- Add more than one OpenCode Go account. Save each added account's key on the host and use account pools to move work when a plan limit is reached.
- Connect a local or self-hosted Hindsight memory server to an agent, with an optional API key and memory bank.
- Let an agent start a new chat for another agent when the receiving agent allows it in settings. A busy agent starts the new chat after its current work.
- Read selected text aloud on desktop with a local voice. Turn it on in Settings > Keyboard, then select text in an app and use the speaker or shortcut.
- **Update a joined server to use agent-initiated chats, paged routine calendars, and live voice question cards.**
- Edit Excel workbook cells in the file side panel on desktop and web, including formulas, with permission checks on joined servers.
- Archive older agent memories, restore them through search or settings, and keep them in local instance transfer.
- Set an end time for a routine. A waiting follow-up ends at that time or when its answer arrives, and BO&CO posts one end notice even if the agent cannot run.
- Show completed notes from ACP agents in the chat when the user turns on the device setting. It is off by default because notes can contain the agent's reasoning.
- Draw waterfall, box plot, band, mixed bar and line, forecast, goal, and range selection charts in chat and Dashboard views.
- Refresh one Dashboard card from its header without starting an agent turn, and inspect chart values in a paged data table.
- Open a `boco://mcp/install` link in a review form before saving an HTTP MCP server. Refuse command, SSE and credential links.
- Let each server's primary agent check its chats and assigned mail for deadlines, replies and schedule conflicts. Keep drafts private, apply alert hours and optional spending limits, and verify replies before a deadline.
- Prepare Outlook Mail and Calendar through Microsoft Graph on the host. BO&CO uses its own Microsoft Entra Client ID by default, and sends an Outlook draft only after owner or admin approval.
- Show Outlook Mail and Calendar at the top of the default app list with built-in icons, and add Meet actions to the chat slash menu when the host supports them.
- Join Google Meet as a separate guest from an agent chat, transcribe speech, answer in Meet chat, and save meeting notes and files in a work thread. On a joined server, the host must also have this version.
- Answer when a Google Meet participant calls BO&CO by name aloud.

### Changed

- Show routine runs as compact cards. Open a group to see its newest five runs, then show earlier runs in batches.
- Put Use as backdrop in a chat page's More actions menu to prevent an accidental change.

### Fixed

- Stop ends a Claude task even when Claude has already closed its chat. Before, the task and its queued messages could stay open until BO&CO restarted.
- Close replies left in progress after their turn ends, including after a restart.
- Jump to unread opens the NEW line above progress updates in a long chat or channel. Before, it could show only the end of the reply or stay at the old position.
- Wait for an OpenCode model while OpenCode is still loading it. Before, the turn could stop because the model was not yet listed.
- Keep long chats fast on a custom model endpoint by avoiding finish and title requests that use the same model and displace its prompt cache.
- Refresh the skill list when you return to an agent's chat, so a new shared skill appears in the $ menu.
- Free a restored browser tab when its saved page does not answer. Before, later actions on the tab could stay blocked until it was closed.
- Load large routine calendars in pages on an updated host, so schedules do not delay other server requests. Older hosts keep the existing calendar path.
- Measure an HTML preview at its requested width, even when it is wider than the display. This prevents a tall empty capture on Linux.
- Start with a mailbox larger than the JavaScript string limit, and finish database checks faster on slow storage when enough memory is free.
- Keep a new LAN connection open when an earlier connection attempt times out after the client reconnects.
- Stop waiting after 20 seconds when a GitHub tool server stalls during connection, and retry with a new connection next time.
- Let an agent finish a request about an attached picture without treating the picture itself as a task.
- Show the newest search result from each chat before older results, so an agent can find a side thread.
- Show a useful Hermes error when its model gives no reason, without blaming an MCP server.
- Tell an agent when every question on a detached card was skipped, so it can continue.
- Use the selected Interface font in the Dynamic Island.
- Name the custom answer field "Other" on question cards.
- Explain when New chat from a side thread starts a fresh main chat, with an action to open it.
- Capture a whole browser page and selected element during tab recording at a larger page scale.
- Name the folders added in agent settings when an attachment path is outside the agent's allowed locations.
- Show "No output" when a workflow agent step finishes without a reply.
- Name an invalid field when an agent opens a wait with that field.
- Ask an agent to use another sign-in method for a passkey on macOS or Linux, where the BO&CO browser cannot complete that step.
- Explain that a whole drive cannot be added as an agent folder and ask for a folder inside it.
- Give Devin and custom Devin agents 12 minutes to finish a quiet step before reporting a stall.
- Apply Claude's saved "Compact chats at" setting when an environment variable also sets its context size.
- Keep Hermes question cards open when its 30-second MCP call limit ends, then deliver the answer in a new message.
- Move a Hermes agent to its backup model when Google AI Ultra reports its monthly allowance for third-party apps is used up.
- Release queued messages after a stopped turn and model change, without running a pending message twice.
- Recover a provider session that rejects a duplicate tool result while preserving chat history and avoiding a second tool action.
- Start a fresh Gemini session when its image history exceeds the inline media limit. Retry a request that did no work.
- Choose a visible model when an agent or local automation names a provider without a model.
- Show the stop reason directly under a stopped reply in the mobile chat.
- Remove Markdown marks from a reply sent to a paired watch or widget while keeping paragraphs and lists.
- Send many Dashboard choices from one list as one request, and show the reason when a request is too long.
- Keep a docked file preview responsive by removing its blur transition.
- Show visible sign-in dialogs in browser snapshots even when the page incorrectly marks them hidden from screen readers.
- Show "Sign in again" when an added provider account loses its sign-in during a usage read.
- Retry Gemini usage soon after its provider recovers or the computer wakes.
- Count Codex subagent tokens once for each model and count Claude helper work after a session resumes.
- Tell an agent in an incoming MCP task when BO&CO tools are off, while keeping argument errors and permitted delegation working.
- Read a waiting question card aloud once during a GPT live voice call, without reading a closed or secret card.
- Draw donut and doughnut chart input as a pie chart and save a dashboard card with the compatible pie type.
- Tell Pi agents that tools loaded by an earlier MCP search remain available when a later search finds no new tools.
- Tell an agent why it cannot use a shared computer during a mixed turn, and give a reachability reason when the person's computer is unavailable.
- Name the owner agent when a webhook routine belongs to another agent, so the caller does not wait for the owner's signing key.
- Describe which trigger kinds appear in read_workflow, so an agent does not mistake an empty list for a broken GitHub or chat trigger.
- Show each finished task answer when an agent has queued a follow-up, and show that the task still has work until the follow-up ends.
- Name the accepted avatar colors when an agent asks for a color that BO&CO does not offer.
- Send the preview picture of an X video or GIF to the X agent when the picture comes from pbs.twimg.com.
- Fix Outlook sign-in and MCP probing so the internal MCP address does not block the Microsoft authorization page.
- Explain when Google blocks a Meet guest before the host can admit it, and suggest Open meeting access as a possible remedy.
- Send the same browser identity format as OpenBot when BO&CO opens a Google Meet guest tab.

## [0.2.0] - 2026-12-23

### Added

- Use BO&CO without an OpenBot account. Chats, files, and the database stay on the local host.
- Pair a phone or private-network browser with a six-digit code. The paired browser can open the full workspace.
- Create and install local plugins from GitHub manifests, then use their slash commands in chat.
- Run /graphify on an agent folder to build a code graph and open its report without model tokens.
- Browse the built-in catalog and install any of its 29 agents and 41 skills without an account service.
- Add mobile Home Screen widgets that agents can create.
- Use guided /git commands to review, plan, approve, and run Git actions.
- Open agent folders in Files and use separate CMD tabs that keep their own shell and folder.
- Show BO&CO CPU and memory use beside machine usage, including agent child processes.

### Changed

- Install BO&CO beside OpenBot. New BoCo and BoCo-Dev profiles use boco.db and keep their data separate.
- Open BO&CO email links with boco://email and show BO&CO names in the app and its connectors.
- Use Vietnamese by default, with English and Simplified Chinese available. Agents follow the selected language in replies, greetings, and voice.
- Put the Marketplace on the desktop page rail and show plugin pictures in the catalog.
- Let a paired browser transfer chat and Library files through an encrypted local session, issue another pairing code, and revoke its access.
- Show the installed version, build type, and offline release notes in Settings > Updates. Update checks stay off until BO&CO is released.
- Hide tools that require the former account service and disable cloud site publishing in local BO&CO agents.
- Bring OpenBot 0.92.0 chat and agent improvements into BO&CO while keeping local data and plugins.
- Stop unused OpenBot Cloudflare deployment workflows in the BO&CO repository.

### Fixed

- Keep the paired browser connected while typing and show its first chat sync without waiting on a second event.
- Show messages from the local owner as that owner in desktop and browser chats.
- Use the current folder for /graphify when no path is given and show /git commands when a new chat starts with a slash.
- Show the BO&CO version instead of the Electron version in Settings > Updates.
- Correct Vietnamese labels and section headings on desktop and mobile.
- Explain when mobile updates are unavailable because BO&CO has no OTA update server.
- Update Vite to 8.3.7 to fix GHSA-p4f5-76q4-ffq7 in the development server.

## [0.1.0] - 2026-12-20

### Added

- BO&CO starts as a fork of OpenBot 0.90.0 with its own version history.
