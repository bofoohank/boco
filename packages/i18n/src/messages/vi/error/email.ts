import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/email";

export const messages = {
  "error.email.serverTooOld": "Server này không hỗ trợ Email. Cập nhật BO&CO trên máy tính chạy nó.",
  "error.email.tooLargeToSend": "Email này quá lớn để gửi đến client này.",
  "error.email.auth": "Mail server không chấp nhận tên người dùng và mật khẩu này.",
  "error.email.appPassword":
    "Cung cấp này cần một mật khẩu ứng dụng, không phải mật khẩu bình thường của bạn. Tạo một mật khẩu ứng dụng trong cài đặt tài khoản và sử dụng nó ở đây.",
  "error.email.oauthOnly":
    "Cung cấp này chỉ chấp nhận đăng nhập của nó, không phải mật khẩu. BO&CO hiện chưa thể kết nối với nó.",
  "error.email.network": "BO&CO không thể kết nối với mail server. Kiểm tra tên máy chủ, cổng và kết nối internet.",
  "error.email.tls": "Mail server không cung cấp kết nối an toàn hợp lệ. Kiểm tra tên máy chủ và cài đặt bảo mật.",
  "error.email.timeout": "Mail server không trả lời kịp thời. Hãy thử lại.",
  "error.email.server": "Mail server từ chối yêu cầu. Hãy thử lại sau.",
  "error.email.keywords": "Mail server này không thể lưu trữ nhãn trên các tin nhắn.",
  "error.email.duplicate": "Đã tồn tại.",
  "error.email.limit": "Server này đã đạt số lượng hộp thư tối đa. Xóa một trước khi thêm thêm.",
  "error.email.missing": "Tác nhân này không còn tồn tại. Vui lòng tải lại thư.",
  "error.email.tooLarge": "Tệp quá lớn. Vui lòng gửi ít tệp hơn hoặc tệp nhỏ hơn.",
  "error.email.filesGone": "Các tệp đính kèm không còn trên máy chủ. Vui lòng xóa chúng và đính kèm lại.",
  "error.email.secretStorage": "BO&CO không thể lưu mật khẩu thư trên máy tính này.",
  "error.email.saveFailed": "BO&CO không thể lưu cấu hình email trên máy tính này.",
  "error.email.noReply": "Mô hình không viết phản hồi. Vui lòng thử lại.",
} as const satisfies PartialTranslation<typeof source>;
