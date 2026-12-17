import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/window";

export const messages = {
  "window.localHostTitle": "BO&CO Local Host",
  "window.localClientTitle": "BO&CO Local Client",
  "window.computerUsePermissionTitle": "Bật máy tính sử dụng",
  "window.rendererStoppedTitle": "BO&CO đã ngừng hoạt động",
  "window.rendererStoppedBody":
    "Cửa sổ đã dừng hoạt động nhiều lần. Các cuộc trò chuyện của bạn được lưu trữ và các tác nhân của bạn vẫn hoạt động.",
  "window.rendererStoppedReload": "Tải lại",
} as const satisfies PartialTranslation<typeof source>;
