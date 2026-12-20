import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/auth";

export const messages = {
  "error.auth.serviceUnavailable":
    "BO&CO không thể kết nối được với dịch vụ tài khoản. Vui lòng kiểm tra API có đang chạy không, sau đó thử lại.",
  "error.auth.sessionTimeout":
    "BO&CO không trả lời kịp thời. Vui lòng kiểm tra kết nối internet của bạn, sau đó thử lại.",
  "error.auth.networkBlocked":
    "Một tường lửa hoặc proxy trên mạng này đã chặn BO&CO không thể truy cập {host}. Hãy yêu cầu quản trị viên mạng cho phép {host}, sau đó thử lại.",
  "error.auth.signInFirst": "Vui lòng đăng nhập vào BO&CO trước.",
  "error.auth.signInRequired": "Đăng nhập là bắt buộc.",
  "error.auth.chatColorUnavailable": "Dịch vụ tài khoản hiện chưa hỗ trợ màu chữ trong chat. Vui lòng thử lại sau.",
  "error.auth.accountChangedDuringRegister": "Tài khoản đã đăng nhập thay đổi khi máy chủ này đang được đăng ký.",
  "error.auth.hostCredentialUnavailable":
    "Thông tin xác thực của máy chủ xa không khả dụng. Vui lòng đăng ký lại máy chủ.",
  "error.auth.codeNotVerified": "Mã xác thực đăng nhập không thể được xác minh.",
  "error.auth.serviceError": "Dịch vụ tài khoản đã trả về lỗi.",
  "error.auth.serviceUnreachable":
    "BO&CO không thể kết nối được với dịch vụ tài khoản: Vui lòng kiểm tra kết nối của bạn, sau đó thử lại.",
  "error.auth.serviceTimeout": "Dịch vụ tài khoản không trả lời kịp thời. Vui lòng thử lại.",
  "error.auth.serviceStatus": "Dịch vụ tài khoản đã trả về lỗi ({status}). Vui lòng thử lại sau.",
  "error.auth.invalidHostedServer": "Dịch vụ tài khoản đã trả về máy chủ được lưu trữ không hợp lệ.",
  "error.auth.invalidServerClaim": "Dịch vụ tài khoản đã trả về tuyên bố máy chủ không hợp lệ.",
  "error.auth.invalidAccountDeletion": "Dịch vụ tài khoản đã trả về trạng thái xóa tài khoản không hợp lệ.",
  "error.auth.codeNotSent": "BO&CO không thể gửi mã xác thực đăng nhập.",
  "error.auth.emailUndeliverable": "Email đến địa chỉ này đã bị phản hồi. Kiểm tra địa chỉ hoặc sử dụng email khác.",
  "error.auth.hostedServerSessionProtected":
    "Phiên làm việc của máy chủ này không thể được ngắt kết nối. Để xóa máy chủ, hãy mở Billing.",
  "error.auth.deliveryTimeout":
    "BO&CO không thể xác nhận giao hàng kịp thời. Mã có thể vẫn đến; hãy kiểm tra giao hàng trước khi gửi lại.",
  "error.auth.deliveryInterrupted":
    "Kết nối đã kết thúc trước khi BO&CO xác nhận giao hàng. Kiểm tra giao hàng để tránh gửi mã lần nữa.",
  "error.auth.deliveryUnknown":
    "BO&CO không thể xác nhận liệu mã xác thực đăng nhập có được gửi không. Hãy kiểm tra giao hàng trước khi gửi lại.",
  "error.auth.companySignInFailed": "Quá trình đăng nhập doanh nghiệp chưa hoàn tất. Vui lòng thử lại.",
  "error.auth.companySignInCancelled": "Quá trình đăng nhập doanh nghiệp đã bị hủy.",
  "error.auth.companySignInTimeout": "Quá trình đăng nhập doanh nghiệp quá lâu. Mở trang đăng nhập lại.",
  "error.auth.companySignInRefused": "Tài khoản công ty của bạn đã bị hủy hoặc từ chối đăng nhập.",
  "error.auth.companySignInDomainMismatch": "Tài khoản công ty có địa chỉ email thuộc miền không được cấu hình.",
  "error.auth.companySignInAccountDisabled": "Công ty đã tắt tài khoản này. Vui lòng hỏi quản trị viên.",
  "error.auth.companySignInOff": "Đăng nhập công ty bị tắt cho địa chỉ email này.",
  "error.auth.companySignInEmailMissing": "Tài khoản công ty của bạn không cung cấp địa chỉ email đã xác thực.",
  "error.auth.companySignInUnavailable": "BO&CO không thể mở trình duyệt để đăng nhập công ty.",
  "error.auth.companySignInProviderRejected": "Cung cấp không chấp nhận ID hoặc secret client.",
  "error.auth.companySignInTokenInvalid": "Cung cấp đã trả về một đăng nhập mà BO&CO không thể kiểm tra.",
  "error.auth.companySignInProviderUnreachable": "Cung cấp đăng nhập công ty không trả lời.",
  "error.auth.companySignInDomainTaken": "Một trong các miền này đã đăng nhập qua máy chủ khác.",
  "error.auth.companySignInNoServer": "Bắt đầu máy chủ này trước khi cấu hình đăng nhập công ty.",
} as const satisfies PartialTranslation<typeof source>;
