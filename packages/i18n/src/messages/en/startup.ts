import { defineMessages } from "../../message";

export const messages = defineMessages("startup", {
  "startup.failedTitle": "OpenJarvis couldn’t start",
  "startup.failedBody":
    "{message}\n\nYour local data was not reset or overwritten. See the troubleshooting guide for recovery steps.",
  "startup.archiveChangedTitle": "OpenJarvis files were changed",
  "startup.archiveChangedBody":
    "Another program changed the OpenJarvis file app.asar. OpenJarvis runs now, but it will not open after you quit it.\n\nTo repair OpenJarvis, install it again. Your local data stays.",
  "startup.archiveChangedDownload": "Download OpenJarvis",
  "startup.filesDamagedBody":
    "Some OpenJarvis files are damaged or missing.\n\nTo repair OpenJarvis, install it again. Your local data stays.",
  "startup.newerDataUpdatingTitle": "Updating OpenJarvis",
  "startup.newerDataUpdatingBody":
    "A newer version of OpenJarvis saved your data. OpenJarvis installs the latest version and then opens again.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataTitle": "Install the latest OpenJarvis",
  "startup.newerDataBody":
    "A newer version of OpenJarvis saved your data, and this version ({version}) cannot open it. Install the latest version to open your data.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataDownload": "Download OpenJarvis",
  "startup.newerDataGuide": "Open guide",
  "startup.newerDataQuit": "Quit",
  "startup.newerDataLoopTitle": "The latest OpenJarvis did not open",
  "startup.newerDataLoopBody":
    "A newer version of OpenJarvis saved your data, and this version ({version}) cannot open it. OpenJarvis {loopVersion} stopped before it opened several times in a row, so it is not installed again.\n\nInstall a version newer than {loopVersion} when one is available. To get help, open the guide.\n\nYour local data was not reset or overwritten.",
  "startup.newerDataReleases": "Show releases",
  "startup.recoveryWindowTitle": "OpenJarvis recovery",
  "startup.recoveryTitle": "OpenJarvis did not open",
  "startup.recoveryBody": {
    one: "OpenJarvis {version} stopped before it opened, {count} time in a row. Your local data was not reset or overwritten.",
    other:
      "OpenJarvis {version} stopped before it opened, {count} times in a row. Your local data was not reset or overwritten.",
  },
  "startup.recoveryHint":
    "Try again, or install the last version that opened. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryHintLatest":
    "OpenJarvis found no earlier version that can open your data. Try again, or install the latest version. To get help, export the diagnostics and send the file with your report.",
  "startup.recoveryRetry": "Try again",
  "startup.recoveryPreviousVersion": "Download previous version",
  "startup.recoveryLatestVersion": "Download latest version",
  "startup.recoveryExportDiagnostics": "Export diagnostics",
  "startup.recoveryOpenDataFolder": "Open data folder",
  "startup.recoveryQuit": "Quit",
  "startup.recoveryDiagnosticsSaved": "The diagnostics file is saved.",
  "startup.recoveryActionFailed": "OpenJarvis could not do this action.",
  "startup.databaseCheckTitle": "Checking the database",
  "startup.databaseCheckBody":
    "OpenJarvis checks your data before it opens. With a large database, this can take a few minutes.",
});
