import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/mcp";

export const messages = {
  "error.mcp.managementFailed":
    "BO&CO không thể cập nhật quyền truy cập MCP. Vui lòng kiểm tra tên kết nối, quyền hạn và giới hạn, sau đó thử lại.",
  "error.mcp.linkUnavailable": "Máy chủ này không thể liên kết với các máy chủ khác. Vui lòng đăng xuất trước tiên.",
  "error.mcp.redirectByName": "Địa chỉ này không thể truy cập bằng tên.",
  "error.mcp.redirectNotSignIn": "Địa chỉ này không thuộc về một phiên đăng nhập.",
  "error.mcp.redirectRefused": "Phiên đăng nhập đã bị từ chối. Vui lòng quay lại BO&CO và thử lại.",
  "error.mcp.redirectNoSignIn":
    "Phiên đăng nhập này không còn hoạt động. Vui lòng quay lại BO&CO và bắt đầu phiên đăng nhập lại.",
  "error.mcp.redirectNotWaiting":
    "BO&CO trên máy tính này không đang chờ phiên đăng nhập này. Nếu bạn đã bắt đầu nó trong ứng dụng web BO&CO, trên điện thoại hoặc trên máy tính khác, hãy sao chép địa chỉ trang này đầy đủ từ thanh địa chỉ và dán vào cửa sổ đăng nhập đó. Nếu bạn đã bắt đầu nó trên máy tính này, hãy quay lại BO&CO và bắt đầu phiên đăng nhập lại.",
  "error.mcp.redirectSignedIn": "BO&CO đã đăng nhập. Bạn có thể đóng cửa sổ này.",
  "error.mcp.redirectNotSaved": "Phiên đăng nhập không hoàn tất. Vui lòng quay lại BO&CO để xem lý do.",
  "error.mcp.signInFileUnreadable": "Tệp đăng nhập MCP không thể đọc được.",
  "error.mcp.signInFileTooLarge": "Tệp đăng nhập MCP quá lớn.",
  "error.mcp.unsupported": "Các máy chủ MCP không được hỗ trợ bởi máy chủ này.",
  "error.mcp.signInOnHost": "Việc đăng nhập vào máy chủ MCP chỉ hoạt động trên BO&CO trên máy tính chủ.",
  "error.mcp.signInPageOnServer":
    "Trang đăng nhập này chỉ mở trên máy chủ. Hãy yêu cầu một người sở hữu hoặc quản trị viên của máy chủ để đăng nhập.",
  "error.mcp.signInPageOnServerSwitch":
    "Trang đăng nhập này chỉ mở trên máy chủ. Chuyển sang máy chủ này, sau đó chọn Đăng nhập lại.",
  "error.mcp.signInAppUnsupported": "Máy chủ này không hỗ trợ ứng dụng đăng nhập. Cập nhật BO&CO trên máy chủ.",
  "error.mcp.redirectRelayed": "BO&CO đã gửi đăng nhập đến máy chủ. Bạn có thể đóng cửa sổ này.",
  "error.mcp.relayEnded": "Trang đăng nhập đã kết thúc. Hãy bắt đầu lại.",
  "error.mcp.signInLinkNotReady": "Trang đăng nhập chưa mở. Hãy thử lại sau một chút.",
  "error.mcp.relayNoState":
    "Trang đăng nhập của máy chủ này không bảo vệ địa chỉ trả về, do đó BO&CO không mở nó trên máy tính này.",
  "error.mcp.relayAddressInvalid":
    "Đây không phải là địa chỉ cuối của trang đăng nhập này. Sao chép địa chỉ đầy đủ từ trình duyệt.",
} as const satisfies PartialTranslation<typeof source>;
