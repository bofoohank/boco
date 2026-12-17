module.exports = () => ({
  type: "watch-widget",
  name: "OpenBotWatchComplication",
  displayName: "BO&CO",
  bundleIdentifier: ".watchkitapp.widgets",
  deploymentTarget: "10.0",
  entitlements: {
    "com.apple.security.application-groups": ["group.run.boco.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)run.boco.mobile.watch"],
    "aps-environment": "development",
  },
  colors: {
    $accent: "#007CF7",
    $widgetBackground: "#000000",
  },
});
