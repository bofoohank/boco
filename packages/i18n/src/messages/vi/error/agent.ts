import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/agent";

export const messages = {
  "error.agent.followUpsChange": "Không thể thay đổi Tính chủ động. Kiểm tra quyền truy cập và thử lại.",
  "error.agent.followUpsStale": "Tính chủ động đã được thay đổi trên thiết bị khác. Vui lòng tải lại.",
  "error.agent.followUpsRead": "Không thể tải Tính chủ động.",
  "error.agent.historyUnavailable":
    "Lịch sử không khả dụng cho yêu cầu này. Đọc lịch sử gần đây lại, hoặc sử dụng channel_history để làm việc với kênh.",
  "error.agent.historyArgumentsInvalid":
    "Tham số lịch sử không chính xác: {detail}. Đúng tham số và thử lại. openbot.tool_describe cung cấp schema.",
  "error.agent.toolRequestInvalid":
    "Tham số phát hiện công cụ không hợp lệ. Sử dụng schema đã khai báo và tên công cụ được định danh nguyên bản.",
  "error.agent.mcpTaskToolsOff":
    "Công cụ không chạy. Các công cụ BO&CO bị tắt trong tác vụ do máy chủ hoặc ứng dụng khác gửi đến. Chỉ được chuyển tác vụ tiếp khi quyền của người gửi cho phép. Không thử các công cụ BO&CO khác trong tác vụ này. Hãy trả lời bằng văn bản. Nếu công cụ của máy chủ gửi tác vụ nhận tệp, bạn có thể gửi tệp qua công cụ đó.",
  "error.agent.toolCallArgumentsNotObject":
    "Công cụ không chạy. Trong tool_call, tham số phải là một đối tượng JSON, không phải văn bản. Gửi lại cuộc gọi với tham số là một đối tượng.",
  "error.agent.toolCallDiscoveryTool":
    "Công cụ không chạy. tool_call không thể chạy openbot.tool_search hoặc open:bot.tool_describe. Gọi chúng trực tiếp với cùng các tham số.",
  "error.agent.toolCallEnvelopeKeys":
    "Công cụ không chạy. tool_call chỉ nhận tên và tham số. Đặt tham số của công cụ vào trường arguments, như một đối tượng, và gửi lại cuộc gọi.",
  "error.agent.toolCallMissingName":
    "Công cụ không chạy. tool_call không có tên. Đặt tên định danh công cụ mà tool_search trả về vào trường name, ví dụ: openbot.history_read, và gửi lại cuộc gọi.",
  "error.agent.toolCallUnknownTool":
    "Công cụ không chạy. tool_call không tìm thấy công cụ với tên này. Sử dụng tên định danh chính xác mà tool_search trả về, ví dụ: openbot_browser.snapshot.",
  "error.agent.toolCallUnknownToolSuggest":
    "Công cụ không chạy. tool_call không tìm thấy công cụ với tên này. Tên định danh có thể là {name}. Nếu đúng, hãy gửi lại cuộc gọi với tên đó.",
  "error.agent.toolCallNullValue":
    "Công cụ không chạy. {name} cần một đối tượng hoặc danh sách tại {paths}, nhưng mỗi phần tử trong danh sách này đến với null. Gửi lại cuộc gọi và cung cấp mỗi phần tử này dưới dạng một chuỗi chứa JSON của nó.",
  "error.agent.toolDescribeUnknownNames":
    "tool_describe không tìm thấy công cụ BO&CO tên {names}. Nó chỉ mô tả các công cụ BO&CO và trình duyệt mà openbot.tool_search liệt kê, không phải các công cụ MCP.",
  "error.agent.toolDescribeDiscoveryNames": "Gọi {names} trực tiếp. tool_describe không mô tả các công cụ phát hiện.",
  "error.agent.routineScheduleArgumentsInvalid":
    "Chế độ lịch trình hiện tại không hợp lệ: {detail} Vui lòng sửa lịch trình và thử lại. openbot.tool_describe cung cấp lược đồ.",
  "error.agent.approvalWhileDeleting": "Không thể cấp quyền phê duyệt khi người dùng đang bị xóa.",
  "error.agent.accessLocalOnly": "Truy cập người dùng chỉ có thể được thay đổi trên máy tính chạy người dùng.",
  "error.agent.duplicateCleanupFailed": "Sao chép người dùng thất bại và bản sao không hoàn chỉnh không thể được xóa.",
  "error.agent.commitEffectsFailed": "Giao dịch đã được xác nhận, nhưng hiệu ứng lưu trữ của nó thất bại.",
  "error.agent.settingsLocalOnly": "Cài đặt người dùng chỉ có thể được thay đổi trên máy tính chạy người dùng.",
  "error.agent.skillsLocalOnly": "Kỹ năng chỉ có thể được thay đổi trên máy tính chạy người dùng.",
  "error.agent.addLocalOnly": "Người dùng chỉ có thể được thêm trên máy tính chạy chúng.",
  "error.agent.joinedServerUpdate": "Người dùng trên máy chủ đã tham gia không thể được cập nhật từ đây.",
  "error.agent.searchQueryRequired": "Yêu cầu truy vấn tìm kiếm.",
  "error.agent.searchTimedOut": "Tìm kiếm đã quá lâu. Vui lòng sử dụng từ khóa cụ thể hơn và thử lại.",
  "error.agent.searchBusy": "Quá nhiều tìm kiếm đang chạy. Vui lòng thử lại sau.",
  "error.agent.messageTooLong": "Thông điệp quá dài.",
  "error.agent.messageOrAttachmentRequired": "Yêu cầu phải có thông điệp hoặc tệp đính kèm.",
  "error.agent.promptAnswersTooLong": "Câu trả lời của prompt quá dài.",
  "error.agent.gone": "Tác nhân này không còn tồn tại.",
  "error.agent.instructionsTooLarge":
    "Tệp hướng dẫn quá lớn để mở ở đây. Hãy rút ngắn nó trong trình soạn thảo văn bản.",
  "error.agent.instructionsOutside":
    "Tệp hướng dẫn liên kết đến một vị trí bên ngoài không gian làm việc của tác nhân, do đó BO&CO không mở nó.",
  "error.agent.instructionsReadFailed": "Không thể đọc tệp hướng dẫn.",
  "error.agent.instructionsSaveFailed": "Không thể lưu tệp hướng: hướng dẫn.",
  "error.agent.profileGenerationBusy": "Tạo profile đang hoạt động. Hãy thử lại sau một thời gian.",
  "error.agent.instructionsHiddenSecrets":
    "Hướng dẫn chứa bí mật mà các kịch bản không thể thấy. Thay đổi chúng trong cài đặt của tác nhân trong BO&CO.",
  "error.agent.instructionsChanged":
    "Tác nhân đã thay đổi tệp hướng dẫn. Thay đổi cuối cùng của bạn không được lưu. Hãy làm lại.",
  "error.agent.initialMessageRequired": "Yêu cầu thông điệp đầu tiên.",
  "error.agent.initialMessageTooLong": "Thông điệp ban đầu quá dài.",
  "error.agent.setupCleanupFailed": "Cài đặt tác nhân thất bại và tác nhân không hoàn chỉnh không thể được loại bỏ.",
  "error.agent.modelUnavailable": "Mô hình tác nhân được chọn không khả dụng.",
  "error.agent.modelProviderNotConnected":
    'Mô hình tác nhân được chọn "{model}" không khả dụng: {provider} không được kết nối.',
  "error.agent.modelProviderFailed": 'Mô hình tác nhân được chọn "{model}" không khả dụng. {provider} có lỗi: {detail}',
  "error.agent.modelProviderFailedCheck":
    'Mô hình tác nhân được chọn "{model}" không khả dụng. Kiểm tra {provider} trong Cài đặt máy chủ > Cung cấp viên, sau đó thử lại. Lỗi cuối cùng: {detail}',
  "error.agent.modelProviderSignInRequired":
    'Mô hình tác nhân được chọn "{model}" không khả dụng: {provider} cần đăng nhập. Đăng nhập vào {provider}, sau đó thử lại.',
  "error.agent.modelProviderNotInstalled":
    'Mô hình tác nhân được chọn "{model}" không khả dụng: {provider} chưa được cài đặt.',
  "error.agent.modelProviderOutdated": 'Mô hình tác nhân được chọn "{model}" không khả dụng: {provider} cần cập nhật.',
  "error.agent.modelListEmpty":
    'Mô hình tác nhân được chọn "{model}" không khả dụng: {provider} không liệt kê các mô hình. Lỗi cuối cùng: {detail}',
  "error.agent.modelListEmptyNoError":
    'Mô hình tác nhân được chọn "{model}" không khả dụng: {provider} không liệt kê các mô hình.',
  "error.agent.modelNotInProviderList":
    'Mô hình tác nhân được chọn "{model}" không khả dụng: {provider} không liệt kê nó.',
  "error.agent.modelVariantNotListed":
    'Tác nhân đã chọn "{model}" không khả dụng: {provider} không liệt kê nó. Sử dụng một trong các giá trị mà {provider} liệt kê cho mô hình này: {models}.',
  "error.agent.modelProviderMismatch": "Mô hình đã chọn không thuộc về nhà cung cấp đó.",
  "error.agent.modelNotListed": 'Mô hình "{model}" không khả dụng. Các mô hình khả dụng: {models}.',
  "error.agent.providerNotListed": "Không có mô hình {provider} hiện tại. Gọi list_models để xem các mô hình khả dụng.",
  "error.agent.providerNotReady": "{provider} không thể chạy bây giờ: {reason} Người dùng sửa nó trong {settings}.",
  "error.agent.providerOff": "{provider} đang bị tắt. Người dùng bật nó trong {settings}.",
  "error.agent.creatorModelNotListed":
    'Mô hình của bạn "{model}" không có trong danh sách mô hình hiện tại, do đó tác nhân mới không thể bắt đầu trên nó. Hãy thử lại sau vài giây, hoặc thiết lập nhà cung cấp và mô hình cho một mô hình mà list_models hiển thị.',
  "error.agent.reasoningEffortUnsupported":
    'Mô hình "{model}" không hỗ trợ nỗ lực suy luận "{effort}". Các nỗ lực hỗ trợ: {efforts}.',
  "error.agent.reasoningEffortNotConfigurable":
    'Mô hình "{model}" không có cài đặt nỗ lực suy luận, do đó bạn không thể thay đổi nỗ lực của nó.',
  "error.agent.providerNotConnected": "{provider} chưa được kết nối. Hãy kết nối trong Cài đặt máy chủ → Nhà cung cấp.",
  "error.agent.noStartingModelInSettings":
    "{provider} không có mô hình khả dụng, và không có nhà cung cấp nào khác đã đăng nhập có mô hình. Đăng nhập vào một nhà cung cấp, hoặc thay đổi nhà cung cấp mặc định trong Cài đặt máy chủ → Nhà cung cấp.",
  "error.agent.noStartingModel":
    "{provider} không có mô hình khả dụng, và không có nhà cung cấp nào khác đã đăng nhập có mô hình. Đăng nhập vào một nhà cung cấp, hoặc thay đổi nhà cung cấp mặc định trong Nhà cung cấp & quyền hạn.",
  "error.agent.waitBeforeProviderChange":
    "Chờ cho lượt hoạt động và hàng đợi đang hoạt động kết thúc trước khi thay đổi nhà cung cấp.",
  "error.agent.waitForTasksBeforeProviderChange":
    "Các nhiệm vụ của tác nhân này đang chạy. Hãy chờ chúng kết thúc hoặc dừng chúng trước khi thay đổi nhà cung cấp.",
  "error.agent.waitBeforeClearContext":
    "Hãy chờ cho lượt hoạt động và hàng đợi đang hoạt động kết thúc trước khi bắt đầu một cuộc trò chuyện mới.",
  "error.agent.waitBeforeCompactContext":
    "Hãy chờ cho lượt hoạt động và hàng đợi đang hoạt động kết thúc trước khi thu gọn ngữ cảnh.",
  "error.agent.waitBeforeDeleteHistory":
    "Hãy chờ cho lượt hoạt động và hàng đợi đang hoạt động kết thúc trước khi xóa lịch sử.",
  "error.agent.compactContextUnavailable": "Tác nhân này không thể thu gọn ngữ cảnh hiện tại.",
  "error.agent.unknown": "Tác nhân không biết: {id}",
  "error.agent.onlyUserWidensSettings":
    "Chỉ người dùng mới có thể cấp quyền truy cập toàn diện cho tác nhân hoặc bật Tính năng Sử dụng Máy tính. Hãy yêu cầu người dùng thay đổi nó trong cài đặt của tác nhân.",
  "error.agent.queuedMessageCreateFailed": "Không thể tạo tin nhắn được xếp hàng.",
  "error.agent.messageUnavailable": "Tin nhắn không còn tồn tại.",
  "error.agent.hostLimit": "Một chủ máy có thể có tối đa {limit} tác nhân.",
  "error.agent.changedWhileDuplicating": "Tác nhân đã thay đổi khi đang được sao chép. Hãy thử lại.",
  "error.agent.duplicatedAgentGone": "Tác nhân sao chép không còn tồn tại.",
  "error.agent.stateCorrupt": "Tác nhân hiện tại bị hỏng hoặc thuộc phiên bản BO&CO mới hơn; từ chối ghi đè nó.",
  "error.agent.oldRoleField":
    "Các profile tác nhân lưu trữ sử dụng trường vai trò cũ; cập nhật dữ liệu trước khi bắt đầu BO&CO.",
  "error.agent.duplicateIds": "Tác nhân trạng thái chứa các ID tác nhân trùng lặp; từ chối ghi đè nó.",
  "error.agent.copyNameFailed": "BO&CO không thể tạo tên sao chép tác nhân duy nhất.",
  "error.agent.endpointRemoved": "Điểm cuối mà tác nhân đã sử dụng đã bị xóa. Chọn mô hình khác cho nó.",
  "error.agent.turnStalled":
    "{provider} không phản hồi, do đó BO&CO kết thúc lượt này. Gửi lại tin nhắn hoặc chọn mô hình khác.",
  "error.agent.stepStalled":
    'Bước "{detail}" không có tiến triển trong một thời gian dài, do đó BO&CO kết thúc lượt này. Gửi lại tin nhắn.',
  "error.agent.promptCancelled": "{provider} hủy tin nhắn này trước khi bắt đầu. Gửi lại tin nhắn.",
  "error.agent.toolLoopStopped":
    "{provider} lặp lại nhiều lần bước thất bại, do đó BO&CO dừng lượt này. Gửi lại tin nhắn hoặc chọn mô hình khác.",
  "error.agent.repeatedStepStopped":
    "{provider} lặp lại nhiều lần cùng một bước, do đó BO&CO dừng lượt này. Gửi lại tin nhắn hoặc chọn mô hình khác.",
  "error.agent.answerCutOff":
    "Tác nhân dừng trước khi hoàn thành câu trả lời, do đó câu trả lời không hoàn chỉnh. Gửi lại tin nhắn.",
  "error.agent.compactionConnectionLost":
    "Kết nối bị dừng khi tác nhân nén ngữ cảnh, do đó nhiệm vụ dừng lại. Kiểm tra kết nối internet của bạn, sau đó gửi tin nhắn để tiếp tục.",
  "error.agent.compactionConnectionLostAddress":
    "Kết nối bị dừng khi tác nhân compres context của nó, do đó nhiệm vụ đã dừng lại. Kiểm tra kết nối internet của bạn. Đảm bảo rằng {variable} dưới Biến trong cài đặt {provider} là địa chỉ API của dịch vụ mô hình của bạn, thường kết thúc bằng /v1. Sau đó gửi một tin nhắn.",
  "error.agent.compactionLoopStopped":
    "{provider} đã compres context nhiều lần liên tiếp và mỗi lần đều quá đầy để tiếp tục, do đó BO&CO đã dừng lượt này. Chọn một mô hình có cửa sổ context lớn hơn. Nếu bạn hoặc tác nhân đã thay đổi khi {provider} compres, hãy hủy thay đổi đó.",
  "error.agent.compactionLoopFreshSession":
    "{provider} đã compres context nhiều lần liên tiếp và mỗi lần đều quá đầy để tiếp tục, do đó BO&CO đã dừng lượt này. Tin nhắn tiếp theo của bạn sẽ bắt đầu một phiên {provider} mới trong cuộc trò chuyện này. Tác nhân có thể quên một số chi tiết của công việc trước đây, do đó hãy lặp lại những điều quan trọng.",
  "error.agent.compactionRepeatStopped":
    "{provider} phải rút ngắn cuộc trò chuyện này nhiều lần liên tiếp trong một lượt, vì một tập tin hoặc kết quả công cụ không phù hợp trong cửa sổ context của mô hình. BO&CO đã dừng lượt này. Hãy yêu cầu tác nhân đọc một phần nhỏ hơn của tập tin, hoặc chọn một mô hình có cửa sổ context lớn hơn.",
  "error.agent.selectedGone": "Tác nhân đã không còn tồn tại.",
  "error.agent.profileEndpointsChanged": "Các điểm kết nối tùy chỉnh đã thay đổi khi đang tạo ra. Hãy thử lại.",
  "error.agent.profileInvalid": "Chủ cung cấp trả về một profile không hợp lệ. Hãy thử sửa lại prompt của bạn.",
  "error.agent.profileSectionUnavailable": "Phần được sinh ra không khả dụng. Hãy thử lại hoặc chọn phần thủ công.",
  "error.agent.profileTimedOut": "Thời gian tạo profile đã hết. Hãy thử lại.",
  "error.agent.profileDisconnected": "Chủ cung cấp đã ngắt kết nối khi tạo profile.",
  "error.agent.profileToolUse": "Chủ cung cấp đã cố gắng sử dụng một công cụ. Hãy thử sửa lại prompt của bạn.",
  "error.agent.profileFailed": "Chủ cung cấp không thể sinh ra profile. Hãy thử lại.",
  "error.agent.profileTooLarge": "Profil được tạo quá lớn. Hãy thử dùng một prompt ngắn hơn.",
  "error.agent.profileNotStarted": "Cung cấp viên không thể bắt đầu tạo profile.",
  "error.agent.deletionBusy": "Xóa tác nhân đang được thực hiện.",
  "error.agent.stopBeforeDelete": "Dừng tác nhân và hủy các thông điệp đã được xếp hàng trước khi xóa nó.",
  "error.agent.setupGuideProtected": "Bạn có thể ẩn hoặc di chuyển tác nhân BO&CO, nhưng không thể xóa.",
  "error.agent.deleteIncomplete": "Dữ liệu tác nhân không thể được xóa hoàn toàn. Hãy thử xóa tác nhân lại.",
  "error.agent.deleteFolderInUse":
    "Công việc của tác nhân khác vẫn đang sử dụng thư mục của tác nhân này. Vui lòng xóa tác nhân này lại sau khi công việc đó kết thúc, hoặc sau khi bạn khởi động lại BO&CO.",
  "error.agent.deleteFolderLocked":
    "Một chương trình khác vẫn đang sử dụng thư mục của tác: ví dụ như một chương trình mà tác nhân đã khởi động. Đóng chương trình đó hoặc khởi động lại máy tính mà tác nhân này chạy trên, sau đó xóa tác nhân lại.",
  "error.agent.deleteFolderNoPermission":
    "BO&CO không có quyền xóa một số tập tin trong thư mục của tác nhân này. Hãy yêu cầu quản trị viên của máy tính mà tác nhân này chạy trên để xóa chúng, sau đó xóa tác nhân lại.",
  "error.agent.deleteWhenFolderFree":
    "Công việc của tác nhân khác vẫn đang sử dụng thư mục của tác nhân này. BO&CO sẽ xóa tác nhân này khi công việc đó kết thúc.",
  "error.agent.duplicationBusy": "Tác nhân này đang được sao chép.",
  "error.agent.waitBeforeDuplicate": "Hãy chờ cho tác nhân kết thúc và làm sạch hàng đợi trước khi sao chép nó.",
  "error.agent.saveOtherAgent": "Tài khoản lưu trữ này thuộc về tác nhân khác.",
  "error.agent.savedGone": "Tác nhân đã được lưu không còn tồn tại.",
  "error.agent.storedProfileUnreadable":
    'Thông tin hồ sơ tác nhân đã lưu có giá trị "{field}" không đọc được; vui lòng cập nhật dữ liệu trước khi bắt đầu BO&CO.',
  "error.agent.storedProfileUnreadableId":
    'Thông tin hồ sơ tác nhân {id} có giá trị "{field}" không đọc được; vui lòng cập nhật dữ liệu trước khi bắt đầu BO&CO.',
  "error.agent.queueEditRejected": "Chỉnh sửa hàng đợi bị từ chối: {reason}",
  "error.agent.computerUseLocalOnly":
    "Chức năng Sử dụng Máy tính chỉ có thể được thay đổi trên máy tính chạy tác nhân.",
  "error.agent.automationLocalOnly": "Tệp script địa phương chỉ có thể được cho phép trên máy tính chạy tác nhân.",
  "error.agent.newChatLocalOnly": "Chỉ máy tính chạy tác nhân mới có thể cho phép nó bắt đầu cuộc trò chuyện mới.",
  "error.agent.quickAcknowledgementLocalOnly": "Chỉ máy tính chạy tác nhân mới có thể thay đổi cài đặt này.",
  "error.agent.sideQuestionBusy": "Quá nhiều câu hỏi phụ đang chạy. Vui lòng thử lại sau.",
  "error.agent.sideQuestionFailed": "Tác nhân không thể trả lời câu hỏi phụ. Vui lòng thử lại.",
  "error.agent.webSearchSignIn": "Tìm kiếm web cần đăng nhập Codex với tài khoản ChatGPT.",
  "error.agent.webSearchBusy": "Quá nhiều tìm kiếm và câu hỏi phụ đang chạy. Vui lòng thử lại sau.",
  "error.agent.webSearchFailed": "Tìm kiếm web chưa hoàn tất. Hãy thử lại.",
  "error.agent.busyMessageModeLocalOnly":
    "Các thông báo mà người dùng có thể thiết lập khi agent đang hoạt động chỉ có thể được thiết lập trên máy tính chạy agent.",
  "error.agent.backupModelsLocalOnly": "Các mô hình dự phòng chỉ có thể được thiết lập trên máy tính chạy agent.",
  "error.agent.backupModelsAtLimit":
    "Không có mô hình dự phòng nào có thể tiếp quản lúc này: mỗi mô hình đã đạt giới hạn sử dụng hoặc thất bại trong thời gian ngắn trước đó. Các mô hình của một tài khoản chia sẻ một giới hạn. Để tiếp tục, hãy thêm một mô hình dự phòng từ nhà cung cấp khác hoặc tài khoản khác, hoặc chờ reset.",
  "error.agent.backupModelsWorkspaceOnly":
    "Không có mô hình dự phòng nào có thể tiếp quản lúc này: trên Windows và Linux, các mô hình dự phòng của agent này không tương thích với Workspace chỉ. Để tiếp tục, hãy thay đổi Quyền truy cập thành Full access trong cài đặt agent, thêm một mô hình dự phòng từ Claude hoặc ChatGPT, hoặc chờ reset.",
  "error.agent.taskLimitLocalOnly": "Giới hạn nhiệm vụ chỉ có thể được thiết lập trên máy tính chạy agent.",
  "error.agent.localScriptsOff": "Agent này không cho phép chạy script cục bộ.",
  "error.agent.localScriptsRateLimited":
    "Các script cục bộ đã gửi thông điệp {limit} hoặc yêu cầu thủ tục cho agent trong giờ qua. Hãy thử lại sau.",
  "error.agent.automationOff": "Agent này không cho phép chạy các script cục bộ để thực thi các thủ tục của nó.",
  "error.agent.automationPayloadTooLong": "Payload dài hơn {limit} ký tự.",
  "error.agent.automationRateLimited":
    "Các script cục bộ đã thực thi các thủ tục của agent {limit} lần trong giờ qua. Hãy thử lại sau.",
  "error.agent.workspaceOnlyMacOnly":
    "Workspace chỉ có sẵn cho nhà cung cấp này trên macOS. Chọn Quyền truy cập Full access trong cài đặt agent.",
  "error.agent.lowMemory":
    "Server này đang thiếu bộ nhớ. Tin nhắn của bạn đang chờ trong hàng đợi và bắt đầu khi bộ nhớ trống.",
  "error.agent.lowMemoryServer":
    "Server này đang thiếu bộ nhớ. Tin nhắn của bạn đang chờ trong hàng đợi và bắt đầu khi bộ nhớ trống.",
  "error.agent.workspaceOnlyToolMissing":
    "Workspace chỉ cần {tool}, nhưng BO&CO không tìm thấy nó. Hãy cài đặt nó hoặc chọn Truy cập đầy đủ trong cài đặt của tác nhân.",
  "error.agent.codexSandboxUnavailable":
    "Workspace chỉ cần môi trường sandbox Codex, nhưng Codex không thể khởi động trên máy tính này, do đó lệnh của tác nhân sẽ thất bại. Hãy chọn Hỏi trước hoặc Truy cập đầy đủ trong cài đặt của tác nhân.",
  "error.agent.codexSandboxLinkRefused":
    "Workspace chỉ có thể sử dụng một trong các thư mục của tác nhân này do đường dẫn của nó đi qua một liên kết mà tác nhân Workspace chỉ có thể thay đổi. Loại bỏ liên kết đó hoặc chọn Hỏi trước hoặc Truy cập đầy đủ trong cài đặt của tác nhân.",
  "error.agent.claudeSandboxUnavailable":
    "Workspace chỉ cần môi trường sandbox Claude, nhưng Claude không thể khởi động trên máy tính này: {reason}. Hãy chọn Truy cập đầy đủ hoặc nhà cung cấp khác trong cài đặt của tác nhân.",
  "error.agent.claudeNoSandbox":
    "Claude không thể sử dụng môi trường sandbox trên máy tính này, do đó Workspace chỉ không hoạt động cho nó. Hãy chọn Truy cập đầy đủ hoặc nhà cung cấp khác trong cài đặt của tác nhân.",
  "error.agent.claudeSandboxBlocked":
    "Workspace chỉ cần môi trường sandbox Claude, nhưng Claude không thể khởi động trên máy tính này, do đó lệnh của tác nhân sẽ thất bại. Hãy chọn Truy cập đầy đủ hoặc nhà cung cấp khác trong cài đặt của tác nhân.",
  "error.agent.screenCaptureOff":
    "Chụp ảnh màn hình bị tắt cho tác nhân này. Người dùng có thể bật Sử dụng Máy tính trong cài đặt của tác nhân.",
  "error.agent.screenCaptureUnavailable": "Chụp ảnh màn hình không khả dụng trên máy tính này.",
  "error.agent.screenCaptureShared":
    "Chụp ảnh màn hình không hoạt động trong cuộc trò chuyện Slack, Discord hoặc Telegram vì người khác sẽ nhận được các tập tin của nó.",
  "error.agent.screenCaptureDeclined": "Người dùng chưa cho phép chụp ảnh màn hình này. Không có gì được chụp.",
  "error.agent.creditMediaDeclined": "Người dùng không cho phép sinh tạo này. Không có điểm thưởng được sử dụng.",
  "error.agent.creditMediaNotSaved": "Tệp đã được tạo, nhưng BO&CO không thể lưu nó vào cuộc trò chuyện.",
  "error.agent.mcpServerDeclined": "Người dùng không cho phép thay đổi máy chủ MCP này. Không có gì thay đổi.",
  "error.agent.mcpToolDeclined": "Người dùng không cho phép gọi công cụ MCP này. Công cụ không chạy.",
  "error.agent.mcpServerNotSaved": "Máy chủ MCP không trả lời, do đó không được lưu. {error}",
  "error.agent.mcpServerKeysMove":
    "Máy chủ MCP {name} giữ các khóa cho máy chủ hiện tại của nó. Hãy yêu cầu người dùng thay đổi địa chỉ, lệnh, tham số hoặc phương thức truyền trong Marketplace, Apps, {name}.",
  "error.agent.mcpServerHeadersNeedHttp":
    "Máy chủ MCP {name} chạy lệnh cục bộ, do đó không có tiêu đề. Hãy yêu cầu người dùng nhập các khóa của nó trong Marketplace, Apps, {name}.",
  "error.agent.mcpServerHeadersNeedPerson":
    "Chỉ người dùng của BO&CO này, trong cuộc trò chuyện với bạn, mới có thể cung cấp các khóa của máy chủ MCP {name}. Hãy yêu cầu người dùng nhập chúng trong Marketplace, Apps, {name}.",
  "error.agent.mcpServerBuiltIn":
    "{name} là một phần của BO&CO, do đó các công cụ MCP không thể kiểm tra, bật/tắt hoặc xóa nó. Người dùng kiểm soát nó trên máy tính chạy BO&CO: kết nối GitHub trong Marketplace, Apps, GitHub, và Computer Use trong Cài đặt, Computer Use.",
  "error.agent.mcpServerUnknown": "Không có máy chủ MCP nào được gọi {name}. Hãy gọi list_mcp_servers để lấy tên.",
  "error.agent.screenCaptureWindowMissing":
    "Cửa sổ này không mở hiện tại. Hãy gọi list_capture_sources để lấy các ID cửa sổ hiện tại.",
  "error.agent.screenCaptureDisplayMissing":
    "Màn hình này không kết nối hiện tại. Hãy gọi list_capture_sources để lấy các ID màn hình hiện tại.",
  "error.agent.screenCaptureRegionOutside":
    "Vùng không nằm trong một màn hình. Sử dụng các điểm màn hình trong phạm vi của một màn hình từ danh sách list_capture_sources.",
  "error.agent.screenCapturePermissionMissing":
    "BO&CO không có quyền Screen Recording. Hãy yêu cầu người dùng mở Cài đặt > Bảo mật & Quyền truy cập > Screen & Hệ thống âm thanh ghi lại, bật BO&CO, sau đó thoát và mở lại BO&CO.",
  "error.agent.screenCaptureListPermission":
    "BO&CO chưa có quyền Screen Recording, do đó không thể liệt kê các cửa sổ. Để ghi màn hình, hãy gọi capture_screen với màn hình mục tiêu. Người dùng sẽ phê duyệt trước, sau đó macOS sẽ yêu cầu người dùng cấp quyền.",
  "error.agent.screenCaptureEmptyWindows":
    "Windows trả về hình ảnh trống. Hãy yêu cầu người dùng giải khóa máy tính và đóng nội dung bảo vệ. Chính sách của tổ chức cũng có thể ngăn chặn việc ghi màn hình.",
  "error.agent.screenCaptureFailed": "Ghi màn hình đã thất bại. Hãy thử lại.",
  "error.agent.screenCaptureDenied":
    "Máy tính của bạn không cho phép BO&CO chụp màn hình. Cho phép chụp màn hình cho BO&CO trong cài đặt riêng tư của máy tính, sau đó thử lại.",
  "error.agent.screenCaptureMonitorUnknown":
    "BO&CO không xác định được màn hình mà hệ thống đã chụp. Hãy đính kèm ảnh chụp vào chat.",
  "error.agent.terminalNoAgent": "Thư mục của tác nhân này không nằm trên máy tính này.",
  "error.agent.terminalFailed": "Terminal không thể khởi động.",
  "error.agent.retryUnavailable": "Lần này không thể thử lại.",
  "error.agent.retryModelUnavailable": "Mô hình này không khả dụng cho tác nhân này lúc này.",
  "error.agent.memorySourceAccount": "Vui lòng đăng nhập vào ứng dụng bộ nhớ cho tác nhân này trước.",
  "error.agent.repetitionStopped":
    "{provider} lặp lại cùng một nội dung nên BO&CO đã dừng lượt này. Gửi lại tin nhắn hoặc chọn mô hình khác.",
  "error.agent.lowMemoryComputer":
    "Máy tính này đang thiếu bộ nhớ. Tin nhắn của bạn chờ trong hàng đợi và bắt đầu khi có bộ nhớ trống. Hãy đóng các ứng dụng không dùng để giải phóng bộ nhớ.",
} as const satisfies PartialTranslation<typeof source>;
