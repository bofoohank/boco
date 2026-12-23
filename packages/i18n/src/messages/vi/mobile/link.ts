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
  "mobile.link.mcpInstall.signInTitle": "Đăng nhập để thêm máy chủ MCP này",
  "mobile.link.mcpInstall.signInDescription":
    "Quét mã QR trong BO&CO trên máy tính. Sau đó bạn có thể kiểm tra máy chủ MCP trước khi thêm.",
  "mobile.link.mcpInstall.description": "Liên kết bên ngoài yêu cầu thêm máy chủ MCP {name} tại {url}.",
  "mobile.link.mcpInstall.notSaved":
    "BO&CO không lưu gì cho đến khi bạn kiểm tra thông tin và chọn Thêm ở trang sau. Chỉ tiếp tục nếu bạn tin cậy liên kết này.",
  "mobile.link.mcpInstall.server.title": "Thêm vào máy chủ",
  "mobile.link.mcpInstall.server.footer": "Chỉ hiển thị máy chủ mà bạn có quyền quản lý MCP.",
  "mobile.link.mcpInstall.server.none":
    "Bạn không có quyền thêm MCP trên các máy chủ của mình. Hãy hỏi chủ sở hữu hoặc quản trị viên.",
  "mobile.link.mcpInstall.refused.title": "Không thể thêm máy chủ MCP này",
  "mobile.link.mcpInstall.refused.config": "Liên kết bị hỏng hoặc có định dạng mà BO&CO không đọc được.",
  "mobile.link.mcpInstall.refused.name": "Liên kết không có tên máy chủ hợp lệ.",
  "mobile.link.mcpInstall.refused.stdio":
    "Liên kết yêu cầu chạy lệnh. Liên kết chỉ được thêm máy chủ MCP qua HTTP. Hãy thêm máy chủ chạy lệnh theo cách thủ công.",
  "mobile.link.mcpInstall.refused.transport":
    "Liên kết dùng SSE. Liên kết chỉ được thêm máy chủ MCP qua Streamable HTTP.",
  "mobile.link.mcpInstall.refused.credentials":
    "Liên kết chứa header hoặc biến môi trường, có thể gồm khóa. BO&CO không nhận chúng từ liên kết. Hãy thêm máy chủ theo cách thủ công.",
  "mobile.link.mcpInstall.refused.url": "Liên kết không có địa chỉ máy chủ http hoặc https hợp lệ.",
} as const satisfies PartialTranslation<typeof source>;
