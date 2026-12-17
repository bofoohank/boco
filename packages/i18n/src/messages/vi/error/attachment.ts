import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/attachment";

export const messages = {
  "error.attachment.notFound": "Tệp đính kèm không được tìm thấy.",
  "error.attachment.fileTooLarge": "Tệp vượt quá giới hạn 100 MB.",
  "error.attachment.namedFileTooLarge": "{name} vượt quá giới hạn 1: 100 MB.",
  "error.attachment.emptyFile": "{name} trống hoặc BO&CO không thể đọc được. Vui lòng lưu tệp lại và đính kèm lại.",
  "error.attachment.totalTooLarge": "Tổng dung lượng tệp đính kèm vượt quá giới hạn 250 MB.",
  "error.attachment.unavailable": "Tệp này không còn khả dụng.",
  "error.attachment.noApp":
    "Không có ứng dụng nào trên máy tính này đã mở tệp này. Vui lòng tải xuống và mở từ quản lý tệp của bạn.",
  "error.attachment.tooMany": "Chọn tối đa {limit} tệp.",
  "error.attachment.mediaUnsupported":
    "Server này không hỗ trợ tệp đính kèm MP3 hoặc MOV. Cập nhật BO&CO trên máy chủ và thử lại.",
  "error.attachment.emlUnsupported":
    "Server này không hỗ trợ tệp đính kèm EML. Cập nhật BO&CO trên máy chủ và thử lại.",
  "error.attachment.zipUnsupported":
    "Server này không hỗ trợ tệp đính kèm ZIP. Cập nhật BO&CO trên máy chủ và thử lại.",
  "error.attachment.mp4Unsupported":
    "Server này không hỗ trợ tệp đính kèm MP4. Cập nhật BO&CO trên máy chủ và thử lại.",
  "error.attachment.svgUnsupported": "Tác nhân này không hỗ trợ tệp SVG. Cập nhật BO&CO trên máy chủ và thử lại.",
  "error.attachment.previewTooLarge": "Tệp vượt quá giới hạn 100 MB.",
} as const satisfies PartialTranslation<typeof source>;
