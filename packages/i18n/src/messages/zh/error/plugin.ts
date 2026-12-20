import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/plugin";

export const messages = {
  "error.plugin.invalid": "插件清单无效。",
  "error.plugin.unavailable": "无法访问插件仓库。",
  "error.plugin.notFound": "此仓库没有 boco-plugin.json 清单。",
  "error.plugin.conflict": "已存在同名插件。",
  "error.plugin.notInstalled": "请先安装插件，再运行命令。",
  "error.plugin.commandFailed": "插件命令运行失败。",
  "error.plugin.textOnly": "发送插件命令时不要附加文件或回复消息。",
} as const satisfies PartialTranslation<typeof source>;
