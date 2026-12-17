import { defineMessages } from "../../../message";

export const messages = defineMessages("error.update", {
  "error.update.unsupported": "Updates are available in installed desktop builds.",
  "error.update.notReady": "An update is not ready to install.",
  "error.update.restartFailed": "BO&CO could not restart to install the update.",
  "error.update.downloadStalled": "The update download stopped responding. Try again.",
  "error.update.downloadStopped": "The update download stopped. Check the internet connection, then try again.",
  "error.update.installFailed": "Could not install the update. Quit and reopen BO&CO, then try again.",
  "error.update.notInstalled": "The last restart did not install the update. Restart to try again.",
  "error.update.notInstalledAgain":
    "The update did not install again. Restart to open the download page, and install BO&CO from there.",
  "error.update.needsAdministrator":
    "BO&CO could not install the update by itself, because macOS asks for an administrator password to replace BO&CO. Click Restart on this computer, then enter the password.",
  "error.update.downloadFailed": "Could not download the update. Try again.",
  "error.update.signatureNotConfirmed":
    "BO&CO could not verify the update. Try again. If this error continues, download BO&CO from github.com/bofoohank/boco/releases.",
  "error.update.checkFailed": "Could not check for updates. Try again.",
  "error.update.checkStalled": "The update check stopped responding. Try again.",
  "error.update.checkOffline": "Could not reach the update service. Check your internet connection, then try again.",
  "error.update.checkUnavailable": "The update service did not answer. BO&CO tries again on its own in a few minutes.",
  "error.update.checkNoRelease":
    "No published update was found for this platform. BO&CO tries again on its own in a few minutes.",
  "error.update.managedByNix": "Nix installs updates for this copy of BO&CO. Update it with Nix.",
  "error.update.managedByHost":
    "Updates on this Mac are installed by the host. The update stays ready until the host's maintenance runs.",
  "error.update.siblingSession":
    "Another BO&CO session is still running from this application. Stop BO&CO in every other macOS user account first, then install the update again.",
  "error.update.siblingSessionSameAccount":
    "Another BO&CO process is still running in this user account. Quit it, then install the update again.",
  "error.update.siblingCheckFailed": "Could not verify other BO&CO sessions. Try again before installing.",
  "error.update.readOnlyLocation":
    "BO&CO cannot install updates from this location. Quit BO&CO. In Finder, drag BO&CO into the Applications folder (if it is already there, drag it out and back in). Then open BO&CO and install the update again.",
  "error.update.appImageMissing":
    "BO&CO cannot install the update because its AppImage file was moved, renamed or replaced. Quit BO&CO, then open the AppImage file again.",
  "error.update.appImageReadOnly":
    "BO&CO cannot install updates in the folder of its AppImage file. Quit BO&CO, move the AppImage file to a folder in your home folder, then open it and install the update again.",
  "error.update.remoteDisabled": "Updates from server admins are turned off on this computer.",
  "error.update.restartStarted": "BO&CO is already restarting to install the update.",
  "error.update.alreadyRestarting": "BO&CO is already restarting.",
});
