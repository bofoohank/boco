import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/site";

export const messages = {
  "status.site.protectedTitle": "trang được bảo vệ",
  "status.site.passwordPrompt": "Trang này cần mật khẩu.",
  "status.site.passwordLabel": "Mật khẩu trang",
  "status.site.open": "Mở",
  "status.site.wrongPassword": "Mật khẩu không đúng.",
  "status.site.unsupported": "Trình duyệt này không thể mở trang này.",
  "status.site.showPassword": "Hiển thị mật khẩu",
  "status.site.hidePassword": "Ẩn mật khẩu",
  "status.site.encryptedNote": "Trang này được mã hóa. Chỉ có mật khẩu mới có thể mở được nó.",
  "status.site.publishDashboard": "Xuất bản phiên bản mới nhất của “{title}” cho ai có link?",
  "status.site.publishLockedDashboard": "Xuất bản phiên bản mới nhất của “{title}” bằng mật khẩu?",
  "status.site.stopDashboard": "Dừng xuất bản “{title}”?",
  "status.site.deleteDashboard": "Xóa “{title}” cho tất cả thành viên? Bạn không thể hoàn tác việc này.",
} as const satisfies PartialTranslation<typeof source>;
