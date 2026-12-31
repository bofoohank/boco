import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/kind";

export const messages = {
  "error.kind.network": "Không thể kết nối. Kiểm tra kết nối và thử lại.",
  "error.kind.timeout": "Yêu cầu đã quá lâu. Kiểm tra xem hành động có hoàn thành trước khi thử lại không.",
  "error.kind.storage":
    "Không đủ không gian lưu trữ. Giải phóng một số không gian trên máy tính chạy BO&CO, sau đó thử lại.",
  "error.kind.databaseBusy":
    "BO&CO không thể lưu vì cơ sở dữ liệu đang bận. Hãy đợi một lát rồi thử lại. Một chương trình khác trên máy chạy BO&CO có thể gây ra việc này.",
  "error.kind.filePermission":
    "BO&CO không có quyền thực hiện hành động này. Kiểm tra quyền truy cập tập tin hoặc thư mục, sau đó thử lại.",
  "error.kind.notFound":
    "Tập tin hoặc thư mục bắt buộc không thể tìm thấy. Khôi phục nó hoặc chọn một cái khác, sau đó thử lại.",
  "error.kind.readOnly": "Thư mục này là chỉ đọc. Chọn một thư mục bạn có thể ghi, sau đó thử lại.",
  "error.kind.conflict": "Một mục với tên này đã tồn tại. Chọn tên khác, sau đó thử lại.",
  "error.kind.auth": "Đăng nhập thất bại. Kiểm tra tài khoản hoặc kết nối máy chủ, sau đó thử lại.",
  "error.kind.permission": "Bạn không có quyền thực hiện hành động này. Hãy yêu cầu chủ sở hữu cấp quyền truy cập.",
  "error.kind.rateLimit": "Quá nhiều yêu cầu. Đợi một chút, sau đó thử lại.",
  "error.kind.service": "Dịch vụ không khả dụng. Đợi một chút, sau đó thử lại.",
  "error.kind.clock":
    "Kết nối an toàn thất bại vì ngày hoặc giờ trên máy tính chạy BO&CO có thể sai. Đúng lại ngày và giờ, sau đó thử lại.",
  "error.kind.interrupted": "Kết nối bị đóng trước khi trả lời hoàn tất. Vui lòng gửi lại tin nhắn của bạn.",
} as const satisfies PartialTranslation<typeof source>;
