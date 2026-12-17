import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/shared";

export const messages = {
  "mobile.shared.crop.choose": "Chọn",
  "mobile.shared.crop.label": "Cắt ảnh",
  "mobile.shared.crop.hint": "Kéo để di chuyển ảnh. Chụm hai ngón tay để thay đổi kích thước.",
  "mobile.shared.splash.loading": "Đang tải tài khoản",
  "mobile.shared.photo.openFailed": "Không thể mở ảnh này. Hãy thử lại.",
  "mobile.shared.photo.tooLarge": "BO&CO không thể nén ảnh này đủ nhỏ. Hãy chọn ảnh khác đơn giản hơn.",
  "mobile.shared.save.changes": "Lưu thay đổi",
  "mobile.shared.permission.openSettings": "Mở Cài đặt",
  "mobile.shared.permission.notNow": "Để sau",
  "mobile.shared.permission.camera.title": "Quyền truy cập camera đang tắt",
  "mobile.shared.permission.camera.body": "Bật quyền camera cho BO&CO trong Cài đặt để quét mã và chụp ảnh.",
  "mobile.shared.permission.microphone.title": "Quyền truy cập micrô đang tắt",
  "mobile.shared.permission.microphone.body":
    "Bật quyền micrô cho BO&CO trong Cài đặt để đọc lời nhắn và trò chuyện bằng giọng nói.",
  "mobile.shared.permission.photos.title": "Quyền truy cập ảnh đang tắt",
  "mobile.shared.permission.photos.body": "Bật quyền truy cập ảnh cho BO&CO trong Cài đặt để lưu và đính kèm ảnh.",
  "mobile.shared.permission.notifications.title": "Thông báo đang tắt",
  "mobile.shared.permission.notifications.body":
    "Bật thông báo cho BO&CO trong Cài đặt để nhận câu trả lời và yêu cầu.",
  "mobile.shared.permission.location.title": "Quyền truy cập vị trí đang tắt",
  "mobile.shared.permission.location.body":
    "Bật quyền truy cập vị trí cho BO&CO trong Cài đặt để chia sẻ vị trí của bạn.",
  "mobile.shared.unavailable.permissionTitle": "Vai trò của bạn không thể dùng tính năng này",
  "mobile.shared.unavailable.permissionBody": "Hãy hỏi chủ sở hữu hoặc quản trị viên của máy chủ này.",
  "mobile.shared.unavailable.updateTitle": "Máy chủ này cần cập nhật",
  "mobile.shared.unavailable.updateBody": "Cập nhật BO&CO trên máy chủ để dùng tính năng này trên điện thoại.",
  "mobile.shared.unavailable.offlineTitle": "Máy chủ này đang ngoại tuyến",
  "mobile.shared.unavailable.offlineBody": "Nội dung sẽ xuất hiện khi máy chủ kết nối.",
} as const satisfies PartialTranslation<typeof source>;
