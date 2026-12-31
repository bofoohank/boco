# BO&CO 0.4.0 dependency and upgrade review

## Result

The 26 high advisory entries in the previous report are fixed in the current source and lockfile. A new scan found 9 more high entries. These are also fixed. The final scan has **0 critical, 0 high, 39 moderate and 6 low** entries. The remaining entries need separate review; this is not a claim that the app has no security risks.

The 26 original entries affect 5 packages in mobile or build paths. They are not 26 confirmed desktop runtime vulnerabilities. The 9 new entries include desktop runtime packages. No audit ignore or severity suppression was added.

The version stays at 0.3.2. No commit, push, release or version change was made. Work was done without subagents.

## Package decisions

| Package | Scope | Old → fixed | Decision and evidence |
| --- | --- | --- | --- |
| @xmldom/xmldom | Mobile build: apple-targets → xcode → plist | 0.7.13 → 0.8.15 | Scoped override on @expo/plist; plist XML round trip passed |
| domutils | Mobile SVG: react-native-svg → css-select | 3.2.2 → 4.1.2 | Scoped css-select 5.2.2 → 7.0.0; actual SVG adapter selectors passed |
| image-size | Mobile build: legacy Metro assets | 1.2.1 → 2.0.3 | Override; actual Metro getAssetSize passed |
| node-forge | Mobile build: Expo certificates, CLI and devcert | 1.4.1 → 1.5.0 | Override; standard certificate generation and Node interoperability passed |
| parse5 | Build: legacy JSX DOM compiler / Storybook | 7.3.0 → 8.1.1 | Scoped override on babel-plugin-jsx-dom-expressions; HTML/SVG compilation passed |
| ws | Desktop runtime, WhatsApp and mobile tooling | 8.23.0 → 8.23.4; 7.5.14 → 7.5.16 | Keep each major; real loopback echo, compression, ping and close passed for 7 and 8 |
| js-yaml | Desktop updater and packaging/mobile tooling | 4.3.2 → 4.3.3 | Override; real updater YAML consumer passed |

The scoped overrides limit changes to the affected dependency branches. The SVG update changes css-select and its compatible DOM packages together. It does not force domutils 4 into css-select 5. The node-forge pin uses 1.5.0, which fixes the reported high entries, instead of adding an unnecessary later upgrade. Existing Effect pins and minimum release age settings stay unchanged. Updated package manifests declare MIT, ISC or BSD licenses; node-forge offers BSD-3-Clause as an alternative to GPL-2.0. BO&CO keeps its PolyForm Noncommercial license. The license inventory is in `licenses.json`.

## All 26 original high entries

Each row links to the advisory returned by the saved audit. Fixed means absent from the final lockfile audit and resolved to the patched version in the tested consumer. It does not mean an exploit was reproduced.

| # | Package | Advisory | Result |
| ---: | --- | --- | --- |
| 1 | @xmldom/xmldom | [GHSA-wh4c-j3r5-mjhp](https://github.com/advisories/GHSA-wh4c-j3r5-mjhp) | Fixed |
| 2 | @xmldom/xmldom | [GHSA-2v35-w6hq-6mfw](https://github.com/advisories/GHSA-2v35-w6hq-6mfw) | Fixed |
| 3 | @xmldom/xmldom | [GHSA-f6ww-3ggp-fr8h](https://github.com/advisories/GHSA-f6ww-3ggp-fr8h) | Fixed |
| 4 | @xmldom/xmldom | [GHSA-x6wf-f3px-wcqx](https://github.com/advisories/GHSA-x6wf-f3px-wcqx) | Fixed |
| 5 | @xmldom/xmldom | [GHSA-j759-j44w-7fr8](https://github.com/advisories/GHSA-j759-j44w-7fr8) | Fixed |
| 6 | @xmldom/xmldom | [GHSA-w2rr-34g9-rvrj](https://github.com/advisories/GHSA-w2rr-34g9-rvrj) | Fixed |
| 7 | @xmldom/xmldom | [GHSA-4w3w-2rp5-g8jm](https://github.com/advisories/GHSA-4w3w-2rp5-g8jm) | Fixed |
| 8 | @xmldom/xmldom | [GHSA-c7q8-3ch8-vqpv](https://github.com/advisories/GHSA-c7q8-3ch8-vqpv) | Fixed |
| 9 | @xmldom/xmldom | [GHSA-27p8-2357-5qqv](https://github.com/advisories/GHSA-27p8-2357-5qqv) | Fixed |
| 10 | @xmldom/xmldom | [GHSA-8344-3jmq-59r6](https://github.com/advisories/GHSA-8344-3jmq-59r6) | Fixed |
| 11 | @xmldom/xmldom | [GHSA-x4fp-j954-r2f4](https://github.com/advisories/GHSA-x4fp-j954-r2f4) | Fixed |
| 12 | @xmldom/xmldom | [GHSA-965w-775f-mr7g](https://github.com/advisories/GHSA-965w-775f-mr7g) | Fixed |
| 13 | @xmldom/xmldom | [GHSA-93r5-fhx6-vmg9](https://github.com/advisories/GHSA-93r5-fhx6-vmg9) | Fixed |
| 14 | domutils | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) | Fixed |
| 15 | domutils | [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) | Fixed |
| 16 | image-size | [GHSA-5p2g-fcmc-qvqq](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq) | Fixed |
| 17 | image-size | [GHSA-w3rx-r6r6-pgpr](https://github.com/advisories/GHSA-w3rx-r6r6-pgpr) | Fixed |
| 18 | node-forge | [GHSA-q5xr-2c22-5qfr](https://github.com/advisories/GHSA-q5xr-2c22-5qfr) | Fixed |
| 19 | node-forge | [GHSA-6jp5-wpxx-g65c](https://github.com/advisories/GHSA-6jp5-wpxx-g65c) | Fixed |
| 20 | node-forge | [GHSA-4f2g-8g52-xpr2](https://github.com/advisories/GHSA-4f2g-8g52-xpr2) | Fixed |
| 21 | node-forge | [GHSA-hvfg-x766-5wj9](https://github.com/advisories/GHSA-hvfg-x766-5wj9) | Fixed |
| 22 | node-forge | [GHSA-6pgf-8pq2-6hv6](https://github.com/advisories/GHSA-6pgf-8pq2-6hv6) | Fixed |
| 23 | node-forge | [GHSA-fmgx-xj44-xhxr](https://github.com/advisories/GHSA-fmgx-xj44-xhxr) | Fixed |
| 24 | node-forge | [GHSA-wh4r-fjr5-fj52](https://github.com/advisories/GHSA-wh4r-fjr5-fj52) | Fixed |
| 25 | node-forge | [GHSA-7v6x-962f-pq9p](https://github.com/advisories/GHSA-7v6x-962f-pq9p) | Fixed |
| 26 | parse5 | [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84) | Fixed |

## New high entries from the current database

The ws advisories each have separate entries for major 7 and major 8. Thus 4 ws IDs plus 1 js-yaml ID account for 9 audit entries.

| Package | Advisory | Affected installed branches | Result |
| --- | --- | --- | --- |
| ws | [GHSA-rx28-c24h-x234](https://github.com/advisories/GHSA-rx28-c24h-x234) | 7 and 8 | Fixed |
| ws | [GHSA-w7p6-25gg-jppr](https://github.com/advisories/GHSA-w7p6-25gg-jppr) | 7 and 8 | Fixed |
| ws | [GHSA-8862-65x6-997w](https://github.com/advisories/GHSA-8862-65x6-997w) | 7 and 8 | Fixed |
| ws | [GHSA-25qv-j4h4-x525](https://github.com/advisories/GHSA-25qv-j4h4-x525) | 7 and 8 | Fixed |
| js-yaml | [GHSA-2xrw-5p2q-h55j](https://github.com/advisories/GHSA-2xrw-5p2q-h55j) | 4 | Fixed |

## Installed consumer validation

A lockfile-only audit was not enough. Three obsolete nested installations still shadowed fixed packages after install: xmldom under the old plist path, parse5 under the JSX plugin, and ws under packages/whatsapp. Those three directories were moved into the ignored evidence folder, then a frozen install was run. The compatibility script checks the version that each real consumer resolves. No shared installation outside this worktree was changed.

| Check | Result | Limit |
| --- | --- | --- |
| Frozen install | Passed | Used --ignore-scripts; existing native runtimes were not rebuilt |
| Seven actual consumer checks | 7 passed | Local fixtures; no external service or native mobile device |
| Node and WhatsApp source/vendor type checks | Passed | No aggregate or mobile typecheck |
| Changed file Biome check | Passed | No full repository lint |
| Released schema upgrade tests | 164 passed, one worker | Source fixtures, not the employee production binary |
| Frozen migration check | Passed; 81 released files unchanged | No released migration was edited |
| Profile restart | 8 checks passed | Isolated fixture profile, no employee data |
| Credential read failure and unreadable credentials | Both harnesses passed | Synthetic credentials; no new OS Keychain run |

The profile fixture used the old setup agent name OpenBot. It now uses BO&CO to match the existing product rule. The product protection rule was not changed.

## Upgrade to the performance version

The employee baseline is **BO&CO 0.3.2, standard app**, as confirmed by the user. Source baseline 64ab145bbaf24151d58c100da409068a8129cc84 has package version 0.3.2 and schema 85. Tests cover schema 85 → current schema 87, all seeded table rows, foreign keys, FTS, repeated upgrade, rollback on an injected migration failure, retry, and refusal of a newer database without data changes. The general harness also covers all shipped source schemas.

The user supplied the exact standard installer at `/Users/bofoohank/File/Code/boco/boco/.boco-build/worktrees/upstream-openbot-0950/dist/BO&CO-0.3.2-arm64.dmg`. SHA-256: `9736f6e394b271544e4180498a8cab3ef78f15ab27219c64b4518304a20f3286`. Both metadata and ASAR confirm version 0.3.2, with app ID `app.boco.desktop`. The app was copied to an isolated install path and launched with a fixture profile and home. It created an agent, a local ACP fixture reply, a memory, an inactive routine and a synthetic Vault value. No mock Keychain switch was used, but storage inspection found the old `obk` fallback format and its existing `secret-storage.key`, not a Keychain-backed `v10` record. This is a legacy fallback-to-current compatibility test. Its database is schema 85, integrity_check is ok, and foreign_key_check is empty. The employee profile and installed app were not used. The old fallback result was observed in the isolated home; it does not establish how employee installations store their keys.

A new standard-identity app was built and packaged only for this upgrade test, without publish or signing credentials. The copied app was replaced at the same fixture install path. **Old app → new app → restart passed.** Agent identity, saved messages, memory and the inactive routine were preserved. A new chat reply and a manual routine succeeded with the local ACP fixture. The new app upgraded schema 85 → 87; integrity_check and foreign_key_check passed after upgrade and restart. Both builds report version 0.3.2 because release version changes are not approved yet. This checks app replacement and data migration, not the auto-updater feed or 0.4.0 version selection.

The first new launch showed macOS “Keychain Not Found.” A read-only comparison found a valid default login Keychain in the normal environment and no default Keychain in the fixture home. This was a test environment error. A temporary link inside the fixture home made its Library/Keychains refer to the existing user Keychain directory. No Keychain reset or default/search-list change was made. The user then approved the normal access prompt. The app read the old fallback Vault value, saved an updated synthetic value as a Keychain-backed v10 record, and read it after restart. The old fallback key stayed byte-for-byte unchanged, and no plaintext value was found in the envelope. No mock Keychain was used. The temporary link was removed after the test. All test apps stopped and the old DMG was ejected.

The previous Dev perf6 DMG predates these fixes. Its ASAR contains ws 8.23.0 and js-yaml 4.3.2. It must be rebuilt before it can test these security fixes. Its earlier startup and real Keychain results remain evidence for that older artifact only. A current `.app` was built for the upgrade test. No new DMG was made. Its complete ASAR inventory confirms only patched ws 8.23.4 and js-yaml 4.3.3 for these two packages.

Remaining release gates: a rebuilt distribution candidate with startup verification, the employee workflow checks with real providers/MCP/browser, CI on the selected snapshot, reproducible runtime pins, and the approved version/release note workflow.

## Evidence

Ignored local evidence is in `.boco-build/security-040/`: `audit-before.json`, `audit-fixed.json`, `compat.json`, `compat-final.log`, `released-upgrade-final.log`, `node-types-final.log`, `whatsapp-types.log`, `lint-complete.log`, `frozen-migrations.log`, `frozen-after-prune.log`, `profile-restart.log`, `credential-state.log`, and `credential-legacy.log`, `old-artifact.json`, `old-upgrade-result.json`, `old-database-check.json`, `packaged-security-versions.json`, `packaged-security-inventory.json`, `build.log`, `package.log`, `summary.json`, `new-upgrade-result.json`, `restart-upgrade-result.json`, `post-upgrade-workflow.json`, `upgrade-storage-check.json`, and `restart-database-check.json`. The original 26 entries are in `.boco-build/readiness-recheck/dependency-audit.json`.

Re-run the focused compatibility check with `node scripts/security-dependency-compat-e2e.ts`. Run the released schema test with `bun run test:desktop -- src/backend/released-schema-upgrade-migration.test.ts`. Keep checks serial.
