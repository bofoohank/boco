import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Đang xử lý…",
  "status.messaging.queued": "Đang chờ yêu cầu trước đó kết thúc. Câu trả lời đến ở đây.",
  "status.messaging.busy": "Có quá nhiều yêu cầu đang chờ đợi. Hãy thử lại sau.",
  "status.messaging.requestRefused":
    "Tin nhắn từ {name} không đến được tác nhân vì có quá nhiều yêu cầu đang chờ. Gửi lại khi tác nhân rảnh.",
  "status.messaging.failed": "BO&CO không thể hoàn thành yêu cầu này. Máy chủ BO&CO có thông tin chi tiết.",
  "status.messaging.whatsappGroupFailed": "Tôi không thể hoàn thành yêu cầu của bạn.",
  "status.messaging.stalled":
    "Tác nhân không có tiến triển trong một thời gian dài nên BO&CO đã kết thúc yêu cầu này. Gửi tin nhắn một lần nữa.",
  "status.messaging.noAnswer": "BO&CO kết thúc mà không có câu trả lời bằng văn bản.",
  "status.messaging.noAgent": "Chưa có tác nhân nào có thể trả lời ở đây. Thêm Trình soạn nhạc Slack trong BO&CO.",
  "status.messaging.delegated": "Một đồng đội đang làm việc trên nó. Câu trả lời đến ở đây.",
  "status.messaging.delegatedBehindOtherWork":
    "Một đồng đội bắt đầu thực hiện nó sau khi nó hoàn thành công việc hiện tại. Câu trả lời đến ở đây.",
  "status.messaging.delegatedTo": "Đồng đội {agent} đang nghiên cứu nó. Câu trả lời đến ở đây.",
  "status.messaging.delegatedToBusy":
    "Đồng đội {agent} bắt đầu thực hiện nó sau khi nó hoàn thành công việc hiện tại. Câu trả lời đến ở đây.",
  "status.messaging.stopped": "Đã dừng lại.",
  "status.messaging.stop": "Dừng lại",
  "status.messaging.approvalTitle": "BO&CO yêu cầu phê duyệt để tiếp tục.",
  "status.messaging.approvalTitleTeammate": "Đồng đội {agent} xin phê duyệt để tiếp tục.",
  "status.messaging.approvalCommand": "Chạy một lệnh",
  "status.messaging.approvalFileChange": "Thay đổi tập tin",
  "status.messaging.approvalPermissions": "Nhận thêm quyền",
  "status.messaging.approve": "Phê duyệt",
  "status.messaging.deny": "Từ chối",
  "status.messaging.approvedBy": "Được phê duyệt bởi {user}.",
  "status.messaging.deniedBy": "Bị từ chối bởi {user}.",
  "status.messaging.answeredOnHost": "Đã trả lời trên máy chủ BO&CO.",
  "status.messaging.requestInactive": "Yêu cầu này không còn hoạt động.",
  "status.messaging.onlyRequester": "Chỉ {user} mới có thể làm được điều này. Máy chủ BO&CO cũng có thể trả lời.",
  "status.messaging.hostOnly": "Chỉ máy chủ BO&CO mới có thể trả lời yêu cầu này.",
  "status.messaging.filesSkipped": "Một số tệp chưa được gửi: {names}.",
  "status.messaging.orchestratorName": "Người điều phối Slack",
  "status.messaging.orchestratorTitle": "Câu trả lời trong Slack và hỏi nhóm",
  "status.messaging.discordNoAgent":
    "Chưa có tác nhân nào có thể trả lời ở đây. Thêm Trình soạn thảo Discord trong BO&CO.",
  "status.messaging.discordOrchestratorName": "Tác nhân điều phối Discord",
  "status.messaging.discordOrchestratorTitle": "Câu trả lời trong Discord và hỏi nhóm",
  "status.messaging.integrationsSection": "Tích hợp",
  "status.messaging.signInReceived": "BO&CO đã nhận được bản cài đặt Slack. Bạn có thể đóng tab này.",
  "status.messaging.signInUnknown": "BO&CO không bắt đầu cài đặt Slack này. Bắt đầu lại trong BO&CO.",
  "status.messaging.telegramNoAgent":
    "Chưa có tác nhân nào có thể trả lời ở đây. Trong BO&CO, mở Marketplace > Apps > Telegram và nhấp vào Thêm tác nhân.",
  "status.messaging.telegramLinked":
    "BO&CO được kết nối với cuộc trò chuyện này. Đề cập đến {bot} hoặc trả lời tin nhắn của BO&CO để hỏi tác nhân.",
  "status.messaging.telegramNotLinked":
    "BO&CO không được kết nối với cuộc trò chuyện này. Để kết nối, hãy mở ứng dụng BO&CO, đi tới Marketplace → Ứng dụng → Telegram và chọn Thêm vào nhóm hoặc Mở cuộc trò chuyện trực tiếp.",
  "status.messaging.telegramLinkTaken":
    "Một tài khoản BO&CO khác được kết nối với cuộc trò chuyện này. Để kết nối nó với BO&CO của bạn, trước tiên hãy ngắt kết nối nó trong tài khoản khác: Marketplace → Ứng dụng → Telegram → Ngắt kết nối.",
  "status.messaging.telegramLinkLimit":
    "Máy chủ BO&CO này có số lượng cuộc trò chuyện Telegram tối đa. Để kết nối cuộc trò chuyện này, hãy ngắt kết nối cuộc trò chuyện khác trong BO&CO: Marketplace → Ứng dụng → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Liên kết này đã hết hạn hoặc đã được sử dụng. Trong BO&CO, đi tới Marketplace → Ứng dụng → Telegram và chọn lại Mở cuộc trò chuyện trực tiếp hoặc Thêm vào nhóm.",
  "status.messaging.telegramLinkFailed":
    "BO&CO không thể kết nối cuộc trò chuyện này. Đợi vài phút. Sau đó, trong BO&CO, đi tới Marketplace → Ứng dụng → Telegram và chọn Thêm vào nhóm hoặc Mở lại cuộc trò chuyện trực tiếp.",
  "status.messaging.telegramLinkRefusedGroup":
    "BO&CO không thể kết nối nhóm này. Nguyên nhân có thể: liên kết đã hết hạn, máy chủ BO&CO có số lượng cuộc trò chuyện tối đa hoặc tài khoản BO&CO khác được kết nối với nhóm này. Trong BO&CO, đi tới Marketplace → Ứng dụng → Telegram và chọn lại Thêm vào nhóm.",
  "status.messaging.telegramOrchestratorName": "Tác nhân điều phối Telegram",
  "status.messaging.telegramOrchestratorTitle": "Câu trả lời trong Telegram và hỏi nhóm",
  "status.messaging.whatsappNoAgent":
    "Chưa có tác nhân nào có thể trả lời ở đây. Thêm Trình điều phối WhatsApp trong BO&CO.",
  "status.messaging.whatsappApprovalMenu": "Trả lời 1 để phê duyệt hoặc 2 để từ chối.",
  "status.messaging.whatsappStopMenu": "Trả lời dừng lại để dừng lại.",
  "status.messaging.whatsappPairingCode":
    "Con số này chỉ trả lời những người mà chủ nhân của nó cho phép. Cung cấp cho chủ sở hữu mã này: {code}",
  "status.messaging.whatsappPairingApproved": "Bây giờ bạn có thể gửi yêu cầu đến số này.",
  "status.messaging.whatsappOwnChat": "Nhắn tin cho chính bạn",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *BO&CO đã được kết nối* Viết vào đây để hỏi tác nhân của bạn. WhatsApp Orchestrator trả lời hoặc giao công việc cho tác nhân phù hợp.  Gửi *stop* để dừng yêu cầu.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *BO&CO đã được kết nối* Những người bạn cho phép tham gia BO&CO hiện có thể ghi vào số này. Một người mới nhận được mã: phê duyệt mã đó trong BO&CO trong phần Yêu cầu.  Gửi *stop* để dừng yêu cầu.",
  "status.messaging.whatsappOtherOpenBot":
    "Một BO&CO khác được liên kết với số WhatsApp này, vì vậy bạn có thể nhận được hai câu trả lời. Để khắc phục điều này, hãy mở Thiết bị được liên kết trong WhatsApp trên điện thoại của bạn và đăng xuất BO&CO mà bạn không sử dụng.",
  "status.messaging.whatsappPaused":
    "BO&CO đã ngừng trả lời ở đây trong 10 phút: có quá nhiều tin nhắn được gửi đến trong thời gian ngắn. Nếu một BO&CO khác được liên kết với số này, hãy mở Thiết bị được liên kết trong WhatsApp trên điện thoại của bạn và đăng xuất BO&CO mà bạn không sử dụng.",
  "status.messaging.whatsappNotDelivered": "WhatsApp không chấp nhận câu trả lời này nên người đó không hiểu.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp không chấp nhận tất cả câu trả lời này nên người đó chỉ nhận được một phần trong đó.",
  "status.messaging.whatsappOrchestratorName": "Người điều phối WhatsApp",
  "status.messaging.whatsappOrchestratorTitle": "Câu trả lời trong WhatsApp và hỏi nhóm",
} as const satisfies PartialTranslation<typeof source>;
