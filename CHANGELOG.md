# Changelog

All notable changes to BO&CO will be documented here. The project follows
[Semantic Versioning](https://semver.org/). Notes for the next release are in
[`changelog.d/`](changelog.d/README.md).

BO&CO starts its own version history at `0.1.0`. The OpenBot history before the fork is in
[the upstream changelog archive](docs/upstream-openbot-changelog.md).

## [Unreleased]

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
