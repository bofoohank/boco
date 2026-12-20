import { defineMessages } from "../../message";

export const messages = defineMessages("startup", {
  "startup.failedTitle": "BO&CO couldn’t start",
  "startup.failedBody":
    "{message}\n\nYour local data was not reset or overwritten. See the troubleshooting guide for recovery steps.",
  "startup.damagedDataBody":
    "The BO&CO data on this computer is damaged, and BO&CO cannot open it. Your local data was not reset or overwritten.\n\nDo not delete the BO&CO data folder. Make a copy of it before you try again. If BO&CO does not open after several tries, it shows a recovery window. There you can export the diagnostics and send the file with your report.",
  "startup.archiveChangedTitle": "BO&CO files were changed",
  "startup.archiveChangedBody":
    "Another program changed the BO&CO file app.asar. BO&CO runs now, but it will not open after you quit it.\n\nTo repair BO&CO, install it again. Your local data stays.",
  "startup.archiveChangedDownload": "Download BO&CO",
  "startup.filesDamagedBody":
    "Some BO&CO files are damaged or missing.\n\nTo repair BO&CO, install it again. Your local data stays.",
  "startup.newerDataUpdatingTitle": "Updating BO&CO",
  "startup.newerDataUpdatingBody":
    "A newer version of BO&CO saved your data. BO&CO installs the latest version and then opens again.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataTitle": "Install the latest BO&CO",
  "startup.newerDataBody":
    "A newer version of BO&CO saved your data, and this version ({version}) cannot open it. Install the latest version to open your data.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataDownload": "Download BO&CO",
  "startup.newerDataGuide": "Open guide",
  "startup.newerDataQuit": "Quit",
  "startup.newerDataLoopTitle": "The latest BO&CO did not open",
  "startup.newerDataLoopBody":
    "A newer version of BO&CO saved your data, and this version ({version}) cannot open it. BO&CO {loopVersion} stopped before it opened several times in a row, so it is not installed again.\n\nInstall a version newer than {loopVersion} when one is available. To get help, open the guide.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataReleases": "Show releases",
  "startup.recoveryWindowTitle": "BO&CO recovery",
  "startup.recoveryTitle": "BO&CO did not open",
  "startup.windowBlockedTitle": "BO&CO couldn’t open its window",
  "startup.windowBlockedBody":
    "Security software on this computer probably stopped the BO&CO window. Install the latest version of BO&CO, then start it again. If BO&CO still does not open, add BO&CO.exe as a trusted application in your security software. Smart App Control in Windows Security has no setting for this.\n\nYour local data was not reset or overwritten.",
  "startup.windowBlockedUpdatingBody":
    "Security software on this computer probably stopped the BO&CO window. BO&CO installs the latest version and then opens again.\n\nYour local data was not reset or overwritten.",
  "startup.recoveryBody": {
    one: "BO&CO {version} stopped before it opened, {count} time in a row. Your local data was not reset or overwritten.",
    other:
      "BO&CO {version} stopped before it opened, {count} times in a row. Your local data was not reset or overwritten.",
  },
  "startup.recoveryHint":
    "Try again, or install the last version that opened. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryHintLatest":
    "BO&CO found no earlier version that can open your data. Try again, or install the latest version. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryHintDamagedData":
    "The BO&CO data on this computer is damaged. Another version of BO&CO cannot open it. Do not delete the data folder: open it and make a copy. Then export the diagnostics and send the file with your report.",
  "startup.recoveryRetry": "Try again",
  "startup.recoveryPreviousVersion": "Download previous version",
  "startup.recoveryLatestVersion": "Download latest version",
  "startup.recoveryExportDiagnostics": "Export diagnostics",
  "startup.recoveryOpenDataFolder": "Open data folder",
  "startup.recoveryQuit": "Quit",
  "startup.recoveryDiagnosticsSaved": "The diagnostics file is saved.",
  "startup.recoveryActionFailed": "BO&CO could not do this action.",
  "startup.databaseCheckTitle": "Checking the database",
  "startup.databaseCheckBody":
    "BO&CO checks your data before it opens. With a large database, this can take a few minutes.",
});
