import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Trình điều khiển Sử dụng Máy tính không khởi động. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "Trình điều khiển Sử dụng Máy tính đã dừng trước khi có thể trả lời.",
  "status.computerUse.driverNoAnswer": "Trình điều khiển Sử dụng Máy tính không trả lời. {reason}",
  "status.computerUse.driverStopped": "Trình điều khiển Sử dụng Máy tính đã dừng.",
  "status.computerUse.unsupported": "Sử dụng Máy tính có sẵn trên macOS, Windows và Linux.",
  "status.computerUse.driverMissing": "Bản dựng BO&CO này không có trình điều khiển Sử dụng Máy tính.",
  "status.computerUse.inputRefused":
    "Trên máy tính để bàn này, BO&CO không thể gõ hoặc nhấp vào các ứng dụng khác. Đối với các tác vụ trên trang web, hãy yêu cầu tác nhân sử dụng trình duyệt BO&CO.",
  "status.computerUse.progressActing": "Sử dụng ứng dụng trên máy tính này…",
  "status.computerUse.progressDeciding": "Quyết định bước tiếp theo trong ứng dụng…",
} as const satisfies PartialTranslation<typeof source>;
