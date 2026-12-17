import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/vault";

export const messages = {
  "error.vault.unavailable": "Máy tính này không có bộ nhớ bí mật, do đó Vault không thể lưu trữ các mục.",
  "error.vault.unreadable": "Tệp Vault không thể đọc được. Vui lòng đặt lại Vault để sử dụng nó lại.",
  "error.vault.tooLarge": "Vault đã đầy. Vui lòng xóa một số mục, sau đó thử lại.",
  "error.vault.itemMissing": "Mục này không còn trong Vault.",
  "error.vault.valueTooLong": "Giá trị quá dài.",
  "error.vault.websiteInvalid": "Nhập địa chỉ trang web HTTP hoặc HTTPS.",
  "error.vault.passwordRequired": "Nhập mật khẩu.",
  "error.vault.twoStepKeyInvalid":
    "Đây không phải là chìa khóa hai bước. Vui lòng nhập chìa khóa thiết lập hoặc liên kết otpauth:// của trang web.",
  "error.vault.cardNumberInvalid": "Nhập số thẻ hợp lệ.",
  "error.vault.securityCodeInvalid": "Nhập mã bảo mật gồm 3 hoặc 4 chữ số.",
  "error.vault.expiryInvalid": "Nhập tháng và năm hết hạn hợp lệ.",
  "error.vault.contactEmpty": "Nhập tên, địa chỉ, số điện thoại hoặc địa chỉ email.",
  "error.vault.contactMissing": "Tác nhân thanh toán không còn trong Vault.",
  "error.vault.apiKeyRequired": "Nhập một API key.",
  "error.vault.apiKeyNameInvalid":
    "Nhập tên biến với chữ hoa A–Z, chữ số và _, bắt đầu bằng chữ cái, ví dụ: OPENAI_API_KEY.",
  "error.vault.apiKeyNameTaken": "Vault đã có API key với tên biến này.",
  "error.vault.apiKeyAgentTaken": "Tác nhân bạn chọn đã có API key với tên biến này.",
  "error.vault.agentsRequired": "Chọn ít nhất một tác nhân.",
  "error.vault.csvInvalid": "Tệp này không phải là file xuất mật khẩu dạng CSV.",
  "error.vault.csvTooLarge": "Tệp CSV quá lớn.",
} as const satisfies PartialTranslation<typeof source>;
