### Fixed

- Read the bilingual BO&CO release notes on the public changelog page, so it lists each version and its changes.
- Keep a Google MCP account signed in when a tool asks for access that BO&CO cannot grant, and tell the agent when signing in again cannot help.
- Let channel agents forget selected saved memories when channel memory is full.
- Keep background OpenCode subagents on their chat cards after a turn ends.
- Retry Slack and Discord mobile setup messages that stopped before they were sent.
- Let updates finish when queued channel tasks cannot make progress.
- Resolve the Expo Widgets project path before building its layout registry.
- Pause the Your Year promotional plush animation when it is outside the sidebar.
- Use a stable ZIP entry date across time zones in the production catalog.
- Keep Codex Workspace only jobs running on Linux after the agent turn ends. Before, a long job could stop when BO&CO released the Codex process.
- Show the recipient's name and picture in Sent email rows, including when using a joined server that supports this update. Before, these rows showed the sender.

### Added

- Open a local BO&CO changelog website from What's New or Help. Read each version's detailed notes in English or Vietnamese without an internet connection.
- Use experimental email on a paired BO&CO phone, including reading, sending, folders, drafts, and account settings.
- Rotate the agent browser to landscape on a phone.
- Choose BO&CO as the default Android digital assistant and open a paired local agent with the assistant button or gesture.
- Choose whether the Back gesture opens the sidebar or returns to Agents.

### Changed

- Update Electron to 45.8.1 and Vite to 8.3.8, matching the runtime and build fixes included in OpenBot 0.93.0.
- Unload idle OpenCode folders after ten minutes when the installed OpenCode version supports this setting and the user has not set another timeout.
- **Install a new BO&CO mobile build to use browser rotation and Android Assistant.**
