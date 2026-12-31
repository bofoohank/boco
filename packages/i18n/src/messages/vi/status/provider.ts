import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/provider";

export const messages = {
  "status.provider.downloadStopped": "Đã dừng tải xuống. Hãy thử lại.",
  "status.provider.downloadFailed": "Tải xuống không thành công. Hãy thử lại.",
  "status.provider.updateWaiting": "Quá trình cập nhật bắt đầu khi lượt hiện tại kết thúc.",
  "status.provider.confirmContinue": "Tiếp tục",
  "status.provider.confirmCancel": "Hủy",
  "status.provider.retryUnreachable":
    "{provider} không thể kết nối với máy chủ của nó. Thử lại {attempt} của {maxAttempts}.",
  "status.provider.retryServerError": "Máy chủ {provider} đang bận hoặc gặp lỗi. Thử lại {attempt} của {maxAttempts}.",
  "status.provider.retryUnreachableAgain": "{provider} không thể kết nối với máy chủ của nó và thử lại.",
  "status.provider.retryServerErrorAgain": "Máy chủ {provider} đang bận hoặc gặp lỗi. {provider} thử lại.",
  "status.provider.retryEmptyAnswer":
    "Model trả phản hồi rỗng cho {provider}. Thử lại {attempt} trên {maxAttempts} lần.",
  "status.provider.retryEmptyAnswerAgain": "Model trả phản hồi rỗng cho {provider}. {provider} thử lại.",
  "status.provider.modelRetryUnreachable":
    "{provider} không thể kết nối với nhà cung cấp mô hình. Nó thử lại: thử {attempt}.",
  "status.provider.modelRetryServerError":
    "Nhà cung cấp mô hình đang bận hoặc có lỗi. {provider} thử lại: thử {attempt}.",
  "status.provider.modelRetryOutOfMemory":
    "Máy chủ mẫu đã hết bộ nhớ cho cuộc trò chuyện này. {provider} thử lại: thử {attempt}. Cuộc trò chuyện mới cần ít bộ nhớ hơn.",
  "status.provider.modelRetryRateLimited":
    "Nhà cung cấp mô hình giới hạn số lượng yêu cầu. {provider} thử lại: thử {attempt}.",
  "status.provider.endpointRetryNotFound":
    'BO&CO không thể tìm thấy {host}, địa chỉ của "{provider}". Nó thử lại: thử {attempt}.',
  "status.provider.endpointRetryRefused":
    '"{provider}" tại {host} không chấp nhận kết nối. BO&CO thử lại: thử {attempt}.',
  "status.provider.endpointRetryCertificate":
    'Chứng chỉ bảo mật của "{provider}" tại {host} không đáng tin cậy. BO&CO thử lại: thử {attempt}.',
  "status.provider.endpointRetryUnreachable":
    'BO&CO không thể kết nối với "{provider}" tại {host}. Nó thử lại: thử {attempt}.',
  "status.provider.modelRetryRecovered": "Người cung cấp mô hình trả lời lại.",
  "status.provider.modelAttemptRetried": "Mô hình đã dừng lại trước khi hoàn thành. {provider} đã thử lại.",
  "status.provider.retryRecovered": "{provider} lại nhận được câu trả lời từ máy chủ của nó.",
  "status.provider.claudeFastModeNeedsUsageCredits":
    "Claude trả lời với tốc độ tiêu chuẩn. Chế độ nhanh với đăng ký Claude sử dụng tín dụng sử dụng. Bật chúng trong tài khoản Claude của bạn.",
  "status.provider.claudeFastModeNotOnPlan":
    "Claude trả lời với tốc độ tiêu chuẩn. Gói Claude của bạn không bao gồm chế độ nhanh.",
  "status.provider.claudeFastModeNotFirstParty":
    "Claude trả lời với tốc độ tiêu chuẩn. Chế độ nhanh chỉ hoạt động với khóa API Anthropic hoặc đăng ký Claude, không hoạt động với Bedrock, Vertex, Foundry hoặc cổng.",
  "status.provider.claudeFastModeModelNotAllowed":
    "Claude trả lời với tốc độ tiêu chuẩn. Mô hình này không thể sử dụng chế độ nhanh trên tài khoản của bạn.",
  "status.provider.claudeFastModeTurnedOff":
    "Claude trả lời với tốc độ tiêu chuẩn. Chế độ nhanh bị tắt trong cài đặt Claude Code hoặc bởi tổ chức của bạn.",
  "status.provider.claudeFastModeUnavailable":
    "Claude trả lời với tốc độ tiêu chuẩn. Claude Code không thể sử dụng chế độ nhanh cho lượt này.",
  "status.provider.claudeOwnApiKey":
    "Claude Code được thiết lập để sử dụng khóa API Anthropic. Anthropic lập hoá đơn cho mỗi yêu cầu đối với tín dụng API của khóa chứ không phải đối với gói Claude của bạn. Để sử dụng gói của bạn, hãy xóa khóa khỏi cài đặt Claude Code hoặc các biến môi trường, sau đó khởi động lại BO&CO.",
  "status.provider.accountRemovesAfterTurn":
    "BO&CO sẽ xóa tài khoản này khi lượt chạy kết thúc. tác nhân của nó sau đó sử dụng các tài khoản khác.",
} as const satisfies PartialTranslation<typeof source>;
