### Added

- Show the installed BO&CO version, build type, and offline release notes in Settings > Updates. Keep update checks and automatic updates unavailable until BO&CO is released.
- Add mobile widgets that agents can make for the Home Screen.

### Changed

- Update BO&CO with new chat and agent features while keeping local data, Graphify, and plugins.
- Open email links in BO&CO through `boco://email` instead of `openbot.run`.
- Remove the Lomasub-open speech model from desktop and mobile.
- Remove the old account-backed feedback sender and cloud-only agent services from the desktop runtime.
- Add a private-network browser chat with six-digit pairing codes, encrypted local sessions, and no OpenBot account sign-in.
- Load local server settings without requesting an OpenBot account session.
- Open the existing agent, schedule, workflow, library, email, dashboard, usage, and server settings screens in the paired private-network web client. Keep account billing and hosted-server controls out of this client.
- Transfer chat and Library files through the encrypted local browser session in bounded chunks.
- Let a paired web owner create another six-digit browser pairing code from server settings.
- Let a paired browser disconnect and revoke its local session from server settings.
- Correct Vietnamese labels in local server settings and the schedule empty state.
- Deliver the first chat sync event after the local Team API event socket opens, so the browser chat does not stay on its loading screen.
- Keep the local browser connected while typing in chat by sending the Team API typing event in its wire format.
- Show the full workspace after pairing and remove the temporary minimal chat screen.
- Show local owners' messages as their own messages in desktop and paired web chat.
- Explain that proactive follow-ups can use a third-party model API without OpenBot credits.
- Show added agent folders in the conversation Files pane. Open more CMD tabs from the side panel plus menu. Each CMD keeps its shell and folder when agent folders change.
- Add a saved switch in the machine resource popover. It shows BO&CO's RAM and CPU use, including agent child processes, as a small percent beside the machine percent and a white marker on each meter.

### Fixed

- Show the BO&CO app version instead of the Electron version in Settings > Updates during development.
- Capitalize Vietnamese section headings on desktop and mobile, including “Chính tả”.
