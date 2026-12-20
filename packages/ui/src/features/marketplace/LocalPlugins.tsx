import type { LocalPlugin, LocalPluginManifest } from "@openbot/contracts/local-plugins";
import { Button, Heading, Input, Plus, Search, Text } from "@openbot/ui";
import { useText } from "@openbot/ui/text";
import { createStore, For, Show } from "solid-js";
import graphifyIcon from "../../assets/plugin-logos/graphify.jpg";
import type { MarketplaceModel } from "./marketplace-model";
import { PluginIcon } from "./PluginIcon";

interface PluginForm {
  name: string;
  slug: string;
  description: string;
  version: string;
  kind: "uv" | "npm";
  package: string;
  executable: string;
  command: string;
}

interface PluginState {
  link: string;
  preview: LocalPlugin | null;
  busy: string | null;
  error: string | null;
  creating: boolean;
  form: PluginForm;
}

export function LocalPlugins(props: { model: MarketplaceModel }) {
  const { t, errorMessage } = useText();
  const port = () => props.model.localPlugins;
  const [state, setStore] = createStore<PluginState>({
    link: "",
    preview: null,
    busy: null,
    error: null,
    creating: false,
    form: {
      name: "",
      slug: "",
      description: "",
      version: "1.0.0",
      kind: "uv",
      package: "",
      executable: "",
      command: "",
    },
  });

  const setState = <K extends keyof PluginState>(key: K, value: PluginState[K]) =>
    setStore((draft) => {
      draft[key] = value;
    });
  const setForm = (key: keyof PluginForm, value: string) =>
    setStore((draft) => {
      draft.form = { ...draft.form, [key]: value };
    });

  const fail = (cause: unknown) => setState("error", errorMessage(cause, t("marketplace.plugins.error")));
  const previewGithub = async () => {
    const call = port();
    if (!call || state.busy) return;
    setState("busy", "preview");
    setState("error", null);
    try {
      setState("preview", await call.previewGithub(state.link.trim()));
    } catch (cause) {
      setState("preview", null);
      fail(cause);
    } finally {
      setState("busy", null);
    }
  };
  const installGithub = async () => {
    const call = port();
    const preview = state.preview;
    if (!call || !preview?.source.url || !preview.source.commit || state.busy) return;
    setState("busy", preview.manifest.slug);
    setState("error", null);
    try {
      await call.installGithub(preview.source.url, preview.source.commit);
      setState("preview", null);
      setState("link", "");
    } catch (cause) {
      fail(cause);
    } finally {
      setState("busy", null);
    }
  };
  const createPlugin = async () => {
    const call = port();
    if (!call || state.busy) return;
    const form = state.form;
    const manifest: LocalPluginManifest = {
      schemaVersion: 1,
      slug: form.slug.trim(),
      name: form.name.trim(),
      description: form.description.trim(),
      version: form.version.trim(),
      distribution: { kind: form.kind, package: form.package.trim() },
      commands: [
        {
          name: form.command.trim(),
          description: form.description.trim(),
          executable: form.executable.trim(),
          prefixArgs: [],
        },
      ],
    };
    setState("busy", "create");
    setState("error", null);
    try {
      await call.create(manifest);
      setState("creating", false);
      setState("form", {
        name: "",
        slug: "",
        description: "",
        version: "1.0.0",
        kind: "uv",
        package: "",
        executable: "",
        command: "",
      });
    } catch (cause) {
      fail(cause);
    } finally {
      setState("busy", null);
    }
  };
  const changeInstall = async (plugin: LocalPlugin) => {
    const call = port();
    if (!call || state.busy) return;
    setState("busy", plugin.manifest.slug);
    setState("error", null);
    try {
      if (plugin.installed) await call.remove(plugin.manifest.slug);
      else await call.install(plugin.manifest.slug);
    } catch (cause) {
      fail(cause);
    } finally {
      setState("busy", null);
    }
  };
  const githubLink = () => /^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/u.test(state.link.trim());
  const shownPlugins = () => {
    const query = githubLink() ? "" : state.link.trim().toLocaleLowerCase();
    return (port()?.list() ?? []).filter((plugin) =>
      [
        plugin.manifest.name,
        plugin.manifest.description,
        plugin.manifest.slug,
        ...plugin.manifest.commands.map((command) => command.name),
      ].some((value) => value.toLocaleLowerCase().includes(query)),
    );
  };
  const installedPlugins = () => shownPlugins().filter((plugin) => plugin.installed);
  const availablePlugins = () => shownPlugins().filter((plugin) => !plugin.installed);
  const searching = () => Boolean(state.link.trim()) && !githubLink();
  const iconUrl = (plugin: LocalPlugin) =>
    plugin.manifest.iconUrl ?? (plugin.manifest.slug === "graphify" ? graphifyIcon : null);
  const pluginRows = (plugins: LocalPlugin[]) => (
    <ul class="marketplace-app-list marketplace-skill-list">
      <For each={plugins} keyed={(plugin) => plugin.manifest.slug}>
        {(plugin) => (
          <li class="marketplace-app-row marketplace-skill-row">
            <PluginIcon iconUrl={iconUrl(plugin())} />
            <span class="marketplace-app-row-copy">
              <span class="marketplace-app-row-name">{plugin().manifest.name}</span>
              <span class="marketplace-app-row-tagline">{plugin().manifest.description}</span>
            </span>
            <span class="marketplace-app-row-status marketplace-skill-row-actions">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={Boolean(state.busy)}
                onClick={() => void changeInstall(plugin())}
              >
                {t(plugin().installed ? "marketplace.plugins.remove" : "marketplace.plugins.install")}
              </Button>
            </span>
          </li>
        )}
      </For>
    </ul>
  );

  return (
    <div class="marketplace-view marketplace-browse">
      <header class="marketplace-browse-head">
        <div class="marketplace-browse-copy">
          <Heading as="h3" size="lg" class="marketplace-browse-title">
            {t("marketplace.tab.plugins")}
          </Heading>
          <Text as="p" variant="body" tone="muted">
            {t("marketplace.plugins.description")}
          </Text>
        </div>
        <div class="marketplace-toolbar">
          <form
            class="search-field marketplace-search"
            onSubmit={(event) => {
              event.preventDefault();
              if (githubLink()) void previewGithub();
            }}
          >
            <Search aria-hidden="true" />
            <Input
              type="search"
              aria-label={t("marketplace.search.label")}
              placeholder={t("marketplace.plugins.search")}
              value={state.link}
              onInput={(event) => {
                setState("link", event.currentTarget.value);
                setState("preview", null);
              }}
            />
          </form>
          <Show when={githubLink()}>
            <Button type="button" variant="outline" disabled={Boolean(state.busy)} onClick={() => void previewGithub()}>
              {t("marketplace.plugins.readManifest")}
            </Button>
          </Show>
          <Show when={!githubLink()}>
            <Button type="button" variant="outline" onClick={() => setState("creating", !state.creating)}>
              <Plus aria-hidden="true" />
              {t("marketplace.plugins.create")}
            </Button>
          </Show>
        </div>
      </header>
      <div class="marketplace-stack">
        <Show when={state.preview}>
          {(plugin) => (
            <section class="marketplace-app-group" aria-label={t("marketplace.plugins.github")}>
              <div class="marketplace-stack">
                <Text as="p" variant="body">
                  {plugin().manifest.name} · {plugin().manifest.version}
                </Text>
                <Text as="p" variant="body-sm" tone="muted">
                  {plugin().manifest.description}
                </Text>
                <Text as="p" variant="body-sm" tone="muted">
                  {plugin().manifest.distribution.package}
                </Text>
                <Button type="button" disabled={Boolean(state.busy)} onClick={() => void installGithub()}>
                  {t("marketplace.plugins.install")}
                </Button>
              </div>
            </section>
          )}
        </Show>
        <Show when={state.creating}>
          <section class="marketplace-app-group" aria-label={t("marketplace.plugins.create")}>
            <form
              class="marketplace-stack"
              onSubmit={(event) => {
                event.preventDefault();
                void createPlugin();
              }}
            >
              <For
                each={
                  [
                    ["name", "marketplace.plugins.name"],
                    ["slug", "marketplace.plugins.slug"],
                    ["description", "marketplace.plugins.summary"],
                    ["version", "marketplace.plugins.version"],
                    ["package", "marketplace.plugins.package"],
                    ["executable", "marketplace.plugins.executable"],
                    ["command", "marketplace.plugins.command"],
                  ] as const
                }
              >
                {([field, label]) => (
                  <label>
                    <span>{t(label)}</span>
                    <Input
                      value={state.form[field]}
                      onInput={(event) => setForm(field, event.currentTarget.value)}
                      required
                    />
                  </label>
                )}
              </For>
              <div class="marketplace-toolbar">
                <Button
                  type="button"
                  variant={state.form.kind === "uv" ? "default" : "outline"}
                  onClick={() => setForm("kind", "uv")}
                >
                  {t("marketplace.plugins.runtime.uv")}
                </Button>
                <Button
                  type="button"
                  variant={state.form.kind === "npm" ? "default" : "outline"}
                  onClick={() => setForm("kind", "npm")}
                >
                  {t("marketplace.plugins.runtime.npm")}
                </Button>
                <Button type="submit" disabled={Boolean(state.busy)}>
                  {t("marketplace.plugins.save")}
                </Button>
              </div>
            </form>
          </section>
        </Show>
        <Show when={!searching() || installedPlugins().length > 0}>
          <section class="marketplace-app-group" aria-labelledby="marketplace-plugins-yours">
            <h4 id="marketplace-plugins-yours" class="marketplace-app-group-title">
              {t("marketplace.plugins.yours")}
            </h4>
            <Show
              when={installedPlugins().length > 0}
              fallback={
                <div class="marketplace-skill-empty">
                  <PluginIcon iconUrl={null} />
                  <Text as="p" variant="body" tone="muted">
                    {t("marketplace.plugins.none")}
                  </Text>
                </div>
              }
            >
              {pluginRows(installedPlugins())}
            </Show>
          </section>
        </Show>
        <Show when={availablePlugins().length > 0}>
          <section class="marketplace-app-group" aria-labelledby="marketplace-plugins-catalog">
            <h4 id="marketplace-plugins-catalog" class="marketplace-app-group-title">
              {t("marketplace.plugins.catalog")}
            </h4>
            {pluginRows(availablePlugins())}
          </section>
        </Show>
        <Show when={searching() && shownPlugins().length === 0}>
          <Text as="p" variant="body-sm" tone="muted">
            {t("marketplace.noMatch.plugins")}
          </Text>
        </Show>
        <Show when={state.error}>
          <Text as="p" variant="body-sm" tone="danger" role="alert">
            {state.error}
          </Text>
        </Show>
      </div>
    </div>
  );
}
