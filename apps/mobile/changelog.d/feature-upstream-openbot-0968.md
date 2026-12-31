### Added

- Find Plugent and Monid in Marketplace > Apps. Both use a browser sign-in. Paid Monid tools use your Monid balance.
- Ask an agent to create or move nested sidebar folders. Update the joined server to use these tools.

### Changed


- Scheduled dashboard and widget refreshes on the host reuse the login shell PATH while its profile files are unchanged, for up to one hour. Update the joined server for this improvement.

- Headless hosts close unused provider discovery processes and keep their model lists available. The server must also use the new version.

- Headless hosts skip the desktop main window and controllers to reduce startup work and memory use. Agent browsing stays available. The server must also use the new version.

- The host loads WhatsApp only when needed and keeps saved connections. The server must also use the new version.

- The host reduces repeated JSON encoding during sync and keeps older clients compatible. The server must also use the new version.

- The host reuses validated channel message metadata during sync. Older clients and large pages keep the existing path. A joined server must also use the new version.

- The host skips mailbox reconciliation for plain stream updates when the mailbox has no work. Reaction and exchange changes still update. A joined server must also use the new version.

- The host loads email and newer MCP libraries only when needed. A joined server must also use the new version.

- The server reuses encoded sync updates for clients with the same view. Update the joined server for this improvement.

- The server indexes completed replies in the background. Search finds them while indexing is pending. Update the joined server for this change.

- Grok waits for its apps before the first message and keeps stopped unsent prompts. Update the joined server for this change.

- Long replies use less repeated text work on the host while streaming. Update the joined server for this change.

- Claude history reuses its saved index when a long chat opens again. Update the joined server for this improvement.

- BO&CO stores fewer records for Codex requests at the same rate in a turn. Usage reports still count each request, token and cost. Update the joined server for this change.

- Browser captures sent to agents use JPEG when the image is opaque and the JPEG is at most a third of the PNG size. Saved screenshots stay in PNG format. Update the joined server for this change.

### Fixed

- Preserve dollar signs and shell variables in approval previews while keeping math in chat replies.

- Stopping or archiving a waiting thread keeps its messages and attachments. Restoring the thread does not run those requests again. Agents can read and find waiting messages without starting their work. Update the joined server for this fix.

- A teammate’s reply is kept when the receiving provider cannot start. BO&CO retries, then includes an unread result in the next message of that chat without repeating it after it is read. Update the joined server for this fix.

- A queued message stays queued when its start cannot be saved. BO&CO retries with a delay instead of looping, and keeps the message through restart. Update the joined server for this fix.

- Model changes are kept while an idle provider starts again. Pi also keeps active work after computer sleep, while a truly stalled turn still times out. Update the joined server for these fixes.

- Storage measures long chats in small pages and yields between pages, so opening Storage does not hold the app while it reads a whole chat. Update the joined server for this fix.

- Large Pi messages and Claude history lines are read in chunks with less repeated text work. UTF-8 text, unfinished records and existing size limits are kept. Update the joined server for this fix.

- Shared tables refuse schema changes when ownership cannot be read. Agents cannot add or remove indexes on another agent’s tables or create new views; existing views remain readable. Update the joined server for this fix.

- Close local MCP command processes from older disconnected sessions after five minutes. Active tool calls and the newest session stay available. Update the joined server for this fix.

- The host refreshes models after your OpenCode settings change while its process is stopped. The server must also use the new version.

- The host can start from an inaccessible folder while keeping its app profile. The server must also use the new version.

- Reading chat status no longer keeps an idle provider process running on the host. The next message resumes the saved session. The server must also use the new version.

- Continue the original Gemini request on its backup after a background command reaches a usage limit. Keep it queued when no backup is set. A joined server must also use the new version.

- Show queued thread work and workflow wait reasons, with a known usage-limit reset time, to avoid duplicate work. A joined server must also use the new version.

- Gemini can leave out a silent HTTP MCP server after a background check, so later messages avoid waiting for it. Servers that need sign-in and running background work are kept. Update the joined server for this fix.

- Startup recovery uses a dedicated index for unfinished chat messages. Managed skills avoid repeated directory checks when already synchronized. Update the joined server for this improvement.

- Deleting chat or channel history also removes the CLI provider copy where supported. Codex archives chats. Some providers and older servers keep their copy. Other chats keep their data.

- OpenCode chats can continue after a provider cancels an image request. BO&CO shows a clear message, leaves the failed image out of the next request, and keeps backup model handling. Update the joined server for this fix.

- If you answer a question after the turn ends while your provider needs a sign-in, BO&CO queues your answer until you reconnect. Update the joined server for this fix.

- Server browser pictures arrive in order on a slow WebRTC connection, so clicks and scrolling keep working. Update the joined server for this fix.

- When GitHub refuses a used or revoked refresh token, the connection shows as expired and offers Reconnect. Temporary network and service errors keep the connection. Update the joined server for this fix.

- A GitHub token renewal that has started can finish and save its new tokens while the app quits or updates. Removing the connection still keeps it removed. Update the joined server for this fix.

- Agents get a reason for each Telegram file that is not sent, with correct partial-send and duplicate-name results. Uncertain uploads keep the warning against sending again. Update the joined server for this fix.

- Cursor model-limit errors show a clear message and use the existing backup rules. Partial answers and quoted error text are kept. Update the joined server for this fix.

- A channel explains when Claude's safety rules block its lead's routing, including how earlier messages can cause the block and how to continue. Update the joined server for this fix.

- Server admins can ask agents to manage webhook routines in the main chat or a person-opened thread. Refusals explain the required role or chat context. Update the joined server for this fix.

- OpenRouter guardrail errors explain the block and how to continue, with safe pattern names when available. Update the joined server for this fix.

- Channel agents can receive a later step of a request after their own task ends, while active tasks stay protected from duplicate assignments. Update the joined server for this fix.

- Agents can move back up their backup order when a higher backup recovers and new work waits. Failed moves fall back with a longer wait. Update the joined server for this fix.

- Slack thread context keeps the opening message and the newest replies within the existing page limit. Update the joined server for this fix.

- OpenCode can show the image limit when its model saved the reason only in the session data. Update the joined server for this fix.

- When Hermes cannot start because protocol packages are missing, its error keeps the repair command. Update the joined server for this fix.

- After a Gemini usage limit, agents keep their backup model while 1% of quota or less remains, also after a host restart. Update the joined server for this fix.

- Stop still ends a Pi turn when Pi refuses to clear its message queue. Update the joined server for this fix.

- A channel task fails with the reason when a Codex or Claude Code hook blocks its request before work starts. It does not retry the blocked request. Update the joined server for this fix.

- A queued event from a routine that already closed its wait can end quietly when no work remains. Other errors and replies still show. Update the joined server for this fix.

- Pi can find connected MCP tools when a model asks through a BO&CO tool, then call them by their direct names. Update the joined server for this fix.

- Pi can start on the host when an extension asks a question before Pi can read replies. Later questions still ask you. Update the joined server for this fix.

- Each request to a busy agent gets its own turn and result for its sender. Update the joined server for this fix.

- You can replace a custom provider's unreadable saved API key or headers. Enter all required credentials again. Update the joined server for this fix.

- ChatGPT agents can read the fields of large app tools. Update the joined server for this fix.

- Pi and API key agents keep one reply after a connection retry, also in channels and after the chat loads again. Update the joined server for this fix.

- An agent's routine can request a new chat after its run ends. A busy main chat waits, and stopping the routine cancels its request. Update the joined server for this fix.

- Channel messages can reach the lead while its custom agent loads models after the host starts. Update the joined server for this fix.

- Email setup prefers Gmail settings for a custom domain whose primary mail records identify Google Workspace. Update the joined server for this fix.

- Pi setup timeouts now show a plain message with the provider name. Update the joined server for this fix.

- Channel routing reports a connection problem when the lead model fails a certificate check. Update the joined server for this fix.

- Custom ACP agents now ask plan and choice questions even with Full access. Dismissing or stopping the question does not approve its plan. Update the joined server for this fix.

- Agents can find earlier chat files by name or type, including files sent with no message text. Update the joined server for this fix.

- Hermes chats can recover from slow app connections on the host, including saved chats after a restart. History reads do not retry after sending messages. Update the joined server for this fix.

- Quiet Grok routines end at an empty-reply retry after open tools and questions finish. Failed runs keep their retry status. Update the joined server for this fix.

- Codex requests can start on a host with disabled private MCP servers. Update the joined server for this fix.

- Ask before an automatic skill review saves text changed by the secret filter or new filter markers, so it does not save a skill with missing content. Update the joined server for this fix.

- Show an open-plan notice when an automatic continuation of a custom ACP agent has no further reply, without asking you to send an accepted request again. Update the joined server for this fix.

- Keep a finished request completed when a late start record overlaps its turn end. Update the joined server for this fix.

- Show a safe reason when Codex refuses its settings, in English, Vietnamese or Chinese. Update the joined server for this fix.
- Recover a Codex session when a tool output has no matching call. A request retries only before tool work starts; after tool work, the next message uses a new session. Update the joined server for this fix.
- Keep an open plan waiting when the finish check finds that it needs your approval or action. Continue after your reply, also after a host restart. Update the joined server for this fix.

- When another program keeps the host database busy, scheduled agent and channel routines wait and keep the same run and check-script result. Update the joined server for this fix.

- A routine at its end date waits to save its end notice when the host database is busy. Expired runs stay cancelled. Update the joined server for this fix.

- A locked host database shows a plain message with a retry step. Update the joined server for this fix.

- When Google ends a saved Gemini sign-in, queued messages and routine runs wait for sign-in and can continue after it. Update the joined server for this fix.

- When Gemini cannot check sign-in because Google is unreachable, routine runs retry before showing network, VPN and proxy checks. A failed move up can return to a lower backup. Update the joined server for this fix.

- A Windows host keeps the working managed OpenCode when an installed wrapper waits for input to end. Update the joined server for this fix.

- An agent gets an explanation when its own model, including its saved return target, is left out of its backup list. Update the joined server for this fix.

- Agents can list nested Outlook folders, create a folder and move mail by folder ID, with paging and folder paths. Update the joined server for this fix.

- Messages in the same queue no longer fail a routine that waits to retry provider startup. The routine keeps its retry limit and can still be stopped. Update the joined server for this fix.

- A host can use its managed Codex or show that a download is needed when the installed Codex loses its command host during an idle stop. Update the joined server for this fix.

- OpenCode shell commands can run past the open-step limit. Other stuck steps and background turns with a lost approval report a failure; Stop can still end a hanging command. Update the joined server for this fix.

- Agent and LLM workflow inputs show the source-step name and keep their numbered place when a branch is empty, fails or is reconnected. Update the joined server for this fix.

- Gemini can explain why its model list is empty and guide account verification, a different account or a network check. Update the joined server for this fix.

- ACP model discovery reuses its temporary folder across host starts, with a private fallback for existing files or links. Update the joined server for this fix.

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

- Gemini recognizes newer used-up quota messages. Update the joined server for this fix.

- Closing a crashed browser tab no longer stops the host while actions wait for that tab. Update the joined server for this fix.

- Show unreadable custom provider endpoints so an administrator can remove them. Show saved endpoints with more than 64 models and explain the model limit before saving. These actions use optional host capabilities.
