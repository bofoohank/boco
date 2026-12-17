module.exports = () => ({
  type: "watch",
  name: "OpenBotWatch",
  displayName: "BO&CO",
  bundleIdentifier: ".watchkitapp",
  deploymentTarget: "10.0",
  icon: "../../assets/icons/app-icon.png",
  frameworks: ["WatchConnectivity", "WidgetKit", "AVFoundation"],
  entitlements: {
    "com.apple.security.application-groups": ["group.run.boco.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)run.boco.mobile.watch"],
  },
  colors: {
    $accent: "#FFFFFF",
  },
});
