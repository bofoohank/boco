### Added

- Ask an agent to create a sidebar folder inside another folder, or move a folder with its agents and channels into or out of one. Existing folder limits still apply. Update the joined server to use these tools there.
- Connect Plugent from Marketplace > Apps with a browser sign-in to use the business apps connected in your Plugent account.
- Connect Monid from Marketplace > Apps with a browser sign-in to find and run data tools. Paid tools use your Monid balance.

### Changed

- Start local stdio MCP servers when a tool is first used. Reuse validated tool lists for idle chats and refresh them when the server or its settings change.

- Prepare the desktop page while services start, keep its entry script waiting for IPC and settings, and reduce module file loading during startup.

- Chats with many code blocks keep syntax colors only near the visible area, reducing retained rendering work. Code selection, copying and streamed replies still work.

- Scheduled dashboard and widget refreshes reuse the login shell PATH while its profile files are unchanged, for up to one hour. A manual start refreshes an extended cache.

- Headless servers close unassigned provider processes after discovery, while keeping their model lists and starting them again when needed. Providers used by an agent keep their existing idle limits. Update the joined server for this improvement.

- Headless servers skip the main window and desktop controllers, load desktop IPC only when needed, and defer renderer session setup. Agent browsing and host services stay available. Update the joined server for this improvement.

- Load the WhatsApp SDK only for a saved number or a WhatsApp action. Share concurrent loads and close a runtime that finishes loading after stop.

- Apply HTTP response extensions before the final JSON encoding and reuse sync response objects. Keep older clients and visibility filters compatible.

- Reuse validated channel message metadata during sync. Keep the existing page path for older clients, unreadable rows and large frames.

- Decode joined-server sync changes in batches and reuse decoded message rows. Skip mailbox reconciliation for plain stream updates when the mailbox has no work; keep reaction and exchange updates.

- Load email and newer MCP libraries only when needed to reduce startup work. Keep SMTP shutdown safe while a library loads.

- Server sync reuses encoded snapshots and log updates for clients with the same view, reducing repeated work. Update the joined server for this improvement.

- Completed replies enter the search index in the background, with fewer database writes while replies stream. Search finds completed replies while indexing is pending. Update the joined server for this change.

- Grok waits up to 10 seconds for apps before its first message. Stop keeps an unsent prompt for the next message. Update the joined server for this change.

- Long replies use less repeated text work while streaming and keep the existing secret masking rules. Update the joined server for this change.

- Claude history reuses its saved local index when the transcript has not changed, avoiding a full index rebuild when a long chat opens again. Update the joined server for this improvement.

- BO&CO stores fewer records for Codex requests at the same rate in a turn. Usage reports still count each request, token and cost. Update the joined server for this change.

- Browser captures sent to agents use JPEG when the image is opaque and the JPEG is at most a third of the PNG size. Saved screenshots stay in PNG format. Update the joined server for this change.

### Fixed

- Update WebSocket and updater YAML dependencies with security fixes. Update affected mobile and build dependencies and check their existing consumers.

- Clean up helper sessions that BO&CO opens in Hermes for checks, profile generation and memory review. Keep chat sessions and the selected Hermes profile; retry a busy cleanup once.

- Pause new agent turns on a Mac under critical memory pressure, release idle work and resume queued messages after memory recovers. Keep a note about background work that stopped.
- Restore Computer Use when its own socket files disappear, with bounded background retries and no restart for a slow or refused answer.
- Let browser pages save their sign-in before sleep, tab close or shutdown. Bound unload waits and keep session clearing effective while a tab closes.
- Reduce workspace summary and export work by sharing concurrent scans and skipping rebuildable dependencies, Python environments and caches. Keep ordinary folders named venv and show a notice when folders are left out.

- Add Docker init support to local MCP servers when Docker and the image support it, so container child processes can receive shutdown signals. Preserve explicit init settings and images that already use an init process.

- Fix a packaged desktop startup failure that showed “Not found”. Keep main-process chunks beside their entry files so renderer pages, preloads and workers use the correct paths.

- Respect Deny without automatically retrying the refused goal through another command or tool, while keeping later requests able to continue.

- Keep the newest valid channel summary after a message edit or deletion, so only the changed part of the history needs a new summary.

- Keep Claude follow-up messages that start just as the previous turn ends, including when another message arrives at the same time.

- Return completed routine results from their own threads to the main chat, and retry busy report writes after a restart without duplicate answers.

- Keep a changed API key from being restored by an old local copy, and recover saved model visibility settings when their file is damaged.

- Require an explicit WHERE clause for shared-table UPDATE and DELETE, and allow checked columns on an agent’s own tables while keeping ownership protection.

- Retry unsaved turn endings and recovered Codex routine results without duplicate completion events or clearing a newer turn.

- Verify attachment copies against the source, repair incomplete copies, and reject files that remain damaged.

- Keep provider switches responsive during a slow start, stop custom agents that are still starting, and report Claude MCP servers that fail after their initial pending state.

- Release memory retained by ended turns, browser recordings, private tabs and sign-in windows, and close old WhatsApp key caches after reconnects.

- Read Codex history in the background without overlapping slow searches after a restart. An unresponsive Codex process still gets replaced.

- Restart OpenCode when an agent loses access to an MCP app. Running work can finish, and new messages wait for a process with the updated permissions.

- Keep saved provider and messaging credentials after a temporary file read failure, and preserve unreadable entries when another key changes.

- Keep a working default model when adding a custom provider, prefer chat models, and preserve dollar signs and shell variables in approval previews.

- Stopping or archiving a waiting thread keeps its messages and attachments. Restoring the thread does not run those requests again. Agents can read and find waiting messages without starting their work. Update the joined server for this fix.

- A teammate’s reply is kept when the receiving provider cannot start. BO&CO retries, then includes an unread result in the next message of that chat without repeating it after it is read. Update the joined server for this fix.

- A queued message stays queued when its start cannot be saved. BO&CO retries with a delay instead of looping, and keeps the message through restart. Update the joined server for this fix.

- Model changes are kept while an idle provider starts again. Pi also keeps active work after computer sleep, while a truly stalled turn still times out. Update the joined server for these fixes.

- Storage measures long chats in small pages and yields between pages, so opening Storage does not hold the app while it reads a whole chat. Update the joined server for this fix.

- Large Pi messages and Claude history lines are read in chunks with less repeated text work. UTF-8 text, unfinished records and existing size limits are kept. Update the joined server for this fix.

- Shared tables refuse schema changes when ownership cannot be read. Agents cannot add or remove indexes on another agent’s tables or create new views; existing views remain readable. Update the joined server for this fix.

- Close local MCP command processes from older disconnected sessions after five minutes. Reconnecting cancels the timer; active tool calls and the newest session stay available. Update the joined server for this fix.

- Model lists follow changes to your OpenCode settings after its process stops. Temporary discovery clients close after reading the new list. Update the joined server for this fix.

- BO&CO can start OpenCode and install its updates when its start folder is not accessible. It uses an available home or temporary folder and keeps the selected app profile.

- Reading chat status keeps the idle deadline of a provider. An open thread no longer keeps the provider process in memory through repeated status reads. The next message resumes the saved session. Update the joined server for this fix.

- Close the browser message box renderer one minute after leaving the full browser view. A quick return reuses it; a later return restores the draft in a new renderer.

- Continue the original Gemini request on its backup after a background command reaches a usage limit. Keep it queued when no backup is set. A joined server must also use the new version.

- Show queued thread work and workflow wait reasons, with a known usage-limit reset time, to avoid duplicate work. A joined server must also use the new version.

- Gemini can leave out a silent HTTP MCP server after a background check, so later messages avoid waiting for it. Servers that need sign-in and running background work are kept. Update the joined server for this fix.

- Startup recovery uses a dedicated index for unfinished chat messages. Managed skills avoid repeated directory checks when already synchronized. Update the joined server for this improvement.

- Deleting chat or channel history also removes the CLI provider copy where supported. Codex archives chats. Some providers and older servers keep their copy. Other chats keep their data.

- OpenCode chats can continue after a provider cancels an image request. BO&CO shows a clear message, leaves the failed image out of the next request, and keeps backup model handling. Update the joined server for this fix.

- If you answer a question after the turn ends while your provider needs a sign-in, BO&CO queues your answer until you reconnect. Update the joined server for this fix.

- A server browser stays responsive to clicks and scrolling on a slow WebRTC connection by sending page pictures in order. Update the joined server for this fix.

- When GitHub refuses a used or revoked refresh token, the connection shows as expired and offers Reconnect. Temporary network and service errors keep the connection. Update the joined server for this fix.

- A GitHub token renewal that has started can finish and save its new tokens while the app quits or updates. Removing the connection still keeps it removed. Update the joined server for this fix.

- When a Telegram file is not sent, the agent gets the reason for that file, such as an empty or oversized file, a read error, a platform refusal or a relay failure. Partial sends and files with the same name are reported correctly. Uncertain uploads keep the warning against sending again. Update the joined server for this fix.

- When Cursor cannot run a model now, the chat explains the limit and the existing backup rules can handle the failure. Partial answers stay visible, and quoted error text stays an answer. Update the joined server for this fix.

- When Claude's safety rules block a channel lead's routing, the channel explains that earlier messages can cause the block and gives the steps to continue. Update the joined server for this fix.

- A server admin can ask an agent to create, change or delete a webhook routine in the main chat or a thread that a person opened. Refused requests explain the required role or chat context. Update the joined server for this fix.

- When OpenRouter's prompt injection guardrail blocks a request, the error explains the block, shows safe pattern names when available, and tells you how to continue. Other refusals keep their existing messages. Update the joined server for this fix.

- An agent in a channel can receive a later step of the same request after its own task ends. The caller first gets the earlier answer and names that task in the next step. Work that is still active stays protected from duplicate assignments. Update the joined server for this fix.

- An agent on a lower backup can move back up to a higher backup when it recovers and new work waits. It keeps its own model as the return target. Failed moves fall back again with a longer wait before another try. Ask before switching still applies. Update the joined server for this fix.

- In a long Slack thread, agents get the opening message and the newest replies available within the existing page limit. Duplicate messages are removed, and a later page error keeps the context already read. Update the joined server for this fix.

- When an OpenCode model cannot read an image and saves the reason only in its session data, the chat explains the image limit and how to continue. A request with no saved image reason keeps its existing error. Update the joined server for this fix.

- When Hermes cannot start because its protocol packages are missing, the error shows the repair command that Hermes provides. Crash and Windows file-block errors keep their priority. Update the joined server for this fix.

- After a Gemini usage limit, an agent stays on its backup model while 1% of quota or less remains. A restart also keeps this hold. The agent can return when quota recovers or the known reset arrives. Update the joined server for this fix.

- Stop ends a Pi turn even when Pi refuses to clear its message queue. An error from the stop command still shows. Update the joined server for this fix.

- A channel task shows a failure when a Codex or Claude Code hook blocks its request before work starts. It keeps the reason and does not retry the blocked request. Work and results already posted keep their outcome. Update the joined server for this fix.

- When a routine closes a wait while the main chat is busy, the later event can end quietly if no work remains. It no longer asks you to repeat finished work. Other errors and replies still show. Update the joined server for this fix.

- Pi can find a connected MCP server's tools when a model asks through a BO&CO search or call. The model gets the direct tool names and can then call them. Update the joined server for this fix.

- Pi can start when a user extension asks a question before Pi can read replies. Later questions still ask you. Update the joined server for this fix.

- A request to a busy agent waits for its own turn. Each requesting agent gets the answer to its own request. Update the joined server for this fix.

- If this computer cannot read a custom provider's saved credentials, you can enter a new API key or headers and save. Enter all credentials that the provider needs again. Other edits keep the sealed credentials. Update the joined server for this fix.

- ChatGPT agents can see the fields and operations of large app tools, such as design edits. Update the joined server for this fix.

- Pi, DeepSeek, Inception and OpenRouter keep one reply after a connection retry, also in channels. A complete answer replaces the earlier attempt; when no attempt completes, the longer partial answer stays. Update the joined server for this fix.

- An agent's routine can request a new chat when Agent starts new chats is on. The request waits for the routine to end and for the main chat to be free. Stopping the routine cancels its request. Existing chat and thread modes stay the same. Update the joined server for this fix.

- Channels can route a message with the lead's saved model while a custom agent loads its model list after a start. A model absent from the confirmed list still shows the existing error. Update the joined server for this fix.

- When you add a Google Workspace mailbox on your own domain, email setup prefers Gmail settings from its mail records over the web host settings. Update the joined server for this fix.

- When Pi cannot finish setup before a message, it shows a plain timeout message. API key agents name their provider in that message. Update the joined server for this fix.

- Channels report a connection problem when the lead model fails a certificate check during routing. Update the joined server for this fix.

- Plan and choice questions from a custom ACP agent now ask you, also with Full access. Full access no longer selects the first choice. Dismissing or stopping the question does not approve its plan. Update the joined server for this fix.

- Agents can find earlier chat files by their name or type, also when the message has no text. Search results include the attached files. Update the joined server for this fix.

- A Hermes chat can recover when its apps take too long to connect. BO&CO opens the chat first and then attaches the apps. A saved chat can retry after a restart; a history read does not retry after it has sent messages. Update the joined server for this fix.

- A quiet Grok routine ends when its model first retries an empty reply, after open tools and questions finish. A failed run keeps its retry status. Update the joined server for this fix.

- Codex can start chat and background requests when its own MCP servers are off. A server with the same name can still use the BO&CO settings and its tool policy. Update the joined server for this fix.

- Automatic skill reviews ask you before saving text that the secret filter would change, or new filter markers copied from the chat. This keeps the review from saving a skill with missing code or text. Existing filter markers can stay. Update the joined server for this fix.

- A custom ACP agent that accepted a request can end an automatic plan continuation with no further reply. The chat shows that its plan has open steps, instead of a warning to send the request again. An empty first request still shows its error. Update the joined server for this fix.

- Keep a finished request completed when Stop arrives while BO&CO is still saving the end of its turn. A late start record no longer marks the request as interrupted. Update the joined server for this fix.

- When Codex refuses its settings, the error can show its reason, with secrets masked and private folder paths removed. Correct the settings and send the message again. Computer Use keeps its option to turn the feature off. Update the joined server for this fix.

- A Codex request with a tool output that has no matching tool call can move to a new session with the chat history. It retries when no work has started. After tool work, it shows a plain error and uses a new session for your next message. Update the joined server for this fix.

- An agent with open plan steps waits when the finish check finds that it needs your approval, answer or action. It can continue after your reply, also after a restart. A wait no longer shows an extra stopped-plan notice. Update the joined server for this fix.

- On Windows, provider CLIs can find Node.js installed while BO&CO was open. Refresh reads the registry PATH again, and version checks, starts and sign-in use the same PATH. A server on Windows also needs this update.

- Claude can show new models within about 10 minutes after you update Claude Code, with no restart. Open sessions keep the model names of their CLI version. Update the joined server for this fix.

- A chat refreshes its session once per skill or runtime update while another chat of the same agent is busy. Update the joined server for this fix.
- An agent that only promises work in Chinese can run a finish check and continue. Waits, approval requests and finished work keep their existing behavior. Update the joined server for this fix.
- Slack channel lists state when more than 500 channels exist, so an agent can ask for a missing channel link or ID. Update the joined server for this fix.

- Gemini finish checks and memory reviews use Hydrogen when it is listed and costs less. Other background tasks keep their model. Update the joined server for this change.
- Repair a managed provider runtime when its executable or version folder is missing.
- Claude Pro can select known Opus versions when Claude omits them from its model list. Custom API settings and model restrictions still apply. Update the joined server for this fix.
- New Claude history imports skip API error lines, including weekly-limit notices, while keeping replies cut short by the output limit. Previously imported lines stay in place. Update the joined server for this fix.

- Finish checks keep more of long requests and later corrections, use current saved instructions, and show the folder where a command ran. Shared files that only ask for feedback no longer start extra work. Approval stays limited to the work you approved. Update the joined server for these changes.
- Finish checks keep the option selected on a question or card, without including typed or secret answers. A choice to provide information later no longer counts as the missing information itself. Update the joined server for this change.
- Background text requests send fewer unused instructions to ChatGPT. One-time Claude text requests no longer write an unused prompt cache; structured answers and meetings keep caching. Update the joined server for these changes.
- Find models now reads `supports_image_input` from custom model servers. Models that report image support can use images without a manual correction. An explicit input list still takes priority. For an existing model, find models again and save the provider. Update the joined server to use this fix there.

- When another program keeps the database busy, scheduled agent and channel routines wait and try again. A saved run keeps its identity and check-script result, so a retry does not run the check twice. Update the joined server for this fix.

- A routine whose end date arrives while the database is busy waits to save its end notice. It does not start an expired run after the lock ends. Update the joined server for this fix.

- A database lock shows a plain message with a retry step, including for joined-server requests. Other database errors keep their existing messages. Update the joined server for this fix.

- When Google ends a saved Gemini sign-in, BO&CO asks you to sign in again. Queued messages and routine runs can continue after sign-in, even if an older open session still answers. Update the joined server for this fix.

- When Gemini cannot reach Google to check sign-in, routine runs wait and retry after 5, 15 and 30 minutes. The final error gives network, VPN and proxy checks. Open chats keep working, and a failed move up can return to a lower backup. Update the joined server for this fix.

- On Windows, an installed OpenCode wrapper that waits for input to end no longer replaces a working managed copy after a misleading version check. Update a joined server on Windows for this fix.

- When an agent requests its own model as a backup, the profile tool explains why that choice was left out. This also covers the model that the agent will return to after using a backup. Other accounts remain separate choices. Update the joined server for this fix.

- Outlook Mail tools can list folders at every level, create a folder and move mail to it by ID. Folder lists include paths and page controls; an existing sibling with the same name is reused. Message results show their folder ID. Update the joined server for this fix.

- A user message in the same queue no longer fails a routine that waits to retry provider startup. Messages can use the open chat while the routine waits. The routine keeps its retry limit and saved delivery; Stop still cancels it. Update the joined server for this fix.

- After ChatGPT stops for idleness, BO&CO checks that the installed Codex still has its command host. If it is missing, BO&CO can use its managed copy or show that a download is needed. An executable path you chose keeps its override. Update the joined server for this fix.

- OpenCode can keep a running shell command past the 30-minute open-step limit. App calls, pending steps and background turns with a lost approval keep their deadline and report a failure if stuck. Stop still ends a hanging command. Update the joined server for this fix.

- When an agent or LLM workflow step has several text inputs, each input names its source step. Empty and failed inputs keep their place, and reconnecting a line keeps the name with the correct input. Other step and output formats stay the same. Update the joined server for this fix.

- When Gemini connects but returns no models, Providers can explain that Google needs account verification, refuses the account or cannot be reached. Connect lets you choose another account after a refusal and keeps an account that needs verification. Update the joined server for this fix.

- ACP model discovery reuses its temporary folder across app starts, so Cursor does not add a new trusted folder each time. Existing files and linked folders cause a private fallback. Update the joined server for this fix.

- Chat apps keep quiet when an agent ends with `[[no-update]]`, including after progress notes. The send tool refuses quiet markers as post text. Update the joined server for this fix.

- On a personal WhatsApp number, a turn with no answer or a teammate handoff posts no internal status text as the owner. A dedicated number keeps its notices, and real answers still go out. Update the joined server for this fix.

- The Claude compaction notice clears when Claude skips compaction or ends the turn without a result. A later compaction result and permission-mode changes keep the correct state. Update the joined server for this fix.

- Amounts with a trailing dollar sign keep their text and links in chat, previews and Live Activities. Real formulas still render as math.

- Agents get clear guidance when a memory change waits for the turn to complete. The guidance explains why a read in the same turn still shows saved memories. Update the joined server for this fix.

- Pi keeps loaded app tools when a chat resumes after an idle stop or restart. Stop can end the wait for a slow app, and the next turn can load its tools again. Update the joined server for this fix.

- Pi app tools accept structured object or array arguments when the model sends them as JSON text. Fields that accept text keep their text, and invalid arguments still fail validation. Update the joined server for this fix.

- Attached file names keep emoji and symbols such as parentheses, commas, & and #. Unsafe characters are still replaced, and long names are shortened at character boundaries. Update the joined server for this fix.

- Pi no longer treats a gateway’s summed token usage above the model window as a full chat. A no-op compaction can finish, while valid full-context errors still show. Update the joined server for this fix.

- Stop closes a pending Pi extension question and treats it as not approved. The next turn can ask a new question. Update the joined server for this fix.

- An agent can use the Vault keys that were written, even if another key copy cannot be saved. A shared copy is used only when its current value and access match. Update the joined server for this fix.

- Codex explains a policy refusal even when it arrives only at the end of a turn. It keeps the chat recovery action and masks saved values before shortening the reason. Update the joined server for this fix.

- Codex hides repeated model metadata warnings while keeping warnings that need action. Update the joined server for this fix.

- Kiro keeps a running command open for up to 30 minutes, while progress, a pending approval and an active subagent can continue. A hung command ends with a clear error, and the next message can run. Update the joined server for this fix.

- Cursor shows an error when it ends a user request with no answer. Empty plan continuations and teammate updates that need no reply stay quiet. Update the joined server for this fix.

- Grok refreshes its model list while its process is running. A temporary partial list keeps a selected model; a model missing across starts can still move to a backup. Update the joined server for this fix.

- Gemini recognizes newer used-up quota messages, including a 5-hour usage limit. The existing limit handling can use the correct cause. Update the joined server for this fix.

- Closing a crashed browser tab now ends actions still waiting for that tab. Other tabs and agent work can continue. Update the joined server for this fix.

- Keep personal skills separate from shared agent template skills, and preserve edits when installing a template again.
- Recover routine schedules after the system clock moves back, and bound the wait when interrupting a starting teammate.
- Recover empty Codex rollouts and stop repeated Pi output. Cancel Pi compaction when its deadline expires.
- Retry unanswered MCP token renewal in the background while preserving token rotation and revoked access.

- Ask before replacing or removing an installed skill with local edits. Preserve edits made while approval is open.
- Return failed messages and task text to the composer with their files, and flush saved drafts to disk in batches.
- Read attached PDF text through a bounded worker with provider-specific guidance.

- Keep a closed wait result through recovery, wake the correct chat once, and remove queued requests from deleted agents.
- Keep valid custom providers when a saved endpoint is damaged. Show the damaged endpoint for removal and preserve its saved record until then.
- Show all saved custom provider models to clients with the new capability. Keep models that older clients cannot list when they save changes.
- Refresh MCP tool descriptions and schemas after a test, repair failed Codex MCP connections on the next idle turn, and deny access for a damaged MCP access entry.
