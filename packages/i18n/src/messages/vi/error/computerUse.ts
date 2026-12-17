import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/computerUse";

export const messages = {
  "error.computerUse.noAppToDrag": "Phiên bản này của BO&CO không có ứng dụng để kéo.",
  "error.computerUse.helpWindowChanged": "Cửa sổ giúp đỡ quyền hạn đã thay đổi trước khi bắt đầu kéo.",
  "error.computerUse.noAppToShow": "Phiên bản này của BO&CO không có ứng dụng để hiển thị.",
  "error.computerUse.noDriver": "Máy tính này không có driver Computer Use.",
  "error.computerUse.socketPathTooLong":
    "Đường dẫn socket Computer Use là {length} ký tự, và hệ thống này cho phép {limit}.",
  "error.computerUse.socketDirectoryNotDirectory": "Thư mục socket Computer Use {path} không phải là thư mục.",
  "error.computerUse.socketDirectoryOtherOwner": "Thư mục socket Computer Use {path} thuộc về người dùng khác.",
  "error.computerUse.socketDirectoryShared": "Thư mục socket Computer Use {path} mở cho người dùng khác.",
  "error.computerUse.socketNotReady": "Không chấp nhận kết nối trong {seconds} giây. {reason}",
  "error.computerUse.stoppedByUser":
    "Người dùng đã dừng sử dụng Computer Use cho tác nhân này. Không sử dụng Computer Use lại trong lượt này.",
} as const satisfies PartialTranslation<typeof source>;
