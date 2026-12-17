import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/messaging";

export const messages = {
  "messaging.help.invalid_token":
    "Slack không còn chấp nhận BO&CO trong không gian làm việc này nữa. Nó có thể đã được gỡ cài đặt. Kết nối lại không gian làm việc.",
  "messaging.help.secret_storage_unavailable":
    "BO&CO không thể đọc mã thông báo đã lưu trên máy tính này. Ngắt kết nối không gian làm việc, sau đó kết nối lại.",
  "messaging.help.relay_unavailable":
    "BO&CO không thể nhận các sự kiện Slack trên máy tính này. Đăng nhập, đặt tên cho máy tính này trong cài đặt Máy chủ và luôn mở BO&CO.",
  "messaging.help.not_linked":
    "Không gian làm việc này không được liên kết với máy chủ này. Chọn Kết nối lại để liên kết nó.",
  "messaging.discordHelp.invalid_token":
    "Discord không còn chấp nhận BO&CO trong máy chủ Discord này. Nó có thể đã được gỡ bỏ. Kết nối lại máy chủ Discord.",
  "messaging.discordHelp.secret_storage_unavailable":
    "BO&CO không thể đọc mã thông báo đã lưu trên máy tính này. Ngắt kết nối máy chủ Discord rồi kết nối lại.",
  "messaging.discordHelp.relay_unavailable":
    "BO&CO không thể nhận các sự kiện Discord trên máy tính này. Đăng nhập, đặt tên cho máy tính này trong cài đặt Máy chủ và luôn mở BO&CO.",
  "messaging.discordHelp.not_linked":
    "Máy chủ Discord này không được liên kết với máy chủ BO&CO này. Chọn Kết nối lại để liên kết nó.",
} as const satisfies PartialTranslation<typeof source>;
