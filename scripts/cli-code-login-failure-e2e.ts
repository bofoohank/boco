import assert from "node:assert/strict";
import { sourceText } from "@openbot/i18n/source";
import { Effect, Result } from "effect";
import { startCliCodeLogin } from "../src/backend/agent/cli-code-login";

for (const exitCode of [0, 1]) {
  const result = await Effect.runPromise(
    Effect.scoped(
      Effect.gen(function* () {
        const login = yield* startCliCodeLogin({
          flow: "paste",
          executable: process.execPath,
          argv: ["-e", `process.stdin.once("data", () => process.exit(${exitCode}));`],
          env: {},
          timeoutMs: 5_000,
          pipedInput: true,
        });
        login.submit("local-test-code");
        return yield* Effect.result(login.done);
      }),
    ),
  );
  if (exitCode === 0) assert.ok(Result.isSuccess(result));
  else {
    assert.ok(Result.isFailure(result));
    assert.ok(result.failure.cause instanceof Error);
    assert.equal(result.failure.cause.message, sourceText("error.provider.codeLoginNotFinished"));
    assert.notEqual(result.failure.cause.message, sourceText("error.provider.codeLoginRefused"));
  }
}
process.stdout.write(
  "Passed: a successful code login completes; a failed exit asks for a new sign-in without blaming the code.\n",
);
