import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/plugin";

export const messages = {
  "error.plugin.invalid": "Manifest plugin không hợp lệ.",
  "error.plugin.unavailable": "Không thể truy cập kho plugin.",
  "error.plugin.notFound": "Kho này không có manifest boco-plugin.json.",
  "error.plugin.conflict": "Đã có plugin trùng tên.",
  "error.plugin.notInstalled": "Hãy cài plugin trước khi chạy lệnh.",
  "error.plugin.commandFailed": "Lệnh plugin không chạy được.",
  "error.plugin.textOnly": "Hãy gửi lệnh plugin không kèm tệp hoặc trả lời tin nhắn.",
} as const satisfies PartialTranslation<typeof source>;
