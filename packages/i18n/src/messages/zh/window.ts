import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/window";

export const messages = {
  "window.localHostTitle": "BO&CO 本机主机",
  "window.localClientTitle": "BO&CO 本机客户端",
  "window.computerUsePermissionTitle": "打开 Computer Use",
  "window.rendererStoppedTitle": "BO&CO 已停止工作",
  "window.rendererStoppedBody": "窗口多次停止运行。你的聊天已保存，智能体仍在继续工作。",
  "window.rendererStoppedReload": "重新加载",
} as const satisfies PartialTranslation<typeof source>;
