import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/reference";

export const messages = {
  "error.reference.label": "Code: {code}",
  "error.reference.copy": "Sao chép mã lỗi",
  "error.reference.copied": "Mã lỗi đã được sao chép",
} as const satisfies PartialTranslation<typeof source>;
