import changelogSource from "../../../../CHANGELOG.md?raw";
import { type ChangelogPlatform, type ChangelogRelease, parseChangelog } from "./changelog";
import { MOBILE_CHANGELOG_RELEASES } from "./mobile-changelog-releases";

const englishChangelog = changelogSource.split("\n## English\n")[1] ?? "";
const desktopChangelog = englishChangelog.replace(/^### \[/gm, "## [").replace(/^#### /gm, "### ");

export const CHANGELOG_RELEASES: Readonly<Record<ChangelogPlatform, readonly ChangelogRelease[]>> = {
  desktop: parseChangelog(desktopChangelog),
  mobile: MOBILE_CHANGELOG_RELEASES,
};

export const CHANGELOG_UPDATED_AT = CHANGELOG_RELEASES.desktop.find((release) => release.date)?.date ?? "";
