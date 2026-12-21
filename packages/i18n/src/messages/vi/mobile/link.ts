import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/link";

export const messages = {
  "mobile.link.connectFailed": "BO&CO không thể kết nối. Hãy thử lại.",
  "mobile.link.pairing.title": "Kết nối điện thoại này",
  "mobile.link.pairing.alreadySignedIn":
    "Bạn đã đăng nhập. Vui lòng đăng xuất trong Cài đặt trước khi kết nối tài khoản khác.",
  "mobile.link.pairing.description":
    "Chỉ tiếp tục nếu bạn đã yêu cầu liên kết Mobile Connect này từ máy tính xách tay của mình.",
  "mobile.link.pairing.connect": "Kết nối",
  "mobile.link.unavailable.title": "Liên kết không khả dụng",
  "mobile.link.unavailable.description":
    "Liên kết này không hợp lệ, đã hết hạn hoặc không được hỗ trợ trên thiết bị di động.",
  "mobile.link.unavailable.home": "Trở về trang chủ",
  "mobile.link.template.loading": "Đang tải tác nhân…",
  "mobile.link.template.creator": "Bởi {name}",
  "mobile.link.template.section.instructions": "Hướng dẫn",
  "mobile.link.template.section.skills": "Kỹ năng",
  "mobile.link.template.section.noSkills": "Không có kỹ năng.",
  "mobile.link.template.section.routines": "Quy trình",
  "mobile.link.template.section.noRoutines": "Không có quy trình nào.",
  "mobile.link.template.skill.local": "Kỹ năng địa phương (chỉ SKILL.md)",
  "mobile.link.template.skill.marketplace": "Kỹ năng Marketplace, phiên bản {version}",
  "mobile.link.template.server.title": "Thêm vào máy chủ",
  "mobile.link.template.server.footer": "Chỉ liệt kê các máy chủ mà bạn là chủ sở hữu hoặc quản trị viên.",
  "mobile.link.template.server.updateRequired": "Cập nhật BO&CO trên máy chủ này để thêm các tác nhân chia sẻ.",
  "mobile.link.template.server.none":
    "Bạn phải là chủ sở hữu hoặc quản trị viên của một máy chủ để thêm một tác nhân chia sẻ.",
  "mobile.link.template.install.action": "Thêm tác nhân",
  "mobile.link.template.install.pending": "Đang thêm...",
  "mobile.link.template.install.failed": "Không thể thêm tác nhân.",
  "mobile.link.template.notFound.title": "Tác nhân không tồn tại",
  "mobile.link.template.notFound.description": "Tác nhân chia sẻ này không tồn tại, hoặc người tạo đã hủy công bố nó.",
  "mobile.link.template.error.title": "Không thể tải tác nhân",
  "mobile.link.template.error.loadFailed": "Không thể đọc tác nhân chia sẻ. Hãy thử lại.",
  "mobile.link.template.error.unsupported":
    "Server này không thể thêm tác nhân chia sẻ. Cập nhật BO&CO trên máy tính chạy server.",
} as const satisfies PartialTranslation<typeof source>;
