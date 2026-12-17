import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/appLock";

export const messages = {
  "mobile.appLock.title": "Khóa ứng dụng",
  "mobile.appLock.method.pin": "mã PIN",
  "mobile.appLock.method.faceId": "ID khuôn mặt",
  "mobile.appLock.method.touchId": "ID cảm ứng",
  "mobile.appLock.method.phone": "Mở khóa điện thoại",
  "mobile.appLock.methods.title": "Mở khóa bằng",
  "mobile.appLock.methods.footer":
    "Bật mã PIN, {method} hoặc cả hai. BO&CO sau đó sẽ khóa khi bạn rời khỏi nó và yêu cầu một trong số chúng khi bạn quay lại.",
  "mobile.appLock.methods.footerPinOnly":
    "Bật mã PIN. BO&CO sau đó sẽ khóa khi bạn rời khỏi thiết bị và yêu cầu mã PIN khi bạn quay lại.",
  "mobile.appLock.changePin": "Thay đổi mã PIN",
  "mobile.appLock.lockAfter.title": "Khóa BO&CO",
  "mobile.appLock.lockAfter.immediately": "Ngay lập tức",
  "mobile.appLock.lockAfter.minutes": { other: "Sau {count} phút", one: "Sau {count} phút" },
  "mobile.appLock.lockAfter.hours": { one: "Sau {count} giờ", other: "Sau {count} giờ" },
  "mobile.appLock.lockWithPhone": "Khi điện thoại bị khóa",
  "mobile.appLock.lockAfter.footer": "Thời gian bắt đầu khi bạn rời khỏi BO&CO. BO&CO luôn khóa khi khởi động lại.",
  "mobile.appLock.device.turnOnPrompt": "Bật {method} cho BO&CO",
  "mobile.appLock.device.failed": "{method} chưa xác nhận. Hãy thử lại.",
  "mobile.appLock.device.unavailable": "Trước tiên hãy đặt mật mã trên điện thoại của bạn.",
  "mobile.appLock.pinSetup.title": "mã PIN",
  "mobile.appLock.pinSetup.enter": "Nhập mã PIN mới gồm 4 chữ số",
  "mobile.appLock.pinSetup.confirm": "Nhập lại mã PIN",
  "mobile.appLock.pinSetup.mismatch": "Mã PIN không giống nhau. Hãy thử lại.",
  "mobile.appLock.pinSetup.saveFailed": "Không thể lưu mã PIN. Hãy thử lại.",
  "mobile.appLock.lock.title": "BO&CO bị khóa",
  "mobile.appLock.lock.confirmTitle": "Xác nhận rằng đó là bạn",
  "mobile.appLock.lock.enterPin": "Nhập mã PIN của bạn",
  "mobile.appLock.lock.unlockPrompt": "Mở khóa BO&CO",
  "mobile.appLock.lock.useDevice": "Sử dụng {method}",
  "mobile.appLock.lock.unlock": "Mở khóa",
  "mobile.appLock.lock.wrongPin": "Mã PIN không chính xác.",
  "mobile.appLock.lock.attemptsLeft": {
    one: "Mã PIN không chính xác. {count} thử lại trước khi đăng xuất.",
    other: "Mã PIN không chính xác. {count} còn lại số lần thử trước khi đăng xuất.",
  },
  "mobile.appLock.lock.waitSeconds": {
    one: "Quá nhiều nỗ lực. Hãy thử lại sau {count} giây.",
    other: "Quá nhiều nỗ lực. Hãy thử lại sau {count} giây.",
  },
  "mobile.appLock.lock.waitMinutes": {
    one: "Quá nhiều nỗ lực. Hãy thử lại sau {count} phút.",
    other: "Quá nhiều nỗ lực. Hãy thử lại sau {count} phút.",
  },
  "mobile.appLock.lock.checkFailed": "Không thể kiểm tra mã PIN. Hãy thử lại.",
  "mobile.appLock.lock.pinMissing":
    "Điện thoại này không có mã PIN cho BO&CO. Đăng xuất để thiết lập lại khóa ứng dụng.",
  "mobile.appLock.lock.loadFailed": "Không thể đọc cài đặt khóa ứng dụng.",
  "mobile.appLock.lock.retry": "Thử lại",
  "mobile.appLock.lock.forgotPin": "Quên mã PIN?",
  "mobile.appLock.lock.signOut": "Đăng xuất",
  "mobile.appLock.lock.signOutTitle": "Đăng xuất khỏi BO&CO?",
  "mobile.appLock.lock.signOutBody":
    "Thao tác này sẽ xóa khóa ứng dụng và đăng xuất bạn trên điện thoại này. Kết nối lại bằng cách quét mã mới từ BO&CO trên máy tính để bàn của bạn.",
  "mobile.appLock.lock.delete": "Xóa chữ số",
  "mobile.appLock.lock.progress": { one: "Đã nhập {count} gồm 4 chữ số", other: "Đã nhập {count} gồm 4 chữ số" },
} as const satisfies PartialTranslation<typeof source>;
