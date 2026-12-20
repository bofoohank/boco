import { defineMessages } from "../../../message";

export const messages = defineMessages("error.plugin", {
  "error.plugin.invalid": "The plugin manifest is invalid.",
  "error.plugin.unavailable": "The plugin repository is unavailable.",
  "error.plugin.notFound": "This repository has no boco-plugin.json manifest.",
  "error.plugin.conflict": "A plugin with this name already exists.",
  "error.plugin.notInstalled": "Install this plugin before you run its command.",
  "error.plugin.commandFailed": "The plugin command failed.",
  "error.plugin.textOnly": "Send plugin commands without attachments or replies.",
});
