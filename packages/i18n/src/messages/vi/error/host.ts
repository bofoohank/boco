import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/host";

export const messages = {
  "error.host.iceServersMissing": "Remote Signal không cung cấp các máy chủ ICE.",
  "error.host.keyRotationUnavailable":
    "Dịch vụ tài khoản không thể thay đổi khóa của máy chủ này mà không có dịch vụ tài khoản.",
  "error.host.keyRotationRefused":
    "Dịch vụ tài khoản không chấp nhận khóa máy chủ mới. Khóa hiện tại vẫn được sử dụng.",
  "error.host.webRtcNotConfigured": "Dịch vụ WebRTC host chưa được cấu hình.",
  "error.host.runtimeNotInstalled": "Chương trình thực thi màn hình xa chưa được cài đặt.",
  "error.host.setupUnavailable": "Cấu hình quyền hạn không khả dụng.",
  "error.host.accountChangedDuringUpdate": "Tài khoản đã đăng nhập thay đổi khi máy chủ này đang được cập nhật.",
  "error.host.nameBeforePublish": "Đặt tên BO&CO trước khi công bố nó.",
  "error.host.memberNotFound": "Thành viên từ xa không tồn tại.",
  "error.host.publishBeforeInvite": "Chuyển BO&CO này thành công khai trước khi tạo lời mời.",
  "error.host.teamAccessUnavailable": "Truy cập nhóm của bạn không khả dụng.",
  "error.host.ownerIdentityUnavailable": "Đồng nhất danh tính chủ sở hữu host không khả dụng.",
  "error.host.reserveAddressFailed": "Không thể đặt địa chỉ công cộng.",
  "error.host.publishFailed": "BO&CO này không thể được công bố.",
  "error.host.mobileConnectPublishFailed": "BO&CO này không thể được công bố cho Mobile Connect.",
  "error.host.mobileConnectHostChanged": "Chủ máy chủ Mobile Connect đã thay đổi. Hãy thử lại.",
  "error.host.mobileConnectHostMismatch": "Tài khoản của bạn có chìa khóa khác cho máy chủ này. Hãy thử lại.",
  "error.host.noServer": "Máy tính này không có máy chủ để thay đổi.",
  "error.host.identityLocalOnly": "Tên máy chủ và biểu tượng chỉ có thể được thay đổi trên máy tính chạy nó.",
  "error.host.timezoneInvalid": "Thời gian địa phương này không được biết.",
  "error.host.signalHomeUnknown": "Máy chủ Signal này không có sẵn.",
  "error.host.turnLimitInvalid": "Giới hạn luồng này không hợp lệ.",
  "error.host.agentLimitInvalid": "Giới hạn tác nhân này không hợp lệ.",
  "error.host.maintenanceInterrupted":
    "Dừng bảo trì máy chủ. Kiểm tra ứng dụng và đặt lại trạng thái máy chủ trước khi thử lại.",
  "error.host.updateFailed":
    "Cập nhật chủ máy thất bại trong {phase}. Kiểm tra quyền sở hữu gói, chữ ký, trạng thái thuê bao và không gian trống trên đĩa trước khi đặt lại trạng thái.",
  "error.host.tenantsNotIdle": "Thừa bao không giữ trạng thái không hoạt động trong năm phút trong hai giờ.",
  "error.host.tenantShutdownTimeout": "Thừa bao tắt hệ thống quá hạn. Không có ứng dụng thay thế được bắt đầu.",
  "error.host.tenantHealthMissing":
    "Báo cáo sức khỏe thừa bao bị thiếu hoặc không khỏe sau khi khởi động lại. Kiểm tra các phiên thừa bao trước khi cập nhật lần nữa.",
  "error.host.sharedInstructionsInvalid": "Đoạn văn này không hợp lệ hoặc quá dài.",
  "error.host.personalityInvalid": "Phong cách phản hồi này không được biết.",
} as const satisfies PartialTranslation<typeof source>;
