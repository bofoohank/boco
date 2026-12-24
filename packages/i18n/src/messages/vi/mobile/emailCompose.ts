import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/emailCompose";

export const messages = {
  "mobile.emailCompose.title": "Email mới",
  "mobile.emailCompose.replyTitle": "Trả lời",
  "mobile.emailCompose.draftTitle": "Bản nháp",
  "mobile.emailCompose.from": "Từ",
  "mobile.emailCompose.fromAddress": "Từ {address}",
  "mobile.emailCompose.otherAddress": "Địa chỉ khác",
  "mobile.emailCompose.address": "Địa chỉ",
  "mobile.emailCompose.to": "Đến",
  "mobile.emailCompose.cc": "Cc",
  "mobile.emailCompose.addCc": "Thêm Cc",
  "mobile.emailCompose.bcc": "Bcc",
  "mobile.emailCompose.copies": "Cc/Bcc",
} as const satisfies PartialTranslation<typeof source>;
