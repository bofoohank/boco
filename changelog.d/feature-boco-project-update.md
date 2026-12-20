### Added

- Create plugins in a separate catalog, install plugins from GitHub manifests, and use installed plugin slash commands in local chats.
- Install Graphify from the plugin catalog and use `/graphify .` to build a local code graph.
- Show a localized Graphify result with graph statistics and links that open the graph and report in BO&CO without using model tokens.
- Browse and install the 29-agent and 41-skill catalog in the desktop app without the OpenBot account service.
- Use guided `/git` commands to review, plan, approve, and perform Git actions one step at a time.

### Changed

- Start BO&CO desktop versioning at `0.1.0`, independent of the OpenBot release number.
- Arrange plugins like skills, with search, a create action, and separate installed and catalog lists.
- Show plugin avatars when supplied, including an offline Graphify avatar.
- Show BO&CO as the product name in app text, provider messages, and the macOS remote desktop connection test.
- Write development artifacts under `.boco-build` and use BO&CO in account emails and Chrome extension metadata.
- Start new desktop profiles under `BoCo` or `BoCo-Dev` with `boco.db`, while leaving earlier BO&CO profiles untouched.
- Remove `openbot.db` from active default-server recovery and use BO&CO names for local settings and agent prompts.
- Use `boco-export` for new Hermes agent exports and show BO&CO in remaining connector messages and account emails.
- Hide desktop tools that need the former account service when BO&CO runs locally.
- Disable site publishing in local BO&CO agents, paired clients, and desktop requests.
- Use the selected BO&CO language for agent replies, greetings, side questions, and live voice; refresh agent sessions when it changes.
- Capitalize Vietnamese headings, keep app names such as Discord and 1Password in English, and show the Marketplace on the desktop page rail.
- New agent profiles do not add a bot co-author to commits by default. When enabled, the co-author is BoCoGit.
- Prefer English for commit messages and other text posted to Git or GitHub while keeping chat replies in the user's language.

### Fixed

- Run `/graphify` on the current folder when no path is given, then create its HTML graph and report.
- Typing `/` in a new chat thread now shows the available Git commands.
