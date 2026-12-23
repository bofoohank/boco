import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/mobile/emailAccounts";

export const messages = {
  "mobile.emailAccounts.connectTitle": "Kết nối tài khoản email",
  "mobile.emailAccounts.account.title": "Hộp thư",
  "mobile.emailAccounts.templates.title": "Mẫu email",
  "mobile.emailAccounts.template.title": "Mẫu",
  "mobile.emailAccounts.signatures.title": "Chữ ký",
  "mobile.emailAccounts.signature.title": "Chữ ký",
  "mobile.emailAccounts.offline": "Kết nối với máy chủ để đổi cài đặt email.",
  "mobile.emailAccounts.failed": "Không thể lưu thay đổi.",
  "mobile.emailAccounts.connect.body": "Mọi người trên máy chủ này đều có thể đọc và gửi email từ tài khoản này.",
  "mobile.emailAccounts.connect.ask": "Hãy nhờ chủ sở hữu hoặc quản trị viên kết nối tài khoản email.",
  "mobile.emailAccounts.connect.address": "Email",
  "mobile.emailAccounts.connect.password": "Mật khẩu",
  "mobile.emailAccounts.connect.appPassword": "Mật khẩu ứng dụng",
  "mobile.emailAccounts.connect.servers": "Cài đặt máy chủ",
  "mobile.emailAccounts.connect.username": "Tên người dùng",
  "mobile.emailAccounts.connect.imap": "IMAP",
} as const satisfies PartialTranslation<typeof source>;
