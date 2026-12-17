import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/attachment";

export const messages = {
  "attachment.openFile": "Mở tập tin",
  "attachment.preview": "Xem trước {name}",
  "attachment.notFound": "Không tìm thấy tập tin",
  "attachment.download": "Tải xuống {name}",
  "attachment.downloadProgress": "{received} của {total}",
  "attachment.stopDownload": "Dừng tải xuống {name}, {percent}%",
  "attachment.downloadFailed": "Tải xuống không thành công",
  "attachment.retryDownload": "Thử tải xuống lại {name}",
  "attachment.open": "Mở {name}",
  "attachment.loadMedia": "Chơi {name}",
  "attachment.previewUnavailable": "Xem trước không có sẵn.",
  "attachment.error.preview": "Không thể xem trước {name}. Hãy thử lại.",
  "attachment.error.download": "Không thể tải xuống tệp đính kèm. Hãy thử lại.",
  "attachment.error.open": "Không thể mở hoặc lưu tệp đính kèm này. Hãy thử lại.",
  "attachment.error.openFile": "Không thể mở tập tin này. Hãy thử lại.",
  "attachment.error.fileFallback": "Tập tin",
  "attachment.error.fileNotFound":
    "Không tìm thấy “{name}” tại đường dẫn này. Nó có thể đã được di chuyển hoặc bị xóa.",
  "attachment.error.linkBesideOriginal":
    "Liên kết này liên quan đến tệp gốc và tệp đính kèm không giữ thư mục của nó. Yêu cầu tác nhân gửi cả tệp được liên kết hoặc mở tệp gốc từ thư mục của tác nhân.",
  "attachment.error.previewFile": "Không thể xem trước “{name}”. Hãy thử lại.",
} as const satisfies PartialTranslation<typeof source>;
