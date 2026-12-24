import { createSignal } from "solid-js";

const [pluginSlashCommands, setPluginSlashCommands] = createSignal<readonly { command: string; description: string }[]>(
  [],
);

export { pluginSlashCommands };

export function isGraphifySlash(text: string): boolean {
  return (
    pluginSlashCommands().some((command) => command.command === "/graphify") &&
    /^\/graphify(?:[ \t]|$)/u.test(text.trim())
  );
}

export async function refreshPluginSlashCommands(): Promise<void> {
  const source = window.openbot?.localPlugins;
  if (!source) {
    setPluginSlashCommands([]);
    return;
  }
  const plugins = await source.list();
  setPluginSlashCommands(
    plugins
      .filter((plugin) => plugin.installed)
      .flatMap((plugin) =>
        plugin.manifest.commands.map((command) => ({ command: `/${command.name}`, description: command.description })),
      ),
  );
}
