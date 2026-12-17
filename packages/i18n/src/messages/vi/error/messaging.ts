import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/messaging";

export const messages = {
  "error.messaging.notConnected": "Không gian làm việc Slack này không được kết nối.",
  "error.messaging.unsupported": "Máy tính này không thể kết nối với Slack.",
  "error.messaging.relayUnavailable":
    "BO&CO không thể nhận sự kiện Slack trên máy tính này. Vui lòng đăng nhập, đặt tên cho máy tính này và thử lại.",
  "error.messaging.discordNotConnected": "Server Discord này không được kết nối.",
  "error.messaging.discordUnsupported": "Máy tính này không thể kết nối với Discord.",
  "error.messaging.discordRelayUnavailable":
    "BO&CO không thể nhận sự kiện Discord trên máy tính này. Vui lòng đăng nhập, đặt tên cho máy tính này và thử lại.",
  "error.messaging.discordRolesUnsupported": "BO&CO hiện chưa thể liệt kê vai trò Discord. Vui lòng thử lại sau.",
  "error.messaging.telegramNotConnected": "Chats Telegram này không được kết nối.",
  "error.messaging.telegramUnsupported": "Máy tính này không thể kết nối với Telegram.",
  "error.messaging.telegramRelayUnavailable":
    "BO&CO không thể truy cập Telegram trên máy tính này. Vui lòng đăng nhập, đặt tên cho máy tính này và thử lại.",
  "error.messaging.telegramRelayUnreachable":
    "BO&CO không thể kết nối dịch vụ của nó từ máy tính này. Kiểm tra kết nối internet, VPN, proxy hoặc tường lửa và thử lại.",
  "error.messaging.telegramRelayCertificate":
    "BO&CO không thể thiết lập kết nối an toàn với dịch vụ của nó từ máy tính này. Phần mềm an ninh nào quét lưu lượng HTTPS, hoặc thời gian và ngày không chính xác trên máy tính này có thể gây ra lỗi này. Kiểm tra chúng và thử lại.",
  "error.messaging.telegramServiceUnavailable": "BO&CO hiện không thể kết nối với Telegram. Vui lòng thử lại sau.",
  "error.messaging.whatsappNotConnected": "Số điện thoại WhatsApp này không được kết nối.",
  "error.messaging.whatsappUnsupported": "Máy tính này không thể kết nối với WhatsApp.",
  "error.messaging.whatsappTooManySenders": "Một số điện thoại WhatsApp có thể cho phép tối đa 200 liên hệ và nhóm.",
  "error.messaging.whatsappNumberNotFound":
    "Số này không có tài khoản WhatsApp. Vui lòng nhập số với mã quốc gia, ví dụ: +44 7700 900123.",
  "error.messaging.whatsappSenderNotFound": "Liên hệ hoặc nhóm này không nằm trong danh sách hiện tại.",
  "error.messaging.whatsappRequestEnded": "Yêu cầu này đã kết thúc. Hãy yêu cầu người đó viết lại để nhận mã mới.",
  "error.messaging.whatsappAgentUnsupported": "Máy tính này không thể kết nối với tác nhân WhatsApp.",
  "error.messaging.whatsappAgentAgentMissing": "Tác nhân này không tồn tại hiện tại. Vui lòng chọn tác nhân khác.",
  "error.messaging.whatsappAgentTokenRefused":
    "WhatsApp không chấp nhận chìa khóa API này. Sao chép lại chìa khóa từ WhatsApp → Cài đặt → Tác nhân, hoặc tạo chìa khóa mới.",
  "error.messaging.whatsappAgentUnreachable":
    "BO&CO hiện không thể kết nối với WhatsApp. Kiểm tra kết nối internet và thử lại.",
  "error.messaging.whatsappAgentLimit":
    "WhatsApp cho phép tối đa 5 tác nhân. Tách một tác nhân hiện tại, sau đó kết nối chìa khóa mới.",
  "error.messaging.memoryLimit":
    "Một không gian làm việc đã kết nối có thể có tối đa {limit} bộ nhớ. Vui lòng xóa một bộ nhớ trước.",
} as const satisfies PartialTranslation<typeof source>;
