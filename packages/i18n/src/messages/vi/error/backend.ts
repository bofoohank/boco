import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/backend";

export const messages = {
  "error.backend.localServiceUnavailable": "Tính năng này không có trong BO&CO chạy cục bộ.",
  "error.backend.eventsUnavailable": "Không có sự kiện nào được cung cấp trên máy chủ này.",
  "error.backend.databaseIntegrity": "Cơ sở dữ liệu BO&CO đã thất bại kiểm tra tính toàn vẹn.",
  "error.backend.creditsHoldAdminOnly":
    "Chỉ có chủ sở hữu hoặc quản trị viên của máy chủ này mới có thể cho các tác nhân sử dụng điểm tín dụng.",
  "error.backend.creditsHoldShort": "Chưa đủ điểm tín dụng.",
  "error.backend.creditsHoldAgentsOff":
    "Các tác nhân trên máy chủ này không thể sử dụng điểm tín dụng. Hãy yêu cầu chủ sở hữu hoặc quản trị viên của máy chủ để bật tính năng này.",
  "error.backend.webhookRouteLimit": "Một máy chủ có thể có tối đa {limit} quy trình webhook.",
  "error.backend.webhookSettingsInvalid": "Kiểm tra cài đặt webhook và thử lại.",
  "error.backend.webhookSenderSecretInvalid":
    "Dán toàn bộ chữ ký bí mật từ người gửi. Nó có 16 đến 1024 ký tự và không có khoảng trống.",
  "error.backend.webhookRouteUnavailable":
    "Đường dẫn webhook công khai chưa sẵn sàng. Kiểm tra kết nối máy chủ và thử lại.",
  "error.backend.webhookTestUnavailable":
    "Máy chủ không thể thực hiện sự kiện kiểm tra bây giờ. Đảm bảo đã đăng nhập, sau đó thử lại.",
  "error.backend.webhookTestFailed": "Sự kiện kiểm tra không đạt được quy trình. Hãy thử lại.",
  "error.backend.browserViewRemoteOnly": "Xem trực tiếp qua trình duyệt chỉ dành cho máy chủ xa.",
  "error.backend.browserViewUnsupported": "Đây là máy chủ xa không hỗ trợ xem trình duyệt trực tiếp.",
  "error.backend.browserViewLimit": "Quá nhiều cửa sổ xem trình duyệt đang mở trên máy chủ này.",
  "error.backend.browserViewEnded": "Xem trực tiếp trang web này đã kết thúc.",
  "error.backend.browserViewFailed": "Xem trực tiếp trang web này đã thất bại.",
  "error.backend.windowTemporarilyUnavailable": "Cửa sổ BO&CO tạm thời không thể sử dụng.",
  "error.backend.windowUnavailable": "Cửa sổ BO&CO không thể sử dụng.",
  "error.backend.sunshineApiHttp": "Sunshine API thất bại với HTTP {status}.",
  "error.backend.sunshinePortsUnavailable": "Không thể đặt một gia đình cổng tự do cho Remote Desktop.",
  "error.backend.moonlightPortsUnavailable": "Không thể đặt một dải cổng Moonlight WebRTC tự do cho Remote: Desktop.",
  "error.backend.iceServerNoPort": "Server ICE của Remote Desktop không nhận được cổng.",
  "error.backend.remoteDesktopStoppedWhileStarting": "Chạy bộ động Remote Desktop bị dừng khi bắt đầu.",
  "error.backend.sunshineNotStarted": "Sunshine không bắt đầu trên cổng gia đình đã đặt.",
  "error.backend.moonlightNoHost": "Moonlight không có máy chủ địa phương được ghép đôi.",
  "error.backend.sunshineNoDesktop": "Sunshine không đăng xuất ứng dụng Desktop.",
  "error.backend.sunshineAmbiguousPairing": "Sunshine trả về các yêu cầu ghép đôi địa phương mơ hồ.",
  "error.backend.sunshineNoPairingRequest": "Sunshine không nhận được yêu cầu ghép đôi địa phương mong đợi.",
  "error.backend.moonlightPairingHttp": "Ghép đôi Moonlight thất bại với HTTP {status}.",
  "error.backend.moonlightRejectedPairing": "Moonlight từ chối ghép đôi Sunshine.",
  "error.backend.moonlightNoPin": "Moonlight không trả về mã PIN ghép đôi.",
  "error.backend.moonlightPairingIncomplete": "Ghép đôi Moonlight không hoàn thành.",
  "error.backend.moonlightWebNotEmbedded": "Moonlight Web không phải là phiên bản tích hợp BO&CO.",
  "error.backend.moonlightEmptyResponse": "Moonlight trả về phản hồi trống.",
  "error.backend.remoteDesktopTimeout": "Yêu cầu màn hình desktop từ xa đã hết hạn thời gian.",
  "error.backend.moonlightApiHttp": "Moonlight API thất bại với HTTP {status}.",
  "error.backend.sunshineExited": "Sunshine đã thoát trước khi API HTTPS của nó trên cổng {port} sẵn sàng.",
  "error.backend.sunshineNoAnswer": "Sunshine không trả lời.",
  "error.backend.sunshineTlsUnexpected": "Sunshine trả về chứng chỉ TLS không mong đợi.",
  "error.backend.moonlightWebExited": "Moonlight Web đã thoát trước khi {url} sẵn sàng.",
  "error.backend.moonlightWebNotReady": "Moonlight Web không trở thành sẵn sàng.",
  "error.backend.channelDeleteUnsupported": "Xóa kênh không được hỗ trợ bởi máy chủ này.",
  "error.backend.browserNavigateUnsupported":
    "Điểm truy cập từ xa này không hỗ trợ điều hướng thanh thanh trong tab hiện có.",
  "error.backend.browserUserControlBusy":
    "Tab trình duyệt này đang chờ một bí mật. Vui lòng trả lời yêu cầu bí mật trước.",
  "error.backend.browserTeachBusy": "Người khác đang kiểm soát tab trình duyệt này. Hãy thử lại khi họ kết thúc.",
  "error.backend.browserTeachUnavailable": "Tab trình duyệt này không có tác nhân nào có thể học một nhiệm vụ.",
  "error.backend.browserTeachUnsupported": "Điểm truy cập từ xa này không hỗ trợ ghi lại một nhiệm vụ.",
  "error.backend.browserUserControlUnsupported": "Điểm truy cập từ xa này không hỗ trợ kiểm soát tab trình duyệt.",
  "error.backend.browserSignInUnsupported": "Đây là máy chủ xa không thể nhận đăng nhập từ máy tính này.",
  "error.backend.browserSignInOpenFailed": "BO&CO không thể mở cửa sổ đăng nhập.",
  "error.backend.browserSignInLoadFailed":
    "BO&CO không thể tải trang web trong cửa sổ đăng nhập. Kiểm tra kết nối internet, sau đó mở cửa sổ đăng nhập lại.",
  "error.backend.browserSignInReadFailed": "BO&CO không thể đọc đăng nhập từ cửa sổ.",
  "error.backend.browserSignInSitePrompt":
    "Trang web này yêu cầu tên người dùng và mật khẩu của chính nó. BO&CO không thể gửi loại đăng nhập này từ máy tính này.",
  "error.backend.browserStopUnsupported": "Máy chủ xa không thể dừng tải trang web.",
  "error.backend.browserLocationFailed": "Không thể thiết lập vị trí cho trang web.",
  "error.backend.browserPermissionsUnsupported": "Máy chủ xa không thể trả lời yêu cầu vị trí.",
  "error.backend.browserLocationRequired": "Gửi vị trí thiết bị để cho phép yêu cầu này.",
  "error.backend.browserHttpSignInInactive": "Trang web này không còn yêu cầu đăng nhập. Tải lại trang web để thử lại.",
  "error.backend.browserHttpSignInUnsupported": "Máy chủ xa không thể nhận đăng nhập trang web.",
  "error.backend.browserElementNotesUnavailable": "Lưu ý: Các phần tử trang không có sẵn trên tab hoặc máy chủ này.",
  "error.backend.sharedDataLocalOnly": "Dữ liệu chia sẻ được quản lý trên máy tính chạy các tác nhân này.",
  "error.backend.browserUrlProtocol": "Chỉ cho phép URL trình duyệt HTTP(S) là được phép.",
  "error.backend.sunshineNotReady": "Sunshine không thể sẵn sàng.",
  "error.backend.sunshineNotReadyReason": "Sunshine không thể sẵn sàng. {reason}",
  "error.backend.channelLeadModelUnavailable": "Mô hình dẫn đầu kênh không khả dụng.",
  "error.backend.contextCompactionIneffective":
    "Sự compaction không làm nhỏ chat này: sau hai lần compaction nó vẫn sử dụng {percent}% của cửa sổ ngữ cảnh mô hình, do đó BO&CO ngừng compaction nó. Các công cụ và hướng dẫn sử dụng hầu hết cửa sổ. Vui lòng tắt các máy chủ MCP hoặc máy tính mà tác nhân này không cần, hoặc chọn một mô hình có cửa sổ lớn hơn. Sau đó bắt đầu một chat mới.",
  "error.backend.contextCompactionStopped":
    "Hai lần compaction này đã thất bại liên tiếp, do đó BO&CO tự động ngừng compaction nó. Mỗi lần thử gửi toàn bộ chat cho mô hình và sử dụng giới hạn kế hoạch của bạn. Chọn 'Compact now' để thử lại, hoặc bắt đầu một chat mới.",
  "error.backend.contextCompactionRetrying":
    "Cung cấp viên không thể compaction chat này và thử lại. Các thông điệp mới trong chat này sẽ chờ cho đến khi compaction kết thúc. Nếu nó không kết thúc sớm, BO&CO sẽ dừng nó và gửi thông điệp của bạn.",
  "error.backend.contextCompactionFailed":
    "Compacting chat này thất bại. Chat không thay đổi. Các thông điệp đang chờ chuyển sang tác nhân.",
  "error.backend.contextCompactionTimedOut":
    "Compacting chat này đã quá hạn, do đó BO&CO đã dừng nó. Chat không thay đổi. Các thông điệp đang chờ chuyển sang tác nhân.",
  "error.backend.providerModelAtCapacity":
    "Mô hình đã đạt đến giới hạn. Cung cấp viên sẽ thử lại sau vài phút. Để tiếp tục ngay bây giờ, hãy dừng lượt và chọn mô hình khác.",
  "error.backend.providerRetrying":
    "Cung cấp viên đã thất bại yêu cầu này {attempts} lần và sẽ thử lại. Nếu tác nhân không tiếp tục, hãy dừng lượt.",
  "error.backend.providerRetryingLargeContext":
    "Tác nhân đã thất bại trong yêu cầu này {attempts} lần và thử lại. Chat này sử dụng {percent}% của cửa sổ ngữ cảnh của mô hình. Nếu tác nhân không tiếp tục, hãy dừng lượt: BO&CO sẽ thu gọn chat trước khi gửi tin nhắn tiếp theo.",
  "error.backend.sharedDataUnavailable": "Dữ liệu chia sẻ không khả dụng.",
  "error.backend.shuttingDown": "BO&CO đang tắt máy.",
  "error.backend.channelUnconfirmedStart":
    "Kênh có một điểm bắt đầu gán chưa được xác nhận. Kiểm tra kết quả trước khi xóa nó.",
  "error.backend.channelNotFound": "Kênh không tìm thấy.",
  "error.backend.channelMemberUnavailable": "Thành viên kênh không khả dụng.",
  "error.backend.channelInstructionsTooLong": "Giảm hướng dẫn xuống 2.000 ký tự. Hướng dẫn dài hơn không được lưu.",
  "error.backend.channelWaitBeforeNewConversation":
    "Chờ cho công việc trong kênh này kết thúc, sau đó bắt đầu cuộc trò chuyện mới.",
  "error.backend.channelWaitBeforeCompact": "Chờ cho công việc trong kênh này kết thúc, sau đó thu gọn nó.",
  "error.backend.channelWaitBeforeDeleteHistory":
    "Chờ cho công việc trong kênh này kết thúc, sau đó xóa lịch sử của nó.",
  "error.backend.channelCompactUnavailable":
    "Không có thành viên nào trong kênh này có thể thu gọn ngữ cảnh bây giờ. Một thành viên phải trả lời trong kênh trước, và cung cấp viên của nó phải hỗ trợ thu gọn.",
  "error.backend.channelCompactNoSession":
    "Thành viên kênh này chưa có cuộc trò chuyện nào để thu gọn. Thu gọn nó sau khi một thành viên trả lời trong kênh.",
  "error.backend.channelCompactNotSupported":
    "Không có thành viên nào trong kênh này có thể thực hiện yêu cầu compaction. Các thành viên hỗ trợ compaction sẽ tự động compaction ngữ cảnh của họ khi gần đầy.",
  "error.backend.channelCompactProviderUnavailable":
    "Nhà cung cấp thành viên kênh không hoạt động hiện tại. Vui lòng cập nhật nhà cung cấp, sau đó thực hiện compaction kênh lại.",
  "error.backend.channelArchived": "Khôi phục kênh này trước khi gửi tin nhắn hoặc thay đổi nhiệm vụ.",
  "error.backend.channelArchiveRunning": "Dừng công việc đang chạy trong kênh này, sau đó xóa nó.",
  "error.backend.channelReferenceUnavailable": "Thông điệp kênh được tham chiếu không khả dụng.",
  "error.backend.channelTaskNotFound": "Nhiệm vụ kênh không được tìm thấy.",
  "error.backend.channelTaskComplete": "Nhiệm vụ này đã hoàn thành.",
  "error.backend.channelTaskNotStopped": "Chỉ có nhiệm vụ đã dừng hoặc thất bại mới có thể bị hủy.",
  "error.backend.channelSelectAgent": "Chọn một tác nhân.",
  "error.backend.channelLeadRequired": "Chọn một thành viên kênh có sẵn hoặc gán nhiệm vụ này cho một thành viên.",
  "error.backend.channelRoutingTooLong":
    "Yêu cầu này vượt quá giới hạn ngữ cảnh định tuyến. Vui lòng chọn một thành viên hoặc gửi yêu cầu ngắn hơn.",
  "error.backend.channelTaskMemberRequired": "Chọn một thành viên cho nhiệm vụ này.",
  "error.backend.channelPromptBlocked":
    "Codex đã chặn yêu cầu trước khi nhiệm vụ bắt đầu. Hãy sửa yêu cầu hoặc giao lại nhiệm vụ.",
  "error.backend.channelTaskStopped": "Đã dừng. Tiếp tục hoặc giao lại nhiệm vụ này.",
  "error.backend.channelSteerUnconfirmed":
    "Tác nhân chưa xác nhận đã nhận được tin nhắn mới của bạn. Kiểm tra phản hồi gần nhất của nó, sau đó tiếp tục hoặc giao lại nhiệm vụ này.",
  "error.backend.channelRoutingUnreadable":
    "Người dẫn đầu không thể định tuyến tin nhắn này. Giao lại cho một thành viên.",
  "error.backend.channelRoutingFailed": "Định tuyến thất bại. Chọn một thành viên hoặc thử lại.",
  "error.backend.channelLeadTimedOut":
    "Người dẫn đầu kênh không trả lời trong thời gian quy định. Chọn một thành viên hoặc thử lại.",
  "error.backend.channelLeadFailed":
    "Người dẫn đầu kênh không thể định tuyến tin nhắn này. Chọn một thành viên hoặc thử lại.",
  "error.backend.channelLeadBusy":
    "Mô hình của người dẫn đầu đang bận hiện tại. Thử lại sau vài phút, hoặc chọn một thành viên.",
  "error.backend.channelLeadOffline": "Mô hình của người dẫn: kết nối bị mất. Thử lại, hoặc chọn một thành viên.",
  "error.backend.channelLeadSignIn":
    "Mô hình của người dẫn đầu đã hết hạn đăng nhập. Đăng nhập lại, hoặc chọn một thành viên.",
  "error.backend.channelLeadModelGone":
    "Mô hình của người dẫn đầu không khả dụng. Chọn mô hình khác cho người dẫn đầu, hoặc chọn một thành viên.",
  "error.backend.channelLeadRefused":
    "Mô hình của người dẫn đầu từ chối yêu cầu này. Chọn một thành viên, hoặc chọn mô hình khác cho người dẫn đầu.",
  "error.backend.channelLeadNotPermitted":
    "Người dẫn đầu không có quyền truy cập tài khoản này. Kiểm tra tài khoản, hoặc chọn một thành viên.",
  "error.backend.channelLeadBilling":
    "Tài khoản của lead không có tín dụng, hoặc gói dịch vụ của nó không bao gồm mô hình này. Kiểm tra gói dịch vụ hoặc chọn một thành viên.",
  "error.backend.channelLeadUsageLimit":
    "Mô hình của lead đã đạt giới hạn sử dụng. Chọn một thành viên hoặc chọn mô hình khác cho lead.",
  "error.backend.channelLeadBlocked":
    "Chủ cung cấp của lead đã chặn yêu cầu này. Thay đổi yêu cầu hoặc chọn một thành viên.",
  "error.backend.channelLeadSafetyBlocked":
    "Model của trưởng kênh đã chặn yêu cầu này theo quy tắc an toàn. Các tin nhắn trước trong kênh cũng có thể gây chặn. Để tiếp tục, hãy giao lại tác vụ cho một thành viên. Hoặc chọn Hủy tác vụ, bắt đầu cuộc trò chuyện mới trong cài đặt kênh rồi gửi lại yêu cầu bằng cách diễn đạt khác.",
  "error.backend.channelLeadNoAnswer": "Mô hình của lead không trả lời. Thử lại hoặc chọn một thành viên.",
  "error.backend.channelLeadProviderError":
    "Chủ cung cấp của lead có lỗi. Thử lại sau vài phút hoặc chọn một thành viên.",
  "error.backend.channelLeadStopped": "Mô hình của lead dừng trước khi trả lời. Thử lại hoặc chọn một thành viên.",
  "error.backend.channelRequestMemberRequired": "Chọn thành viên cho yêu cầu này.",
  "error.backend.channelDeliveryNotCreated": "Đã không tạo thành công kênh giao hàng.",
  "error.backend.channelAssignmentStopped": "Phân công kênh này đã bị dừng hoặc thay thế.",
  "error.backend.channelAssigneeUnavailable": "Thành viên được phân công không thể sử dụng.",
  "error.backend.channelAssigneeRemoved": "Thành viên được phân công đã bị xóa.",
  "error.backend.channelAssigneeReassign": "Thành viên được phân công không thể sử dụng. Phân công lại nhiệm vụ này.",
  "error.backend.channelAssignmentChanged": "Phân công kênh này đã thay đổi.",
  "error.backend.channelMemberRequired": "Chọn một thành viên có sẵn của kênh này.",
  "error.backend.memoryEssentialBudget":
    "Những ký ức cốt lõi vượt quá giới hạn của prompt. Hãy thiết lập một mục tìm kiếm khi cần, sau đó thử lại.",
  "error.backend.memorySelectionConflict": "Ký ức đã thay đổi. Tải lại nó và thử lại.",
  "error.backend.memorySelectionUserControlled":
    "Người dùng kiểm soát việc chọn ký ức này. Giữ nguyên lựa chọn của người dùng.",
  "error.backend.memorySearchQuery": "Nhập một hoặc nhiều từ khóa tìm kiếm, tối đa 256 ký tự.",
  "error.backend.memoryOperationFailed": "Thao tác ký .ức đã thất bại. Thử lại.",
  "error.backend.memoryGone": "Ký ức này không còn tồn tại nữa.",
  "error.backend.routineGone": "Quy trình này không còn tồn tại nữa.",
  "error.backend.routineCheckScriptInvalid":
    "Bản kiểm tra phải là tên của một tập tin trong thư mục kịch bản của tác nhân.",
  "error.backend.routineEndTimeInvalid": "Thời hạn kết thúc phải là ngày giờ hợp lệ.",
  "error.backend.routineEndTimePassed": "Thời hạn kết thúc phải ở tương lai.",
  "error.backend.routineRunGone": "Quy trình chạy này không còn tồn tại nữa.",
  "error.backend.routineProviderFailures":
    "Yêu cầu đến nhà cung cấp đã thất bại trong ba lần chạy theo lịch gần nhất của “{name}”. Lịch vẫn hoạt động. Hãy kiểm tra lịch sử chạy và mô hình của tác nhân.",
  "error.backend.routineRunFailedNoReason":
    "Quy trình đã dừng với lỗi, nhưng không có lý do nào được cung cấp. Mở quy trình để xem tác nhân đã làm gì.",
  "error.backend.turnNotStarted": "Tác nhân không bắt đầu lượt này.",
  "error.backend.turnStartUnconfirmed":
    "{provider} không xác nhận kịp thời rằng nó đã bắt đầu tin nhắn này. BO&CO không gửi lại, do đó công việc không chạy hai lần. BO&CO chờ tối đa 5 phút để tác nhân bắt đầu.",
  "error.backend.turnStartAbandoned": "Tác nhân không bắt đầu tin nhắn này trong 5 phút. Vui lòng gửi tin nhắn lại.",
  "error.backend.routineResultConnectionOff": "Kết nối tin nhắn này đã bị tắt hoặc xóa. Vui lòng chọn một nơi khác.",
  "error.backend.routineResultNoDelivery": "Lần chạy này không có câu trả lời để gửi lại.",
  "error.backend.channelMemoryLimit": "Một kênh có thể có tối đa {limit} bộ nhớ.",
  "error.backend.channelRoutineLimit": "Một kênh có thể có tối đa {limit} quy trình.",
  "error.backend.agentRoutineLimit": "Một tác nhân có thể có tối đa {limit} quy trình.",
  "error.backend.agentMemoryLimit": "Một tác nhân có thể có tối đa {limit} bộ nhớ.",
  "error.backend.agentMemoryLimitReached":
    "Bạn có {saved} bộ nhớ {limit}. Để tạo không gian, cập nhật một bộ nhớ bằng id bộ nhớ với văn bản kết hợp của hai bộ nhớ liên quan, sau đó quên bộ nhớ còn lại, hoặc quên một bộ nhớ không còn đúng. Sau đó thử lại.",
  "error.backend.agentMemoryArchivesLeastUsed":
    "Bạn có {saved}/{limit} ký ức. Khi lưu ký ức này, ký ức ít dùng gần đây nhất sẽ vào kho lưu trữ. search_memories cũng tìm và khôi phục ký ức đã lưu trữ.",
  "error.backend.agentMemoryArchiveFull":
    "Tác nhân có {limit} ký ức và không thể đưa ký ức nào vào kho lưu trữ. Hãy xóa hoặc lưu trữ một ký ức trước.",
  "error.backend.agentMemoryLimitExceeded":
    "Bạn có {saved} bộ nhớ, và giới hạn là {limit}. Người dùng đã đặt giới hạn thấp hơn số bộ nhớ đã lưu. Không quên bộ nhớ để tạo không gian. Thông báo người dùng rằng bộ nhớ này không được lưu.",
  "error.backend.channelHistoryArriving": "Thông điệp chia sẻ vẫn đang đến. Tiếp tục khi hoàn tất.",
  "error.backend.channelHistoryLeadRequired": "Chọn một kênh dẫn đầu để chuẩn bị lịch sử chia sẻ",
  "error.backend.channelHistoryInvalid": "Tóm tắt lịch sử không hợp lệ. Tiếp tục để thử lại.",
  "error.backend.channelContextTooLong":
    "Giao việc này vượt quá giới hạn ngữ cảnh chia sẻ. Gửi yêu cầu ngắn hơn hoặc giao lại.",
  "error.backend.draftAttachmentLimit": "Giữ tối đa {limit} tệp đính kèm bản nháp.",
  "error.backend.recipientRequired": "Yêu cầu ít nhất một người nhận.",
  "error.backend.recipientLimit": "Một tin nhắn có thể có tối đa {limit} người nhận.",
  "error.backend.attachmentDraftGone": "Tệp đính kèm không còn khả dụng. Vui lòng loại bỏ và đính kèm lại.",
  "error.backend.attachmentInQueueEdit": "Tệp đính kèm thuộc về việc chỉnh sửa hàng đợi.",
  "error.backend.messageEmpty": "Thông điệp không được để trống.",
  "error.backend.attachLimit": "Đính kèm tối đa {limit} tệp.",
  "error.backend.queuedMessageNotFound": "Thông điệp hàng đợi không được tìm thấy.",
  "error.backend.cancelQueuedOnly": "Chỉ có thông điệp hàng đợi mới có thể bị hủy.",
  "error.backend.messageBeingEdited": "Thông điệp này đang được chỉnh sửa. Vui lòng lưu hoặc hủy chỉnh sửa trước.",
  "error.backend.queuedMessageUnavailable": "Thông điệp đã được xếp hàng không còn khả dụng.",
  "error.backend.editedOnOtherDevice": "Thông điệp này đang được chỉnh sửa trên thiết bị khác.",
  "error.backend.editUnavailable": "Chỉnh sửa này không còn khả dụng.",
  "error.backend.attachmentInOtherEdit": "Một file đính kèm thuộc về chỉnh sửa khác.",
  "error.backend.messageBeingSaved": "Thông điệp đang được lưu. Hãy thử lại sau khi hoàn tất.",
  "error.backend.editQueuedOnly": "Chỉ có thông điệp đã được xếp hàng mới có thể được chỉnh sửa.",
  "error.backend.attachmentNotInMessage": "File đính kèm không thuộc về thông điệp đã được xếp hàng.",
  "error.backend.queueOrderStale": "Thứ tự hàng đợi đã lỗi. Vui lòng làm mới hàng đợi và thử lại.",
  "error.backend.fileGone": "Tệp không tồn tại hoặc đã bị xóa.",
  "error.backend.managedAttachmentChanged": "File đính kèm được quản lý bị mất hoặc đã thay đổi: {name}",
  "error.backend.mailboxStateCorrupt": "Trạng thái hộp thư bị hỏng hoặc thuộc phiên bản BO&CO mới hơn; từ chối ghi đè.",
  "error.backend.recipientDeleting": "Đang xóa người nhận. Hãy thử lại sau khi xóa hoàn tất.",
  "error.backend.recipientHidden": "Tác nhân này bị ẩn. Khôi phục nó để gửi tin nhắn.",
  "error.backend.agentIdUnknown":
    "Không có tác nhân nào có id {id}. Vui lòng lấy các id từ openbot.list_agents và thử lại.",
  "error.backend.agentIdNear":
    "Không có tác nhân nào có ID {id}. Tác nhân {name} có ID {nearId}, gần giống nhau. Nếu bạn muốn tham chiếu tác nhân này, hãy thử lại với ID của nó.",
  "error.backend.replyReferenceUnknown":
    "replyToMessageId {id} không có tin nhắn nào. Sử dụng ID tin nhắn của tin nhắn bạn muốn trả lời, hoặc bỏ qua replyToMessageId.",
  "error.backend.replyReferenceRequests": "Tin nhắn từ các người nhận sau đây trong lượt này: {ids}.",
  "error.backend.attachBetween": "Kết nối giữa 1 và {limit} tập tin.",
  "error.backend.attachmentNotFile": "Tệp đính kèm không phải là tập tin: {path}",
  "error.backend.generatedImageTooLarge": "Hình ảnh được sinh ra vượt quá giới hạn 100 MB.",
  "error.backend.generatedVideoTooLarge": "Video được sinh ra vượt quá giới hạn 10:00 MB.",
  "error.backend.videoGenerationFailed": "Tạo video thất bại.",
  "error.backend.videoGenerationNoVideo": "Tạo video không trả về video.",
  "error.backend.videoGenerationInterrupted": "Quá trình tạo video bị gián đoạn.",
  "error.backend.grokVideoNoQuota":
    "Tài khoản Grok của bạn không thể tạo video. Vui lòng tạo video bằng điểm thưởng thay thế.",
  "error.backend.attachmentNotRegularFile": "Chỉ có các tập tin định dạng thường có thể được đính kèm: {name}",
  "error.backend.attachmentCopyFailed": "BO&CO không thể sao chép {name}.",
  "error.backend.attachmentOutsideFolders":
    "Tệp đính kèm phải nằm trong không gian làm việc của tác nhân, thư mục dùng chung BO&CO hoặc thư mục bạn đã thêm tại Cài đặt tác nhân > Thư mục. Lý do: {reason}.",
  "error.backend.routineNameRequired": "Yêu cầu tên quy trình.",
  "error.backend.routineNameTooLong": "Tên quy trình quá dài.",
  "error.backend.routineInstructionRequired": "Yêu cầu chỉ dẫn định kỳ là bắt buộc.",
  "error.backend.routineInstructionTooLong": "Chỉ dẫn định kỳ quá dài.",
  "error.backend.routineScheduleInvalid": "Lịch trình định kỳ không hợp lệ.",
  "error.backend.routineIntervalTooShort":
    "Thời gian lặp lại phải ít nhất {minutes} phút. Sử dụng {minutes} phút hoặc nhiều hơn, hoặc lịch trình hàng ngày, hàng tuần, hoặc cron.",
  "error.backend.routineIntervalTooShortFixed":
    "Thời gian lặp lại phải ít nhất {minutes} phút. Sử dụng {minutes} phút hoặc nhiều hơn, hoặc thời gian cố định.",
  "error.backend.routineCronTooOften": "Lịch trình tùy chỉnh không được chạy thường xuyên hơn mỗi {minutes} phút.",
  "error.backend.routineAnchorInvalid": "Tác nhân định kỳ không hợp lệ",
  "error.backend.routineNoOccurrence": "Lịch trình không có sự kiện trong năm tiếp theo",
  "error.backend.routineOncePassed": "Thời gian của lịch trình một lần đã qua. Vui lòng chọn ngày hoặc giờ sau này",
  "error.backend.routineTimezoneInvalid": "Thời gian khu vực của lịch trình không hợp lệ",
  "error.backend.routineCronFields": "Lịch trình tùy chỉnh phải sử dụng năm trường cron",
  "error.backend.routineCronValueInvalid": "Giá trị {field} cron không hợp lệ",
  "error.backend.routineCronFieldEmpty": "Lĩnh vực {field} cron trống.",
  "error.backend.routineDeletionBusy": "Một quy trình xóa khác đang được thực hiện cho tác nhân này.",
  "error.backend.routineWaitForAgent": "Chờ cho hoạt động của tác nhân kết thúc trước khi chạy một quy trình.",
  "error.backend.routineRunStarting": "Quy trình chạy vẫn đang bắt đầu. Hãy thử lại sau khi nó bắt đầu lượt.",
  "error.backend.routineRunNoSession":
    "BO&CO không thể gián đoạn quy trình chạy đang hoạt động vì phiên làm việc của nhà cung cấp không khả dụng.",
  "error.backend.interruptSelf": "Một tác nhân không thể gián đoạn chính mình.",
  "error.backend.interruptOtherWork":
    "Tác nhân này đang xử lý một nhiệm vụ mà tin nhắn của bạn không bắt đầu. Chỉ người dùng hoặc người gửi nhiệm vụ đó mới có thể dừng nó.",
  "error.backend.interruptSharedWork":
    "Tác nhân này đang thực hiện nhiệm vụ trên tin nhắn của bạn và cũng trên tin nhắn từ người dùng hoặc tác nhân khác. Chỉ người dùng có thể dừng nó bằng cách chọn Dừng tác nhân trong cuộc trò chuyện của tác nhân đó.",
  "error.backend.interruptStarting":
    "Tác nhân này vẫn đang khởi tạo lượt xử lý. Hãy thử lại sau khi lượt xử lý bắt đầu.",
  "error.backend.interruptStartingCancelled":
    "Đã hủy các yêu cầu đang chờ của bạn. Lượt chạy vẫn đang khởi động. Để dừng lượt, hãy thử lại sau khi khởi động xong.",
  "error.backend.interruptNoSession":
    "BO&CO không thể can thiệp vào tác nhân này vì phiên làm việc của nhà cung cấp không thể truy cập.",
  "error.backend.memoryTextRequired": "Yêu cầu văn bản bộ nhớ.",
  "error.backend.memoryTextTooLong": "Văn bản bộ nhớ quá dài.",
  "error.backend.mcpServerGone": "Server MCP này không còn tồn tại.",
  "error.backend.routineFlowLinkGone": "Kết nối này không còn tồn tại.",
  "error.backend.routineFlowSameAgent": "Một tác nhân không thể giao nhiệm vụ cho chính nó.",
  "error.backend.routineFlowIntoOwner":
    "Quy trình bắt đầu với tác nhân của chính nó, do đó tác nhân đó không thể nhận nhiệm vụ từ tác nhân khác.",
  "error.backend.routineFlowNotOnPath":
    "Tác nhân này chưa được kết nối vào quy trình. Vui lòng kết nối nó vào quy trình trước.",
  "error.backend.routineFlowDuplicate": "Các tác nhân này đã được kết nối trong quy trình này.",
  "error.backend.routineFlowCycle": "Kết nối này sẽ tạo thành vòng lặp.",
  "error.backend.routineFlowLinkLimit": "Một quy trình có thể có tối đa {limit} kết nối.",
  "error.backend.agentWaitLimit":
    "Tác nhân này đã có {count} đợi mở. Vui lòng đóng một đợi bằng openbot.close_wait trước khi mở một đợi mới.",
  "error.backend.agentWaitGone": "Đợi này không phải là mở. Tác nhân đã đóng nó, hoặc ai đó đã hủy nó.",
  "error.backend.agentWaitNoRequest": "Một đợi cần một tin nhắn để tiếp tục. Lần này không có tin nhắn.",
  "error.backend.agentWaitOwnChatOnly":
    "Mở một đợi trong cuộc trò chuyện của bạn hoặc trong một luồng phụ. Một kênh hoặc cuộc trò chuyện nhắn tin không thể đợi.",
  "error.backend.agentWaitNoteRequired": "Hãy đưa một ghi chú ngắn nói rõ mục đích của đợi.",
  "error.backend.agentWaitUnknownFields":
    "openbot.await_event không hỗ trợ các trường {fields}. Chỉ nhập note và thêm routineId nếu cần. BO&CO tạo waitId và trả về trong kết quả.",
  "error.backend.agentWaitInvalidRoutine": "Nhập routineId hợp lệ hoặc bỏ qua trường này.",
  "error.backend.agentWaitRoutineGone": "Tác nhân này không có quy trình với id này.",
  "error.backend.agentWaitNoRoutine":
    "Chỉ có một lần chạy của một trong các quy trình của bạn mới có thể thức tỉnh một đợi, và bạn không có quy trình. Tạo một quy trình bằng openbot.create_routine, sau đó mở đợi.",
  "error.backend.markUnreadRemoteUnsupported":
    "Chỉ có tác nhân trên máy tính này mới có thể đánh dấu tin nhắn là chưa đọc.",
  "error.backend.messageDeleteUnsupported": "Xóa tin nhắn không được hỗ trợ bởi máy chủ này.",
  "error.backend.messageDeleteNotFound": "Tin nhắn này không nằm trong cuộc trò chuyện.",
  "error.backend.messageDeleteBusy":
    "Thông điệp này là một phần của lượt chơi đang diễn ra. Xóa nó khi lượt chơi kết thúc.",
  "error.backend.messageDeleteForbidden": "Bạn chỉ có thể xóa các thông điệp mà bạn đã gửi.",
  "error.backend.messagePinNotFound": "Thông điệp cần giữ lại không nằm trong cuộc trò chuyện này.",
  "error.backend.messagePinLimit":
    "Cuộc trò chuyện này có 50 thông điệp được giữ lại. Vui lòng hủy một thông điệp trước khi giữ thêm.",
  "error.backend.routineFlowHandoffFailed": "Quy trình không thể chuyển giao công việc cho tác nhân này.",
  "error.backend.mcpServerLimit": "BO&CO duy trì tối đa {limit} MCP máy chủ.",
  "error.backend.mcpServerNameTaken": "Một máy chủ MCP tên {name} đã tồn tại.",
  "error.backend.mcpServerInvalid": "BO&CO không thể lưu cấu hình máy chủ MCP này.",
  "error.backend.mcpHeaderNameInvalid":
    "Tên tiêu đề không được chứa khoảng trắng hoặc ký tự như : ( ) /. Sử dụng tên như Authorization và đặt khóa hoặc token vào Giá trị.",
  "error.backend.mcpServerNoAnswer": "Máy chủ không trả lời trong {seconds} giây.",
  "error.backend.mcpServerNoAnswerWithOutput": "Máy chủ không trả lời trong {seconds} giây. Nó đã viết: {detail}",
  "error.backend.mcpSignInNotAccepted": "Máy chủ không chấp nhận đăng nhập này.",
  "error.backend.mcpSignInGrantRefused":
    "Server không chấp nhận đăng nhập. Vui lòng đăng nhập lại. Nếu vấn đề tiếp tục, hãy đảm bảo tài khoản của bạn đang trên cùng trang web hoặc khu vực như ứng dụng này.",
  "error.backend.mcpSignInAccountRefused":
    "Server từ chối tài khoản bạn đã đăng nhập. Kiểm tra xem tài khoản này có thể sử dụng dịch vụ không. Để sử dụng tài khoản khác, đăng xuất, sau đó đăng nhập lại.",
  "error.backend.mcpSignInClientRefused":
    "Server không chấp nhận BO&CO khi hoàn tất đăng nhập. Vui lòng đăng nhập lại: BO&CO sẽ đăng ký lại với server.",
  "error.backend.googleSignInNeedsAccount":
    "Vui lòng đăng nhập tài khoản BO&CO trước. BO&CO cần nó để hoàn thành đăng nhập Google.",
  "error.backend.googleSignInUnavailable": "BO&CO không thể hoàn thành đăng nhập Google. Hãy thử lại sau.",
  "error.backend.googleMcpDailyLimit":
    "{service} đã đạt giới hạn ngày hôm nay cho tài khoản Google này trên BO&CO. Nó hoạt động lại vào ngày mai.",
  "error.backend.googleMcpLimited": "Google hạn chế sử dụng {service} hiện tại. Hãy thử lại sau này.",
  "error.backend.googleAppsLimitReached":
    "{service} đã dừng hoạt động: máy chủ này đã sử dụng hết hạn mức tín dụng hàng tháng cho các ứng dụng Google. Một người sở hữu hoặc quản trị viên có thể thay đổi hạn mức trong Cài đặt Máy chủ > Ứng dụng Google.",
  "error.backend.googleAppsNoCredits":
    "{service} đã dừng hoạt động: máy chủ này không đủ tín dụng để thực hiện thêm các cuộc gọi ứng dụng Google. Một người sở hữu hoặc quản trị viên có thể mua tín dụng trong Cài đặt Máy chủ > Ứng  dụng Google.",
  "error.backend.googleAppsCreditsUnavailable":
    "BO&CO hiện không thể nhận được điểm thưởng cho các cuộc gọi {service}. Vui lòng thử lại sau.",
  "error.backend.googleAppsMonthlyLimit":
    "Server này không còn ứng dụng Google đã thanh toán cho tháng này. Thêm điểm thưởng, sau đó thử lại.",
  "error.backend.mcpSignInAppRefused":
    "Server đăng nhập không chấp nhận ứng dụng đăng nhập của server này. Kiểm tra ID và secret ứng dụng đăng nhập, sau đó đăng nhập lại.",
  "error.backend.mcpSignInAppSecretMissing":
    "Server đăng nhập cần một client secret. Vui lòng nhập client secret trong ứng dụng đăng nhập của máy chủ này, sau đó đăng nhập lại.",
  "error.backend.mcpCommandNotFound": "Lệnh không được tìm thấy: {command}",
  "error.backend.mcpPaperDesktopMissing":
    "BO&CO không tìm thấy Paper. Cài Paper Desktop trên máy chạy BO&CO. Khởi động Paper Desktop, mở một tệp rồi kết nối lại. Hoặc kết nối ứng dụng Paper Cloud để sử dụng mà không cần Paper Desktop.",
  "error.backend.mcpProviderLimit":
    "Tác nhân này chỉ có thể sử dụng một số lượng hạn chế các máy chủ MCP. Để sử dụng máy chủ này, hãy tắt một máy chủ MCP mà tác nhân không cần.",
  "error.backend.mcpRegistrationRefused":
    "Server đăng nhập không chấp nhận BO&CO làm một ứng dụng hiện tại. Tài khoản của bạn không phải nguyên nhân. Sử dụng cách khác để kết nối, ví dụ như máy chủ MCP cục bộ.",
  "error.backend.mcpRegistrationUnavailable":
    "Server đăng nhập không thể đăng ký BO&CO làm ứng dụng. Tài khoản của bạn không phải nguyên nhân. Để kết nối, lưu máy chủ này trong Marketplace, Apps, sau đó thêm một ứng dụng đăng nhập vào nó.",
  "error.backend.mcpSignInAppNeeded":
    "Server đăng nhập không thể đăng ký BO&CO làm ứng dụng. Tài khoản của bạn không phải nguyên nhân. Để kết nối, mở máy chủ này trong Marketplace, Apps, nhấp vào Test connection, sau đó thêm một ứng dụng đăng nhập.",
  "error.backend.mcpSignInAbandonedGeneric": "Đăng nhập đã bị bỏ qua.",
  "error.backend.mcpSignInForgotten": "MCP đăng nhập đã bị quên khi đang chạy.",
  "error.backend.mcpSignInAbandoned": "MCP đăng nhập đã bị bỏ qua.",
  "error.backend.mcpSignInNoBrowser": "MCP đăng nhập này không thể mở trình duyệt.",
  "error.backend.mcpSignInNotWebPage": "Địa chỉ đăng nhập không phải là một trang web.",
  "error.backend.mcpSignInRequired":
    "Máy chủ này yêu cầu bạn đăng nhập. Chọn Sign in để tiếp tục trong trình duyệt của bạn.",
  "error.backend.mcpSignInOnHost":
    "Server này yêu cầu đăng nhập. Vui lòng đăng nhập vào nó trên máy tính chủ bằng BO&CO.",
  "error.backend.mcpSignInNeedsHttps":
    "Server này yêu cầu đăng nhập, và BO&CO chỉ đăng nhập qua https. Thay đổi URL thành {url}.",
  "error.backend.mcpSignInOtherAddress":
    "Server này chỉ đăng nhập tại {url}. Thay đổi URL thành địa chỉ này, sau đó đăng nhập lại.",
  "error.backend.mcpSignInCancelled": "Tác nhân đã hủy đăng nhập.",
  "error.backend.mcpSignInTimedOut": "Quá trình đăng nhập chưa hoàn tất trong trình duyệt.",
  "error.backend.mcpSignInRefused": "Trang đăng nhập từ chối quyền truy cập. Vui lòng đăng nhập lại.",
  "error.backend.mcpSignInResponseTimedOut": "Phản hồi đăng nhập không đến kịp thời.",
  "error.backend.mcpSignInMetadataUnreadable":
    "BO&CO không thể đọc thông tin đăng nhập của máy chủ này. Kiểm tra địa chỉ máy chủ và thử lại.",
  "error.backend.mcpSignInAnswerUnreadable":
    "Máy chủ đăng nhập đã gửi phản hồi mà BO&CO không thể đọc được. Nếu dịch vụ cung cấp cho bạn một khóa API hoặc token, hãy thêm nó vào cài đặt của máy chủ này, sau đó kiểm tra kết nối lại.",
  "error.backend.mcpServerExited": "Máy chủ dừng trước khi trả lời. Chạy lệnh trong terminal để xem lỗi của nó.",
  "error.backend.mcpServerExitedWithOutput": "Máy chủ dừng trước khi trả lời. Nó đã viết: {detail}",
  "error.backend.mcpServerDownloadFailed":
    "Máy chủ không khởi động do lỗi tải xuống. Kiểm tra kết nối internet, sau đó thử lại.",
  "error.backend.mcpServerFailedToStart": "Server không khởi động: {reason}",
  "error.backend.mcpServerProgramMissing":
    "BO&CO không thể khởi động máy chủ MCP {name} vì chương trình của nó chưa được cài đặt trên máy tính chạy BO&CO. Hãy cài đặt ứng dụng {name} trên máy tính đó, hoặc tắt {name} trong Marketplace, Ứng dụng.",
  "error.backend.mcpServerToolSchemaUnsupported":
    "{provider} không thể sử dụng máy chủ MCP {name} vì công cụ {tool} của nó có định dạng đầu vào không được {provider} hỗ trợ. Các tác nhân {provider} hoạt động không cần {name}. Các tác nhân có nhà cung cấp khác vẫn có thể sử dụng nó.",
  "error.backend.mcpServerToolCheckPending":
    "Các tác nhân {provider} không sử dụng máy chủ MCP {name} trong cuộc trò chuyện này vì {name} chưa gửi danh sách công cụ của nó kịp thời. Một cuộc trò chuyện sau này có thể sử dụng {name} khi BO&CO đã kiểm tra các công cụ của nó.",
  "error.backend.mcpServerStartAbandoned":
    "{provider} đã dừng chờ trước khi máy chủ khởi động, do đó các tác nhân của nó không nhận được các công cụ của máy chủ này.",
  "error.backend.mcpServerStoppedDuringCall": "Máy chủ MCP đã dừng trước khi trả lời cuộc gọi này.",
  "error.backend.mcpToolSchemaRefused":
    "Công cụ {tool} của nó có định dạng đầu vào không được nhà cung cấp này đọc được. Các tác nhân trên nhà cung cấp khác vẫn có thể nhận được máy chủ.",
  "error.backend.mcpServerSignInForProvider":
    "{provider} không thể sử dụng máy chủ MCP {name} vì máy chủ yêu cầu đăng nhập. Mở {name} trong Marketplace, Ứng dụng và chọn Đăng nhập.",
  "error.backend.mcpServerKeyForProvider":
    "{provider} không thể sử dụng máy chủ MCP {name} vì máy chủ yêu cầu một khóa. Mở {name} trong Marketplace, Ứng dụng, chọn Sửa và nhập khóa đúng vào phần Headers.",
  "error.backend.mcpServerFailedForProvider":
    "{provider} không thể khởi động máy chủ MCP {name}. Mở {name} trong Marketplace, Ứng dụng và chọn Kiểm tra kết nối để xem nguyên nhân.",
  "error.backend.mcpServerFailedInProvider":
    "{provider} không thể khởi động máy chủ MCP {name}. Các công cụ của nó không khả dụng cho {provider}. {provider} khởi động máy chủ tự thân, do đó kiểm tra kết nối trong BO&CO có thể đi qua. Hãy bắt đầu một cuộc trò chuyện mới để thử lại.",
  "error.backend.mcpServerTimedOutInProvider":
    "{provider} không thể khởi động máy chủ MCP {name} vì máy chủ không trả lời kịp thời. Hãy bắt đầu một cuộc trò chuyện mới để thử lại.",
  "error.backend.mcpServerUnavailableInProvider":
    "{provider} không thể khởi động máy chủ MCP {name} do máy chủ hiện không khả dụng. Vui lòng chờ vài phút rồi bắt đầu một cuộc trò chuyện mới để thử lại.",
  "error.backend.mcpServerUnreachableInProvider":
    "{provider} không thể kết nối với máy chủ MCP {name}. Mở {name} trong Marketplace, Ứng dụng và đảm bảo địa chỉ là chính xác, máy chủ đang chạy. Sau đó bắt đầu một cuộc trò chuyện mới để thử lại.",
  "error.backend.githubToolsNotStarted":
    "{provider} không thể lấy công cụ GitHub do GitHub không trả lời. Mở GitHub trong Marketplace, Ứng dụng và kết nối lại nếu được yêu cầu. Sau đó bắt đầu một cuộc trò chuyện mới để thử lại.",
  "error.backend.computerUseNotStarted":
    "{provider} không thể khởi động Computer Use, do đó các tác nhân không thể sử dụng các ứng dụng khác hiện tại. Bắt đầu một cuộc trò chuyện mới để thử lại. Nếu thất bại lần nữa, hãy khởi động lại BO&CO và kiểm tra cấu hình trong Cài đặt, Computer Use.",
  "error.backend.mcpAppReconnect":
    "{name} trên ChatGPT yêu cầu bạn đăng nhập lại. Kết nối {name} trên ChatGPT, sau đó yêu cầu tác nhân lại.",
  "error.backend.mcpAppAutoReview":
    "Ứng dụng ChatGPT này không chạy khi tác nhân có quyền Ask first hoặc Full access. Ứng dụng cần phê duyệt tự động của Codex, điều mà BO&CO hiện chưa hỗ trợ. Bạn có thể thử Workspace chỉ cho Access trong cài đặt của tác nhân, sau đó yêu cầu tác nhân lại.",
  "error.backend.mcpServerSignInPage":
    "Máy chủ MCP {name} yêu cầu bạn đăng nhập trên trang web. BO&CO không mở trang web này cho máy chủ, do đó đã từ chối. Mở {name} trong Marketplace, Ứng dụng và đăng nhập, sau đó yêu cầu tác nhân lại.",
  "error.backend.mcpServerRequestDeclined":
    "Máy chủ MCP {name} yêu cầu điều gì đó mà BO&CO không thể hiển thị, do đó BO&CO đã từ chối.",
  "error.backend.mcpRequestDeclined":
    "Một máy chủ MCP yêu cầu điều gì đó mà BO&CO không thể hiển thị, do đó BO&CO đã từ chối.",
  "error.backend.mcpOAuthProxyUnavailable":
    "BO&CO không thể khởi động kết nối đăng nhập cục bộ cho máy chủ này. Khởi động lại BO&CO và thử lại.",
  "error.backend.mcpOAuthSignInNeeded":
    "Quá trình đăng nhập vào máy chủ MCP này đã kết thúc. Người dùng phải đăng nhập lại cho nó trong BO&CO.",
  "error.backend.mcpOAuthRequestRefused":
    "Máy chủ MCP từ chối yêu cầu này, nhưng đăng nhập vào nó vẫn hoạt động. Có thể tài khoản không thể sử dụng công cụ này, hoặc đăng nhập không cung cấp đủ quyền truy cập cần thiết. Người dùng có thể kiểm tra kế hoạch và quyền truy cập của tài khoản tại dịch vụ, hoặc đăng nhập lại máy chủ trong BO&CO và cho phép tất cả quyền truy cập mà nó yêu cầu.",
  "error.backend.mcpOAuthScopeNeeded":
    "MCP server cần quyền truy cập nhiều hơn cho yêu cầu này so với quyền đăng nhập hiện có. Quyền đăng nhập này được giữ lại cho các công cụ khác. Người dùng phải đăng nhập lại vào máy chủ trong BO&CO và cho phép quyền truy cập mà nó yêu cầu.",
  "error.backend.mcpOAuthScopeUnavailable":
    "Máy chủ MCP cần quyền truy cập mà tính năng đăng nhập Google của BO&CO không thể cấp. BO&CO giữ phiên đăng nhập cho các công cụ khác. Đăng nhập lại cũng không thể cấp quyền này. Người dùng có thể tự thực hiện thao tác trong ứng dụng hoặc lưu ứng dụng đăng nhập riêng cho máy chủ này trong BO&CO.",
  "error.backend.mcpApprovalDeclined":
    "Người dùng không đồng ý với hành động này trong BO&CO, vì vậy ứng dụng không thực hiện hành động đó. Đừng thử lại trừ khi người dùng yêu cầu.",
  "error.backend.mcpApprovalClosed":
    "Phê duyệt cho hành động này đã đóng trước khi người dùng trả lời, vì vậy ứng dụng không thực hiện hành động đó. Hãy hỏi người dùng trước khi thử lại.",
  "error.backend.mcpApprovalNobodyAnswers":
    "Ứng dụng này yêu cầu sự đồng ý của người dùng cho hành động này, nhưng không ai có thể trả lời phê duyệt trong cuộc trò chuyện này, ví dụ như trong cuộc trò chuyện ứng dụng chat, hoặc khi BO&CO không thể xác định được cuộc trò chuyện nào đã gọi. Ứng dụng không thực hiện hành động đó. Hãy yêu cầu người dùng thực hiện trong một cuộc trò chuyện BO&CO, hoặc trong ứng dụng.",
  "error.backend.mcpApprovalUnavailable":
    "Ứng dụng này yêu cầu sự đồng ý của người dùng cho hành động này, nhưng tác nhân hiện không thể hiển thị sự đồng ý này. Không có gì thay đổi. Người dùng có thể thực hiện hành động này trong ứng dụng của mình, ví dụ như trên trang web của nó.",
  "error.backend.mcpServerUnreachable": "BO&CO không thể kết nối được với máy chủ. Kiểm tra URL và mạng của bạn.",
  "error.backend.mcpServerCertificateUntrusted":
    "BO&CO không tin tưởng chứng chỉ bảo mật của máy chủ này. Đảm bảo máy tính chạy BO&CO tin tưởng nó. Nếu bạn đã tin tưởng nó sau khi BO&CO bắt đầu, hãy thoát BO&CO trên máy tính đó và mở lại.",
  "error.backend.mcpLocalServerOff":
    "Không có máy chủ trả lời tại {address} trên máy tính này. Bắt đầu máy chủ, hoặc bật nó trong ứng dụng chạy máy chủ, sau đó thử lại.",
  "error.backend.mcpServerBlocked":
    "Máy tính này đã chặn kết nối đến máy chủ. Kiểm tra tường lửa hoặc phần mềm bảo mật của bạn, sau đó thử lại.",
  "error.backend.mcpServerIncompatible":
    "Đã có phản hồi từ địa chỉ này, nhưng không phải là máy chủ MCP qua Streamable HTTP. Kiểm tra URL và cập nhật ứng dụng chạy máy chủ.",
  "error.backend.mcpServerKeyNotAccepted": "Máy chủ không chấp nhận khóa API. Kiểm tra khóa và thử lại.",
  "error.backend.mcpRemoteBridge":
    "{reason} Lệnh này chạy cầu nối mcp-remote. Chọn Streamable HTTP với URL {url} thay thế và BO&CO sẽ đăng nhập bạn.",
  "error.backend.oauthNotHttps":
    "Điểm kết thúc OAuth {origin} không phải là https, do đó thông tin xác thực không được gửi.",
  "error.backend.oauthTooManyRedirects": "Điểm kết thúc OAuth đã chuyển hướng quá nhiều lần.",
  "error.backend.oauthRedirectOrigin":
    "Điểm kết thúc OAuth đã chuyển hướng đến {origin}, do đó thông tin xác thực không được chuyển tiếp.",
  "error.backend.oauthTimedOut": "Không có phản hồi nào từ điểm cuối OAuth {origin} trong thời gian quy định.",
  "error.backend.oauthResponseTooLarge": "Tác nhân {origin} đã gửi phản hồi quá lớn cho điểm truy cập OAuth.",
  "error.backend.oauthResponseUnreadable": "Không thể đọc phản hồi của điểm truy cập OAuth {origin}.",
  "error.backend.mcpOAuthPrivateEndpoint":
    "Điểm truy cập OAuth {origin} đang nằm trên mạng riêng, nhưng máy chủ MCP là công khai, do đó thông tin xác thực không được gửi.",
  "error.backend.sidebarSectionLimit": "Một máy chủ có thể có tối đa {limit} phần bên phải.",
  "error.backend.sectionNameRequired": "Tên phần là bắt buộc.",
  "error.backend.sectionNameTooLong": "Tên phần tử quá dài.",
  "error.backend.sidebarFolderTooDeep": "Thư mục chỉ được đi sâu tối đa ba cấp.",
  "error.backend.sidebarFolderMoveInvalid": "Không thể di chuyển thư mục này sang đây.",
  "error.backend.libraryFolderName": "Tên thư mục phải có từ 1 đến {limit} ký tự.",
  "error.backend.libraryFolderLimit": "Một máy chủ có thể có tối đa {limit} thư mục Library.",
  "error.backend.libraryFolderFileLimit": "Quá nhiều tập tin trong thư mục Library.",
  "error.backend.libraryFolderTooDeep": "Các thư mục trong thư viện chỉ được phép sâu tối đa {limit} cấp.",
  "error.backend.libraryFolderGone": "Thư mục không tồn tại hoặc đã bị xóa.",
  "error.backend.libraryFolderOtherAgent": "Tệp chỉ được phép đặt vào thư mục của tác nhân.",
  "error.backend.libraryFolderMoveInvalid": "Thư mục này không thể đặt ở đây.",
  "error.backend.dashboardCardLimit": "Dashboard chỉ có thể chứa {limit} thẻ.",
  "error.backend.dashboardCardGone": "Thẻ không tồn tại hoặc đã bị x hiện.",
  "error.backend.customWidgetLimit": "Máy chủ này chỉ có thể chứa tối đa {limit} widget trên Trang chủ.",
  "error.backend.customWidgetGone": "Widget không tồn tại hoặc đã bị xóa.",
  "error.backend.customWidgetPictureGone": "Hình ảnh widget không tồn tại hoặc đã bị thay thế.",
  "error.backend.dashboardCardSize": "Thẻ không thể có kích thước này.",
  "error.backend.dashboardChart": "Biểu đồ trên thẻ không hợp lệ.",
  "error.backend.dashboardContent": "Tiêu đề hoặc nội dung thẻ trống hoặc quá dài.",
  "error.backend.dashboardRefresh": "Cập nhật tự động cần một lệnh và khoảng thời gian từ 10 giây đến 1 ngày.",
  "error.backend.dashboardPageLimit": "Dashboard chỉ có thể chứa {limit} trang.",
  "error.backend.dashboardPageGone": "Trang không tồn tại hoặc đã bị xóa.",
  "error.backend.dashboardPagePublishUnavailable": "Đăng nhập vào BO&CO để xuất bản trang",
  "error.backend.dashboardPageContent":
    "Tiêu đề hoặc nội dung trang trống hoặc quá dài, hoặc nguồn/thông tin liên kết không hợp lệ",
  "error.backend.dashboardPageMasked":
    "BO&CO ẩn các bí mật khi hiển thị một trang, và nó sẽ ẩn một phần văn bản này, ví dụ như giá trị của trường có tên là key. Hãy đổi tên trường hoặc xóa bí mật, sau đó viết lại trang.",
  "error.backend.workflowFolderLimit": "Một máy chủ có thể có tối đa {limit} thư mục quy trình làm việc",
  "error.backend.workflowFolderPlacementLimit": "Quá nhiều quy trình làm việc trong thư mục",
  "error.backend.sectionNameDuplicate": "Tên phần phải là duy nhất",
  "error.backend.directMessageRequired": "Viết một tin nhắn trước",
  "error.backend.directMessageTooLong": "Một tin nhắn trực tiếp có thể có tối đa {limit} ký tự",
  "error.backend.directMessageSelf": "Bạn không thể gửi tin nhắn trực tiếp cho chính mình",
  "error.backend.readBoundaryUnavailable": "Giới hạn đọc không còn khả dụng",
  "error.backend.sharedFileOutside": "Tệp chia sẻ phải nằm trong thư mục chia sẻ",
  "error.backend.sharedPathIsFolder": "Đường dẫn chia sẻ là một thư mục, không phải là tệp",
  "error.backend.spreadsheetTooLarge": "Sổ tính này quá lớn để sửa tại đây. Hãy mở bằng ứng dụng khác.",
  "error.backend.spreadsheetSheetMissing": "Trang tính này không còn trong sổ tính. Hãy mở lại tệp.",
  "error.backend.spreadsheetEditFailed": "BO&CO không thể sửa sổ tính này.",
  "error.backend.pathIsFolder":
    "Liên kết này chỉ đến một thư mục, không phải là tệp. Hãy yêu cầu tác nhân cung cấp liên kết đến một tệp trong thư mục",
  "error.backend.sharedPathNotFile": "Đường dẫn chia sẻ không phải là một tập tin.",
  "error.backend.workspaceFileOutside": "Tập tin workspace phải nằm trong workspace của tác nhân.",
  "error.backend.workspacePathNotFile": "Đường dẫn workspace không phải là một tập tin.",
  "error.backend.workspacePathNotDirectory": "Đường dẫn workspace không phải là một thư mục.",
  "error.backend.workspacePathMissing": "Không có gì tồn tại tại {path} trong workspace của tác nhân {root}.",
  "error.backend.workspacePathMissingForMember": "Không có gì tồn tại tại {path} trong workspace của tác nhân.",
  "error.backend.useChannelTaskControls": "Sử dụng các công cụ kiểm soát nhiệm vụ kênh để thực hiện bài tập này.",
  "error.backend.editFinished": "Sửa đổi này đã kết thúc.",
  "error.backend.editCancelled": "Sửa đổi này đã bị hủy, do đó thông điệp vẫn giữ nguyên văn bản.",
  "error.backend.editSaved": "Sửa đổi này đã được lưu.",
  "error.backend.editSavedDifferent": "Sửa đổi này đã được lưu với nội dung khác. Các thay đổi của bạn không được lưu.",
  "error.backend.useChannelTaskControlsWork": "Sử dụng các công cụ kiểm soát nhiệm vụ kênh để làm việc với kênh.",
  "error.backend.steerTurnChanged": "Lượt chơi hiện tại đã thay đổi trước khi tin nhắn này có thể được điều hướng.",
  "error.backend.steerUnsupported":
    "Cung cấp dịch vụ này không thể điều hướng lượt chơi đang chạy. Tin nhắn của bạn vẫn còn trong hàng đợi.",
  "error.backend.steerRoutineRun":
    "Một quy trình đang chạy. Tin nhắn của bạn vẫn còn trong hàng đợi và bắt đầu sau quy trình này.",
  "error.backend.steerQueuedOnly": "Chỉ có tin nhắn trong hàng đợi mới có thể được điều hướng.",
  "error.backend.promptInactive": "Mẫu nhắc này không còn hoạt động.",
  "error.backend.promptAnswerMismatch": "Trả lời mẫu không khớp với câu hỏi đang hoạt động.",
  "error.backend.promptChoiceOnly":
    "Câu hỏi này chỉ nhận các lựa chọn đã liệt kê. Hãy trả lời bằng một lựa chọn trong đó.",
  "error.backend.uiBlockAnswerInvalid": "Trả lời này không phù hợp với khối chặn của người dùng.",
  "error.backend.uiBlockActionNotAllowed": "Chỉ người sở hữu máy chủ hoặc quản trị viên có thể chọn hành động này.",
  "error.backend.approvalInactive": "Phê duyệt này không còn hoạt động.",
  "error.backend.approvalOwnerOnly": "Chỉ người sở hữu máy chủ có thể phê duyệt hành động này.",
  "error.backend.feedbackNeedsPhone":
    "Chỉ ứng dụng điện thoại BO&CO có thể gửi báo cáo này, vì nó thêm phiên bản điện thoại và log hỗ trợ. Mở cuộc trò chuyện này trên điện thoại. Nếu bạn thấy tin nhắn này ở đây, hãy cập nhật ứng dụng điện thoại.",
  "error.backend.takeoverInactive": "Lấy quyền kiểm soát trình duyệt này không còn hoạt động.",
  "error.backend.authSubmitting": "Đã có yêu cầu xác thực đang được xử lý.",
  "error.backend.apiKeyListFailed": "BO&CO không thể đọc các khóa API đã lưu.",
  "error.backend.apiKeySaveFailed": "BO&CO không thể lưu khóa API. Vui lòng thử lại.",
  "error.backend.apiKeySaving": "Đang lưu khóa API.",
  "error.backend.apiKeyAnswerUnreadable":
    "BO&CO không thể đọc khóa API. Vui lòng nhập một khóa có độ dài từ 8.000 ký tự hoặc ít hơn và chọn người dùng có thể sử dụng nó.",
  "error.backend.vaultItemSaving": "Vật phẩm Vault đang được lưu.",
  "error.backend.authRequestInactive": "Yêu cầu xác thực an toàn đã không còn hiệu lực.",
  "error.backend.secureAuthUnavailable": "Xác thực an toàn không khả dụng.",
  "error.backend.browserUrlRequired": "Yêu cầu URL trình duyệt.",
  "error.backend.browserUrlTooLong": "URL trình duyệt quá dài.",
  "error.backend.browserTabLimit": "Trình duyệt có thể mở tối đa {limit} tab.",
  "error.backend.browserProfileMissing":
    "Hồ sơ trình duyệt của tác nhân này không còn tồn tại. Vui lòng chọn một hồ sơ khác trong cài đặt tác nhân.",
  "error.backend.browserProfileNotFound": "Tệp trình duyệt này không còn tồn tại.",
  "error.backend.browserProfileNameTaken": "Một profile trình duyệt với tên này đã tồn tại.",
  "error.backend.browserSessionInUse": "Một tab vẫn đang sử dụng phiên trình duyệt này. Hãy thử lại.",
  "error.backend.browserProfileLimit": "Bạn có thể có tối đa {limit} profile trình duyệt.",
  "error.backend.browserProxyNotFound": "Proxy này không còn tồn tại.",
  "error.backend.browserProxyAddressInvalid":
    "Nhập địa chỉ proxy như socks5://host:1080 hoặc http://user:password@host:3128.",
  "error.backend.browserProxyLimit": "Bạn có thể có tối đa {limit} proxy.",
  "error.backend.browserProxyTaken": "Một proxy với địa chỉ này đã tồn tại.",
  "error.backend.browserProxyChanged": "Proxy này đã thay đổi sau khi bạn mở nó. Hãy xem lại và thử lại.",
  "error.backend.browserProxyUnreachable": "Proxy {name} không trả lời, do đó trang web không mở được.",
  "error.backend.browserProxySignInRefused": "Proxy {name} từ chối đăng nhập, do đó trang web không mở được.",
  "error.backend.browserSystemProxyFailed":
    "Proxy trên máy tính chạy BO&CO trong cài đặt không trả lời hoặc từ chối kết nối, do đó trang web không mở được. Kiểm tra cài đặt proxy của máy tính đó.",
  "error.backend.browserSystemProxyOrSiteClosed":
    "Trang web hoặc proxy trong cài đặt máy tính chạy BO&CO đã đóng kết nối mà không có phản hồi, do đó trang web không thể mở được. Nếu không thể mở trang web, vui lòng kiểm tra cài đặt proxy của máy tính đó.",
  "error.backend.browserProfileProxyOrSiteClosed":
    "Trang web hoặc proxy của profile trình duyệt này đã đóng kết nối mà không có phản hồi, do đó trang web không thể mở được. Nếu không thể mở trang: vui lòng kiểm tra proxy của profile đó.",
  "error.backend.browserProxyComputerUnreachable":
    "Máy tính mà profile này sử dụng không phản hồi, do đó trang web không thể mở được.",
  "error.backend.browserProxyMemberComputerOffline":
    "Máy tính {name} đang không hoạt động, do đó trang web không thể mở được. Vui lòng mở BO&CO trên máy tính đó. Một người sở hữu hoặc quản trị viên cũng có thể thay đổi proxy của profile trình duyệt này thành Tự động.",
  "error.backend.browserProxyComputerOffline":
    "Máy tính mà profile này sử dụng đang không hoạt động, do đó trang web không thể mở được. Vui lòng mở BO&CO trên máy tính đó. Một người sở hữu hoặc quản trị viên cũng có thể thay đổi proxy của profile trình duyệt này thành Tự động.",
  "error.backend.browserProxyComputerSiteNotFound":
    "Máy tính mà profile này sử dụng không thể tìm thấy trang web này, do đó trang web không thể mở được. Kiểm tra địa chỉ. Nếu không thể mở trang web, vui lòng kiểm tra kết nối internet của máy tính đó.",
  "error.backend.browserProxyComputerSiteNoAnswer":
    "Trang web này không phản hồi với máy tính mà profile này sử dụng, do đó trang web không thể mở được. Vui lòng thử lại sau. Nếu không thể mở trang web, vui lòng kiểm tra kết nối internet của máy tính đó.",
  "error.backend.browserProxyComputerLocalAddress":
    "Máy tính mà profile này sử dụng chỉ mở các trang web công cộng. Nó không mở địa chỉ trên mạng nội bộ, do đó trang web không thể mở được.",
  "error.backend.browserCertificateUntrusted":
    "Chứng chỉ bảo mật của trang web này không được tin cậy, do đó trang web không thể mở được.",
  "error.backend.browserLowMemory":
    "Server này đang thiếu bộ nhớ, do đó trình duyệt không thể mở thêm tab. Vui lòng đóng một tab hoặc chờ các tác nhân khác hoàn thành.",
  "error.backend.browserNoMemory":
    "Server này đang gần như hết bộ nhớ, do đó trình duyệt không thể mở tab bây giờ. Vui lòng chờ các tác nhân khác hoàn thành, sau đó thử lại.",
  "error.backend.browserOpenFailed": "Không thể mở {url}: {reason}",
  "error.backend.popupSecureInput":
    "Trong quá trình nhập thông tin an toàn, các pop-up bị chặn. Vui lòng hoàn thành hoặc hủy quá trình nhập thông tin an toàn, sau đó thử lại từ trang web.",
  "error.backend.popupUnsupportedType":
    "Loại pop-up này không được hỗ trợ. Vui lòng sử dụng một liên kết bình thường hoặc nút đăng nhập trên trang web.",
  "error.backend.popupUnsupportedAddress":
    "Pop-up này sử dụng địa chỉ không được hỗ trợ. Vui lòng sử dụng một tùy chọn đăng nhập HTTP hoặc HTTPS trên trang web.",
  "error.backend.popupTabLimit":
    "Giới hạn tab trình duyệt đã được đạt. Vui lòng đóng một tab, sau đó thử lại từ trang web.",
  "error.backend.popupLoadFailed": "Pop-up không thể tải. Vui lòng thử lại đăng nhập từ trang web gốc.",
  "error.backend.browserTabClosed": "Tab trình duyệt đã đóng.",
  "error.backend.browserTabNotFound": "Tab trình duyệt không được tìm thấy.",
  "error.backend.authActive": "Đăng nhập đã được kích hoạt.",
  "error.backend.authWebPageRequired": "Đăng nhập an toàn yêu cầu HTTP hoặc HTTPS.",
  "error.backend.authDigitsRange": "Mã xác thực yêu cầu 4–1.2 chữ số.",
  "error.backend.authExpired": "Yêu cầu xác thực đã hết hạn.",
  "error.backend.authDigitsRequired": "Nhập số chữ số được yêu cầu.",
  "error.backend.browserViewProtected": "Xem trình duyệt được bảo vệ trong quá trình xác thực.",
  "error.backend.browserPreviewPageChanged": "Trang web đã thay đổi trong quá trình xem trước. Hãy thử lại.",
  "error.backend.browserInputProtected": "Nhập từ browser được bảo vệ trong quá trình xác thực.",
  "error.backend.browserClickMoved":
    "Không có gì được nhấp. Trang web đã di chuyển mục tiêu khi con trỏ đến gần, và nhấn được chuyển sang {element}. Hãy chụp lại một bản sao mới.",
  "error.backend.browserTypingFocusMoved":
    "Trang web đã chuyển mất tập trung trước khi nhập. Không có gì được nhập. Hãy chụp lại một bản sao mới.",
  "error.backend.browserTypingFocusMovedWhileTyping":
    "Trang web đã chuyển mất tập trung trước khi nhập xong. Chỉ phần đầu của văn bản được nhập vào trường. Hãy chụp lại một bản sao mới và kiểm tra trường trước khi nhập lại.",
  "error.backend.browserScreenshotViewportCut":
    "Ảnh chụp không hiển thị đủ khung trang giả lập vì kích thước cửa sổ trình duyệt thay đổi trong lúc chụp. Hãy chụp lại.",
  "error.backend.browserTypingSubmitSkipped":
    "Văn bản có trong trường, nhưng trang web đã chuyển mất tập trung, do đó phím Enter không được gửi. Không nhập văn bản lại. Hãy chụp lại một bản sao mới.",
  "error.backend.mcpServerHttpCredentials": "Server trả về {status}. Kiểm tra khóa API hoặc các thông tin khác.",
  "error.backend.mcpServerHttpUrl":
    "Server trả về {status}. Kiểm tra URL. Liên kết có thể sai, hết hạn hoặc đã bị xóa.",
  "error.backend.mcpServerTemporaryFailure": "{host} hiện đang có vấn đề. Hãy thử lại sau vài phút.",
  "error.backend.mcpServerBlocksNetwork":
    "{host} chặn kết nối từ mạng của máy tính chạy BO&CO. Đăng nhập lại không giúp gì. Hãy thử lại sau, hoặc sử dụng mạng khác.",
  "error.backend.mcpServerBearerKey":
    "Server này yêu cầu khóa API, không phải đăng nhập. Trong phần Headers, đặt khóa thành Authorization và giá trị là Bearer, một khoảng trống và khóa API của bạn.",
  "error.backend.mcpSignInAppUrl": "Ứng dụng đăng nhập cần một URL server hợp lệ.",
  "error.backend.mcpSignInAppClientId": "Nhập ID ứng dụng đăng nhập của bạn.",
  "error.backend.mcpSignInAppIssuerChanged":
    "Server đăng nhập của máy chủ MCP này đã thay đổi, do đó BO&CO không gửi ứng dụng đăng nhập cho nó. Nếu thay đổi này đúng, hãy xóa ứng dụng đăng nhập và thêm lại.",
  "error.backend.mcpSignInAppNoServer": "Lưu máy chủ MCP này dưới dạng máy chủ URL trước khi thêm ứng dụng đăng nhập.",
  "error.backend.mcpSignInAppUnavailable": "Máy tính này không thể lưu trữ ứng dụng đăng nhập.",
  "error.backend.taskMoveRefused":
    "Chỉ có tin nhắn mà bạn đã gửi cho người dùng duy nhất này mới có thể chạy như một nhiệm vụ.",
  "error.backend.taskNotFound": "Nhiệm vụ này không khả dụng.",
  "error.backend.taskClosed": "Nhiệm vụ này đã bị đóng. Mở lại để gửi tin nhắn.",
  "error.backend.taskStillRunning": "Nhiệm: Nhiệm vụ này vẫn đang chạy. Đợi cho nó dừng lại, sau đó đóng nó.",
  "error.backend.threadNotFound": "Dòng này không khả dụng.",
  "error.backend.threadStillRunning": "Dòng này vẫn đang chạy. Dừng nó, sau đó thử lại.",
  "error.backend.threadArchived": "Dòng này đã được lưu trữ. Khôi phục nó để gửi tin nhắn.",
  "error.backend.threadTitleRequired": "Đặt một tiêu đề ngắn cho dòng.",
  "error.backend.threadOpenLimitReached":
    "Tác nhân này có các cuộc thảo luận mở {count}. Vui lòng lưu trữ một cuộc thảo luận, sau đó bắt đầu hoặc khôi phục một cuộc thảo luận khác.",
  "error.backend.threadRemoteUnsupported": "Các cuộc thảo luận chỉ có sẵn cho các tác nhân trên máy tính này.",
  "error.backend.branchSourceBusy": "Hãy dừng lượt hiện tại trước khi phân nhánh cuộc trò chuyện này.",
  "error.backend.branchMessageNotFound": "Bạn chỉ có thể phân nhánh từ một câu trả lời đã hoàn thành của tác nhân.",
  "error.backend.branchRemoteUnsupported": "Phân nhánh chỉ có sẵn cho các tác nhân trên máy tính này.",
  "error.backend.feedbackWithdrawRemoteUnsupported": "Để loại bỏ báo cáo này, hãy yêu cầu tác nhân loại bỏ nó.",
  "error.backend.threadMoveRefused":
    "Chỉ có thông điệp mà bạn đã gửi cho tác nhân này mới có thể chạy trong một thread mới.",
  "error.backend.taskTitleRequired": "Hãy cho nhiệm vụ một tiêu đề ngắn.",
  "error.backend.taskToolInvalid":
    "Hãy cho nhiệm vụ một tiêu đề tối đa 120 ký tự và một mô tả ngắn nói rõ điều cần làm.",
  "error.backend.taskControlInvalid":
    "Hãy cho taskId của một nhiệm vụ mà bạn đã bắt đầu. Thông điệp cũng cần có nội dung.",
  "error.backend.taskOwnChatOnly":
    "Chỉ bắt đầu một nhiệm vụ từ chat của bạn. Kênh, cuộc trò chuyện tin nhắn hoặc nhiệm vụ khác không thể bắt đầu một nhiệm vụ.",
  "error.backend.taskUnfinishedLimit":
    "Tác nhân này đã có {count} nhiệm vụ chưa hoàn thành. Hãy bắt đầu nhiệm vụ khác khi một trong số chúng kết thúc.",
  "error.backend.taskOpenLimitReached":
    "Tác nhân này có các nhiệm vụ {count} đang mở. Đóng một nhiệm vụ, sau đó bắt đầu hoặc mở một nhiệm vụ khác.",
  "error.backend.taskRemoteUnsupported": "Các nhiệm vụ chỉ có sẵn cho tác nhân trên máy tính này.",
  "error.backend.taskMessageFailed": "BO&CO không thể gửi tin nhắn cho nhiệm vụ. Hãy thử lại sau.",
  "error.backend.taskStartFailed": "BO&CO không thể bắt đầu nhiệm vụ. Hãy thực hiện công việc trong lượt này thay thế.",
  "error.backend.uiBlockActionRunning": "BO&CO vẫn đang thực hiện điều này. Hãy chờ cho đến khi nó hoàn tất.",
  "error.backend.gmailDraftChanged":
    "Tài liệu đã thay đổi sau khi BO&CO hiển thị nó, do đó không được gửi. Hãy yêu cầu tác nhân hiển thị nó lại.",
  "error.backend.gmailSendFailed": "Gmail không gửi tài liệu: {reason}",
  "error.backend.outlookSendFailed": "Outlook không gửi bản nháp: {reason}",
  "error.backend.memorySourceSignedOut":
    "{name} không đăng nhập cho tác nhân này. Hãy yêu cầu người dùng đăng nhập lại trong cài đặt của bạn.",
  "error.backend.memorySourceUnavailable":
    "{name} không khả dụng cho tác nhân này. Hãy yêu cầu người dùng kết nối lại trong cài đặt của bạn.",
  "error.backend.webhookDomainInvalid": "Nhập tên miền, ví dụ: hooks.example.com.",
  "error.backend.webhookDomainUnreachable":
    "BO&CO không thể truy cập https://{domain}. Kiểm tra bản ghi DNS và chứng chỉ TLS, sau đó thử lại.",
  "error.backend.webhookDomainNotForwarded":
    "{domain} không gửi yêu cầu webhook không thay đổi đến hooks.openbot.run. Kiểm tra proxy, sau đó thử lại.",
  "error.backend.dashboardPageChanged": "Trang Dashboard đã thay đổi. Xem lại và thử lại.",
  "error.backend.mcpSignInRenewalUnreached":
    "BO&CO chưa thể gia hạn đăng nhập vì dịch vụ đăng nhập không phản hồi. Bạn vẫn đang đăng nhập. Hãy thử lại sau vài phút.",
  "error.backend.mcpOAuthRenewalFailed":
    "BO&CO chưa thể gia hạn đăng nhập máy chủ MCP này. Phiên đăng nhập được giữ lại và yêu cầu tiếp theo sẽ thử lại. Nếu lỗi tiếp diễn, bạn có thể đăng xuất máy chủ trong BO&CO rồi đăng nhập lại.",
} as const satisfies PartialTranslation<typeof source>;
