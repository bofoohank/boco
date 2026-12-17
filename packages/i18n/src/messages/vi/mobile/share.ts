import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/share";

export const messages = {
  "mobile.share.signInTitle": "Đăng nhập để chia sẻ",
  "mobile.share.signInDescription":
    "Quét mã QR trong BO&CO trên máy tính của bạn. Sau đó, bạn có thể chọn tác nhân hoặc kênh nhận được những gì bạn đã chia sẻ.",
  "mobile.share.reading": "Đọc những gì bạn chia sẻ…",
  "mobile.share.readFailedTitle": "Không đọc được chia sẻ",
  "mobile.share.readFailed": "BO&CO không thể đọc được nội dung bạn đã chia sẻ. Chia sẻ nó một lần nữa.",
  "mobile.share.content": "Để chia sẻ",
  "mobile.share.footer":
    "Cuộc trò chuyện sẽ mở ra với điều này trong trường tin nhắn. Không có gì được gửi cho đến khi bạn gửi nó.",
  "mobile.share.sendFooter": "BO&CO gửi tin nhắn này rồi mở cuộc trò chuyện.",
  "mobile.share.lastUsed": "Lần sử dụng cuối cùng",
  "mobile.share.noAgents": "Không có tác nhân hoặc kênh",
  "mobile.share.chooseAgent": "Chọn một cuộc trò chuyện",
  "mobile.share.action": "Chia sẻ với {name}",
  "mobile.share.extension.send": "Gửi",
  "mobile.share.extension.footer": "BO&CO gửi nội dung này ngay bây giờ. Ứng dụng không mở.",
  "mobile.share.extension.message": "Thêm tin nhắn",
  "mobile.share.extension.sending": "Đang gửi tới {name}…",
  "mobile.share.extension.sent": "Đã gửi tới {name}",
  "mobile.share.extension.failed": "BO&CO không thể gửi cái này. Mở ứng dụng để gửi nó từ đó.",
  "mobile.share.extension.unconfirmed":
    "Máy chủ không xác nhận tin nhắn. Hãy xem cuộc trò chuyện trước khi bạn gửi lại.",
  "mobile.share.extension.openApp": "Mở BO&CO",
} as const satisfies PartialTranslation<typeof source>;
