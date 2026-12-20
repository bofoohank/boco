import { isLocalPluginManifest, type LocalPluginGithubInput } from "@openbot/contracts/local-plugins";
import { runCauseEffect } from "../../backend/effect-boundary";
import type { LocalPluginService } from "../local-plugin-service";
import { handler, type IpcGroupHandlers, payloadHandler } from "./define-ipc-group";
import { isObject, requireString } from "./validation";

const SLUG = /^[a-z][a-z0-9-]{0,47}$/u;
const COMMIT = /^[a-f0-9]{40}$/u;

function githubInput(value: unknown): LocalPluginGithubInput {
  if (!isObject(value)) throw new Error("Invalid plugin source.");
  const url = requireString(value.url, "GitHub URL", 300);
  const commit = requireString(value.commit, "GitHub commit", 40);
  if (!COMMIT.test(commit)) throw new Error("Invalid plugin commit.");
  return { url, commit };
}

function slugInput(value: unknown): string {
  const slug = requireString(value, "Plugin name", 48);
  if (!SLUG.test(slug)) throw new Error("Invalid plugin name.");
  return slug;
}

export function localPluginIpcHandlers(service: LocalPluginService): Pick<IpcGroupHandlers, "localPlugins"> {
  return {
    localPlugins: {
      list: handler(() => service.list()),
      previewGithub: payloadHandler(
        (value) => requireString(value, "GitHub URL", 300),
        (url) => runCauseEffect(service.previewGithub(url)),
      ),
      installGithub: payloadHandler(githubInput, ({ url, commit }) =>
        runCauseEffect(service.installGithub(url, commit)),
      ),
      create: payloadHandler(
        (value) => {
          if (!isLocalPluginManifest(value)) throw new Error("Invalid plugin manifest.");
          return value;
        },
        (manifest) => runCauseEffect(service.create(manifest)),
      ),
      install: payloadHandler(slugInput, (slug) => runCauseEffect(service.installBySlug(slug))),
      remove: payloadHandler(slugInput, (slug) => runCauseEffect(service.remove(slug))),
    },
  };
}
