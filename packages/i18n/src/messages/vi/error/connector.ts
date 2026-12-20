import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/connector";

export const messages = {
  "error.connector.githubUnavailable": "Phiên bản này của BO&CO không có GitHub App.",
  "error.connector.githubDenied": "GitHub đã từ chối đăng nhập.",
  "error.connector.githubCodeExpired": "Mã code GitHub đã hết hạn. Vui lòng kết nối GitHub lại.",
  "error.connector.githubDeviceFlowDisabled": "GitHub App không cho phép đăng nhập thiết bị.",
  "error.connector.githubClientUnknown": "GitHub không biết Client ID của GitHub App này.",
  "error.connector.githubUnexpected": "GitHub đã gửi phản hồi không mong đợi: {detail}",
  "error.connector.githubUnreachable": "BO&CO không thể kết nối đến GitHub: {detail}",
  "error.connector.githubOffline":
    "BO&CO không thể kết nối đến GitHub. Vui lòng kiểm tra kết nối internet và cài đặt DNS của máy tính hoặc máy chủ chạy BO&CO, sau đó thử lại.",
  "error.connector.githubExpired": "Kết nối GitHub đã hết hạn. Vui lòng kết nối GitHub lại.",
  "error.connector.githubTooManyAccounts":
    "BO&CO có thể kết nối tối đa {limit} tài khoản GitHub. Vui lòng xóa một tài khoản trước.",
  "error.connector.githubFileUnreadable": "Tệp kết nối GitHub không thể đọc được.",
  "error.connector.githubFileTooLarge": "Tệp kết nối GitHub quá lớn.",
  "error.connector.linkDenied": "Tác nhân đăng nhập bị từ chối.",
  "error.connector.linkCodeExpired": "Tác nhân Link đã hết hạn đăng nhập. Vui lòng đăng nhập Link lại.",
  "error.connector.linkUnexpected": "Link đã trả lời không mong đợi: {detail}",
  "error.connector.linkUnreachable": "BO&CO không thể kết nối với Link: {detail}",
  "error.connector.linkExpired": "Tác nhân Link đã hết hạn kết nối. Vui lòng đăng nhập Link lại.",
  "error.connector.linkNotConnected": "Link không được kết nối. Vui lòng kết nối nó trong Cài đặt Server > Vỏ > Card.",
  "error.connector.linkNoCard": "Tài khoản Link không có card. Vui lòng thêm card trong Link.",
  "error.connector.linkFileUnreadable": "Tệp kết nối Link không thể đọc được.",
  "error.connector.linkFileTooLarge": "Tệp kết nối Link quá lớn.",
  "error.connector.nearSignIn": "Đăng nhập vào BO&CO để sử dụng ví tiền điện tử.",
  "error.connector.nearServiceUnavailable": "Dịch vụ ví tiền điện tử không khả dụng. Vui lòng thử lại sau.",
  "error.connector.nearWalletNotFound": "Ví này không thuộc về tài khoản BO&CO hoặc máy chủ này.",
  "error.connector.nearWalletLimit": "Quá nhiều ví mới hôm nay. Vui lòng thử lại ngày mai.",
  "error.connector.nearProviderBusy": "NEAR Intents hiện không thể trả lời. Vui lòng thử lại sau một vài phút.",
  "error.connector.nearNoWallet":
    "Không có ví tiền điện tử được thiết lập. Hãy thiết lập nó trong Cài đặt Server > Vỏ > Tiền điện tử.",
  "error.connector.nearWalletExists": "Một ví tiền điện tử đã được thiết lập.",
  "error.connector.nearFrozen":
    "Thanh toán từ ví tiền điện tử đang tạm dừng. Hãy tiếp tục trong Cài đặt Server > Vỏ > Tiền điện tử.",
  "error.connector.nearAgentNotAllowed":
    "Người dùng không thể thanh toán từ ví tiền điện tử. Vui lòng bật nó trong Cài đặt Server > Vỏ > Tiền điện tử.",
  "error.connector.nearGrantExpired":
    "BO&CO không có quyền thanh toán cho ví tiền điện tử. Hãy Renew nó trong Cài đặt Server > Vỏ > Tiền điện tử.",
  "error.connector.nearUnknownAsset": "Ví tiền điện tử không có tài sản {asset}.",
  "error.connector.nearAmountInvalid": "{amount} không phải là một số lượng hợp lệ của {asset}.",
  "error.connector.nearRecipientInvalid": "{recipient} không phải là một tài khoản NEAR hoặc địa chỉ chuỗi.",
  "error.connector.nearRefused": "API của Agent NEAR Intents đã từ chối yêu cầu: {detail}",
  "error.connector.nearUnexpected": "API của Agent NEAR Intents đã gửi đáp án không mong đợi: {detail}",
  "error.connector.nearUnreachable": "BO&CO không thể kết nối với API Agent NEAR Intents: {detail}",
  "error.connector.nearFileUnreadable": "Tệp ví tiền điện tử không thể đọc được.",
  "error.connector.nearFileTooLarge": "Tệp ví tiền điện tử quá lớn.",
  "error.connector.nearSigningCanceled": "Chữ ký đã bị hủy.",
  "error.connector.nearSigningExpired": "Chữ ký chưa đến kịp thời. Hãy thử lại.",
  "error.connector.nearSigningInvalid": "Chữ ký từ trình duyệt không hợp lệ.",
  "error.connector.nearSigningBusy":
    "Có một chữ ký khác đang chờ trong trình duyệt. Vui lòng hoàn thành hoặc hủy trước.",
  "error.connector.nearPolicyCooldown": "Bạn có thể thay đổi quy tắc ví lại ở {time}.",
  "error.connector.nearPolicyPending": "Chính sách thay đổi chưa hoàn tất. Hãy thử lại sau vài phút.",
  "error.connector.nearDeclined": "Chủ sở hữu đã từ chối thanh toán.",
  "error.connector.nearUncertain":
    "BO&CO không biết liệu thanh toán có được gửi không. Đừng thanh toán lại. Chủ sở hữu có thể kiểm tra lịch sử ví.",
  "error.connector.nearPaymentFailed": "Thanh toán thất bại: {detail}",
  "error.connector.nearPaymentUnknown": "Thanh toán này không chờ trả lời nữa.",
  "error.connector.nearRuleFull": "Một quy tắc thanh toán có thể có tối đa {limit} người nhận.",
  "error.connector.nearRulesFull": "Ví dụ ví có thể có tối đa {limit} quy tắc thanh toán.",
  "error.connector.onePasswordCliMissing":
    "BO&CO không tìm thấy CLI 1Password. Hãy cài đặt nó và bật tích hợp trong ứng dụng 1Password, hoặc sử dụng token tài khoản dịch vụ.",
  "error.connector.onePasswordCliInstallFailed":
    "BO&CO không thể cài đặt 1Password CLI. Kiểm tra kết nối internet, sau đó thử lại.",
  "error.connector.onePasswordCliSignedOut":
    "1Password CLI chưa được đăng nhập. Vui lòng bật tích hợp của nó trong ứng dụng 1Password, sau đó kết nối lại.",
  "error.connector.onePasswordAppUnreachable":
    "BO&CO không thể truy cập ứng dụng 1Password. Mở 1Password và mở khóa nó. Trong Cài đặt > Phát triển, hãy đảm bảo rằng 'Tích hợp với 1Password CLI' được bật. Sau đó thử lại.",
  "error.connector.onePasswordCliFailed": "Tác nhân {detail} đã thất bại khi thực hiện 1Password CLI",
  "error.connector.onePasswordCliForbidden":
    "Tài khoản 1Password của bạn không cho phép tạo kho chia sẻ hoặc tài khoản dịch vụ. Hãy yêu cầu một người sở hữu hoặc quản trị viên của tài khoản này để cấp quyền này, hoặc yêu cầu một token dịch vụ và nhấp vào 'Sử dụng token'",
  "error.connector.onePasswordUnexpected": "1Password đã trả lời không mong đợi: {detail}",
  "error.connector.onePasswordTokenRejected": "1Password không chấp nhận token dịch vụ",
  "error.connector.onePasswordUnreachable":
    "BO&CO không thể kết nối với 1Password. Kiểm tra kết nối internet, sau đó thử lại",
  "error.connector.onePasswordRateLimited": "1Password nhận được quá nhiều yêu cầu. Hãy chờ vài phút rồi thử lại",
  "error.connector.onePasswordRequestLimit":
    "Tác nhân 1Password nhận được quá nhiều yêu cầu từ các tài khoản dịch vụ. Hãy thử lại sau 1 giờ. Nếu vẫn không thành công, tài khoản 1Password của bạn đã đạt giới hạn hàng ngày: hãy thử lại sau 24 giờ. Tất cả các tài khoản dịch vụ của bạn đều được tính vào giới hạn này.",
  "error.connector.onePasswordNoVault":
    "Tài khoản dịch vụ không thể đọc kho dữ liệu. Hãy cho nó quyền truy cập vào một kho dữ liệu, sau đó thử lại.",
  "error.connector.onePasswordReadFailed":
    "BO&CO không thể đọc các tài khoản đăng nhập của bạn trong 1Password. Tách rời 1Password, sau đó kết nối lại.",
  "error.connector.onePasswordFileUnreadable": "Tệp kết nối 1Password không thể đọc được.",
  "error.connector.onePasswordFileTooLarge": "Tệp kết nối 1Password quá lớn.",
  "error.connector.bitwardenFailed":
    "Không thể đọc Bitwarden. Hãy cài đặt bw CLI, đăng nhập, giải mật nó và tạo một thư mục tên là Shared with BO&CO. Kết nối bằng một khóa phiên mới.",
  "error.connector.bitwardenCliMissing":
    "BO&CO không tìm thấy CLI Bitwarden. Cài đặt bw, đảm bảo rằng nó hoạt động trong một terminal mới, sau đó kết nối lại.",
  "error.connector.bitwardenFolderMissing":
    "Bitwarden phải có đúng một thư mục tên là Shared with BO&CO. Tạo nó hoặc xóa thư mục thừa, sau đó kết nối lại.",
  "error.connector.bitwardenHostInput":
    "Nhập địa chỉ máy chủ HTTPS, client_id và client_secret của khóa API, cùng với mật khẩu chính.",
  "error.connector.bitwardenHostFailed":
    "Không thể mở Bitwarden trên máy chủ này. Kiểm tra địa chỉ máy chủ, khóa API và mật khẩu chính, và đảm bảo rằng có một thư mục tên là Shared with BO&CO. Sau đó kết nối lại.",
  "error.connector.bitwardenHostSignInFailed":
    "Không thể đăng nhập vào Bitwarden trên máy chủ này. Kiểm tra địa chỉ máy chủ và khóa API, sau đó kết nối lại.",
  "error.connector.bitwardenHostUnlockFailed":
    "Không thể giải mật Bitwarden trên máy chủ này. Kiểm tra mật khẩu chính, sau đó kết nối lại.",
  "error.connector.bitwardenCliInstallFailed":
    "Không thể cài đặt Bitwarden CLI trên máy chủ này. Kiểm tra kết nối mạng, sau đó kết nối lại.",
  "error.connector.bitwardenCliCannotStart":
    "Bitwarden CLI không bắt đầu trên máy chủ này. Kết nối lại. Nếu vẫn không bắt đầu, hãy chọn Trợ giúp > Báo lỗi.",
  "error.connector.bitwardenCliOutdated":
    "Bitwarden từ chối Bitwarden CLI trên máy chủ này vì nó quá cũ. Cập nhật BO&CO trên máy chủ này, sau đó kết nối lại. Nếu bạn đã cài đặt bw trên máy chủ này, hãy cập nhật nó nữa.",
  "error.connector.bitwardenFileUnreadable": "Tệp kết nối Bitwarden không đọc được.",
  "error.connector.passwordManagerUnknown": "BO&CO không biết trình quản lý mật khẩu này.",
  "error.connector.passwordManagerMethod": "Trình quản lý mật khẩu này không thể kết nối theo cách này.",
  "error.connector.passwordManagerNoSignIn": "Trang đăng nhập không mở. Kết nối lại.",
  "error.connector.protonPassFailed": "Không thể kết nối Proton Pass. Kết nối lại.",
  "error.connector.protonPassCliInstallFailed":
    "Không thể cài đặt Proton Pass CLI. Kiểm tra kết nối mạng, sau đó kết nối lại.",
  "error.connector.protonPassPlan":
    "Kế hoạch Proton của bạn không cho phép sử dụng Proton Pass CLI. Thay đổi kế hoạch, sau đó kết nối lại.",
  "error.connector.protonPassPlanMissing":
    "Kế hoạch Proton của bạn không bao gồm Proton Pass CLI. Nó cần một kế hoạch Proton bao gồm Pass Plus. Thay đổi kế hoạch, sau đó kết nối lại.",
  "error.connector.protonPassExpired": "Thời gian truy cập Proton Pass đã kết thúc. Kết nối lại.",
  "error.connector.protonPassKeyInvalid": "Nhập một khóa truy cập Proton Pass bắt đầu bằng pst_",
  "error.connector.protonPassExtraPassword": "Mật khẩu bổ sung không chính xác. Vui lòng nhập lại.",
  "error.connector.protonPassExtraPasswordNotAsked": "Proton Pass không yêu cầu mật khẩu bổ sung.",
  "error.connector.protonPassFileUnreadable": "Tệp kết nối Pro: Proton Pass không thể đọc được.",
  "error.connector.protonPassSignInTimeout": "Quá trình đăng nhập Proton Pass quá lâu. Vui lòng kết nối lại.",
  "error.connector.protonPassSetupFailed":
    "Không thể tạo kho Shared with BO&CO hoặc khóa truy cập của nó trong Proton Pass. Vui lòng kết nối lại.",
} as const satisfies PartialTranslation<typeof source>;
