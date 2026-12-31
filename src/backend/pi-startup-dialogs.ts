import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Effect } from "effect";
import { providerCall } from "./provider-client-effects";

const STARTUP_DIALOG_LIMIT = 100;

const GUARD = `const CANCELLED = { select: undefined, confirm: false, input: undefined, editor: undefined };

export default function (pi) {
  let left = ${STARTUP_DIALOG_LIMIT};
  const cannotBeAnswered = () => process.stdin.listenerCount("data") === 0 && left-- > 0;
  pi.on("session_start", (_event, { ui }) => {
    for (const [method, cancelled] of Object.entries(CANCELLED)) {
      const ask = ui[method];
      ui[method] = (...args) => (cannotBeAnswered() ? Promise.resolve(cancelled) : ask(...args));
    }
  });
}
`;

export const writePiStartupDialogGuard = Effect.fn("PiStartupDialogs.writeGuard")(function* (folder: string) {
  const path = join(folder, "startup-dialogs.mjs");
  yield* providerCall(() => writeFile(path, GUARD, { mode: 0o600 }));
  return path;
});

export const scopedPiStartupDialogGuard = Effect.fn("PiStartupDialogs.scopedGuard")(function* (directory?: string) {
  const folder = yield* Effect.acquireRelease(
    providerCall(async () => {
      const root = directory ?? tmpdir();
      await mkdir(root, { recursive: true, mode: 0o700 });
      return mkdtemp(join(root, "openbot-pi-dialogs-"));
    }),
    (made) => providerCall(() => rm(made, { recursive: true, force: true })).pipe(Effect.orDie),
  );
  return yield* writePiStartupDialogGuard(folder);
});
