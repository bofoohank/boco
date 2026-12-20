import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/link";

export const messages = {
  "mobile.link.connectFailed": "BO&CO không thể kết nối. Hãy thử lại.",
  "mobile.link.invite.signInTitle": "Đăng nhập để tham gia máy chủ này",
  "mobile.link.invite.signInDescription":
    "Quét mã QR trên BO&CO trên máy tính của bạn. Sau đó bạn có thể xem lại lời mời.",
  "mobile.link.invite.cancel": "Hủy lời mời",
  "mobile.link.pairing.title": "Kết nối điện thoại này",
  "mobile.link.pairing.alreadySignedIn":
    "Bạn đã đăng nhập. Vui lòng đăng xuất trong Cài đặt trước khi kết nối tài khoản khác.",
  "mobile.link.pairing.description":
    "Chỉ tiếp tục nếu bạn đã yêu cầu liên kết Mobile Connect này từ máy tính xách tay của mình.",
  "mobile.link.pairing.accountService":
    "Liên kết này kết nối đến dịch vụ tài khoản {origin}, không phải dịch vụ tài khoản BO&CO.",
  "mobile.link.pairing.connect": "Kết nối",
  "mobile.link.plugin.title": "Mở trang plugin",
  "mobile.link.plugin.description": "Xem plugin này trên trang web BO&CO.",
  "mobile.link.plugin.openFailed": "Không thể mở trang plugin.",
  "mobile.link.plugin.view": "Xem plugin",
  "mobile.link.email.title": "Mở email này trên máy tính",
  "mobile.link.email.description":
    "Trang Email đang ở BO&CO trên máy tính của bạn. Bạn cũng có thể mở email trong trình duyệt.",
  "mobile.link.email.browser": "Mở trong trình duyệt",
  "mobile.link.email.openFailed": "Không thể mở email trong trình duyệt.",
  "mobile.link.unavailable.title": "Liên kết không khả dụng",
  "mobile.link.unavailable.description":
    "Liên kết này không hợp lệ, đã hết hạn hoặc không được hỗ trợ trên thiết bị di động.",
  "mobile.link.unavailable.home": "Trở về trang chủ",
  "mobile.link.template.signInTitle": "Đăng nhập để thêm tác nhân này",
  "mobile.link.template.signInDescription":
    "Quét mã QR trên BO&CO của bạn trên máy tính. Sau đó bạn có thể xem lại tác nhân trước khi thêm nó.",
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
