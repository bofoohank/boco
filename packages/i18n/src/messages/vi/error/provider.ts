import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/provider";

export const messages = {
  "error.provider.acpToolsMissingInChat":
    "{provider} chưa tải công cụ của BO&CO trong cuộc trò chuyện này, nên tác nhân không thể liên hệ đồng đội, dùng trình duyệt hoặc đính kèm tệp tại đây. Bắt đầu cuộc trò chuyện mới để tải lại công cụ.",
  "error.provider.mcpConfig":
    "BO&CO không thể đăng ký máy chủ MCP trong cấu hình Codex. Kiểm tra xem config.toml của Codex có hợp lệ và có quyền ghi không, sau đó khởi động lại BO&CO.",
  "error.provider.computerUseConfig":
    "BO&CO không thể đăng ký Computer Use trong cấu hình Codex. Kiểm tra xem config.toml của Codex có hợp lệ và có quyền ghi không, sau đó khởi động lại BO&CO. Bạn có thể tắt Computer Use trong cài đặt đồng đội để tiếp tục mà không cần nó.",
  "error.provider.codexSettingsRefused":
    "Codex không chấp nhận cấu hình. Sửa lỗi bên dưới rồi gửi lại tin nhắn.\n{detail}",
  "error.provider.codexComputerUseSettingsRefused":
    "Codex không chấp nhận cấu hình. Sửa lỗi này rồi gửi lại tin nhắn.\n{detail}\nBạn có thể tắt Computer Use trong cài đặt đồng đội để tiếp tục mà không cần nó.",
  "error.provider.codexUnresponsive": "Codex không trả lời, do đó BO&CO đã kết thúc quá trình của mình.",
  "error.provider.acpUnresponsive": "{provider} không trả lời kịp thời, do đó BO&CO đã kết thúc quá trình của mình.",
  "error.provider.acpSignInLost":
    "{provider} mất đăng nhập, do đó BO&CO đã kết thúc quá trình của mình. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.acpRefusedUntilRestart":
    "{provider} từ chối tin nhắn, do đó BO&CO đã kết thúc quá trình của mình. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.acpServerLost": "{provider} mất kết nối. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.acpServerLostEnded": "{provider} mất kết nối, do đó BO&CO đã kết thúc quá trình của mình.",
  "error.provider.acpModelLimited":
    "{provider} hiện không thể chạy model này. Hãy thử lại sau ít phút hoặc chọn model khác.",
  "error.provider.acpSettingsTimedOut": "{provider} không trả lời kịp thời. Hãy thử lại sau một chút.",
  "error.provider.acpPlanUsedUp":
    "{provider} báo rằng kế hoạch của bạn đã hết. Chọn một mô hình khác, hoặc nâng cấp kế hoạch {provider} của bạn.",
  "error.provider.acpMcpNotLoaded":
    "{provider} không tải các công cụ của BO&CO, do đó tác nhân này không thể sử dụng chúng hoặc liên hệ với đồng đội của mình. Một chính sách đội {provider} có thể chặn máy chủ MCP địa phương. Hãy yêu cầu quản trị viên đội của bạn cho phép chúng, sau đó thử lại.",
  "error.provider.acpToolsNotLoaded":
    "{provider} đã chạy tin nhắn này mà không có công cụ của BO&CO, do đó tác nhân không thể liên hệ với đồng đội, sử dụng trình duyệt hoặc đính kèm tệp. Hãy thử lại.",
  "error.provider.acpOwnMcpServerFailed":
    "{provider} không thể khởi động máy chủ MCP {name}, do đó phản hồi đã dừng lại. Máy chủ này nằm trong cài đặt của bạn {provider}, không phải trong BO&CO. Vui lòng loại bỏ máy chủ đó hoặc sửa chữa nó, sau đó bắt đầu cuộc trò chuyện mới.",
  "error.provider.endpointsReadOnly":
    "Các điểm cuối đã lưu được viết bởi phiên bản mới hơn của BO&CO, hoặc tệp không thể đọc được. Cập nhật BO&CO để thay đổi chúng.",
  "error.provider.endpointNoSecureStorage":
    "Máy tính này không có bộ nhớ an toàn, do đó không thể lưu API key hoặc header. Loại bỏ chúng, hoặc sử dụng một điểm cuối không cần xác thực.",
  "error.provider.endpointDuplicate":
    "Điểm cuối với ID cung cấp này đã được lưu. Vui lòng loại bỏ trước hoặc sử dụng ID khác.",
  "error.provider.endpointNotSaved": "Điểm cuối này chưa được lưu. Vui lòng cập nhật danh sách và thử lại.",
  "error.provider.endpointKeyForNewAddress":
    "Địa chỉ có một host hoặc port mới. Vui lòng nhập lại API key và các header để các thông tin lưu được không bị chuyển đến nó.",
  "error.provider.endpointSecretUnreadable":
    "Máy tính này không thể đọc được API key và headers đã lưu. Vui lòng nhập lại API key và headers để không mất bất kỳ thông tin nào.",
  "error.provider.discoveryTimeout": "{host} không trả lời kịp thời.",
  "error.provider.discoveryUnreachable": "BO&CO không thể kết nối với {host}.",
  "error.provider.discoveryRedirect": "{host} đã gửi một chuyển hướng. Vui lòng nhập địa chỉ cuối cùng của máy chủ.",
  "error.provider.discoveryRefused": "{host} từ chối yêu cầu. Kiểm tra API key và các header.",
  "error.provider.discoveryHttp": "{host} trả lời với HTTP {status}.",
  "error.provider.discoveryTooLarge": "Danh sách mô hình từ {host} quá lớn.",
  "error.provider.discoveryInvalid": "{host} không gửi danh sách mô hình tương thích với OpenAI.",
  "error.provider.detectionSettingsReadOnly":
    "Các cài đặt phát hiện đã được viết bởi phiên bản mới hơn của BO&CO, hoặc tập tin không thể đọc. Cập nhật BO&CO để thay đổi chúng.",
  "error.provider.detectionEntryInvalid":
    "Địa chỉ phải là URL bắt đầu bằng http:// hoặc https:// không có mật khẩu, và thư mục phải là đường dẫn tuyệt đối.",
  "error.provider.detectionEntriesTooMany": "Có quá nhiều địa chỉ hoặc thư mục.",
  "error.provider.credentialFileUnreadable": "Tập tin xác thực cung cấp không thể đọc.",
  "error.provider.credentialFileTooLarge": "Tệp chứng minh cung cấp quá lớn.",
  "error.provider.environmentNameInvalid":
    "{name} không phải là tên biến hợp lệ. Sử dụng chữ cái, chữ số và _, và không bắt đầu bằng chữ số.",
  "error.provider.environmentNameReserved": "BO&CO thiết lập {name} cho cung cấp này. Loại bỏ biến này.",
  "error.provider.environmentNameDuplicate": "{name} xuất hiện nhiều lần trong danh sách",
  "error.provider.environmentValueTooLong": "Giá trị {name} quá dài",
  "error.provider.environmentTooMany": "Một nhà cung cấp có thể có tối đa {limit} biến số",
  "error.provider.environmentSecretsTooLarge":
    "Các giá trị nhạy cảm quá dài khi kết hợp. Vui lòng lưu các giá trị ngắn hơn hoặc ít hơn.",
  "error.provider.archiveSpecialFile": "Tệp lưu trữ thời gian chạy chứa một liên kết hoặc tệp đặc biệt.",
  "error.provider.archiveUnsafePath": "Tệp lưu trữ thời gian chạy chứa đường dẫn không an toàn.",
  "error.provider.runtimeSpecialFile": "Thời gian chạy chứa một liên kết hoặc tệp đặc biệt.",
  "error.provider.codexArchivePath": "Tệp Codex chứa đường dẫn không mong muốn.",
  "error.provider.codexVersionUnexpected": "Phiên bản thời gian chạy Codex không được dự đoán.",
  "error.provider.claudeArchivePath": "Tệp Claude chứa đường dẫn không mong muốn.",
  "error.provider.claudePackageMismatch": "Tệp Claude không khớp với danh sách thời gian chạy.",
  "error.provider.claudeChecksum": "Kiểm tra chữ ký thời gian chạy Claude không khớp.",
  "error.provider.claudeLicenseChecksum": "Kiểm tra chữ ký giấy phép Claude không khớp.",
  "error.provider.opencodeArchivePath": "Tệp OpenCode chứa đường dẫn không mong muốn.",
  "error.provider.opencodePackageMismatch": "Tệp OpenCode không khớp với danh sách thời gian chạy.",
  "error.provider.opencodeChecksum": "Mã kiểm tra không khớp với OpenCode runtime",
  "error.provider.opencodeLicenseChecksum": "Mã kiểm tra không khớp với OpenCode license",
  "error.provider.grokChecksum": "Mã kiểm tra không khớp với Grok runtime",
  "error.provider.grokLicenseChecksum": "Mã kiểm tra không khớp với Grok license",
  "error.provider.grokNoticesChecksum": "Mã kiểm tra không khớp với Gro: notices",
  "error.provider.bunArchivePath": "Tệp Bun có đường dẫn không mong đợi",
  "error.provider.bunPackageMismatch": "Bun package không khớp với catalog runtime",
  "error.provider.bunChecksum": "Mã kiểm tra không khớp với Bun runtime",
  "error.provider.bunLicenseChecksum": "Mã kiểm tra không khớp với Bun license",
  "error.provider.bunxDamaged": "Runner của package manager Bun bị thiếu hoặc hỏng",
  "error.provider.releaseSourcesUnreachable":
    "BO&CO không thể kết nối đến nguồn phát hành cung cấp. Kiểm tra kết nối và thử lại.",
  "error.provider.runtimesUnsupported": "Các runtime cung cấp không có sẵn trên nền tảng này.",
  "error.provider.closing": "BO&CO đang đóng.",
  "error.provider.removeWhileOn": "Tắt cung cấp viên trước khi loại bỏ tải xuống của nó.",
  "error.provider.removeWhileDownloading": "Chờ cho tải xuống kết thúc, sau đó loại bỏ nó.",
  "error.provider.removeIncomplete": "Một chương trình sử dụng một số tệp của CLI này. Đóng nó, sau đó thử lại.",
  "error.provider.removeDownloadsFailed": "Không thể loại bỏ tải xuống CLI của {providers}.",
  "error.provider.cliOverride": "Loại bỏ thiết lập đường dẫn CLI rõ ràng trước khi cập nhật trong BO&CO.",
  "error.provider.runtimeUpdateIncomplete": "Cập nhật bộ nhớ thực thi không hoàn thành.",
  "error.provider.downloadHttp": "Tải xuống bộ nhớ thực thi thất bại với HTTP {status}.",
  "error.provider.downloadNoData": "Tải xuống bộ nhớ thực thi không trả về dữ liệu.",
  "error.provider.downloadStalled":
    "Tải xuống bị dừng vì không có dữ liệu đến trong một phút. Kiểm tra kết nối internet, sau đó thử lại.",
  "error.provider.downloadUnreachable":
    "Tệp bộ nhớ thực thi không tải xuống. Kiểm tra kết nối internet, sau đó thử lại.",
  "error.provider.downloadSize": "Kích thước tải xuống bộ nhớ thực thi không hợp lệ.",
  "error.provider.downloadIntegrity": "Tải xuống runtime thất bại do kiểm tra tính toàn vẹn không thành công.",
  "error.provider.runtimeReplacing": "Runtime không thể được cài đặt vì một phiên bản khác đang thay thế nó.",
  "error.provider.runtimeFilesInUse":
    "Runtime không thể được cài đặt vì một chương trình khác đang mở các tệp của nó. Đóng chương trình đó và thử lại.",
  "error.provider.runtimeInstallFailed":
    "Tải xuống hoàn tất, nhưng BO&CO không thể cài đặt các tệp. Phần mềm chống virus hoặc một chương trình khác có thể chặn chúng. Thử lại.",
  "error.provider.runtimeSetupFailed": "BO&CO không thể hoàn thành quá trình cài đặt. Thử lại.",
  "error.provider.metadataHttp": "Tải xuống thông tin runtime thất bại với HTTP {status}.",
  "error.provider.metadataIntegrity": "Thông tin runtime thất bại kiểm tra tính toàn vẹn.",
  "error.provider.diskSpace": "Không đủ không gian trống trên ổ đĩa cho nhà cung cấp này.",
  "error.provider.unexpectedVersion": "Runtime của nhà cung cấp trả về phiên bản không mong đợi.",
  "error.provider.metadataNoData": "Tải xuống thông tin runtime trả về không có dữ liệu.",
  "error.provider.metadataTooLarge": "Thông tin runtime quá lớn.",
  "error.provider.requestFailed": "BO&CO không thể tải xuống {url}. {reason}",
  "error.provider.installRecordMismatch": "Tệp ghi nhớ cài đặt thời gian chạy không khớp.",
  "error.provider.runtimeChecksum": "Kiểm tra chữ ký thời gian chạy cung cấp không khớp.",
  "error.provider.codexReleaseShape": "Phiên bản Codex có hình dạng không mong đợi.",
  "error.provider.codexReleaseNoDownload": "Phiên bản Cod: Không có tệp tải xuống kiểm tra được cho máy tính này.",
  "error.provider.claudeReleaseShape": "Phiên bản Claude có hình dạng không mong đợi.",
  "error.provider.grokReleaseVersion": "Phiên bản Grok có phiên bản không mong đợi.",
  "error.provider.blockedListShape": "Danh sách phiên bản bị chặn có hình dạng không mong đợi.",
  "error.provider.releaseNoDownload": "Phiên bản {name} không có tệp tải xuống kiểm tra được.",
  "error.provider.releaseSizeUnknown": "Tệp tải xuống phiên bản không có kích thước đã biết.",
  "error.provider.releaseMetadataNotObject": "Thông tin phiên bản không phải là đối tượng JSON.",
  "error.provider.releaseCheckHttp": "Kiểm tra phiên bản thất bại với HTTP {status}.",
  "error.provider.releaseMetadataTooLarge": "Thông tin phiên bản quá lớn.",
  "error.provider.idInvalid": "Mã cung cấp phải là chữ cái thường, chữ số, `-` hoặc `_`.",
  "error.provider.baseUrlInvalid": "URL cơ sở không phải là một URL.",
  "error.provider.baseUrlProtocol": "URL cơ sở phải bắt đầu bằng http:// hoặc https://.",
  "error.provider.baseUrlCredentials":
    "URL cơ sở không được chứa tên người dùng hoặc mật khẩu. Đặt thông tin xác thực trong tiêu đề.",
  "error.provider.modelsRequired": "Phải có ít nhất một mô hình.",
  "error.provider.modelsTooMany": "Quá nhiều mô hình.",
  "error.provider.modelIdCharacter": "Mã ID mô hình có chứa ký tự không hợp lệ.",
  "error.provider.modelIdDuplicate": "Hai mô hình có cùng ID.",
  "error.provider.contextWindowInvalid":
    "Kích thước cửa sổ ngữ cảnh của mô hình phải là số nguyên tokens từ {min} đến {max}.",
  "error.provider.maxOutputInvalid": "Số tokens tối đa đầu ra của mô hình phải là số nguyên tokens từ {min} đến {max}.",
  "error.provider.maxOutputAboveWindow":
    "Mô hình của một tác nhân phải có max output nhỏ hơn kích thước cửa sổ ngữ cảnh.",
  "error.provider.reasoningEffortsInvalid": "Công suất suy luận của mô hình không hợp lệ.",
  "error.provider.inputsInvalid": "Loại đầu vào của mô hình không hợp lệ.",
  "error.provider.headersTooMany": "Có quá nhiều tiêu đề.",
  "error.provider.headerNameCharacter": "Tên tiêu đề chứa ký tự HTTP không được phép.",
  "error.provider.headerNameTooLong": "Tên tiêu đề quá dài.",
  "error.provider.headerNameDuplicate": "Hai tiêu đề có cùng tên.",
  "error.provider.headerValueInvalid": "Giá trị tiêu đề thiếu hoặc quá dài.",
  "error.provider.headerValueMissing": "Tiêu đề {name} cần giá trị.",
  "error.provider.apiKeyTooLong": "Chìa khóa API quá dài.",
  "error.provider.localOnly": "Các nhà cung cấp chỉ có thể được thay đổi trên máy tính chạy tác nhân.",
  "error.provider.keyRequired": "Yêu cầu phải có chìa khóa nhà cung cấp.",
  "error.provider.keyTooLong": "Chìa khóa nhà cung: quá dài.",
  "error.provider.keyInvalidCharacters": "Chìa khóa nhà cung cấp chứa khoảng trắng hoặc ký tự không được phép.",
  "error.provider.noModel": "Nhà cung cấp được chọn không có mô hình có sẵn.",
  "error.provider.noModelNamed": "{provider} không có mô hình sẵn có.",
  "error.provider.acpModelsNotLoaded": "{provider} không thể tải mô hình. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.acpNoModels": "ACP CLI không quảng bá bất kỳ mô hình ACP nào. BO&CO sẽ không đoán mô hình dự phòng.",
  "error.provider.endpointRemoveBusy":
    "Đợi cho lượt hoạt động và hàng đợi đang hoạt động kết thúc trước khi bạn loại bỏ điểm cuối này.",
  "error.provider.codexOutdated": "Codex CLI {version} quá cũ. BO&CO yêu cầu phiên bản 0.156.0 hoặc mới hơn.",
  "error.provider.codexNotStarted": "Codex CLI được tìm thấy nhưng không thể khởi động.",
  "error.provider.codexNotStartedHint":
    "Cod: CLI được tìm thấy nhưng không thể khởi động. Chạy `codex --version` trong một terminal mới.",
  "error.provider.codexManagedNotStarted": "ChatGPT đã được tải nhưng không thể khởi động. Tải lại nó trong BO&CO.",
  "error.provider.codexMissing": "ChatGPT chưa được tải. Tải nó trong BO&CO để tiếp tục.",
  "error.provider.claudeOutdated": "Claude Code {version} quá cũ. BO&CO yêu cầu phiên bản 2.1.232 hoặc mới hơn.",
  "error.provider.claudeNotStarted": "Claude CLI được tìm thấy nhưng không thể khởi động.",
  "error.provider.claudeNotStartedHint":
    "Claude CLI được tìm thấy nhưng không thể khởi động. Chạy `claude --version` trong một terminal mới.",
  "error.provider.claudeManagedNotStarted": "Claude đã được tải nhưng không thể khởi động. Tải lại nó trong BO&CO.",
  "error.provider.claudeMissing": "Claude chưa được tải. Tải nó trong Open. BO&CO để tiếp tục.",
  "error.provider.grokOutdated": "Grok CLI {version} quá cũ. BO&CO yêu cầu phiên bản 1.0.5 hoặc mới hơn.",
  "error.provider.grokNotStarted": "Đã tìm thấy Grok CLI nhưng không thể khởi động.",
  "error.provider.grokNotStartedHint":
    "Đã tìm thấy Grok CLI nhưng không thể khởi động. Chạy `grok --version` trong một terminal mới.",
  "error.provider.grokMissing": "Grok chưa được tải. Tải nó trong BO&CO để tiếp tục.",
  "error.provider.opencodeNotStarted": "OpenCode không thể khởi động. Chạy `opencode --version` trong một terminal.",
  "error.provider.opencodeMissing": "OpenCode chưa được tải. Tải nó trong BO&CO để tiếp tục.",
  "error.provider.codexVersionUnreadable": "Không thể đọc phiên bản Codex CLI.",
  "error.provider.claudeVersionUnreadable": "Không thể đọc phiên bản Claude CLI.",
  "error.provider.grokVersionUnreadable": "Không thể đọc phiên bản Grok CLI.",
  "error.provider.opencodeVersionUnreadable": "Không thể đọc phiên bản OpenCode CLI.",
  "error.provider.bunVersionUnreadable": "Không thể đọc phiên bản Bun runtime.",
  "error.provider.connectBeforeProfile": "Kết nối với cung cấp được chọn trước khi tạo profile.",
  "error.provider.cliNotReady": "{provider} CLI chưa sẵn sàng hoặc đã đăng nhập.",
  "error.provider.cliTimedOut": "{provider} không trả lời kịp thời. Máy tính có thể đang bận. BO&CO sẽ thử lại.",
  "error.provider.cliTimedOutRefresh":
    "{provider} không trả lời kịp thời. Máy tính có thể đang bận. Vui lòng làm mới các tác nhân để thử lại.",
  "error.provider.stoppedBeforeStart": "{provider} đã dừng trước khi tin nhắn này bắt đầu. Vui lòng gửi tin nhắn lại.",
  "error.provider.sessionStartTimedOut":
    "{provider} không mở chat mới kịp thời, do đó tin nhắn này không bắt đầu. Trên máy tính chạy BO&CO, mở Providers, chọn {provider} và nhấp vào Restart. Sau đó thử lại.",
  "error.provider.sessionResumeTimedOut":
    "{provider} không mở chat này kịp thời, do đó tin nhắn này không bắt đầu. Trên máy tính chạy BO&CO, mở Providers, chọn {provider} và nhấp vào Restart. Sau đó thử lại.",
  "error.provider.acpSessionOpenTimedOut":
    "{provider} không mở chat này kịp thời, do đó tin nhắn này không bắt đầu. Gửi tin nhắn lại.",
  "error.provider.serviceUnreachable":
    "{provider} không thể kết nối với dịch vụ của nó. Vui lòng kiểm tra kết nối internet của bạn. BO&CO sẽ thử lại.",
  "error.provider.serviceUnreachableRefresh":
    "{provider} không thể kết nối với dịch vụ của nó. Vui lòng kiểm tra kết nối internet và làm mới danh sách nhà cung cấp.",
  "error.provider.serviceUnreachableTryAgain":
    "{provider} không thể kết nối với dịch vụ của nó. Vui lòng kiểm tra kết nối internet và thử lại.",
  "error.provider.acpStartTimedOut":
    "{provider} không hoàn thành quá trình khởi động trong {seconds} giây. Máy tính có thể đang bận.",
  "error.provider.acpModelsTimedOut":
    "{provider} không liệt kê các mô hình của nó trong {seconds} giây. Máy tính có thể đang bận.",
  "error.provider.startStopped":
    "{provider} đã thử khởi động nhiều lần liên tiếp, do đó BO&CO đã ngừng thử. Vui lòng làm mới các nhà cung cấp để thử lại.",
  "error.provider.startPaused":
    "{provider} đã không bắt đầu liên tiếp nhiều lần. BO&CO sẽ thử lại với tin nhắn hoặc quy trình tiếp theo. Để thử ngay, hãy làm mới các nhà cung cấp.",
  "error.provider.tempDiskSpace":
    "{provider} cần ít nhất 1 GB dung lượng trống trên đĩa để bắt đầu. Hãy giải phóng không gian trống và cập nhật lại các tác nhân.",
  "error.provider.noCodeSignIn": "{provider} không thể đăng nhập bằng mã.",
  "error.provider.codeLoginNoLink": "Tác nhân không hiển thị liên kết đăng nhập. Hãy thử lại.",
  "error.provider.hostSignInEnded": "{provider} không hoàn thành đăng nhập. Hãy thử lại.",
  "error.provider.codeLoginNotWaiting": "Không có đăng nhập đang chờ mã. Hãy bắt đầu đăng nhập lại.",
  "error.provider.codeLoginBadCode": "Dán mã mà trang đăng nhập hiển thị.",
  "error.provider.codeLoginRefused": "Tác nhân không chấp nhận mã. Hãy bắt đầu đăng nhập lại.",
  "error.provider.codeLoginNotFinished": "Đăng nhập chưa hoàn tất. Hãy bắt đầu đăng nhập lại.",
  "error.provider.codeLoginUnsupported":
    "Server này không thể đăng nhập với mã dán. Đăng nhập trên máy tính server, trong trình duyệt của nó.",
  "error.provider.claudeLoginNotSaved":
    "Claude không thể lưu lại thông tin đăng nhập trên Mac. Vui lòng khởi động lại máy tính chạy BO&CO, sau đó đăng nhập Claude lại.",
  "error.provider.cliBusyRetry": "{provider} CLI đang thực hiện một lượt. Hãy chờ nó hoàn thành, rồi thử lại.",
  "error.provider.cliSigningIn": "{provider} CLI đang đăng nhập. Hoàn thành hoặc hủy đăng nhập, sau đó cập nhật.",
  "error.provider.cliBusyUpdate": "{provider} CLI đang thực hiện một lượt. Hãy chờ nó hoàn thành, rồi cập nhật.",
  "error.provider.cliSelectFailed": "BO&CO không thể chọn CLI đã cài đặt được quản lý.",
  "error.provider.noAuthenticatedAccount": "{provider} không trả về tài khoản đã xác thực.",
  "error.provider.codexModelProvider":
    "Codex trên máy tính này sử dụng một nhà cung cấp mô hình khác, và nhà cung cấp đó không sử dụng đăng nhập ChatGPT hoặc khóa API OpenAI. Các tác nhân ChatGPT có thể sử dụng nhà cung cấp này bây giờ. Để sử dụng tài khoản ChatGPT của bạn, hãy đặt lại nhà cung cấp mô hình Codex thành OpenAI.",
  "error.provider.signInExpired":
    "Thông tin đăng nhập {provider} của bạn đã hết hạn. Vui lòng đăng nhập lại để tiếp tục.",
  "error.provider.cliActivateFailed": "BO&CO không thể kích hoạt CLI được quản lý.",
  "error.provider.noMainlandChinaSignIn": "{provider} không có thông tin đăng nhập cho Trung Quốc đại lục.",
  "error.provider.cliNewVersionNotStarted": "Phiên bản mới không bắt đầu được.",
  "error.provider.cliBusyReconnect": "{provider} CLI đang thực hiện một lượt. Hãy chờ nó hoàn thành, rồi kết nối lại.",
  "error.provider.cliBusySignOut":
    "{provider} CLI đang xử lý một lượt. Hãy chờ cho đến khi nó hoàn tất, sau đó ngắt kết nối.",
  "error.provider.opencodeCredentialsRejected":
    "Địa chỉ cung cấp mô hình đã từ chối khóa API. Vui lòng sửa lại khóa OpenCode trong Cài đặt, hoặc khóa cung cấp của nhà cung cấp bằng lệnh `opencode auth login`. Sau đó thử lại hoặc chọn mô hình khác.\n{detail}",
  "error.provider.opencodeAuthRequired":
    'OpenCode không có đăng nhập cho nhà cung cấp mô hình "{provider}". Vui lòng chọn một mô hình có nhãn Free, hoặc kết nối nhà cung cấp: dán khóa OpenCode Go vào cài đặt OpenCode, hoặc chạy lệnh `opencode auth login` trong terminal. Sau đó thử lại.',
  "error.provider.opencodeAuthRequiredUnknown":
    "OpenCode không có đăng nhập cho nhà cung cấp của mô hình này. Vui lòng chọn một mô hình có nhãn Free, hoặc kết nối nhà cung cấp: dán khóa OpenCode Go vào cài đặt OpenCode, hoặc chạy lệnh `opencode auth login` trong terminal. Sau đó thử lại.",
  "error.provider.opencodeProviderRefused":
    'Nhà cung cấp mô hình "{provider}" từ chối yêu cầu. OpenCode có khóa cho nhà cung cấp này, do đó nguyên nhân có thể là mạng của bạn: một số nhà cung cấp chặn VPN, proxy hoặc một số quốc gia. Vui lòng tắt VPN hoặc sử dụng mạng khác, sau đó thử lại. Nếu lỗi tiếp tục, khóa có thể sai: chạy lệnh `opencode auth login` trong terminal và nhập lại khóa.',
  "error.provider.opencodeProviderKeyRefused":
    'Nhà cung cấp mô hình "{provider}" từ chối khóa API mà OpenCode có cho nó. Vui lòng chạy lệnh `opencode auth login` trong terminal và nhập lại khóa đúng cho nhà cung cấp này. Sau đó thử lại.',
  "error.provider.opencodeFreeModelRefused":
    "OpenCode từ chối mô hình miễn phí này. Một số mô hình miễn phí không có sẵn ở mọi quốc gia. Vui lòng chọn mô hình khác có nhãn Free, hoặc dán khóa OpenCode Go vào cài đặt OpenCode và chọn mô hình OpenCode Go.",
  "error.provider.customEndpointKeyRefused":
    'Điểm cuối "{provider}" từ chối khóa API hoặc tiêu đề. Vui lòng nhập lại chúng trong Cài đặt → Nhà cung cấp → Providers, sau đó thử lại.',
  "error.provider.customEndpointAccessRefused":
    'Điểm cuối "{provider}" từ chối yêu cầu. Khóa API hoặc tiêu đề có thể sai, hoặc tài khoản của bạn không thể sử dụng mô hình này. Kiểm tra chúng trong Cài đặt → Nhà cung cấp → Providers, hoặc chọn mô hình khác. Sau đó thử lại.',
  "error.provider.customEndpointRefusalReason":
    'Điểm cuối "{provider}" từ chối yêu cầu. Hãy thử lại sau, kiểm tra trong Cài đặt máy chủ → Nhà cung cấp, hoặc chọn mô hình khác. Lý do:\n{detail}',
  "error.provider.customEndpointKeyMissing":
    'Điểm cuối "{provider}" cần một khóa API. Thêm khóa vào Cài đặt → Nhà cung cấp → Providers, sau đó thử lại.',
  "error.provider.customEndpointEffortRefused":
    'Điểm cuối "{provider}" từ chối nỗ lực suy luận của mô hình này. Trong Cài đặt → Nhà cung cấp → Providers, chỉnh sửa "{provider}". Dưới phần Efforts, hãy giữ lại các nỗ lực mà mô hình này chấp nhận, hoặc chọn Không suy luận. Sau đó thử lại.',
  "error.provider.customEndpointNotFound":
    'BO&CO không thể tìm thấy {host}, địa chỉ của điểm cuối "{provider}". Kiểm tra URL cơ sở trong Cài đặt → Nhà cung cấp → Providers. Nếu địa chỉ đúng, kiểm tra kết nối mạng của máy tính chạy BO&CO. Sau đó thử lại.\n{detail}',
  "error.provider.customEndpointRefused":
    'Tác nhân "{provider}" tại {host} không chấp nhận kết nối hoặc đã đóng kết nối. Vui lòng đảm bảo rằng máy chủ của nó đang chạy và không có tường lửa hoặc proxy nào chặn nó. Sau đó thử lại.\n{detail}',
  "error.provider.customEndpointCertificate":
    'Tác nhân bảo mật của điểm cuối "{provider}" tại {host} không được tin cậy trên máy tính chạy BO&CO. Trong Cài đặt Server → Các nhà cung cấp, hãy sử dụng một địa chỉ có chứng chỉ bảo mật được tin cậy, hoặc thêm chứng chỉ vào máy tính đó. Sau đó thử lại.\n{detail}',
  "error.provider.customEndpointUnreachable":
    'BO&CO không thể kết nối đến điểm cuối "{provider}" tại {host}. Kiểm tra Base URL trong Cài đặt Server → Các nhà cung cấp và kết nối mạng của máy tính chạy BO&CO. Sau đó thử lại.\n{detail}',
  "error.provider.opencodeKeyExpired":
    "Chìa khóa API OpenCode của bạn đã hết hạn. Tạo một chìa khóa mới trong OpenCode Console, dán nó vào cài đặt OpenCode, sau đó thử lại.",
  "error.provider.opencodeKeyRefused":
    "OpenCode Go đã từ chối chìa khóa API đã lưu của bạn. Chìa khóa có thể đã hết hạn. Tạo một chìa khóa mới trong OpenCode Console, dán nó vào cài đặt OpenCode, sau đó thử lại.",
  "error.provider.opencodeOwnGoKeyRefused":
    "OpenCode không sử dụng chìa khóa bạn đã lưu trong BO&CO. Nó đã sử dụng một chìa khóa OpenCode Go khác mà OpenCode tự quản lý, và OpenCode Go đã từ chối chìa khóa đó. Để loại bỏ chìa khóa đó, hãy chạy lệnh `opencode auth logout opencode-go` trong terminal trên máy tính chạy tác nhân, và chọn chìa khóa. Sau đó thử lại.",
  "error.provider.opencodeGoRequestRefused":
    "OpenCode Go từ chối yêu cầu. Việc tạo một khóa API mới không giải quyết vấn đề này. Kế hoạch OpenCode Go của bạn có thể không hoạt động, hoặc OpenCode Go có thể chặn mạng của bạn: một số dịch vụ chặn VPN, proxy hoặc một số quốc gia. Đảm bảo rằng kế hoạch của bạn đang hoạt động trong OpenCode Console, hoặc tắt VPN, sau đó thử lại. Bạn cũng có thể chọn một mô hình khác.",
  "error.provider.opencodeServiceFailure":
    "OpenCode không thể hoàn thành lượt này do dịch vụ cục bộ của nó thất bại. Hãy thử lại. Nếu lỗi tiếp tục, hãy kết nối lại OpenCode trong Cài đặt.",
  "error.provider.opencodeStorageFailure":
    "OpenCode không thể lưu lượt này trong bộ nhớ của nó, do đó lượt này đã dừng lại. Gửi lại tin nhắn của bạn. Nếu điều này xảy ra thường xuyên, hãy cho ít OpenCode agents làm việc cùng lúc và đảm bảo rằng ổ đĩa có không gian trống.",
  "error.provider.opencodeEventTooLarge":
    "Open: OpenCode dừng lại vì một tác nhân đã mở một tập tin quá lớn cho nó. Điều này đã dừng hoạt động của tất cả các tác nhân OpenCode cùng lúc. Gửi lại tin nhắn của bạn. Hãy cho các tác nhân không mở tập tin lớn hơn khoảng 7 MB.",
  "error.provider.opencodeStillStarting": "OpenCode không hoàn thành tải trong thời gian cho phép. BO&CO sẽ thử lại.",
  "error.provider.opencodeRateLimited":
    "Đơn vị cung cấp mô hình từ chối yêu cầu do giới hạn tốc độ. Hãy chờ vài phút hoặc chọn mô hình khác, sau đó thử lại.\n{detail}",
  "error.provider.opencodeBilling":
    "Tác nhân cung cấp mô hình từ chối yêu cầu do vấn đề thanh toán của tài khoản. Việc chờ đợi không giải quyết vấn đề này. Hãy thêm phương thức thanh toán hoặc tiền vào tài khoản cung cấp, hoặc chọn mô hình khác.\n{detail}",
  "error.provider.opencodeInvalidUpload":
    "Mô hình nhà cung cấp của OpenCode đã báo cáo yêu cầu tải lên không hợp lệ. Chọn một mô hình khác và tiếp tục. Hãy kiểm tra các quy trình đã lưu trước khi tạo lại chúng.\n{detail}",
  "error.provider.opencodeUnreadableContent":
    "Mô hình này không thể đọc tệp hoặc hình ảnh trong cuộc trò chuyện này. BO&CO đã bắt đầu một phiên OpenCode với lịch sử cuộc trò chuyện. Vui lòng gửi lại tin nhắn của bạn mà không có tệp, hoặc chọn một mô hình có thể đọc tệp. Nếu bạn đã thêm mô hình này vào cung cấp tùy chỉnh, vui lòng xóa Hình ảnh ở Chấp nhận trong cài đặt của nó.",
  "error.provider.opencodeOutOfMemory":
    "Server mô hình đã hết bộ nhớ cho cuộc trò chuyện này. Hãy bắt đầu một cuộc trò chuyện mới, hoặc tải mô hình với độ dài ngữ cảnh nhỏ hơn và nhập cùng một cửa sổ vào cài đặt BO&CO của nhà cung cấp.",
  "error.provider.opencodeContextTooSmall":
    "Cuộc trò chuyện này không phù hợp trong cửa sổ ngữ cảnh của mô hình. Trong Ollama hoặc LM Studio, hãy tải mô hình với độ dài ngữ cảnh lớn hơn và nhập cùng một cửa sổ vào cài đặt BO&CO của nhà cung cấp. Hoặc chọn một mô hình lớn hơn.",
  "error.provider.opencodeTokensPerMinuteTooSmall":
    "Kế hoạch của nhà cung cấp mô hình chỉ chấp nhận {limit} token mỗi phút. Thông điệp này cần {requested} token, vì nó cũng chứa hướng dẫn và công cụ của tác nhân. Việc chờ đợi hoặc tin nhắn ngắn hơn không giúp đỡ. Hãy chọn một mô hình khác hoặc một kế hoạch lớn hơn trong tài khoản nhà cung cấp.",
  "error.provider.opencodeFreeLimit":
    "Các mô hình OpenCode miễn phí đã đạt giới hạn sử dụng. Tất cả các mô hình miễn phí chia sẻ giới hạn này. Để tiếp tục, hãy dán chìa khóa OpenCode Go vào cài đặt OpenCode, hoặc chọn một mô hình từ nhà cung cấp khác.",
  "error.provider.opencodeProviderFailed":
    "Tác nhân cung cấp mô hình đã thất bại. Kết nối của bạn không phải là nguyên nhân. Hãy thử lại sau hoặc chọn mô hình khác.\n{detail}",
  "error.provider.opencodeModelUnavailable":
    "Mô hình này không được cung cấp cho bạn. Vui lòng chọn một mô hình khác cho tác nhân này.\n{detail}",
  "error.provider.opencodeIncompleteReply":
    "Trả lời của mô hình bị cắt ngang hoặc không hợp lệ. Vui lòng gửi lại tin nhắn của bạn hoặc chọn mô hình khác.\n{detail}",
  "error.provider.opencodeOutputLimit":
    "Trả lời của mô hình dài hơn giới hạn đầu ra ba lần, do đó lượt trò chơi đã dừng. Vui lòng chọn mức công sức thấp hơn hoặc mô hình khác, sau đó gửi lại tin nhắn của bạn.",
  "error.provider.opencodeOutputLimitEndpoint":
    "Trả lời của mô hình dài hơn giới hạn đầu ra ba lần, do đó lượt trò chơi đã dừng. Trong Cài đặt, mở Custom provider, nhấp vào Chỉnh sửa trên đây-endpoint, và đặt một giá trị Max output lớn hơn cho mô hình này. Hoặc chọn mức công sức thấp hơn hoặc mô hình khác.",
  "error.provider.opencodeContextFull":
    "Cuộc trò chuyện đã dùng hết cửa sổ ngữ cảnh của mô hình, nên mô hình không còn chỗ để trả lời. Hãy thu gọn ngữ cảnh hoặc bắt đầu cuộc trò chuyện mới, rồi gửi lại tin nhắn.",
  "error.provider.opencodeReasoningOverlap":
    "OpenCode không thể đọc được quá trình suy luận của mô hình này trong lần thử này. Vui lòng chọn mức độ thử nghiệm thấp hơn hoặc một mô hình khác, sau đó gửi lại tin nhắn của bạn.",
  "error.provider.opencodeModelNotServed":
    "Đơn vị cung cấp mô hình không cung cấp mô hình này cho tài khoản của bạn hiện tại. Vui lòng chọn một mô hình khác, sau đó gửi lại tin nhắn của bạn.",
  "error.provider.opencodeSafetyBlocked":
    "Đơn vị c. cung cấp mô hình đã chặn tin nhắn này do quy tắc an toàn. Vui lòng gửi lại yêu cầu của bạn với những từ khác. Nếu nó cũng chặn tin nhắn tiếp theo của bạn, hãy bắt đầu một cuộc trò chuyện mới hoặc chọn một mô hình khác.",
  "error.provider.opencodeNetwork":
    "OpenCode không thể kết nối với đơn vị cung cấp mô hình. Kiểm tra kết nối mạng của máy tính chạy BO&CO, sau đó thử lại.\n{detail}",
  "error.provider.codexStateBusy":
    "ChatGPT vẫn đang chuẩn bị lịch sử cục bộ sau khi bắt đầu trước đó. Hãy chờ vài phút, sau đó thử lại.",
  "error.provider.codexWorkspaceMissing":
    "{provider} không chấp nhận không gian làm việc mà bạn đã chọn. Vui lòng đăng nhập lại và chọn tài khoản cá nhân của bạn hoặc một không gian làm việc khác.",
  "error.provider.codexThreadInUse":
    "Một ứng dụng Codex khác đang mở cuộc trò chuyện này, chẳng hạn như ứng dụng Codex trên máy tính, Codex CLI hoặc mở rộng IDE. Chỉ một ứng dụng có thể viết vào cuộc trò chuyện Codex tại một thời điểm. Đóng cuộc trò chuyện trong ứng dụng đó, sau đó gửi lại tin nhắn của bạn.",
  "error.provider.realtimeLimitZero":
    "Linux đã dừng đơn vị cung cấp vì BO&CO có giới hạn CPU thời gian thực là 0. Giới hạn này đến từ hệ thống của bạn. Cài đặt và khởi động rtkit (`rtkit-daemon`), chạy `systemctl --user restart xdg-desktop-portal`, sau đó khởi động lại BO&CO. Chỉ khởi động lại xdg-desktop-portal không giúp khi rtkit bị thiếu.",
  "error.provider.cpuUnsupported":
    "Vi xử lý của máy tính này không thể chạy đơn vị cung cấp này. Sử dụng một đơn vị cung cấp khác.",
  "error.provider.largeMemoryPages":
    "Đơn vị cung cấp này không thể chạy trên kernel Linux này, vì kernel sử dụng trang bộ nhớ lớn hơn 4 KiB, như trên Raspberry Pi 5 hoặc Asahi Linux. Sử dụng một kernel có trang 4 KiB hoặc một đơn vị cung cấp khác.",
  "error.provider.ipv6Missing":
    "Đơn vị cung cấp này cần IPv6, nhưng IPv6 bị tắt trên máy tính này. Bật IPv6, sau đó thử lại. Trên WSL, xóa ipv6.disable=1 từ .wslconfig và chạy wsl --shutdown.",
  "error.provider.windowsBlocked":
    "Các cài đặt bảo mật Windows, chẳng hạn như Smart App Control, đã ngăn đơn vị cung cấp này khởi động. Sử dụng một đơn vị cung cấp khác.",
  "error.provider.windowsBlockedUpdate":
    "Windows hoặc phần mềm bảo mật trên máy này, như Smart App Control hay chương trình diệt virus, đã chặn một tệp của phiên bản {provider} mới. BO&CO tiếp tục dùng phiên bản hiện tại.",
  "error.provider.opencodeDatabaseNewer":
    "OpenCode không thể mở cơ sở dữ liệu của nó vì phiên bản OpenCode mới đã thay đổi nó. Cập nhật OpenCode lên phiên bản 2 hoặc sau đó, rồi thử lại.",
  "error.provider.grokDefaultModelNotAllowed":
    "Grok không bắt đầu vì cài đặt allowed_models trong cấu hình của nó không bao gồm mô hình mặc định của nó. Thêm mô hình mặc định vào allowed_models, hoặc loại bỏ allowed_models, rồi thử lại.",
  "error.provider.opencodeNoAnswer":
    "Mô hình OpenCode đã kết thúc lượt không trả lời. Thử lại, hoặc chọn mô hình khác.",
  "error.provider.opencodeLocalServiceBlocked":
    "OpenCode không thể kết nối với dịch vụ cục bộ của nó trên máy đang chạy. Tường lửa, ứng dụng bảo mật, proxy hoặc VPN có thể chặn kết nối. Hãy cho phép OpenCode trong ứng dụng đó rồi thử lại.",
  "error.provider.opencodeReasoningWithoutAnswer":
    "Mô hình OpenCode đã kết thúc lượt sau khi suy luận, nhưng không trả lời. Thử lại, hoặc chọn mô hình khác.",
  "error.provider.opencodeToolCallsAsText":
    "Mô hình OpenCode đã viết hành động của nó dưới dạng văn bản và không thực hiện chúng. Thử lại, hoặc chọn mô hình khác.",
  "error.provider.acpNoAnswer":
    "{provider} đã kết thúc lượt không trả lời. Gửi tin nhắn lại, hoặc bắt đầu cuộc trò chuyện mới.",
  "error.provider.teammateResultsNoAnswer":
    "{provider} đã nhận được kết quả từ các đồng đội của nó, rồi kết thúc lượt không trả lời. Yêu cầu tác nhân tiếp tục.",
  "error.provider.noAnswerAfterSteps":
    "{provider} đã thực hiện một số bước, rồi kết thúc lượt không trả lời. Hỏi tác nhân đã làm gì trước khi bạn gửi lại yêu cầu giống như vậy.",
  "error.provider.stepsWithoutAnswer":
    "{provider} đã thực hiện một số bước nhưng không trả lời. Hỏi tác nhân đã làm gì trước khi bạn thử lại.",
  "error.provider.acpRefusedNoReason": "{provider} dừng lại mà không có trả lời. Gửi tin nhắn lại.",
  "error.provider.channelNoAnswer":
    "{provider} đã kết thúc lượt không trả lời. Trong kênh, nhấp Continue để chạy nhiệm vụ lại, hoặc Reassign để giao cho thành viên khác.",
  "error.provider.acpProcessStopped": "{provider} dừng lại trước khi trả lời. Gửi tin nhắn lại.",
  "error.provider.lowMemoryStopped":
    "{provider} dừng lại khi máy chủ này thiếu bộ nhớ. Hãy giảm số lượng tác nhân hoạt động cùng lúc, sau đó gửi lại tin nhắn.",
  "error.provider.lowMemoryStoppedHosted":
    "{provider} dừng lại khi máy chủ này thiếu bộ nhớ. Hãy giảm số lượng tác nhân hoạt động cùng lúc, sau đó gửi lại tin nhắn. Kế hoạch lớn hơn sẽ cung cấp cho máy chủ nhiều bộ nhớ hơn.",
  "error.provider.chatgptPageFailed": "BO&CO không thể mở trang đăng nhập ChatGPT.",
  "error.provider.noneReady": "Không có nhà cung cấp tác nhân nào sẵn sàng.",
  "error.provider.claudeTurnActive": "Chờ lượt chuyển tiếp Claude đang hoạt động trước khi làm mới ngữ cảnh của nó.",
  "error.provider.codexLoginRequired":
    "Codex yêu cầu đăng nhập bằng tài khoản ChatGPT có gói đăng ký. Chạy `codex login`.",
  "error.provider.cliUpdateFailed": "BO&CO không thể cập nhật CLI {provider}. {reason}",
  "error.provider.tryAgain": "Thử lại.",
  "error.provider.noAgentProcess": "{provider} không có quy trình đang chạy cho tác nhân này.",
  "error.provider.stoppedBeforeAgentProcess": "{provider} dừng lại trước khi quy trình của tác nhân bắt đầu.",
  "error.provider.archiveUnreadable": "Tài liệu thực thi không thể đọc hoặc sử dụng định dạng không hỗ trợ.",
  "error.provider.antigravityMissing": "Gemini chưa được tải xuống. Tải nó vào BO&CO để tiếp tục.",
  "error.provider.antigravityNotStarted": "Đã tìm thấy máy chủ Gemini, nhưng không thể đọc phiên bản của nó.",
  "error.provider.antigravityOverrideInvalid":
    "Máy chủ Gemini trong OPENBOT_ANTIGRAVITY_PATH bị thiếu hoặc không thể thực thi. Vui lòng sửa đường dẫn hoặc xóa biến này, sau đó khởi động lại BO&CO.",
  "error.provider.antigravityVersionUnreadable": "Không thể đọc phiên bản máy chủ Gemini.",
  "error.provider.antigravitySignIn": "Đăng nhập bằng Google để sử dụng Gemini.",
  "error.provider.antigravityModelAtCapacity":
    "Google không có dung lượng miễn phí cho mô hình Gemini này hiện tại. Quota của bạn không phải nguyên nhân. Hãy thử lại sau vài phút hoặc chọn mô hình khác.\n{detail}",
  "error.provider.antigravityRateLimited":
    "Gemini từ chối yêu cầu vì giới hạn tốc độ hoặc quota của kế hoạch đã đạt đến. Hãy chờ vài phút hoặc chọn mô hình khác, sau đó thử lại.\n{detail}",
  "error.provider.antigravityQuotaReached":
    "Google báo rằng giới hạn sử dụng Gemini đã được đạt. Giới hạn này có thể áp dụng cho một mô hình, do đó trang sử dụng của bạn có thể hiển thị thêm không gian trống. Vui lòng chọn một mô hình Gemini khác hoặc chờ để giới hạn được reset.\n{detail}",
  "error.provider.antigravityQuotaLocked":
    "Google đã tạm dừng một nhóm mô hình trên kế hoạch của bạn cho đến khi giới hạn được đặt lại. Một mô hình Gemini khác có thể có giới hạn tương tự. Hãy chờ cho đến khi giới hạn được đặt lại, hoặc chọn một mô hình từ nhà cung cấp khác.\n{detail}",
  "error.provider.antigravityModelUnavailable":
    "Gemini không thể sử dụng mô hình này hiện tại. Vui lòng chọn một mô hình khác và thử lại.\n{detail}",
  "error.provider.antigravityServiceFailure":
    "Dịch vụ Gemini của Google không hoàn thành yêu cầu. Hãy thử lại sau vài phút.\n{detail}",
  "error.provider.antigravitySignInRefused":
    "Google không chấp nhận đăng nhập Gemini cho yêu cầu này. Vui lòng gửi lại tin nhắn của bạn. Nếu lỗi tiếp tục, hãy kết nối lại Gemini trong Cài đặt.\n{detail}",
  "error.provider.antigravityToolFormatRefused":
    "Gemini không thể đọc định dạng đầu vào của một công cụ từ một trong các ứng dụng của bạn, do đó tác nhân này không trả lời. Trong Marketplace, phần Apps, hãy tắt một ứng dụng tại một lần và gửi lại tin nhắn của bạn, hoặc chọn một mô hình từ nhà cung cấp khác.",
  "error.provider.antigravityRequestRejected":
    "Gemini đã từ chối yêu cầu này. Vui lòng chọn mô hình khác và gửi lại tin nhắn của bạn. Nếu thất bại lần nữa, hãy bắt đầu một cuộc trò chuyện mới.\n{detail}",
  "error.provider.antigravityNetwork": "Gemini đã mất kết nối. Vui lòng gửi lại tin nhắn của bạn. ({cause})",
  "error.provider.antigravitySessionRejected":
    "Gemini đã từ chối yêu cầu này và không cung cấp nguyên nhân. BO&CO đã bắt đầu một phiên Gemini mới với lịch sử cuộc trò chuyện. Hãy thử lại. Nếu lỗi tiếp tục, vui lòng chọn mô hình khác.",
  "error.provider.antigravityHistoryUnreadable":
    "Gemini không thể đọc lịch sử đã lưu của cuộc trò chuyện này. BO&CO đã bắt đầu một phiên Gemini mới với lịch sử cuộc trò chuyện. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.acpTurnStuck":
    "{provider} không kết thúc lượt chơi trước đó, do đó không chấp nhận tin nhắn này. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử cuộc trò chuyện. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.antigravityLicenseRefused":
    "Google cho biết tài khoản của bạn không có giấy phép sử dụng mô hình này. Vui lòng chọn mô hình khác, sau đó gửi lại tin nhắn.\n{detail}",
  "error.provider.antigravityLocationUnsupported":
    "Google không cho phép Gemini hoạt động từ vị trí mạng của máy tính chạy tác nhân này. Sử dụng Gemini trên máy tính khác, hoặc chọn nhà cung cấp khác cho tác nhân này.\n{detail}",
  "error.provider.antigravityTurnStopped":
    "Gemini đã dừng hoạt động do lỗi. Vui lòng gửi lại tin nhắn của bạn. Nếu nó dừng lại lần nữa, hãy chọn mô hình hoặc nhà cung cấp khác.",
  "error.provider.antigravityConnectionLost":
    "Gemini đã mất kết nối với tác nhân của nó và dừng lại. Vui lòng gửi tin nhắn để tiếp tục.",
  "error.provider.grokServiceFailure":
    "Dịch vụ Grok đang bận hoặc có lỗi. Vui lòng thử lại sau vài phút, hoặc chọn mô hình khác.",
  "error.provider.grokConnectionFailed":
    "Grok không thể kết nối với dịch vụ của nó. Kiểm tra kết nối internet, sau đó gửi tin nhắn lại.",
  "error.provider.grokRefused":
    "Mô hình Grok từ chối yêu cầu này. Thay đổi yêu cầu hoặc chọn mô hình khác cho tác nhân này, rồi thử lại.\n{detail}",
  "error.provider.antigravityRemoteWindowsSignIn":
    "Trên máy chủ Windows, Gemini mở trang Google trên chính máy chủ đó. Kết nối Gemini với máy tính host.",
  "error.provider.cursorArchivePath": "Tài liệu Cursor có chứa tập tin không mong muốn.",
  "error.provider.cursorChecksum": "Kiểm tra chữ ký hiệu chỉnh của Cursor không khớp.",
  "error.provider.cursorReleaseShape": "Phiên bản phát hành của Cursor có hình dạng không mong muốn.",
  "error.provider.cursorMissing": "Cursor chưa được tải xuống. Tải nó vào BO&CO để tiếp tục.",
  "error.provider.cursorNotStarted": "Đã tìm thấy tác nhân Cursor, nhưng phiên bản của nó không thể đọc được.",
  "error.provider.cursorVersionUnreadable": "Không thể đọc phiên bản tác nhân Cursor.",
  "error.provider.cursorSignIn": "Đăng nhập bằng Cursor hoặc đặt CURSOR_API_KEY để sử dụng Cursor.",
  "error.provider.cursorSignInUnusable":
    "Cursor không thể kết nối với máy chủ của nó sau khi đăng nhập. Kiểm tra kết nối internet của bạn, sau đó đăng nhập lại vào Cursor.",
  "error.provider.copilotAccountRefused":
    "GitHub không cho tài khoản này sử dụng Copilot CLI. Đăng nhập lại không giúp gì. Hãy yêu cầu quản trị viên tổ chức GitHub của bạn bật chính sách Copilot CLI, hoặc kiểm tra gói Copilot của bạn.",
  "error.provider.cursorNoModels":
    "Cursor không gửi danh sách các mô hình của nó. Chọn Kết nối để đăng nhập lại với Cursor. Nếu thông báo này vẫn còn, hãy kiểm tra xem gói Cursor của bạn có bao gồm các mô hình không.",
  "error.provider.geminiNoModels":
    "Gemini không gửi danh sách các mô: Chọn Kết nối để đăng nhập lại với Google. Nếu thông báo này vẫn còn, hãy kiểm tra xem tài khoản Google của bạn có thể sử dụng Gemini không.",
  "error.provider.geminiModelsVerifyAccount":
    "Google cần xác minh tài khoản Google này trước khi Gemini có thể sử dụng. Đăng nhập ứng dụng Google Antigravity bằng tài khoản này và hoàn tất các bước xác minh. Sau đó chọn Kết nối.",
  "error.provider.geminiModelsAccountRefused":
    "Google không cho phép tài khoản Google này dùng Gemini. Đăng nhập lại bằng tài khoản này không giải quyết được vấn đề. Chọn Kết nối và đăng nhập bằng tài khoản Google khác.",
  "error.provider.clineArchivePath": "Tệp lưu trữ Cline có đường dẫn không mong đợi.",
  "error.provider.clinePackageMismatch": "Bộ phần mềm Cline không khớp với danh mục chạy.",
  "error.provider.clineChecksum": "Kiểm tra chữ ký Cline runtime không khớp.",
  "error.provider.clineLicenseChecksum": "Kiểm tra chữ ký Cline license không khớp.",
  "error.provider.clineMissing": "Cline chưa được tải. Vui lòng tải Cline trong BO&CO để tiếp tục.",
  "error.provider.clineOutdated": "Cline CLI {version} quá cũ. BO&CO yêu cầu phiên bản 3.0.68 hoặc mới hơn.",
  "error.provider.clineNotStarted": "Cline không thể khởi động. Vui lòng chạy `cline --version` trong terminal.",
  "error.provider.clineVersionUnreadable": "Không thể đọc phiên bản Cline CLI.",
  "error.provider.clineSignIn": "Đăng nhập bằng Cline hoặc đặt CLINE_API_KEY để sử dụng C. Cline.",
  "error.provider.kimiArchivePath": "Tệp lưu trữ Kimi có đường dẫn không mong đợi.",
  "error.provider.kimiChecksum": "Kiểm tra chữ ký runtime Kimi không khớp.",
  "error.provider.kimiLicenseChecksum": "Kiểm tra chữ ký license Kimi không khớp.",
  "error.provider.kimiMissing": "Kimi chưa được tải xuống. Vui lòng tải xuống Kimi trong BO&CO để tiếp tục.",
  "error.provider.kimiOutdated": "Kimi CLI {version} quá cũ. BO&CO yêu cầu phiên bản 1.52.0 hoặc mới hơn.",
  "error.provider.kimiNotStarted": "Kimi không thể khởi động. Vui lòng chạy `kimi --version` trong terminal.",
  "error.provider.kimiVersionUnreadable": "Không thể đọc phiên bản Kimi CLI.",
  "error.provider.kimiSignIn": "Đăng nhập bằng Kimi Code để sử dụng Kimi.",
  "error.provider.devinSignIn": "Đăng nhập bằng Devin để sử dụng Devin.",
  "error.provider.copilotSignIn": "Đăng nhập bằng GitHub hoặc đặt COPILOT_GITHUB_TOKEN để sử dụng GitHub Copilot.",
  "error.provider.mistralSignIn": "Đăng nhập bằng Mistral hoặc đặt MISTRAL_API_KEY để sử. Mistral.",
  "error.provider.hermesMissing": "Hermes Agent chưa được cài đặt. Vui lòng cài đặt nó và thử lại.",
  "error.provider.hermesNotStarted":
    "Hermes Agent không thể khởi động. Vui lòng chạy `hermes --version` trong terminal.",
  "error.provider.hermesVersionUnreadable": "Không thể đọc phiên bản Hermes Agent.",
  "error.provider.hermesSignIn":
    "Đăng nhập bằng Nous Portal hoặc chạy `hermes setup` trong terminal để sử dụng Hermes.",
  "error.provider.hermesTurnFailed":
    "Hermes không thể hoàn thành lượt này. Nếu câu trả lời phía trên nêu lý do, hãy làm theo hướng dẫn đó. Nếu không, hãy gửi lại tin nhắn hoặc chọn mô hình khác cho tác nhân này.",
  "error.provider.hermesProviderFailed":
    "Herm: Không thể hoàn thành lượt này do nhà cung cấp mô hình của nó trả về lỗi. Hãy làm theo hướng dẫn trong thông báo của nhà cung cấp, hoặc chọn mô hình khác cho tác nhân này, sau đó gửi lại tin nhắn của bạn.\n{detail}",
  "error.provider.hermesRefused":
    "Hermes từ chối tin nhắn này trước khi bắt đầu. Gửi lại nó. Nếu Hermes từ chối mỗi tin nhắn, hãy khởi động lại BO&CO trên máy tính chạy tác nhân này.",
  "error.provider.hermesConnectionLost":
    "Hermes đã mất kết nối trong quá trình gửi tin nhắn này, do đó không biết liệu công việc có hoàn thành hay không. Vui lòng kiểm tra hành động của tác nhân trước khi gửi tin nhắn lại.",
  "error.provider.hermesModelSwitchFailed":
    "Hermes không thể chuyển sang mô hình đó. Kiểm tra tên mô hình và nhà cung cấp trong tin nhắn của bạn, hoặc chọn một mô hình cho tác nhân này trong thanh chọn mô hình.",
  "error.provider.copilotThinkingRejected":
    "GitHub Copilot không thể sử dụng mô hình này: mô hình không chấp nhận cài đặt suy nghĩ của nó. Vui lòng chọn một mô hình khác cho tác nhân này, sau đó gửi tin nhắn lại.",
  "error.provider.copilotAnswerIncomplete":
    "Mô hình đã dừng trước khi trả lời hoàn chỉnh. Vui lòng gửi lại tin nhắn của bạn hoặc chọn mô hình khác cho tác nhân này.",
  "error.provider.usageLimitReached": "Tài khoản đã đạt đến giới hạn sử dụng.",
  "error.provider.claudeContextFull":
    "Chats này trở nên quá dài cho Claude. BO&CO đã bắt đầu một phiên Claude Code mới với lịch sử chat. Hãy thử lại.",
  "error.provider.codexContextFull":
    "Chats này trở nên quá dài cho {provider}. Open. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử chat gần đây. Vui lòng gửi lại tin nhắn của bạn. Nếu tin nhắn này quay lại, hãy mở cài đặt của tác nhân và bắt đầu một cuộc trò chuyện mới.",
  "error.provider.codexContextRestarted":
    "Chats này trở nên quá dài cho {provider}. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử chat gần đây và gửi lại tin nhắn của bạn.",
  "error.provider.claudeApiKeyNoCredit":
    "Số tiền tín dụng của khóa API Anthropic quá thấp. Một kế hoạch Claude không thanh toán cho các yêu cầu với khóa API. Thêm tín dụng trong Console Anthropic, hoặc đăng nhập vào Claude trong Cài đặt và chọn tài khoản Claude trong menu mô hình của tác nhân.",
  "error.provider.claudeAccountNoCredit":
    "Số dư tín dụng tài khoản Claude của bạn quá thấp. Một số yêu cầu, như chế độ nhanh, cũng sử dụng tín dụng khi tài khoản Claude của bạn còn tín dụng sử dụng. Thêm tín dụng sử dụng vào tài khoản Claude của bạn hoặc chọn một mô hình khác trong menu mô hình của tác nhân.",
  "error.provider.claudeEnvTokenRefused":
    "Claude từ chối mã đăng nhập trong CLAUDE_CODE_OAUTH_TOKEN. Đăng nhập lại không thay thế mã này. Xóa hoặc thay biến trong môi trường hay cài đặt Claude Code trên máy chạy BO&CO, rồi khởi động lại BO&CO.",
  "error.provider.claudeEnvTokenRefusedSetting":
    "Claude từ chối mã đăng nhập trong CLAUDE_CODE_OAUTH_TOKEN, ở phần Environment của cài đặt Claude. Đăng nhập lại không thay thế mã này. Xóa hoặc thay biến tại đó, rồi gửi lại tin nhắn.",
  "error.provider.claudeExternalApiKeyRefused":
    "Claude Code sử dụng một khóa API Anthropic không hợp lệ thay thế cho kế hoạch Claude của bạn. Loại bỏ khóa này khỏi cài đặt Claude Code hoặc biến môi trường, sau đó khởi động lại BO&CO.",
  "error.provider.claudeCustomEndpointBilling":
    "Claude Code gửi yêu cầu đến {host} thay vì Anthropic: cài đặt Claude Code hoặc biến môi trường đã thiết lập địa chỉ API này. {host} từ chối yêu cầu do số dư tài khoản, không phải do kế hoạch Claude của bạn. Thêm tiền vào tài khoản {host} của bạn, hoặc chọn một mô hình khác trong menu mô hình của tác nhân.\n{detail}",
  "error.provider.claudeServiceBlocked":
    "Dịch vụ Claude đã từ chối yêu cầu này. Đây thường là vấn đề ngắn trong phần dịch vụ của Claude, không phải vấn đề với tài khoản của bạn. Gửi lại tin nhắn sau vài phút.",
  "error.provider.foreignReasoning":
    "{provider} không chấp nhận lý luận trước đây trong cuộc trò chuyện này, vì một tài khoản hoặc khóa API khác nhận được nó. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.blankHistoryText":
    "Mô hình không chấp nhận cuộc trò chuyện này, vì lịch sử đã lưu có tin nhắn trống. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.duplicateToolResult":
    "Mô hình từ chối cuộc trò chuyện vì lịch sử có hai kết quả cho cùng một lệnh gọi công cụ. BO&CO đã mở phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.codexHistoryItemMissing":
    "Codex không thể tiếp tục cuộc trò chuyện này, vì một mục trong lịch sử đã lưu bị thiếu. BO&CO đã bắt đầu một phiên Codex mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.codexHistoryStepIncomplete":
    "Codex không thể tiếp tục cuộc trò chuyện vì một bước trong lịch sử đã lưu chưa hoàn tất. Tin nhắn tiếp theo của bạn sẽ dùng phiên Codex mới cùng lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.codexRequestRefused":
    "{provider} từ chối yêu cầu cho cuộc trò chuyện này và không cung cấp nguyên nhân. Điều này có thể xảy ra trong một cuộc trò chuyện dài với nhiều hình ảnh. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.codexSafetyBlocked":
    "{provider} đã chặn tin nhắn này do quy tắc an toàn: {reason} Tác nhân hiện không thấy tin nhắn này, nên nó không dừng các tin nhắn tiếp theo của bạn. Gửi yêu cầu lại với từ ngữ khác.",
  "error.provider.codexSafetyBlockedKept":
    "{provider} đã chặn tin nhắn này do quy tắc an toàn: {reason} Nếu {provider} cũng chặn tin nhắn tiếp theo của bạn, hãy bắt đầu một cuộc trò chuyện mới.",
  "error.provider.codexChatStopped":
    "{provider} đã dừng cuộc trò chuyện này để phòng ngừa: {reason} Đổi cách diễn đạt hoặc mô hình có thể không giúp được. Hãy bắt đầu cuộc trò chuyện mới với cùng tác nhân để tiếp tục.",
  "error.provider.codexConversationStopped":
    "{provider} đã dừng cuộc trò chuyện này để phòng ngừa: {reason} Đổi cách diễn đạt hoặc mô hình có thể không giúp được. Hãy dùng luồng phụ mới hoặc bắt đầu cuộc trò chuyện mới trong cài đặt kênh.",
  "error.provider.codexLinkedChatStopped":
    "{provider} đã dừng cuộc trò chuyện được liên kết này để phòng ngừa: {reason} Đổi cách diễn đạt hoặc mô hình có thể không giúp được. Hãy chọn nhà cung cấp khác cho tác nhân để tiếp tục tại đây.",
  "error.provider.claudeSafetyBlocked":
    "{provider} đã chặn tin nhắn này do quy tắc an toàn. Tác nhân hiện không thấy tin nhắn này, nên nó không dừng các tin nhắn tiếp theo của bạn. Gửi yêu cầu lại với từ ngữ khác.",
  "error.provider.claudeSafetyBlockedKept":
    "{provider} đã chặn tin nhắn này do quy tắc an toàn. Nếu {provider} cũng chặn tin nhắn tiếp theo của bạn, hãy bắt đầu một cuộc trò chuyện mới.",
  "error.provider.codexAudioRefused":
    "Mô hình này không thể nghe âm thanh, do đó không chấp nhận âm thanh trong cuộc trò chuyện này. BO&CO đã bắt đầu một phiên Codex mới với lịch sử trò chuyện. Để tiếp tục, hãy gửi yêu cầu của bạn lại và yêu cầu tác nhân làm việc mà không có âm thanh. Để kiểm tra âm thanh, hãy chọn một mô hình có thể nghe âm thanh trong menu mô hình của tác nhân.",
  "error.provider.codexAudioUnreadable":
    "Mô hình không thể đọc âm thanh trong cuộc trò chuyện này. BO&CO đã bắt đầu một phiên Codex mới với lịch sử trò chuyện. Hãy thử lại. Nếu bạn đã gửi một tập tin âm thanh, hãy gửi một tập tin khác.",
  "error.provider.codexAccountSettingsUnreadable":
    "Codex không thể tải cài đặt tài khoản ChatGPT của bạn, do đó tác nhân đã dừng lại. Hãy thử lại. Nếu nó dừng lại lại, hãy chọn 'Reconnect for ChatGPT' trong Cài đặt Server → Các nhà cung cấp.",
  "error.provider.imageTooSmall":
    "Mô hình không chấp nhận hình ảnh trong cuộc trò chuyện này vì hình ảnh quá nhỏ. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.imageTooLarge":
    "Mô hình không chấp nhận hình ảnh trong cuộc trò chuyện này vì hình ảnh quá lớn. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.imageCountLimit":
    "Mô hình không chấp nhận cuộc trò chuyện này vì cuộc trò chuyện có quá nhiều hình ảnh. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.imageCountLimitRepeated":
    "Mô hình không chấp nhận cuộc trò chuyện này lần nữa: nó có quá nhiều hình ảnh. Một nhiệm vụ mở nhiều hình ảnh hơn mà mô hình này chấp nhận được, do đó phiên mới không giúp đỡ. Hãy chọn 'Mới' và yêu cầu tác nhân mở ít hình ảnh hơn trong mỗi bước, hoặc chọn một mô hình chấp nhận nhiều hình ảnh hơn.",
  "error.provider.imageUnreadable":
    "Mô hình không thể đọc hình ảnh trong cuộc trò chuyện này. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại. Nếu bạn đã gửi một hình ảnh, hãy gửi một hình ảnh khác.",
  "error.provider.mediaUnreadable":
    "Mô hình không đọc được một tệp trong chat này. BO&CO đã mở phiên {provider} mới với lịch sử chat. Hãy thử lại. Nếu bạn gửi ảnh hoặc tệp, hãy gửi tệp khác. Nếu lỗi tiếp diễn, hãy chọn mô hình khác.",
  "error.provider.requestTooLarge":
    "Cuộc trò chuyện này trở nên quá lớn để gửi cho mô hình. Hình ảnh trong cuộc trò chuyện thường gây ra điều này. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử trò chuyện. Hãy thử lại.",
  "error.provider.opencodeSessionRejected":
    "OpenCode từ chối yêu cầu và không cung cấp nguyên nhân. Điều này có thể xảy ra trong một cuộc trò chuyện dài hoặc sau khi thay đổi mô hình. BO&CO đã bắt đầu một phiên OpenCode mới với lịch sử trò chuyện. Hãy thử lại. Nếu lỗi tiếp tục, hãy chọn mô hình khác hoặc mức độ thấp hơn.",
  "error.provider.opencodeInputRefused":
    "Mô hình từ chối nội dung cuộc trò chuyện này và không cung cấp nguyên nhân. Một tập tin trong cuộc trò chuyện, như PDF hoặc hình ảnh, có thể gây ra điều này. BO&CO đã bắt đầu một phiên OpenCode mới với lịch sử trò chuyện. Gửi lại tin nhắn của bạn mà không có tập tin, hoặc chọn một mô hình khác.",
  "error.provider.opencodeImageRequestCancelled":
    "Nhà cung cấp model đã hủy yêu cầu có ảnh mà không nêu lý do. BO&CO tiếp tục chat này mà không có ảnh đó. Hãy gửi lại tin nhắn không kèm ảnh hoặc chọn model có thể đọc ảnh.",
  "error.provider.opencodeCompactionFailed":
    "Mô hình không thể tóm tắt cuộc trò chuyện dài này để tạo không gian trong cửa sổ ngữ cảnh của nó. BO&CO đã bắt đầu một phiên OpenCode mới với lịch sử trò chuyện. Hãy thử lại. Nếu lỗi tiếp tục, hãy chọn một mô hình mạnh hơn.",
  "error.provider.museMcpStartupFault":
    "Muse không thể khởi động máy chủ MCP và đã chặn MCP trong phiên này. BO&CO đã bắt đầu một phiên Muse mới với lịch sử hội thoại. Hãy thử lại. Nếu lỗi tiếp tục, hãy tắt Computer Use hoặc máy chủ MCP thất bại cho tác nhân này.",
  "error.provider.claudeSessionMissing":
    "Claude Code không thể tìm thấy phiên hội thoại đã lưu của cuộc trò chuyện này. BO&CO đã bắt đầu một phiên Claude Code mới với lịch sử hội thoại. Hãy thử lại.",
  "error.provider.claudeMcpHistoryRefused":
    "Mô hình không thể đọc một yêu cầu công cụ trước đây trong cuộc trò chuyện này. BO&CO đã bắt đầu một phiên Claude Code mới với lịch sử hội thoại. Hãy thử lại. Nếu lỗi tiếp tục, vui lòng chọn mô hình khác.",
  "error.provider.opencodeSessionMissing":
    "OpenCode không thể tìm thấy phiên hội thoại đã lưu của cuộc trò chuyện này. BO&CO đã bắt đầu một phiên OpenCode mới với lịch sử hội thoại. Hãy thử lại.",
  "error.provider.sessionTurnLimit":
    "Dịch vụ mô hình cho phép chỉ một số lượt trao đổi trong một phiên, và cuộc trò chuyện này đã đạt đến giới hạn. BO&CO đã bắt đầu một phiên {provider} mới với lịch sử hội thoại. Hãy thử lại.",
  "error.provider.grokSignIn": "Chạy `grok login` hoặc đặt XAI_API_KEY để sử dụng Grok.",
  "error.provider.acpSignInNoStart":
    "Cung cấp không bắt đầu, do đó việc đăng nhập không thể bắt đầu. Hãy thử lại hoặc khởi động lại BO&CO.",
  "error.provider.acpSignInTimedOut": "Quá trình đăng nhập đã hết hạn thời gian.",
  "error.provider.acpSignInStopped": "Quá trình đăng nhập đã dừng trước khi hoàn thành.",
  "error.provider.geminiNoBrowserUseCode":
    "Máy tính này không có trình duyệt để đăng nhập Google. Vui lòng chọn 'Đăng nhập bằng mã', mở liên kết trên bất kỳ thiết bị nào, sau đó dán mã.",
  "error.provider.geminiOtherDeviceUseCode":
    "Gemini chỉ có thể hiển thị trang đăng nhập của nó trên máy tính chạy nó. Vui lòng chọn 'Đăng nhập bằng mã', mở liên kết trên bất kỳ thiết bị nào, sau đó dán mã.",
  "error.provider.geminiOtherDeviceAccount":
    "Gemini chỉ có thể hiển thị trang đăng nhập của nó trên máy tính chạy nó. Vui lòng chọn 'Thêm tài khoản bằng mã', mở liên kết trên bất kỳ thiết bị nào, sau đó dán mã.",
  "error.provider.geminiBrowserUnavailable":
    "Gemini không thể mở trang đăng nhập. Hãy cài đặt trình duyệt và xdg-utils, sau đó kết nối từ một phiên desktop trên máy chủ này. Máy chủ không có desktop không thể hoàn thành đăng nhập này.",
  "error.provider.geminiBrowserOpenFailed":
    "Gemini không thể mở trang đăng nhập trong trình duyệt của bạn. Kiểm tra trình duyệt mặc định của bạn, sau đó kết nối lại.",
  "error.provider.acpSignInFailed": "Quá trình đăng nhập không hoàn thành.",
  "error.provider.acpSignInFailedReason": "Tác nhân đăng nhập không hoàn thành: {reason}",
  "error.provider.acpSignInNetwork":
    "Tác nhân đăng nhập không thể kết nối đến máy chủ cung cấp. Kiểm tra kết nối mạng và cài đặt DNS của máy tính chạy BO&CO, sau đó thử lại.",
  "error.provider.acpSignOutFailed": "Tác nhân đăng xuất không hoàn thành.",
  "error.provider.acpSignOutFailedReason": "Tác nhân đăng xuất không hoàn thành: {reason}",
  "error.provider.acpSignInMethodMissing":
    "Đăng nhập này không được cung cấp bởi nhà cung cấp trên máy tính này. Cập nhật nhà cung cấp và thử lại.",
  "error.provider.httpsSignInLinkOnly": "Chỉ có liên kết đăng nhập HTTPS mới có thể mở trong trình duyệt.",
  "error.provider.geminiKeyRefused":
    "Gemini từ chối khóa API đã lưu. Thay thế hoặc xóa khóa trong Cài đặt, sau đó kết nối lại.",
  "error.provider.geminiKeyRateLimited":
    "Gemini từ chối yêu cầu vì khóa API Gemini đã lưu của bạn đạt giới hạn tốc độ hoặc ngân sách. Khóa này được sử dụng thay thế cho kế hoạch Google của bạn. Hãy chờ vài phút hoặc chọn mô hình khác, sau đó thử lại. Để sử dụng kế hoạch Google của bạn, xóa khóa trong Cài đặt.\n{detail}",
  "error.provider.geminiKeyQuotaZero":
    "Khóa API Gemini đã lưu của bạn không có ngân sách cho mô hình này. Khóa này được sử dụng thay thế cho kế hoạch Google của bạn. Chọn mô hình khác hoặc xóa khóa trong Cài: Cài đặt để sử dụng kế hoạch Google của bạn.\n{detail}",
  "error.provider.geminiAccountSettingsUnreadable":
    "Gemini không thể mở tệp cài đặt của tài khoản này, do đó không thể đăng nhập. Vui lòng xóa tài khoản này và thêm lại.",
  "error.provider.geminiSettingsUnreadable":
    "Gemini không thể mở tệp cài đặt của nó trên máy tính này, do đó không thể đăng nhập. Đóng các ứng dụng khác đang sử dụng Gemini, sau đó thoát và mở lại BO&CO.",
  "error.provider.geminiVerificationRequired":
    "Google phải xác thực tài khoản của bạn trước khi Gemini có thể trả lời. Xác thực tài khoản Google của bạn trong trình duyệt, sau đó gửi lại tin nhắn.",
  "error.provider.geminiSignInVerifyAccount":
    "Google cần xác minh tài khoản này trước khi Gemini có thể sử dụng. Trong thẻ Antigravity đầu tiên của trình duyệt, chọn Verify và hoàn tất các bước của Google. Sau đó thử lại.",
  "error.provider.geminiSignInAccountRefused":
    "Google không cho phép tài khoản này dùng Gemini. Thẻ Antigravity đầu tiên của trình duyệt nêu nguyên nhân. Hãy giải quyết vấn đề tại trang đó hoặc dùng tài khoản Google khác, rồi thử lại.",
  "error.provider.geminiSignInCheckUnreachable":
    "Gemini không thể kết nối Google để kiểm tra phiên đăng nhập. Kiểm tra kết nối mạng của máy tính chạy BO&CO và VPN hoặc proxy nếu có. Sau đó thử lại.",
  "error.provider.geminiSignInGoogleUnreachable":
    "Google đã chấp nhận đăng nhập nhưng Gemini không thể kết nối lại với Google. Hãy kiểm tra mạng và proxy trên máy chạy BO&CO, rồi thử lại.",
  "error.provider.geminiSignInSetupFailed":
    "Google đã chấp nhận đăng nhập nhưng không thể thiết lập Gemini cho tài khoản này. Hãy thử lại sau.",
  "error.provider.keyProviderRefused":
    "{provider} từ chối khóa API đã lưu. Thay thế hoặc xóa khóa trong Cài đặt, sau đó thử lại.",
  "error.provider.keyProviderNoBalance":
    "Tài khoản {provider} của khóa API đã lưu không có đủ số dư. Thêm tiền vào tài khoản, sau đó thử lại.",
  "error.provider.keyProviderLowCredit":
    "Tài khoản {provider} của khóa API đã lưu không đủ số dư để trả lời mô hình này. Thêm tiền vào tài khoản hoặc chọn mô hình khác, sau đó thử lại.",
  "error.provider.modelServiceRefused":
    "Dịch vụ mô hình từ chối yêu cầu. Chọn mô hình khác hoặc kiểm tra quyền truy cập vào mô hình này tại dịch vụ.",
  "error.provider.modelServiceRefusedReason":
    "Dịch vụ mô hình từ chối yêu cầu: {reason}. Chọn mô hình khác hoặc kiểm tra quyền truy cập vào mô hình này tại dịch vụ.",
  "error.provider.openrouterGuardrailBlocked":
    "Cơ chế chống prompt injection của OpenRouter đã chặn yêu cầu này. Khóa của bạn vẫn hoạt động. Trên openrouter.ai, đặt Prompt injection detection thành Flag hoặc Off. Cuộc trò chuyện hoặc luồng này vẫn giữ nội dung bị chặn. Nếu không thể đổi thiết lập, hãy tiếp tục trong cuộc trò chuyện hoặc luồng mới.",
  "error.provider.openrouterGuardrailBlockedPatterns":
    "Cơ chế chống prompt injection của OpenRouter đã chặn yêu cầu này. Khóa của bạn vẫn hoạt động. Trên openrouter.ai, đặt Prompt injection detection thành Flag hoặc Off. Cuộc trò chuyện hoặc luồng này vẫn giữ nội dung bị chặn. Nếu không thể đổi thiết lập, hãy tiếp tục trong cuộc trò chuyện hoặc luồng mới.\nMẫu: {patterns}",
  "error.provider.messageTooLarge": "BO&CO đã dừng {provider} vì đã gửi tin nhắn lớn hơn {limit} MB.",
  "error.provider.customAgentIdInvalid":
    "ID của tác nhân phải là chữ cái thường, chữ số hoặc `-`, và không thể là ID của cung cấp mặc định.",
  "error.provider.customAgentEnvInvalid":
    "Tên biến phải là chữ cái, chữ số hoặc `_`, và không bắt đầu bằng chữ số. Sử dụng mỗi tên một lần, tối đa 16 tên.",
  "error.provider.customAgentUsagePromptInvalid": "Lệnh sử dụng phải là một dòng có tối đa 256 ký tự.",
  "error.provider.customAgentCommandInvalid":
    "Lệnh phải là đường dẫn đầy đủ, đường dẫn bắt đầu bằng ~/, hoặc tên lệnh không có khoảng trắng.",
  "error.provider.customAgentArgsInvalid": "Tham số không được chứa ký tự xuống dòng. Sử dụng tối đa 32 tham số.",
  "error.provider.customAgentWindowsScript":
    "Lệnh .cmd hoặc .bat chỉ có thể chứa chữ cái, chữ số và - _ . , : = @ + / \\ trong tham số.",
  "error.provider.customAgentNotFound": "BO&CO không tìm thấy {command}. Vui lòng nhập đường dẫn đầy đủ của lệnh.",
  "error.provider.customAgentProgramMissing":
    "BO&CO không tìm thấy chương trình của {agent}. Trong Cài đặt máy chủ → Nhà cung cấp, hãy cài lại từ danh mục ACP hoặc đổi lệnh trong Tác nhân tùy chỉnh.",
  "error.provider.customAgentCheckTimedOut": "Tác nhân không trả lời trong 2.0 giây.",
  "error.provider.customAgentCheckStopped": "Tác nhân dừng trước khi trả lời.",
  "error.provider.customAgentProtocolVersion": "Tác nhân sử dụng phiên bản ACP {version}. BO&CO sử dụng phiên bản 1.",
  "error.provider.customAgentCheckFailed": "Tác nhân không trả lời như một tác nhân ACP.",
  "error.provider.customAgentRemoveBusy":
    "Đợi cho lượt hoạt động và hàng đợi kết thúc trước khi bạn xóa tác nhân tùy chỉnh này.",
  "error.provider.customAgentNone": "Không có tác nhân tùy chỉnh được lưu.",
  "error.provider.customAgentsUnavailable":
    "Server này không thể thay đổi tác nhân tùy chỉnh của nó. Cập nhật BO&CO trên nó.",
  "error.provider.customAgentMissing": "Tác nhân tùy chỉnh này không được lưu bây giờ. Chọn mô hình khác.",
  "error.provider.customAgentSignIn": "Dùng lệnh của tác nhân để đăng nhập, sau đó thử lại.",
  "error.provider.customAgentsReadOnly":
    "Các tác nhân tùy chỉnh đã được lưu được viết bởi phiên bản mới hơn của BO&CO, hoặc tệp không thể đọc được. Cập nhật BO&CO để thay đổi chúng.",
  "error.provider.customAgentNoSecureStorage":
    "Máy tính này không có bộ nhớ an toàn, do đó các giá trị môi trường không thể được lưu. Loại bỏ chúng và thử lại.",
  "error.provider.customAgentNotSaved": "Tác nhân này không được lưu. Vui lòng làm mới danh sách và thử lại.",
  "error.provider.customAgentWorkspaceOnly":
    "{reason}. Chỉ không gian làm việc này chặn nó. Hãy thử quyền truy cập đầy đủ.",
  "error.provider.customAgentModelsNotListed": "{agent} không liệt kê các mô hình của nó. {reason}",
  "error.provider.customAgentTooMany": "Bạn có thể lưu tối đa {count} tác nhân tùy chỉnh.",
  "error.provider.customAgentEnvValueMissing": "Nhập giá trị cho {name}.",
  "error.provider.off": "{provider} bị tắt trong BO&CO. Vui lòng bật nó trước trong cài đặt nhà cung cấp.",
  "error.provider.inUse": "Tác nhân sử dụng {provider}. Vui lòng thay đổi mô hình trước khi tắt cung cấp này.",
  "error.provider.useBusy": "Đợi cho quá trình kiểm tra hoặc đăng nhập cung cấp kết thúc, sau đó thử lại.",
  "error.provider.useSettingsReadOnly":
    "Các thiết lập cung cấp đã lưu không thể được đọc. Vui lòng cập nhật BO&CO trước khi thay đổi chúng.",
  "error.provider.useChangeFailed": "BO&CO không thể thay đổi cài đặt nhà cung cấp.",
  "error.provider.accountsUnsupported": "{provider} chỉ có thể quản lý một tài khoản duy nhất.",
  "error.provider.accountPoolUnsupported":
    "{provider} không thể chia sẻ tác nhân giữa các tài khoản. Vui lòng chọn tài khoản cho mỗi tác nhân.",
  "error.provider.accountNeedsConnection": "Kết nối {provider} trước khi thêm tài khoản khác.",
  "error.provider.usageResetUnsupported": "{provider} không thể đặt lại giới hạn sử dụng.",
  "error.provider.signOutUnsupported": "BO&CO không thể ngắt kết nối {provider} đăng nhập.",
  "error.provider.usageResetNotConnected":
    "Vui lòng đăng nhập lại vào tài khoản {provider} trước khi đặt lại sử dụng của nó.",
  "error.provider.accountLimit": "{provider} có thể lưu trữ tối đa {limit} tài khoản.",
  "error.provider.accountNotFound":
    "Tài khoản {provider} này không nằm trên máy tính này. Vui lòng cập nhật và thử lại.",
  "error.provider.accountAlreadyAdded": "Tài khoản {provider} đã được kết nối.",
  "error.provider.accountAlreadyAddedFromBrowser":
    "Đã đăng nhập Google với tài khoản {provider} đã được kết nối. Google sử dụng tài khoản đã đăng nhập vào trình duyệt web của bạn. Để thêm tài khoản khác, hãy chọn 'Thêm tài khoản với mã', sau đó chọn tài khoản trên trang Google.",
  "error.provider.accountDefault": "Tài khoản {provider} đầu tiên không thể xóa.",
  "error.provider.accountUsesKey":
    "Tài khoản {provider} này sử dụng chìa khóa API đã lưu và không có đăng nhập. Vui lòng thay đổi chìa khóa trong Cài đặt Máy chủ → Cung cấp viên.",
  "error.provider.accountNeedsKey":
    "Tài khoản {provider} sau khi sử dụng lần đầu tiên sẽ sử dụng chìa khóa API. Cập nhật BO&CO trên thiết bị này, sau đó thử lại.",
  "error.provider.accountKeyRefused": "{provider} không chấp nhận chìa khóa API này. Kiểm tra chìa khóa và thử lại.",
  "error.provider.accountKeyUnreachable":
    "BO&CO không thể kết nối {provider} để kiểm tra chìa khóa API. Kiểm tra kết nối internet và thử lại.",
  "error.provider.accountKeySignedOut":
    "Tài khoản {provider} không còn chấp nhận chìa khóa API của tài khoản này. Hãy cấp cho tài khoản một chìa khóa mới.",
  "error.provider.accountInUse": "Một tác nhân trên tài khoản này đang hoạt động. Thử lại khi tác nhân dừng lại.",
  "error.provider.accountsReadOnly":
    "Các tài khoản cung cấp đã lưu không thể đọc được. Cập nhật BO&CO trước khi thay đổi chúng.",
  "error.provider.accountSignedOut": "Tài khoản {provider} này đã đăng xuất. Vui lòng đăng nhập lại.",
  "error.provider.sessionSettingUnavailable": "Cài đặt này không khả dụng trong phiên cung cấp hiện tại.",
  "error.provider.sessionSettingInvalid": "Giá trị này không khả dụng cho cài đặt này.",
  "error.provider.sessionSettingsBusy": "Đợi cho lượt hiện tại kết thúc trước khi thay đổi cài đặt phiên.",
  "error.provider.sessionSettingsTimedOut": "Phiên làm việc của tác nhân không trả lời kịp thời. Thử lại.",
  "error.provider.piOutdated":
    "Pi {version} quá cũ. Hãy cài đặt Pi 1.1.0 hoặc phiên bản mới hơn để hỗ trợ RPC và MCP bản địa.",
  "error.provider.nativeMissing": "CLI {provider} chưa được cài đặt. Vui lòng tải xuống nó trong Cài đặt.",
  "error.provider.nativeNotStarted":
    "BO&CO đã phát hiện {provider} mà bạn đã cài đặt, nhưng nó không bắt đầu. Cập nhật hoặc cài lại {provider} của bạn, sau đó thử lại.",
  "error.provider.nativeManagedNotStarted":
    "{provider} không bắt đầu trên máy tính chạy máy chủ này. Khởi động lại BO&CO trên máy tính đó. Nếu nó vẫn không bắt đầu, hãy chọn Trợ giúp > Báo lỗi.",
  "error.provider.nativeVersionUnreadable": "Không thể đọc phiên bản CLI {provider}.",
  "error.provider.piSessionBusy": "Đợi cho lượt Pi hiện tại kết thúc.",
  "error.provider.acpSessionBusy": "{provider} vẫn hoàn thành một lượt dừng. Hãy thử lại sau một chút.",
  "error.provider.acpSettingsConflict":
    "{provider} đã thay đổi cuộc trò chuyện này khi BO&CO áp dụng cài đặt của nó. Hãy thử lại.",
  "error.provider.acpSessionStale":
    "{provider} không thể tải phiên bản mới nhất của cuộc trò chuyện này. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.acpModelNotOffered":
    "{provider} không cung cấp {model} hiện tại. Vui lòng chọn mô hình khác cho tác nhân này và thử lại.",
  "error.provider.piStopped": "Pi không đang chạy. Kết nối Pi và thử lại.",
  "error.provider.piStartTimeout":
    "{provider} đã mất quá nhiều thời gian để khởi động. Vui lòng khởi động lại {provider} để thử lại.",
  "error.provider.piSessionMissing": "Tệp phiên Pi không tồn tại trên máy tính này.",
  "error.provider.piResumeCancelled": "Pi đã hủy phiên khôi phục. Hãy thử lại.",
  "error.provider.piSessionIdentity": "Pi trả về phiên khác. Phiên đã lưu không được thay thế.",
  "error.provider.piExtensionFailed":
    "Pi dừng lại vì không thể tải mở rộng. Loại hoặc cập nhật mở rộng này, sau đó thử lại. {detail}",
  "error.provider.piWorkspaceOnlyBlocked":
    "Pi dừng vì chế độ Chỉ workspace chặn tệp mà Pi cần dùng. Bạn có thể thử Toàn quyền.",
  "error.provider.piThreadStopped": "Pi dừng bất ngờ trước khi hoàn thành lượt này. Gửi tin nhắn để tiếp tục.",
  "error.provider.piModelInvalid": "Chọn một mô hình Pi bao gồm nhà cung cấp của nó.",
  "error.provider.piToolInvalid": "Công cụ trả về kết quả không hợp lệ.",
  "error.provider.piSignIn": "Sử dụng /login trong Pi trên máy tính chủ. Đóng Pi khi đăng nhập hoàn tất.",
  "error.provider.museBusy": "Phiên Muse đang bận.",
  "error.provider.museStopped": "Klient Muse không đang chạy.",
  "error.provider.museUnexpectedProvider": "Muse trả về nhà cung cấp mô hình không mong đợi.",
  "error.provider.museNoActiveTurn": "Muse không có lượt hoạt động để điều hướng.",
  "error.provider.museInvalidProtocol": "Muse đã trả về phản hồi giao thức không hợp lệ.",
  "error.provider.museNotStarted": "Muse không bắt đầu.",
  "error.provider.museNativeWindows": "Muse yêu cầu một tập lệnh thực thi bản địa trên Windows.",
  "error.provider.museStartTimeout": "Thời gian khởi tạo Muse đã hết hạn.",
  "error.provider.museStartStopped": "Muse dừng hoạt động trong quá trình khởi tạo.",
  "error.provider.museProtocolVersion": "Phiên bản giao thức Muse không được hỗ trợ.",
  "error.provider.museHistoryRequired": "Muse phải lưu lịch sử phiên làm việc.",
  "error.provider.museRequestUnsupported": "Yêu cầu máy chủ Muse không được hỗ trợ.",
  "error.provider.museConnectionFailed":
    "Kết nối Muse thất bại. Vui lòng tiếp tục cuộc trò chuyện để khôi phục lịch sử đã lưu.",
  "error.provider.museChatStopped": "Muse dừng hoạt động trong lúc trả lời này. Vui lòng gửi lại tin nhắn của bạn.",
  "error.provider.museUnknownSession": "Phiên làm việc Muse không được xác định.",
  "error.provider.museInvalidToolResult": "Kết quả công cụ BO&CO không hợp lệ.",
  "error.provider.museMcpRequired": "Muse phải hỗ trợ các máy chủ MCP phiên bản.",
  "error.provider.museSessionMismatch": "Muse trả về phiên bản session khác.",
  "error.provider.museCompactRejected": "Muse không chấp nhận việc compaction.",
  "error.provider.museTurnMismatch": "Muse trả về lượt khác.",
  "error.provider.museHistoryMismatch": "Muse lịch sử đã vượt qua các phiên bản.",
  "error.provider.museRecoveryFailed": "Muse không thể phục hồi các sự kiện bị thiếu.",
  "error.provider.museHistoryStalled": "Muse con trỏ lịch sử không tiến lên.",
  "error.provider.museApprovalUnavailable": "Muse không đề xuất phản hồi này.",
  "error.provider.museHistoryOwner": "Muse lịch sử thuộc về phiên bản khác.",
  "error.provider.museHistoryMissing": "Muse không trả về lịch sử session.",
  "error.provider.museEmptyInput": "Muse cần văn bản hoặc hình ảnh.",
  "error.provider.museMethodUnsupported": "Muse không hỗ trợ {method}.",
  "error.provider.museTurnFailed": "Muse turn failed.",
  "error.provider.museModelUnavailable":
    "Muse cannot use this model. Muse may not be available in the country where this agent runs, or this account has no access to the model. Choose another model, then try again.\n{detail}",
  "error.provider.museSavedKeyFailed":
    "Muse could not complete this request. Muse uses your saved Meta API key, not your sign-in. Replace the key, or remove it in Settings to use your sign:in.\n{detail}",
  "error.provider.museProfileUnsupported":
    "Muse không thể tạo profile khi không có quyền truy cập vào các công cụ bên ngoài. Vui lòng sử dụng một nhà cung cấp khác để tạo profile, sau đó chọn Muse cho tác nhân.",
  "error.provider.museAuthUnverified":
    "Muse không được xác thực. Kết nối trên máy tính chủ, hoặc thiết lập một khóa API Meta.",
  "error.provider.museSignIn": "Đăng nhập vào Muse trên máy tính chủ để tiếp tục.",
  "error.provider.inceptionSignIn": "Thêm khóa API Inception để tiếp tục.",
  "error.provider.deepseekSignIn": "Thêm khóa API DeepSeek để tiếp tục.",
  "error.provider.openrouterKeyLimit":
    "Yêu cầu này vượt quá giới hạn chi tiêu đã lưu cho khóa API OpenRouter. Kiểm tra giới hạn trên trang Keys của OpenRouter.",
  "error.provider.openrouterInFlightBudget":
    "Yêu cầu hoạt động của bạn đã đạt giới hạn chi tiêu tạm thời của OpenRouter. Hãy chờ một chút rồi thử lại.",
  "error.provider.openrouterCreditLimit":
    "OpenRouter từ chối yêu cầu này. Trong OpenRouter, kiểm tra giới hạn khóa API dưới Keys và số dư dưới Credits. Bạn cũng có thể thử một mô hình có giá thành thấp hơn.",
  "error.provider.openrouterSignIn": "Thêm khóa API OpenRouter để tiếp tục.",
  "error.provider.terminalLoginFailed":
    "Tài khoản đăng nhập không thể mở. Mở CLI cung cấp trên máy chủ này và đăng nhập ở đây, sau đó làm mới các cung cấp.",
  "error.provider.nativeArchiveInvalid": "Tải xuống cung cấp không chứa bản cài đặt hợp lệ.",
  "error.provider.nativeChecksum": "Bản cài đặt cung cấp không qua kiểm tra tính toàn vẹn.",
  "error.provider.registryUnavailable": "Đăng ký ACP không khả dụng. Hãy thử lại.",
  "error.provider.registryInvalid": "Đăng ký A. C. P trả về dữ liệu không hợp lệ.",
  "error.provider.registryMissing": "Tác nhân này không nằm trong đăng ký ACP.",
  "error.provider.registryBusy": "Đang có quá trình cài đặt cho tác nhân này.",
  "error.provider.registryCancelled": "Cài đặt tác nhân đã bị hủy bỏ.",
  "error.provider.registryPrerequisite": "Cài đặt {tool} trên máy chủ trước khi cài đặt tác nhân này.",
  "error.provider.registryBindingChanged": "Tác nhân tùy chỉnh đã thay đổi trong quá trình cài đặt. Hãy thử lại.",
  "error.provider.registryInstallFailed": "Cài đặt tác nhân đã thất bại. Bản cài đặt trước đó không thay đổi.",
  "error.provider.hermesInstallFailed": "Tác nhân Hermes không cài đặt. Hãy thử lại hoặc sử dụng hướng dẫn cài đặt.",
  "error.provider.hermesNeedsGitCurl": "Hermes Agent cần git và curl. Hãy cài đặt chúng và thử lại.",
  "error.provider.registryRemoveBusy":
    "Đợi cho quá trình cài đặt và hoạt động ACP của tác nhân kết thúc trước khi bạn xóa nó.",
  "error.provider.lowMemoryStoppedComputer":
    "{provider} đã dừng khi máy tính này thiếu bộ nhớ. Hãy giảm số tác nhân làm việc cùng lúc, rồi gửi lại tin nhắn.",
} as const satisfies PartialTranslation<typeof source>;
