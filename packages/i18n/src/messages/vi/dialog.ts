import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/dialog";

export const messages = {
  "dialog.chooseSiteDirectory": "Chọn thư mục trang web tĩnh",
  "dialog.chooseAgentFolder": "Chọn thư mục cho {agent}",
  "dialog.chooseChannelFolder": "Chọn thư mục cho {channel}",
  "dialog.chooseAgentExclusion": "Chọn thư mục mà {agent} không được thay đổi",
  "dialog.chooseSkill": "Chọn thư mục kỹ năng hoặc tệp ZIP",
  "dialog.filter.skillPackages": "Gói kỹ năng",
  "dialog.filter.images": "Ảnh",
  "dialog.filter.supportedFiles": "Tệp được hỗ trợ",
  "dialog.filter.attachment": "Tệp đính kèm",
  "dialog.filter.zipArchive": "Tệp ZIP",
  "dialog.filter.jsonDocument": "Tài liệu JSON",
  "dialog.chooseAgentExport": "Chọn bản xuất tác nhân",
  "dialog.chooseHermesFolder": "Chọn thư mục Hermes",
  "dialog.filter.agentExports": "Bản xuất tác nhân",
  "dialog.chooseVaultCsv": "Chọn bản xuất mật khẩu",
  "dialog.filter.csv": "Tệp CSV",
  "dialog.saveExportSkill": "Lưu kỹ năng xuất",
  "dialog.saveTransfer": "Lưu tệp chuyển dữ liệu",
  "dialog.chooseTransfer": "Chọn tệp chuyển dữ liệu",
  "dialog.filter.transfer": "Tệp chuyển dữ liệu BO&CO",
  "dialog.saveWorkflow": "Lưu tệp quy trình",
  "dialog.filter.workflow": "Tệp quy trình BO&CO",
  "dialog.chooseExternalLinkApp": "Chọn trình duyệt",
  "dialog.filter.applications": "Ứng dụng",
} as const satisfies PartialTranslation<typeof source>;
