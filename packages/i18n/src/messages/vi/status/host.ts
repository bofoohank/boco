import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.registered": "Đã đăng ký BO&CO này để truy cập WebRTC.",
  "status.host.keyRotated": "Khóa máy chủ đã thay đổi. Các thiết bị được ghép nối vẫn được ghép nối.",
  "status.host.identityUpdated": "Đã cập nhật danh tính máy chủ.",
  "status.host.starting": "Đang khởi động máy chủ WebRTC…",
  "status.host.ready": "BO&CO này đã sẵn sàng cho các kết nối WebRTC.",
  "status.host.signalLost": "Các thiết bị khác hiện không thể truy cập BO&CO này. Nó kết nối lại.",
  "status.host.stopping": "Đặt BO&CO này ở chế độ riêng tư…",
  "status.host.private": "BO&CO này là riêng tư.",
  "status.host.removed": "BO&CO này đã bị xóa khỏi tài khoản của bạn. Xuất bản nó một lần nữa để chia sẻ nó.",
} as const satisfies PartialTranslation<typeof source>;
