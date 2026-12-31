import { Schema } from "effect";

export class InactiveAttentionRequest extends Error {}

export class ForbiddenAttentionAnswer extends Error {}

export class UnlistedPromptAnswer extends Schema.TaggedError<UnlistedPromptAnswer>()("UnlistedPromptAnswer", {
  message: Schema.String,
}) {}
