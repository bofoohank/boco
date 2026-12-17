import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/sharedTable";

export const messages = {
  "sharedTable.title": "Bàn",
  "sharedTable.description": "Những gì mà tác nhân giữ giữa các nhiệm vụ, với tác nhân đã bắt đầu mỗi bộ bản ghi",
  "sharedTable.close": "Đóng bảng",
  "sharedTable.loading": "Đang tải bảng...",
  "sharedTable.empty":
    "Chưa có bàn nào. Một tác nhân sẽ tự tạo một bản ghi khi một nhiệm vụ cần bản ghi giữa các lượt và mọi tác nhân đều có thể sử dụng nó.",
  "sharedTable.loadFailed": "Không thể tải các bảng.",
  "sharedTable.deleteFailed": "Không thể xóa cái này.",
  "sharedTable.madeOutside": "Sản xuất bên ngoài BO&CO · tác nhân nào cũng được xóa",
  "sharedTable.keptBy": "Được giữ bởi {name}",
  "sharedTable.keptByDeleted": "Được giữ bởi một tác nhân không còn tồn tại",
  "sharedTable.deleteName": "Xóa {name}",
  "sharedTable.confirmDelete": "Xóa cái này cho mọi tác nhân? Các hồ sơ không thể được phục hồi.",
  "sharedTable.notCounted": "không được tính",
  "sharedTable.records": { one: "Bản ghi {count}", other: "Bản ghi {count}" },
} as const satisfies PartialTranslation<typeof source>;
