# BO&CO 0.3.2 integration review

## Scope

The candidate is `feature/upstream-openbot-0941`, based on BO&CO dev commit `f4908491a8`. It keeps the application at 0.3.1 until integration. The complete inventory records 147 upstream notes: 138 ported, 7 already present, 1 not applicable and 1 deferred. The Fixed subset has 135 ported, 6 already present and the same two exclusions.

The hosted-server temporary-directory fix is excluded from this local desktop integration. BO&CO has no approved hosted-service deployment. The feedback account-session fix is not applicable because desktop feedback is null. The inherited owner-card integration test also cannot exercise its intended path: `UNAVAILABLE_LOCAL_TOOLS` excludes `send_feedback` and `withdraw_feedback`. Do not enable these tools to make the test pass.

## Checks and limits

Node, renderer, contracts, i18n and team-client focused type checks passed during the final import batch. The Telegram workflow test passed 17 checks. The channel notification test passed its Team API capability and queued-task checks. Release-note fragments and whitespace checks passed. English and Vietnamese desktop fragments have matching groups and item counts.

The WhatsApp test had stale OpenBot text assertions; these now use the BO&CO text emitted by the application. The fake Codex task-report classifier also still matched OpenBot, although `delivery-content.ts` emits BO&CO. Its classifier is corrected; its full regression remains unverified. The test overrides HOME and CODEX_HOME, so it was not rerun during this review.

The WhatsApp rerun passed its earlier failed-send and saved-author assertions, then stopped in the late loop-guard case at another stale OpenBot notice prefix. That prefix is corrected too. The full suite and the later restart-mention case still need a rerun; no full WhatsApp pass is claimed.

The channel-result-repeat check requires this worktree's running dev app, two visible agents and an available provider. Its missing app environment is not evidence of a product failure. The client Computer Use check needs the built cua-driver; browser visual checks need the app or Storybook. Linux and Windows behavior, mobile UI and live provider sign-in remain unverified locally.

No repository-wide local checks or build were run. CI must check the proposed merge. The workflow runs for pull requests targeting dev, not for a dev push alone. No CI result exists for the current uncommitted candidate.

## Proposed delivery

1. Commit the reviewed import and bilingual branch notes on `feature/upstream-openbot-0941`: `fix: port OpenBot 0.94.1 fixes to BO&CO`.
2. Push that branch and open a pull request targeting `dev`. Resolve required CI failures before merge.
3. Merge the approved branch into `dev` after checks pass.
4. On `dev`, prepare a separate patch commit: `chore: prepare BO&CO 0.3.2`. Update package.json, README source version, bilingual CHANGELOG entries and generated What's New and local changelog files. Consume the two desktop branch fragments.

The 0.3.2 notes will contain the reviewed branch fragment in each language, grouped as Changed, Removed and Fixed. They must state that updated joined-server features need the new host version. They must not claim that the hosted-server fix was imported or that BO&CO account services are enabled.

Tagging, publishing and building installers are separate actions. The existing release workflow disablement remains a documented prerequisite for later release preparation. This review does not verify its live GitHub setting.
