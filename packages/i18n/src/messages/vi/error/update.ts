import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Có cập nhật mới trong các phiên bản desktop đã cài đặt.",
  "error.update.notReady": "Không có cập nhật nào sẵn sàng để cài đặt.",
  "error.update.restartFailed": "BO&CO không thể khởi động lại để cài đặt cập nhật.",
  "error.update.downloadStalled": "Quá trình tải cập nhật đã dừng phản hồi. Hãy thử lại.",
  "error.update.downloadStopped": "Quá trình tải cập nhật đã dừng. Kiểm tra kết nối internet, sau đó thử lại.",
  "error.update.installFailed": "Không thể cài đặt cập nhật. Đóng và mở lại BO&CO, sau đó thử lại.",
  "error.update.notInstalled": "Lần khởi động cuối không cài đặt được cập nhật. Hãy khởi động lại để thử lần nữa.",
  "error.update.notInstalledAgain":
    "Cập nhật không thể cài đặt lại. Hãy khởi động lại để mở trang tải xuống, và cài đặt BO&CO từ đó.",
  "error.update.needsAdministrator":
    "BO&CO không thể tự động cài đặt cập nhật do macOS yêu cầu mật khẩu quản trị viên để thay thế BO&CO. Nhấn Khởi động lại máy tính, sau đó nhập mật khẩu.",
  "error.update.downloadFailed": "Không thể tải cập nhật. Hãy thử lại.",
  "error.update.signatureNotConfirmed":
    "BO&CO không thể xác thực cập nhật. Hãy thử lại. Nếu lỗi này tiếp tục, hãy tải BO&CO từ github.com/bofoohank/boco/releases.",
  "error.update.checkFailed": "Không thể kiểm tra cập nhật. Hãy thử lại.",
  "error.update.checkStalled": "Kiểm tra cập nhật đã dừng phản hồi. Hãy thử lại.",
  "error.update.checkOffline":
    "Không thể kết nối với dịch vụ cập nhật. Kiểm tra kết nối internet của bạn, sau đó thử lại.",
  "error.update.checkUnavailable": "Dịch vụ cập nhật không trả lời. BO&CO sẽ tự động thử lại sau vài phút.",
  "error.update.checkNoRelease":
    "Không tìm thấy bản cập nhật được công bố cho nền tảng này. BO&CO sẽ tự động thử lại sau vài phút.",
  "error.update.managedByNix": "Nix cài đặt các bản cập nhật cho bản sao này của BO&CO. Cài đặt nó bằng Nix.",
  "error.update.managedByHost":
    "Các bản cập nhật trên Mac này được cài đặt bởi máy chủ. Bản cập nhật sẽ sẵn sàng cho đến khi máy chủ thực hiện bảo trì.",
  "error.update.siblingSession":
    "Có một phiên BO&CO đang chạy từ ứng dụng này. Hãy dừng BO&CO trong mọi tài khoản macOS khác trước, sau đó cài đặt bản cập nhật lại.",
  "error.update.siblingSessionSameAccount":
    "Có một quá trình BO&CO đang chạy trong tài khoản người dùng này. Đóng nó đi, sau đó cài đặt bản cập nhật lại.",
  "error.update.siblingCheckFailed": "Không thể xác minh các phiên BO&CO khác. Hãy thử lại trước khi cài đặt.",
  "error.update.readOnlyLocation":
    "BO&CO không thể cài đặt bản cập nhật từ vị trí này. Đóng BO&CO. Trong Finder, kéo BO&CO vào thư mục Applications (nếu nó đã có ở đây, hãy kéo nó ra và vào lại). Sau đó mở BO&CO và cài đặt bản cập nhật lại.",
  "error.update.appImageMissing":
    "BO&CO không thể cài đặt bản cập nhật vì tệp AppImage của nó đã được di chuyển, đổi tên hoặc thay thế. Đóng BO&CO, sau đó mở tệp AppImage lại.",
  "error.update.appImageReadOnly":
    "BO&CO không thể cài đặt bản cập nhật trong thư mục của tệp AppImage. Đóng BO&CO, di chuyển tệp AppImage vào một thư mục trong thư mục home của bạn, sau đó mở nó và cài đặt bản cập nhật lại.",
  "error.update.remoteDisabled": "Cập nhật từ quản trị viên máy chủ đã bị tắt trên máy tính này.",
  "error.update.restartStarted": "BO&CO đang khởi động lại để cài đặt cập nhật.",
  "error.update.alreadyRestarting": "BO&CO đang khởi động lại.",
} as const satisfies PartialTranslation<typeof source>;
