import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/storage";

export const messages = {
  "error.storage.unsupported": "Trang lưu trữ không được hỗ trợ bởi máy chủ này.",
  "error.storage.agentMissing": "Tác nhân không tồn tại.",
  "error.storage.unreadableFile": "BO&CO không thể đọc {path}. Tệp đã bị hỏng.",
} as const satisfies PartialTranslation<typeof source>;
