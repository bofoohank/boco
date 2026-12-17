import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/crm";

export const messages = {
  "error.crm.serverTooOld": "Server này không hỗ trợ CRM. Cập nhật BO&CO trên máy tính chạy nó.",
  "error.crm.tooLargeToSend": "Trang CRM này quá lớn để gửi cho khách hàng này.",
  "error.crm.customerMissing": "Khách hàng này không còn tồn tại nữa.",
  "error.crm.planMissing": "Kế hoạch này không còn tồn tại.",
  "error.crm.paymentMissing": "Phiếu thanh toán này không còn tồn tại.",
  "error.crm.tagMissing": "Tag này đã tồn tại.",
  "error.crm.statusMissing": "Trạng thái này không còn tồn tại.",
  "error.crm.proposalMissing": "Đề xuất này không còn tồn tại hoặc đã được quyết định.",
  "error.crm.tagExists": "Một tag với tên này đã tồn tại.",
  "error.crm.statusExists": "Một trạng thái với tên này đã tồn tại.",
  "error.crm.builtinStatus": "Bạn không thể đổi tên hoặc xóa trạng thái mặc định.",
  "error.crm.tooManyStatuses": "CRM đã đạt số lượng trạng thái tối đa. Vui lòng xóa một trạng thái trước.",
  "error.crm.tooManyTags": "CRM đã có số lượng tag tối đa. Vui lòng xóa một tag trước.",
  "error.crm.tooManyPlans": "Khách hàng này đã có số lượng plan tối đa. Vui lòng xóa một plan trước.",
  "error.crm.paymentPaid": "Thanh toán này đã được thanh toán. Vui lòng đánh dấu là chưa thanh toán trước.",
  "error.crm.splitTotal": "Các phần tử phải cộng lại đúng số tiền thanh toán.",
  "error.crm.planEndsBeforeStart": "Một plan không thể kết thúc trước khi bắt đầu.",
  "error.crm.currencyInUse": "Bạn không thể thay đổi tiền tệ của khách hàng có plan hoặc thanh toán.",
  "error.crm.badCursor": "Trang này không còn hợp lệ. Vui lòng tải lại danh sách.",
  "error.crm.invalidChange": "Thay đổi này không hợp lệ.",
  "error.crm.agentNotAllowed":
    "Tác nhân này không thể sử dụng CRM. Một chủ sở hữu hoặc quản trị viên có thể cho phép nó: mở trang CRM, nhấp vào Suggestions, nhấp vào nút với số lượng tác nhân, và bật tác nhân này.",
  "error.crm.tooManyProposals":
    "Có quá nhiều gợi ý đang chờ quyết định. Hãy chờ cho đến khi một người quyết định chúng.",
  "error.crm.amountInvalid": "Viết số tiền dưới dạng số, ví dụ: 129.00.",
  "error.crm.amountDecimals": "Số tiền có quá nhiều chữ số thập phân cho {currency}.",
  "error.crm.fieldPrivate": "Trường này là riêng tư. Các tác nhân không thể đọc hoặc lọc bằng trường này.",
  "error.crm.sourceOwned":
    "Stripe giữ dòng này. Thay đổi nó ở Stripe; CRM sẽ nhận được thay đổi sau khi đồng bộ tiếp theo.",
  "error.crm.sourceConnected": "Stripe đã được kết nối với CRM này.",
  "error.crm.sourceMissing": "Kết nối Stripe này không còn tồn tại.",
  "error.crm.sourceSecretKey":
    "Đây là một khóa bí mật, có thể thay đổi tài khoản Stripe của bạn. Tạo một khóa hạn chế chỉ có quyền đọc.",
  "error.crm.sourceInvalidKey": "Stripe không chấp nhận khóa này. Sao chép khóa hạn chế lại.",
  "error.crm.sourcePermission":
    "Khóa này không thể đọc khách hàng, hóa đơn, gói dịch vụ, sự kiện và sản phẩm. Cho nó quyền đọc cho chúng.",
  "error.crm.sourceRateLimited": "Stripe nhận được quá nhiều yêu cầu. Hãy thử lại sau một phút.",
  "error.crm.sourceNetwork": "BO&CO không thể kết nối với Stripe. Kiểm tra kết nối internet.",
  "error.crm.sourceFailed": "Stripe đã gửi phản hồi mà BO&CO không thể đọc. Hãy thử lại sau.",
  "error.crm.sourceKeySaveFailed": "BO&CO không thể lưu khóa Stripe trên máy tính này.",
  "error.crm.off":
    "CRM đang bị tắt. Một chủ sở hữu hoặc quản trị viên có thể bật nó trong Cài đặt Máy chủ > Thí nghiệm.",
  "error.crm.settingsSaveFailed": "BO&CO không thể lưu cài đặt CRM trên máy chủ này.",
} as const satisfies PartialTranslation<typeof source>;
