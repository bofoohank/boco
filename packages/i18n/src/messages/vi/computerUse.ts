import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/computerUse";

export const messages = {
  "computerUse.permission.screenRecording.title": "Ghi màn hình",
  "computerUse.permission.screenRecording.description": "Cho phép BO&CO xem các cửa sổ ứng dụng.",
  "computerUse.permission.screenRecording.pane": "Ghi âm màn hình và hệ thống",
  "computerUse.permission.accessibility.title": "Khả năng tiếp cận",
  "computerUse.permission.accessibility.description": "Cho phép BO&CO nhấp và gõ.",
  "computerUse.permission.screenRecording.stillMissing":
    "Nếu công tắc đã bật, hãy xóa BO&CO khỏi Ghi màn hình & Âm thanh hệ thống với − và thêm lại. Sau đó khởi động lại BO&CO.",
  "computerUse.permission.accessibility.stillMissing":
    "Nếu công tắc đã bật, hãy xóa BO&CO khỏi Tính năng hỗ trợ với − và thêm lại.",
  "computerUse.permission.accessibility.pane": "Khả năng tiếp cận",
  "computerUse.error.check": "BO&CO không thể kiểm tra việc sử dụng máy tính.",
  "computerUse.error.openSettings": "BO&CO không thể mở Cài đặt hệ thống.",
  "computerUse.error.startDriver": "BO&CO không thể khởi động trình điều khiển Sử dụng Máy tính.",
  "computerUse.checkAgain": "Kiểm tra lại",
  "computerUse.checking": "Kiểm tra việc sử dụng máy tính",
  "computerUse.unavailable.title": "Sử dụng máy tính chưa có sẵn",
  "computerUse.permissions.title": "Quyền hệ thống",
  "computerUse.permissions.description": "Quyền được quản lý bởi macOS.",
  "computerUse.browserProfileAccess.title": "Dùng hồ sơ trình duyệt đã đăng nhập",
  "computerUse.browserProfileAccess.description":
    "Các tác nhân được phép Sử dụng Máy tính này có thể truy cập tài khoản của bạn trong Chrome và trình duyệt được hỗ trợ qua gỡ lỗi từ xa. Đổi lựa chọn này sẽ khởi động lại Sử dụng Máy tính.",
  "computerUse.ready.title": "Sử dụng máy tính đã sẵn sàng",
  "computerUse.ready.description":
    "BO&CO có thể xem và tương tác với các ứng dụng trên máy tính này. Hệ thống này không yêu cầu thêm sự cho phép.",
  "computerUse.limited.title": "Việc sử dụng máy tính bị hạn chế trên máy tính để bàn này",
  "computerUse.openSettingsFailed.title": "Không thể mở Cài đặt hệ thống",
  "computerUse.restartRequired.title": "Cần khởi động lại",
  "computerUse.restartRequired.description":
    "macOS vẫn chặn nhấp chuột và gõ. Nếu lỗi này vẫn xuất hiện sau khi khởi động lại, hãy xóa BO&CO khỏi Trợ năng và thêm lại.",
  "computerUse.restartRequired.action": "Khởi động lại BO&CO",
  "computerUse.compact.title": "Cho phép sử dụng máy tính",
  "computerUse.compact.description": "Hãy để BO&CO xem và tương tác với các ứng dụng trên máy tính này.",
  "computerUse.granted": "Đã được cấp",
  "computerUse.opening": "Khai mạc…",
  "computerUse.manage": "Quản lý",
  "computerUse.grant": "Cấp",
  "computerUse.manageLabel": "Quản lý {permission}",
  "computerUse.grantLabel": "Cấp {permission}",
  "computerUse.help.title": "Bật {permission}",
  "computerUse.help.enabled": "{permission} đang bật",
  "computerUse.help.enableApp": "Bật công tắc bên cạnh {name}.",
  "computerUse.help.ifMissing": "Nếu thiếu, hãy kéo ứng dụng vào danh sách.",
  "computerUse.help.select": "Nhấn {shortcut} để chọn một vùng.",
  "computerUse.help.reopen": "Nếu macOS hỏi, hãy thoát và mở lại {name}.",
  "computerUse.help.dragLabel": "Kéo {name} vào Cài đặt hệ thống hoặc nhấn để hiển thị nó trong Finder",
  "computerUse.help.showInFinder": "Hiển thị trong Trình tìm kiếm",
  "computerUse.help.revealFailed": "Ứng dụng không thể hiển thị trong Finder.",
  "computerUse.help.dragFailed": "Không thể kéo ứng dụng.",
  "computerUse.highlight.working": "BO&CO đang hoạt động trong {title}",
} as const satisfies PartialTranslation<typeof source>;
