import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/workflow";

export const messages = {
  "error.workflow.missing": "Workflow này không còn tồn tại nữa.",
  "error.workflow.versionMissing": "Phiên bản workflow này không còn tồn tại nữa.",
  "error.workflow.annotation": "Text, chú thích và hình dạng không thể có kết nối.",
  "error.workflow.port": "Bước không thể nhận loại đầu vào này.",
  "error.workflow.unknownValue": "BO&CO này không biết cài đặt của một bước. Cập nhật BO&CO, sau đó thử lại.",
  "error.workflow.branch": "Chỉ có điều kiện mới có thể có kết nối yes và no.",
  "error.workflow.conditionBranch": "Mỗi kết nối từ điều kiện phải là 'có' hoặc 'không'.",
  "error.workflow.duplicateEdge": "Hai bước này đã có kết nối này rồi.",
  "error.workflow.serverTooOld": "Server này không hỗ trợ workflow. Cập nhật BO&CO trên máy tính chạy nó.",
  "error.workflow.newerSteps": "Workflow này có các bước từ phiên bản BO&CO mới hơn. Cập nhật BO&CO để thay đổi nó.",
  "error.workflow.nodeUnsupported": "Phiên bản BO&CO hiện tại không thể chạy các bước hình ảnh, file và tin nhắn.",
  "error.workflow.approvalAlone": "Bước phê duyệt không thể chạy một mình. Hãy chạy workflow hoặc chạy từ bước này.",
  "error.workflow.interrupted": "BO&CO đã dừng lại khi thực hiện bước này. Vui lòng chạy lại.",
  "error.workflow.agentMissing": "Chọn một tác nhân cho bước này.",
  "error.workflow.handoffFailed": "BO&CO không thể gửi bước này cho tác nhân của nó.",
  "error.workflow.agentStepEnded": "Thông điệp của tác nhân cho bước này đã bị xóa trước khi trả lời.",
  "error.workflow.agentStepStopped": "Tác nhân đã dừng trước khi trả lời bước này. Vui lòng chạy lại bước này.",
  "error.workflow.conditionUnclear": "Mô hình không trả lời 'có' hoặc 'không'.",
  "error.workflow.answerInvalid":
    "Câu trả lời không có các trường mà bước này yêu cầu: {fields}. Vui lòng chạy lại bước này.",
  "error.workflow.answerSetup":
    "Các trường trả lời của quy trình này có vấn đề ở đây: {fields}. Vui lòng sửa quy trình, sau đó chạy lại bước này.",
  "error.workflow.answerSourceEnded":
    "Các trường này không có giá trị, vì bước cung cấp chúng chưa hoàn thành: {fields}. Vui lòng chạy lại bước đó trước tiên.",
  "error.workflow.runInputInvalid":
    "Dữ liệu chạy không phù hợp với các trường trả lời của kích hoạt: {fields}. Vui lòng gửi một đối tượng JSON có các trường này.",
  "error.workflow.sourceNotDone":
    "Bước trước đây đã thất bại hoặc dừng khi chạy lần cuối. Vui lòng chạy lại bước đó trước tiên.",
  "error.workflow.checkInvalid": "Kiểm tra của bước này không hợp lệ. Vui lòng sửa nó, sau đó chạy lại bước này.",
  "error.workflow.modelFailed": "Mô hình không thể trả lời. Vui lòng chạy lại bước này.",
  "error.workflow.modelTimedOut":
    "Mô hình không trả lời kịp thời. Vui lòng chọn mô hình có mức công sức thấp hơn hoặc chạy nhanh hơn cho bước này, sau đó chạy lại.",
  "error.workflow.modelToolUse":
    "Mô hình đã cố gắng sử dụng công cụ, nhưng bước này chỉ trả lời bằng văn bản. Vui lòng chạy lại bước này hoặc chọn mô hình khác cho nó.",
  "error.workflow.modelImageUnsupported":
    "Mô hình của bước này không thể đọc hình ảnh. Vui lòng chọn mô hình có thể làm được, hoặc loại bỏ liên kết hình ảnh.",
  "error.workflow.modelImageType":
    "Bước mô hình chỉ hỗ trợ đọc hình ảnh định dạng PNG, JPEG, GIF và WebP. Vui lòng kết nối hình ảnh của một trong các định dạng này.",
  "error.workflow.modelUnavailable": "Mô hình của bước này không khả dụng. V: Vui lòng chọn mô hình khác cho bước này.",
  "error.workflow.providerBusy": "Điểm cung cấp đang bận. Vui lòng chờ vài phút rồi chạy lại bước này.",
  "error.workflow.providerOffline":
    "BO&CO không thể kết nối với nhà cung cấp. Kiểm tra kết nối internet, sau đó chạy lại bước này.",
  "error.workflow.providerBilling":
    "Tài khoản không có điểm tín dụng, hoặc gói dịch vụ không bao gồm mô hình này. Kiểm tra gói dịch vụ, hoặc chọn mô hình khác.",
  "error.workflow.modelRefused":
    "Nhà cung cấp không cho phép mô hình này cho tài khoản này. Vui lòng chọn mô hình khác.",
  "error.workflow.modelRefusedReason":
    'Chọn mô hình khác. Nhà cung cấp không cho phép mô hình này cho tài khoản này: "{reason}"',
  "error.workflow.contentBlocked":
    "Nhà cung cấp đã chặn đầu vào. Thay đổi đầu vào hoặc prompt, sau đó chạy lại bước này.",
  "error.workflow.inputTooLong": "Dữ liệu đầu vào quá dài cho mô hình này. Hãy làm ngắn lại hoặc chọn mô hình khác.",
  "error.workflow.requestRefused": "Cung cấp không chấp nhận bước này. Hãy chọn mô hình khác.",
  "error.workflow.requestRefusedReason": 'Chọn mô hình khác. Cung cấp không chấp nhận bước này: "{reason}"',
  "error.workflow.providerRefused": 'Chọn mô hình khác hoặc chạy lại bước. Cung cấp trả lời: "{reason}"',
  "error.workflow.modelBusy": "Có một yêu cầu mô hình đang chạy. Hãy chạy lại bước sớm.",
  "error.workflow.mediaFailed": "Mô hình không thể tạo hình ảnh hoặc video. Hãy chạy lại bước.",
  "error.workflow.mediaNotMade": "Mô hình không tạo được hình ảnh hoặc video. Nó trả lời: {answer}",
  "error.workflow.pictureMissing": "Hình ảnh không còn trên máy chủ. Hãy gửi lại.",
  "error.workflow.pictureType": "Sử dụng hình ảnh định dạng PNG, JPEG hoặc WebP.",
  "error.workflow.assetType":
    "Sử dụng hình ảnh định dạng PNG, JPEG hoặc WebP, video định dạng MP4 hoặc MOV, hoặc file âm thanh định dạng MP3, M4A, WAV, AAC, OGG hoặc FLAC.",
  "error.workflow.mediaInputMissing": "Hình ảnh từ bước trước không có sẵn. Hãy chạy lại bước đó.",
  "error.workflow.mediaEmptyRequest": "Viết mô tả hoặc chạy các bước trước để có văn bản hoặc hình ảnh.",
  "error.workflow.mediaInputNotImage": "Bước này chỉ chụp ảnh, không chụp video. Vui lòng loại bỏ kết nối từ video.",
  "error.workflow.mediaInputTooLarge":
    "Ảnh cho bước này quá lớn. Sử dụng các ảnh có kích thước 7 MB hoặc nhỏ hơn mỗi ảnh và tổng 14 MB hoặc nhỏ hơn.",
  "error.workflow.mediaInputType":
    "Mô hình này chỉ hỗ trợ ảnh định dạng PNG, JPEG và WebP. Vui lòng kết nối một ảnh thuộc một trong các định dạng này.",
  "error.workflow.creditMediaPictureRequired":
    "Mô hình này cần một ảnh. Vui lòng kết nối một bước ảnh cho bước này, sau đó chạy lại.",
  "error.workflow.creditMediaPromptRequired":
    "Mô hình này cần một mô tả. Viết một mô tả trong bước này, hoặc kết nối một bước văn bản cho nó.",
  "error.workflow.mediaInputNotClip":
    "Dữ liệu đầu vào này chỉ hỗ trợ video và file âm thanh. Vui lòng loại bỏ kết nối từ file.",
  "error.workflow.stepMissing": "Bước này không còn tồn tại.",
  "error.workflow.nodeMissing": "Bước này không nằm trong quy trình làm việc.",
  "error.workflow.runMissing": "Chạy này không còn tồn tại.",
  "error.workflow.queuedMissing": "Sự kiện đã xếp hàng này không còn tồn tại nữa.",
  "error.workflow.githubItemBusy":
    "Một lần chạy cho vấn đề hoặc yêu cầu kéo này vẫn đang mở. Sự kiện này bắt đầu khi lần chạy đó kết thúc.",
  "error.workflow.notRetryable": "Chỉ có bước đã thất bại hoặc dừng lại mới có thể chạy lại.",
  "error.workflow.noDecision": "Bước này không chờ đợi quyết định.",
  "error.workflow.outputPlaceMissing": "Chọn nơi gửi tin nhắn cho đầu ra này.",
  "error.workflow.outputChannelMissing": "Chọn kênh cho đầu ra này.",
  "error.workflow.outputChannelFailed": "BO&CO không thể đăng kết quả vào kênh. Vui lòng chạy bước lại.",
  "error.workflow.discordNoMessage":
    "Đầu ra này tác động lên tin nhắn Discord bắt đầu chạy. Bắt đầu chạy từ một nhắc nhở Discord, hoặc chọn Đăng vào kênh.",
  "error.workflow.slackNoMessage":
    "Đầu ra này tác động lên tin nhắn Slack bắt đầu chạy. Bắt đầu chạy từ một nhắc nhở Slack, hoặc chọn Đăng vào kênh.",
  "error.workflow.telegramNoMessage":
    "Đầu ra này tác động lên tin nhắn Telegram bắt đầu chạy. Bắt đầu chạy từ một nhắc nhở Telegram,, hoặc chọn Đăng vào chat.",
  "error.workflow.emailNoMessage":
    "Đầu ra này trả lời cho email bắt đầu chạy. Bắt đầu chạy từ một email mới trong hộp thư này, hoặc chọn Email mới.",
  "error.workflow.emailNoRecipient": "Thêm địa chỉ vào Danh sách nhận.",
  "error.workflow.emailNoSubject": "Thêm chủ đề cho email.",
  "error.workflow.emailMailboxGone": "Hộp thư của đầu ra này đã bị xóa. Vui lòng chọn hộp thư lại.",
  "error.workflow.emailOff":
    "BO&CO không thể kết nối với hộp thư hiện tại. Kiểm tra hộp thư trong Email, sau đó thử lại.",
  "error.workflow.emailRefused": "Server email từ chối email. Kiểm tra địa chỉ và kích thước của email.",
  "error.workflow.emailUncertain":
    "Email đã dừng trên đường đi. Có thể gửi. Hãy kiểm tra thư đã gửi trước khi thử lại.",
  "error.workflow.emailDisabled":
    "Email trên máy chủ này đang bị tắt. Một người sở hữu hoặc quản trị viên có thể bật nó trong cài đặt máy chủ.",
  "error.workflow.outputConnectionOff":
    "Kết nối tin nhắn của đầu ra này đang bị tắt hoặc đã bị xóa. Vui lòng chọn lại một nơi.",
  "error.workflow.outputNotRunning": "Kết nối tin nhắn không hoạt động hiện tại. Hãy thử lại khi nó hoạt động.",
  "error.workflow.outputRefused": "Nơi này từ chối đăng bài. Đảm bảo rằng BO&CO có thể đăng bài ở đây.",
  "error.workflow.outputUncertain":
    "Bài đăng này đã dừng trên đường đi. Một phần có thể được lưu trong nơi đó. Hãy kiểm tra trước khi thử lại.",
  "error.workflow.tooLarge":
    "Workflow này quá lớn để lưu trữ. Loại bỏ một số hình vẽ hoặc văn bản dài, sau đó thử lại.",
  "error.workflow.tooLargeToSend": "Workflow này quá lớn để gửi sang máy tính khác. Mở nó trên máy tính chạy máy chủ.",
  "error.workflow.webhookMissing": "Bước này không phải là kích hoạt webhook. Lưu workflow, sau đó thử lại.",
  "error.workflow.githubActionMissing": "Chọn hành động mà đầu ra này thực hiện trên GitHub.",
  "error.workflow.githubRepositoryMissing": "Chọn kho lưu trữ cho đầu ra này.",
  "error.workflow.githubItemMissing":
    "Đầu ra này không có vấn đề hoặc pull request. Bắt đầu chạy từ sự kiện GitHub, hoặc nhập số vào đầu vào của nó.",
  "error.workflow.githubPullRequestOnly": "Hành động này chỉ hoạt động trên pull request.",
  "error.workflow.githubTextMissing": "Từ khóa này không có nội dung để gửi. Vui lòng kết nối một bước viết nội dung.",
  "error.workflow.githubEventText":
    "Từ khóa này không thể gửi sự kiện gốc của kích hoạt. Đặt một tác nhân giữa kích hoạt và từ khóa này.",
  "error.workflow.githubChoiceMissing": "Chọn nhãn hoặc người dùng cho từ khóa này.",
  "error.workflow.githubChoseNothing": "Mô hình không chọn nhãn hoặc người dùng của kho lưu trữ này.",
  "error.workflow.githubNotConnected": "Kết nối GitHub trên máy tính chạy quy trình này.",
  "error.workflow.githubNoAccess":
    "Ứng dụng GitHub BoCoGit không thể nhìn thấy kho lưu trữ hoặc mục này. Mở GitHub và cho phép nó truy cập.",
  "error.workflow.githubNoWrite": "Ứng dụng GitHub BoCoGit không thể thay đổi kho lưu: Mở GitHub và cho phép truy cập.",
  "error.workflow.githubLocked": "Conversation này bị khóa trên GitHub.",
  "error.workflow.githubRefused": "GitHub từ chối thay đổi: {detail}",
  "error.workflow.githubUnreachable": "BO&CO không thể kết nối với GitHub. Vui lòng chạy lại bước này.",
  "error.workflow.githubUncertain":
    "Thay đổi bị dừng trên đường đi. Nó có thể ở trên GitHub. Hãy kiểm tra trước khi chạy lại bước này.",
  "error.workflow.githubNoEvent": "GitHub không có vấn đề hoặc pull request mà kích hoạt này bắt đầu trên.",
  "error.workflow.sunraSignIn": "Đăng nhập vào Sunra trong Apps để sử dụng các mô hình Sunra.",
  "error.workflow.sunraNoCredits":
    "Tài khoản Sunra của bạn không đủ điểm thưởng. Thêm điểm thưởng tại sunra.ai/pricing, sau đó thực hiện bước lại.",
  "error.workflow.sunraNeedsPlan":
    "Mô hình Sunra này cần một kế hoạch Sunra. Lấy kế hoạch tại sunra.ai/pricing hoặc chọn mô hình khác.",
  "error.workflow.sunraTeamInputs":
    "Sunra chỉ sử dụng hình ảnh đầu vào với tài khoản Personal. Chọn tài khoản Personal trong Sunra, hoặc loại bỏ các kết nối hình ảnh.",
  "error.workflow.sunraFailed": "Sunra không thể tạo file: {reason}",
  "error.workflow.sunraTimeout":
    "Sunra không hoàn thành file trong thời gian quy định. Kiểm tra dự án BO&CO trên sunra.ai trước khi thực hiện bước lại.",
  "error.workflow.higgsfieldSignIn": "Đăng nhập vào Higgsfield trong Apps để sử dụng các mô hình Higgsfield.",
  "error.workflow.higgsfieldNoCredits":
    "Tài khoản Higgsfield của bạn không đủ điểm thưởng. Thêm điểm thưởng tại higgsfield.ai/pricing, sau đó thực hiện bước lại.",
  "error.workflow.higgsfieldNeedsPlan":
    "Mô hình Higgsfield này cần một kế hoạch Higgsfield. Lấy kế hoạch tại higgsfield.ai/pricing hoặc chọn mô hình khác.",
  "error.workflow.higgsfieldBlocked":
    "Higgsfield không thể tạo file vì kiểm tra nội dung đã dừng nó. Thay đổi prompt hoặc hình ảnh đầu vào, sau đó thực hiện bước lại.",
  "error.workflow.higgsfieldFailed": "Higgsfield không thể tạo file: {reason}",
  "error.workflow.higgsfieldTimeout":
    "Higgsfield không hoàn thành file trong thời gian quy định. Kiểm tra lịch sử của bạn trên higgsfield.ai trước khi thực hiện bước lại.",
} as const satisfies PartialTranslation<typeof source>;
