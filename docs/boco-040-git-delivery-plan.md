# BO&CO 0.4.0 Git delivery plan

## Scope and current state

The working branch is `feature/upstream-openbot-0968`, based on `64ab145bbaf24151d58c100da409068a8129cc84`. It contains the selected OpenBot 0.96.8 work, 20 priority groups, six later performance groups, dependency fixes, tests and review records. It does not import all 1,667 upstream release bullets.

After fetch, local dev and origin/dev both point to `f4908491a88e050ce0351cc3255c5faf1f2e2230`, version 0.3.1. The current feature branch has three earlier BO&CO commits that dev does not have, including the 0.3.2 preparation. The merge must keep that history. The current working version is 0.3.2. No version change or Git delivery action was made during this preparation.

The existing dev worktree is `.boco-build/worktrees/version-020`. It was clean at inspection. The main checkout uses another branch and will not be switched or changed.

## CI fixes included in preparation

The sibling branch `origin/feature/upstream-openbot-0950` has CI fix `092848a024031f037444e263dc23f254c85525c8`. Its CI run passed, but that commit is not an ancestor of this working branch. Its relevant fixes were applied to the working files without a commit or history change. A three-way preview kept the current tests and resolved the two overlapping files as follows:

| Area | Resolution |
| --- | --- |
| Plan continuation fixture | Keep current start-event logging and process-unique thread IDs; wait for the final turn to end |
| Agent context | Keep the current catalog limits; reduce each Claude/Codex instruction baseline by 249 bytes after the shorter existing CI wording |
| Released schemas | Add the existing BO&CO release snapshots alongside upstream snapshots; edit no released migration |
| Renderer | Use an explicit undefined task ID type; remove the unused language-step module and its Storybook references, as the existing CI fix does |
| CI and other fixtures | Split the plan test into two shards and retain the current route assertions and generated chart input |

The PDF redaction fixture now constructs a clearly synthetic key value. A scan of added lines and new files checks known key formats without printing values. This is a local pattern check, not a full external secret scan.

## Proposed Git actions

These actions require approval. No stage, commit, push, PR, merge, version change, tag or release has been performed by this plan.

1. Stage only the reviewed source, tests, notes and documentation. Use `.boco-build/git-preflight-040/candidate-paths.json` as the exact path list. Leave `electron.vite.config.ts.rej` untouched and unstaged. Do not include build output, DMGs, profiles, credentials or local evidence.
2. Commit on `feature/upstream-openbot-0968` with message `feat: integrate OpenBot 0.96.x performance updates`. Use `bofoohank <bofoohank@gmail.com>` as sole author and committer. The repository already has this identity. Keep pre-commit hooks enabled and inspect any fixes they make.
3. Push `feature/upstream-openbot-0968` to origin and set its upstream. Do not force-push.
4. Create a PR from `feature/upstream-openbot-0968` to `dev`, titled `feat: integrate OpenBot 0.96.x performance updates`. The exact proposed body is `.boco-build/git-preflight-040/pr-body.md`. This PR triggers CI; pushing the feature branch alone does not. Leave existing PRs 13 and 14 unchanged.
5. Wait for required CI on the exact feature snapshot. If it fails, fix and verify the cause before merge. Do not use the old 0.95.0 green run as proof for the new snapshot.
6. Fetch origin again, confirm the dev worktree is clean, and merge the approved feature branch into dev locally with a merge commit: `Merge feature/upstream-openbot-0968 into dev`. Use the same author and committer identity and keep hooks enabled. Stop for a new decision if dev contains changes outside the approved scope that cannot be safely combined.
7. On dev, prepare one MINOR version change from the merged 0.3.2 source to 0.4.0. Use commit message `chore: prepare BO&CO 0.4.0`. This version adds compatible features and substantial performance work; it is not a patch-only update.
8. Push dev to origin without force. Run the CI workflow for dev to check the final version snapshot. Report the PR, commit IDs and CI result.

This approval scope does not include main, tags, GitHub Releases, installer publication, mobile version changes, or deployment. No branch is deleted.

The approved commit and PR title is `feat: integrate OpenBot 0.96.x performance updates`. The commit body and PR description must state: Select updates from OpenBot 0.96.0–0.96.8, with priority on performance, stability and security. This change does not integrate all upstream updates.

## Exact version and note proposal

The complete preview is in `.boco-build/git-preflight-040/version-preview/`. It contains the proposed package.json, README, CHANGELOG and four generated note files. The preview passed the bilingual release-note validator and the What's New parity check. The actual files still show 0.3.2.

| File | Proposed change on dev |
| --- | --- |
| package.json | Set version to 0.4.0 |
| README.md | Set the source version at the start to 0.4.0 |
| CHANGELOG.md | Add 0.4.0 dated 2026-12-31 in Vietnamese and English, with matching groups and order |
| src/renderer/src/features/updates/whats-new-releases.json | Generate English 0.4.0 notes from CHANGELOG |
| src/renderer/src/features/updates/whats-new/vi.json | Generate Vietnamese 0.4.0 notes from CHANGELOG |
| src/main/boco-changelog-en.json | Generate the matching local English changelog page |
| src/main/boco-changelog-vi.json | Generate the matching local Vietnamese changelog page |
| changelog.d/feature-upstream-openbot-0968.md and its vi counterpart | Consume after moving all their items into CHANGELOG; keep mobile notes separate |

The exact note text is the current English and Vietnamese branch fragments. Each language has 3 Added, 18 Changed and 136 Fixed items. The full preview keeps every item and its order. Main themes are delayed provider/MCP startup, lower repeated work during streaming and sync, idle process and memory cleanup, Mac critical-memory protection, queue and routine recovery, provider fixes, Computer Use and browser session fixes, and dependency security updates.

The release date is a draft. Use the actual approved preparation date if execution happens later. Run `bun scripts/boco-whats-new-from-changelog.ts` on dev, then its `--check` mode. Keep mobile store and OTA versions unchanged.

## Validation and limits

Detailed evidence is in `.boco-build/git-preflight-040/` and `.boco-build/security-040/`. The source and focused checks are recorded in the review tables. Full lint, aggregate type checks, full suites and platform builds stay in CI. The existing app upgrade test uses a fixture profile and a local ACP provider; it does not certify every employee workflow or the auto-updater feed.

The old Dev perf6 DMG does not contain the dependency fixes or these later CI changes. A new distributable must be built from the approved version snapshot before employee rollout. This plan prepares Git and the version; it does not publish an installer.

## Local preparation result

| Check | Result |
| --- | --- |
| Released schema tests with BO&CO snapshots | 168 passed, one worker |
| PDF reader and synthetic redaction fixture | 21 checks passed |
| Plan continuation shard 2 | 58 checks passed, including the changed welcome/finish-check case; shard 1 stays in CI |
| Node and renderer type checks | Passed, run one at a time |
| Context budget | Passed after reducing Claude/Codex instruction entries by 249 bytes each; no limit was raised |
| Biome on preparation changes | Passed; the 1.2 MiB Team API fixture was checked separately with a per-command size limit |
| Frozen migrations | 81 released files unchanged |
| Bilingual 0.4.0 preview and current 0.3.2 What's New parity | Passed |
| Known secret format scan | No remaining matches in added lines and new candidate files; not an external secret audit |
| Source version and index | 0.3.2; no staged paths |

The final candidate manifest and file hashes are in `.boco-build/git-preflight-040/review.json`. The Git approval applies to this reviewed scope and the described version preparation. Recheck the snapshot before execution; report any material scope change.
