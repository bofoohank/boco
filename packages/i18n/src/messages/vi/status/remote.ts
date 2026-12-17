import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/remote";

export const messages = {
  "status.remote.setupMacOnly": "Thiết lập quyền có sẵn trên macOS.",
  "status.remote.setupInstallHost": "Cài đặt thành phần máy chủ máy tính để bàn từ xa, sau đó kiểm tra lại.",
  "status.remote.setupUpdateRuntime": "Cập nhật thời gian chạy máy tính từ xa để kiểm tra quyền của macOS.",
  "status.remote.setupCheckFailed":
    "Sunshine không thể hoàn thành việc kiểm tra quyền. Hãy kiểm tra phiên chủ, sau đó thử lại.",
  "status.remote.setupServiceFailed":
    "Dịch vụ máy tính từ xa không thể khởi động. Kiểm tra xem người dùng macOS này có phiên GUI đang hoạt động hay không.",
  "status.remote.connectingSunshine": "Kết nối thông qua Sunshine…",
  "status.remote.switchingMonitor": "Đang chuyển màn hình dùng chung…",
  "status.remote.controlConnected": "Đã kết nối điều khiển từ xa.",
  "status.remote.controlFailed": "Điều khiển từ xa không thành công.",
  "status.remote.stagePreferences": "Đang tải tùy chọn trò chuyện cục bộ: {reason}",
  "status.remote.stageConnection": "Kết nối với máy tính để bàn: {reason}",
  "status.remote.stageCompatibility": "Kiểm tra khả năng tương thích của máy tính để bàn: {reason}",
  "status.remote.stageAgents": "tác nhân tải: {reason}",
  "status.remote.stageReads": "Đang tải trạng thái đọc: {reason}",
  "status.remote.suspendedDetail":
    "Cập nhật BO&CO Mobile hoặc ứng dụng dành cho máy tính để bàn trước khi kết nối. {detail}",
  "status.remote.cooldownDetail":
    "Kết nối không thành công sau khi thử {limit}. Đang thử lại trong {minutes}:{seconds}. {detail}",
  "status.remote.cooldown": "Kết nối không thành công sau khi thử {limit}. Đang thử lại trong {minutes}:{seconds}.",
  "status.remote.connectionLostDetail": {
    one: "Mất kết nối. Đang thử lại trong {count}s. {detail}",
    other: "Mất kết nối. Đang thử lại trong {count}s. {detail}",
  },
  "status.remote.connectionLost": {
    one: "Mất kết nối. Đang thử lại trong {count}s.",
    other: "Mất kết nối. Đang thử lại trong {count}s.",
  },
  "status.remote.attemptFailedDetail": {
    one: "Nỗ lực kết nối không thành công. Đang thử lại trong {count}s. {detail}",
    other: "Nỗ lực kết nối không thành công. Đang thử lại trong {count}s. {detail}",
  },
  "status.remote.attemptFailed": {
    other: "Nỗ lực kết nối không thành công. Đang thử lại trong {count}s.",
    one: "Nỗ lực kết nối không thành công. Đang thử lại trong {count}s.",
  },
  "status.remote.reconnectingDetail": {
    one: "Đang kết nối lại {attempt}/{count} {detail}",
    other: "Đang kết nối lại {attempt}/{count} {detail}",
  },
  "status.remote.reconnecting": {
    one: "Đang kết nối lại {attempt}/{count}",
    other: "Đang kết nối lại {attempt}/{count}",
  },
  "status.remote.messageCut":
    "[{size} MB của thông báo này không được hiển thị trên thiết bị này. Mở nó trên máy tính chạy máy chủ để đọc toàn bộ.]",
} as const satisfies PartialTranslation<typeof source>;
