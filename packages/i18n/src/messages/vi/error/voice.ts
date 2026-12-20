import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/voice";

export const messages = {
  "error.voice.downloadFailed": "Không thể tải xuống mô hình giọng nói. Hãy thử lại.",
  "error.voice.downloadUnreachable":
    "Không thể kết nối với huggingface.co để tải xuống mô hình giọng nói. Kiểm tra kết nối internet và cài đặt proxy, sau đó thử lại.",
  "error.voice.downloadDiskSpace":
    "Không đủ không gian trống trên ổ đĩa để tải mô hình giọng nói. Giải phóng không gian trống, sau đó thử lại.",
  "error.voice.downloadDamaged": "Tải xuống mô hình giọng nói bị hỏng. Hãy thử lại.",
  "error.voice.downloadUnavailable": "huggingface.co không thể gửi mô hình giọng nói hiện tại. Hãy thử lại sau.",
  "error.voice.downloadStopped": "Tải xuống mô hình giọng nói bị dừng.",
  "error.voice.removeBusy": "Đợi cho đến khi chuyển ngữ giọng nói kết thúc, sau đó loại bỏ mô hình.",
  "error.voice.removeFailed": "Không thể loại bỏ mô hình giọng nói. Hãy thử lại.",
  "error.voice.runtimeUnavailable": "Chuyển ngữ giọng nói địa phương không có sẵn trên nền tảng này.",
  "error.voice.modelUnavailable": "Mô hình giọng nói không có sẵn.",
  "error.voice.transcriptionTimedOut": "Chuyển ngữ giọng nói đã hết hạn thời gian.",
  "error.voice.prepareRequired": "Chuyển ngữ giọng: Không có sẵn. Chạy `bun run voice:prepare` và khởi động lại BO&CO.",
  "error.voice.transcriptionFailed": "BO&CO không thể chuyển đổi bản ghi này.",
  "error.voice.runtimeLoadFailed":
    "Phát âm bản ghi giọng nói địa phương không thể bắt đầu. Cập nhật BO&CO, hoặc chọn một mô hình dịch giọng nói đám mây hoặc máy chủ giọng nói trong Cài đặt → Giọng nói.",
  "error.voice.notUnderstood":
    "BO&CO không thể hiểu được bản ghi này. Hãy nói lại hoặc kiểm tra ngôn ngữ và mô hình nhận diện giọng nói trong Cài đặt → Giọng nói.",
  "error.voice.videoModelMissing":
    "Không có mô hình nhận diện giọng nói cho bản ghi được thiết lập trong Cài đặt → Giọng nói.",
  "error.voice.videoModelMissingServer":
    "Không có mô hình nhận diện giọng nói được thiết lập trên máy chủ này. Một người sở hữu hoặc quản trị viên có thể thiết lập mô hình trong cài đặt máy chủ, trong Nhận diện giọng nói.",
  "error.voice.cloud.keyRequired": "Thêm chìa khóa API {provider} trong Cài đặt → Giọng nói.",
  "error.voice.cloud.keyRejected":
    "{provider} không chấp nhận chìa khóa API. Kiểm tra chìa khóa trong Cài đặt → Giọng nói.",
  "error.voice.cloud.quotaExceeded": "Quota {provider} của bạn đã sử dụng hết.",
  "error.voice.cloud.rateLimited": "{provider} đang bận. Hãy thử lại sau một chút.",
  "error.voice.cloud.termsRequired":
    "Chấp nhận điều khoản của ElevenLabs trong tài khoản ElevenLabs của bạn, sau đó thử lại.",
  "error.voice.cloud.streamEnded": "Dòng ghi âm đã kết thúc. Hãy ghi lại.",
  "error.voice.cloud.tooLong": "Bản ghi quá dài.",
  "error.voice.cloud.keySaveFailed": "Không thể lưu chìa khóa API {provider}.",
  "error.voice.speech.runtimeUnavailable": "Tác nhân không hỗ trợ giọng nói địa phương trên nền tảng này.",
  "error.voice.speech.modelRequired": "Tải xuống mô hình giọng nói trong Cài đặt → Giọng nói.",
  "error.voice.speech.timedOut": "Thời gian đọc phản hồi bằng giọng nói đã hết hạn.",
  "error.voice.speech.failed": "BO&CO không thể đọc phản hồi bằng giọng nói.",
  "error.voice.speech.providerFailed": "{provider} không gửi âm thanh. Hãy thử lại.",
  "error.voice.speech.providerRefused": "{provider} từ chối tạo âm thanh: {reason}",
  "error.voice.speech.providerUnreachable": "Không thể kết nối với {provider}. Vui lòng kiểm tra kết nối.",
  "error.voice.recordingNotKept": "BO&CO không thể giữ lại bản ghi giọng nói.",
  "error.voice.live.timedOut": "Codex live voice không bắt đầu kịp thời. Hãy thử lại.",
  "error.voice.live.failed": "Live voice dừng lại: {reason}",
  "error.voice.live.disconnected": "Live voice bị ngắt kết nối.",
  "error.voice.live.connectionLost": "Live voice mất kết nối. Hãy bật loa để bắt đầu lại.",
  "error.voice.live.startFailed":
    "Không thể bắt đầu cuộc gọi bằng giọng nói trực tiếp. Hãy thử lại sau hoặc tắt tính năng gọi bằng giọng nói trực tiếp trong Cài đặt để nói bằng giọng nói. Lý do: {reason}",
  "error.voice.live.hostFailed":
    "Server không thể khởi động chế độ nói trực tiếp. Nếu đang chạy phiên bản BO&CO cũ, hãy yêu cầu người sở hữu cập nhật BO&CO trên máy tính đó rồi thử lại. Hoặc tắt chế độ nói trực tiếp trong Cài đặt để nói bằng giọng nói.",
  "error.voice.live.signIn": "Đăng nhập vào Codex bằng tài khoản ChatGPT để sử dụng chế độ nói trực tiếp.",
  "error.voice.live.chooseAccount":
    "Tài khoản ChatGPT này không thể sử dụng giọng nói trực tiếp. Trong Cài đặt → Giọng nói, chọn một tài khoản có gói dịch vụ bao gồm giọng nói.",
  "error.voice.live.unavailable":
    "OpenAI không thể khởi động giọng nói trực tiếp. Vấn đề nằm ở phía OpenAI. Hãy thử lại sau này.",
  "error.voice.live.refused":
    "OpenAI từ chối khởi động giọng nói trực tiếp. Hãy thử lại sau, hoặc tắt giọng nói trực tiếp trong Cài đặt để nói bằng giọng nói.",
  "error.voice.live.off": "Tính năng giọng nói trực tiếp Codex đang bị tắt. Vui lòng bật nó trong Cài đặt → Giọng nói.",
  "error.voice.geminiLive.off":
    "Tính năng giọng nói trực tiếp Gemini đang bị tắt. Vui lòng bật nó trong Cài đặt → Giọng nói.",
  "error.voice.geminiLive.serverKeyRequired":
    "Server này không có chìa khóa API Gemini. Một người sở hữu hoặc quản trị viên cần thêm nó trong Cài đặt server → Thiết lập tác nhân mặc định.",
  "error.voice.geminiLive.serverKeyRejected":
    "Google không chấp nhận chìa khóa API Gemini của server này. Một người sở hữu hoặc quản trị viên cần thay đổi nó trong Cài: Cài đặt server → Thiết lập tác nhân mặc định.",
  "error.voice.geminiLive.unavailable": "Chìa khóa API Gemini này không thể sử dụng Gemini 4 Live.",
  "error.voice.geminiLive.failed": "Tính năng giọng nói trực tiếp Gemini không thể khởi động: {reason}",
  "error.voice.geminiLive.badAnswer": "Google đã gửi câu trả lời mà BO&CO không thể đọc được. Hãy thử lại.",
  "error.voice.geminiLive.connectionLost": "Gemini đang phát âm giọng nói nhưng đã mất kết nối. Mở loa để bắt đầu lại.",
  "error.voice.server.routeOff": "Server giọng nói chưa được thiết lập cho mục này. Kiểm tra Cài đặt → Giọng nói.",
  "error.voice.server.keyRefused": "{host} từ chối khóa API.",
  "error.voice.server.invalidAnswer": "{host} không gửi câu trả lời tương thích với OpenAI.",
  "error.voice.server.invalidAudio":
    "{host} đã gửi âm thanh mà BO&CO không thể phát lại. Sử dụng máy chủ gửi định dạng WAV.",
  "error.voice.server.tooLarge": "Câu trả lời từ {host} quá lớn.",
  "error.voice.server.modelUnsupported":
    "{host} không thể chuyển đổi giọng nói với {model}. Trong Cài đặt → Giọng nói, chọn mô hình ghi âm khác cho máy chủ giọng nói.",
  "error.voice.host.preparing": "Server đang tải mô hình nhận diện giọng nói. Hãy thử lại sau vài phút.",
  "error.voice.host.notSetUp":
    "Nhận diện giọng nói chưa được thiết lập trên máy chủ này. Hãy yêu cầu chủ sở hữu máy chủ thiết lập nó trong Cài đặt → Giọng nói.",
  "error.voice.host.invalidRecording": "Đoạn ghi không hợp lệ. Hãy ghi lại.",
  "error.voice.host.tooLong": "Đoạn ghi quá dài. Hãy nói trong vòng 2 phút hoặc ít hơn.",
} as const satisfies PartialTranslation<typeof source>;
