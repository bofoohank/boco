import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/notification";

export const messages = {
  "notification.needsInput": "Cần nhập thông tin của bạn.",
  "notification.needsApproval": "Cần sự phê duyệt của bạn.",
  "notification.needsBrowserStep": "Cần bạn hoàn thành một bước trong trình duyệt.",
  "notification.waitsForSignIn": "Đang chờ {provider} đăng nhập.",
  "notification.needsApprovalFor": "Cần sự phê duyệt của bạn: {action}",
  "notification.finished": "Đã hoàn thành công việc.",
  "notification.workflowApproval": "Một bước đang chờ sự phê duyệt của bạn.",
  "notification.workflowOutput": "Một quy trình có kết quả mới.",
  "notification.failed": "Đã dừng do lỗi.",
  "notification.subagentFailed": "Một subagent đã dừng do lỗi.",
  "notification.subagentFailedFor": "Một subagent đã dừng do lỗi: {task}",
  "notification.channelTitle": "{agent} trong {channel}",
  "notification.channelMessage": "Đã gửi tin nhắn.",
  "notification.usageLimit.title": "Tài khoản {provider} đã đạt giới hạn",
  "notification.usageLimit.body": {
    one: "Tác nhân {count} đang chờ. BO&CO sẽ thử lại sau này.",
    other: "{count} tác nhân đang chờ. BO&CO sẽ thử lại sau này.",
  },
  "notification.usageLimit.bodyResets": {
    one: "{count} tác nhân đang chờ. Đặt lại {reset}.",
    other: "{count} tác nhân đang chờ. Đặt lại ZX: {reset}.",
  },
  "notification.machineAlert.disk": "{server}: đĩa cứng {percent} đầy",
  "notification.machineAlert.memory": "{server}: bộ nhớ {percent} đã sử dụng",
  "notification.machineAlert.cpu": "{server}: CPU {percent} đang hoạt động",
  "notification.machineAlert.body": "Đã vượt ngưỡng cảnh báo của {level}. Xem Cài đặt máy chủ > Lưu trữ.",
  "notification.test": "Thông báo đang hoạt động.",
  "notification.welcome": "BO&CO sẽ thông báo ở đây khi có một tác nhân cần bạn.",
  "notification.toast.region": "Thông báo",
  "notification.toast.close": "Đóng thông báo",
} as const satisfies PartialTranslation<typeof source>;
