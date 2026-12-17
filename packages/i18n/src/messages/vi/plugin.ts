import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/plugin";

export const messages = {
  "plugin.link.website": "Trang web",
  "plugin.link.privacyPolicy": "Chính sách bảo mật",
  "plugin.link.terms": "Điều khoản dịch vụ",
  "plugin.copyLink": "Sao chép liên kết",
  "plugin.askPrompt": "Hỏi {name}: {prompt}",
  "plugin.section.skills": "Kỹ năng",
  "plugin.section.information": "Thông tin",
  "plugin.info.developer": "Nhà phát triển",
  "plugin.info.category": "Danh mục",
  "plugin.info.version": "Phiên bản",
  "plugin.uninstallDialog.title": "Ngắt kết nối {name}?",
  "plugin.uninstallDialog.description":
    "Thao tác này sẽ xóa những gì {name} đã cài đặt trên máy tính này. Không có gì khác trên máy chủ này hoặc tác nhân này thay đổi.",
  "plugin.uninstallDialog.confirm": "Ngắt kết nối",
  "plugin.uninstallDialog.appsLabel": "Ứng dụng cần xóa, {number}",
  "plugin.uninstallDialog.appsTitle": "Ứng dụng đã bị xóa khỏi máy chủ này",
  "plugin.uninstallDialog.appsNote":
    "Các công cụ của họ không còn khả dụng và mọi đăng nhập BO&CO được giữ cho họ đều bị lãng quên.",
  "plugin.uninstallDialog.skillsLabel": "Kỹ năng loại bỏ, {number}",
  "plugin.uninstallDialog.skillsTitle": "Các kỹ năng bị xóa khỏi {agentName}",
} as const satisfies PartialTranslation<typeof source>;
