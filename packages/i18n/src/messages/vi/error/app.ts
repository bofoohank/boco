import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/app";

export const messages = {
  "error.app.externalLinkProtocol": "Chỉ các liên kết HTTP(S) có thể mở trong trình duyệt bên ngoài.",
  "error.app.notificationsUnsupported": "Hệ thống này không hỗ trợ thông báo Desktop.",
  "error.app.notificationSettingsMissing": "Hệ thống này không có trang cài đặt thông báo.",
  "error.app.notReady": "BO&CO chưa sẵn sàng.",
  "error.app.macSecureStorageUnavailable": "Bảo mật lưu trữ macOS không khả dụng.",
  "error.app.secretStorageUnavailable": "Lưu trữ bí mật hệ thống không khả dụng.",
  "error.app.remoteIdentityUnavailable": "Đồng nhất danh tính máy chủ từ xa không khả dụng.",
  "error.app.iceServersMissing": "Remote Signal chưa cung cấp máy chủ ICE.",
  "error.app.finishLocalTest": "Hãy hoàn thành kiểm tra cục bộ trước khi chuyển đổi màn hình.",
  "error.app.windowBlockedBySecuritySoftware":
    "Phần mềm bảo mật trên máy tính này có thể đã dừng BO&CO. Trong phần mềm bảo mật của bạn, ví dụ như Kaspersky, hãy thêm BO&CO.exe làm ứng dụng được tin cậy. Sau đó, hãy khởi động lại BO&CO.",
} as const satisfies PartialTranslation<typeof source>;
