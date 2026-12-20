import { createSignal } from "solid-js";
import { skillsPort } from "./skills-port";

const [pluginSlashCommands, setPluginSlashCommands] = createSignal<readonly { command: string; description: string }[]>(
  [],
);

export { pluginSlashCommands };

export async function refreshPluginSlashCommands(): Promise<void> {
  const plugins = await skillsPort().localPlugins.list();
  setPluginSlashCommands(
    plugins
      .filter((plugin) => plugin.installed)
      .flatMap((plugin) =>
        plugin.manifest.commands.map((command) => ({ command: `/${command.name}`, description: command.description })),
      ),
  );
}
