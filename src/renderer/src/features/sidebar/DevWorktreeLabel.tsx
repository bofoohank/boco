import { Show } from "solid-js";
import { devWorktree } from "../../dev-worktree";
import { usePlatform } from "../../platform";

export function DevWorktreeLabel() {
  const platform = usePlatform();
  const label = () => devWorktree()?.branch ?? (platform.appInfo()?.variant === "dev" ? "dev" : null);
  return (
    <Show when={label()}>
      {(branch) => (
        <span class="dev-worktree-label" dir="ltr">
          <span class="dev-worktree-label-dot" aria-hidden="true" />
          <span class="dev-worktree-label-name">{branch()}</span>
        </span>
      )}
    </Show>
  );
}
