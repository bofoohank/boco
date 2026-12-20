import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "BO&CO không thể khởi động",
  "startup.failedBody":
    "{message}\n\nDữ liệu cục bộ của bạn chưa được xóa hoặc ghi đè. Xem hướng dẫn khắc phục sự cố để thực hiện các bước phục hồi.",
  "startup.damagedDataBody":
    "Dữ liệu BO&CO trên máy tính này bị hỏng, và BO&CO không thể mở nó. Dữ liệu cục bộ của bạn chưa được xóa hoặc ghi đè.\n\nĐừng xóa thư mục dữ liệu BO&CO. Sao chép nó trước khi thử lại. Nếu BO&CO không mở sau vài lần thử, nó sẽ hiển thị cửa sổ phục hồi. Ở đây bạn có thể xuất ra các thông tin chẩn đoán và gửi file báo cáo.",
  "startup.archiveChangedTitle": "Tệp BO&CO đã được thay đổi",
  "startup.archiveChangedBody":
    "Một chương trình khác đã thay đổi tệp BO&CO app.asar. BO&CO đang chạy nhưng sẽ không mở sau khi bạn thoát nó.\n\nĐể sửa chữa BO&CO, hãy cài đặt lại. Dữ liệu cục bộ của bạn vẫn giữ nguyên.",
  "startup.archiveChangedDownload": "Tải xuống BO&CO",
  "startup.filesDamagedBody":
    "Một số tệp BO&CO bị hỏng hoặc thiếu.\n\nĐể sửa chữa BO&CO, hãy cài đặt lại. Dữ liệu cục bộ của bạn vẫn giữ nguyên.",
  "startup.newerDataUpdatingTitle": "Đang cập nhật BO&CO",
  "startup.newerDataUpdatingBody":
    "Một phiên bản mới của BO&CO đã lưu dữ liệu của bạn. BO&CO cài đặt phiên bản mới nhất và sau đó mở lại.\n\nDữ liệu cục bộ của bạn chưa được xóa hoặc ghi đè.",
  "startup.newerDataTitle": "Cài đặt phiên bản mới nhất BO&CO",
  "startup.newerDataBody":
    "Một phiên bản mới của BO&CO đã lưu dữ liệu của bạn, và phiên bản hiện tại ({version}) không thể mở nó. Hãy cài đặt phiên bản mới nhất để mở dữ liệu của bạn.\n\nDữ liệu cục bộ của bạn chưa được xóa hoặc ghi đè.",
  "startup.newerDataDownload": "Tải xuống BO&CO",
  "startup.newerDataGuide": "Mở hướng dẫn",
  "startup.newerDataQuit": "Thoát",
  "startup.newerDataLoopTitle": "BO&CO mới nhất không thể mở",
  "startup.newerDataLoopBody":
    "Một phiên bản mới hơn của BO&CO đã lưu trữ dữ liệu của bạn, và phiên bản hiện tại ({version}) không thể mở được. BO&CO đã dừng trước khi mở {loopVersion} lần liên tiếp, do đó không được cài đặt lại.\n\nVui lòng cài đặt phiên bản mới hơn {loopVersion} khi có sẵn. Để được hỗ trợ, hãy mở hướng dẫn.\n\nDữ liệu cục bộ của bạn không bị xóa hoặc ghi đè.",
  "startup.newerDataReleases": "Xem các phiên bản",
  "startup.recoveryWindowTitle": "Khôi phục BO&CO",
  "startup.recoveryTitle": "BO&CO không thể mở",
  "startup.windowBlockedTitle": "BO&CO không thể mở cửa sổ của nó",
  "startup.windowBlockedBody":
    "Phần mềm bảo mật trên máy tính này có thể đã ngăn BO&CO mở cửa sổ. Cài đặt phiên bản mới nhất của BO&CO, sau đó khởi động lại. Nếu BO&CO vẫn không mở, hãy thêm BO&CO.exe làm ứng dụng được tin cậy trong phần mềm bảo mật của bạn. Trong Windows Security, Smart App Control không có cài đặt cho trường hợp này.\n\nDữ liệu cục bộ của bạn không bị làm mới hoặc ghi đè.",
  "startup.windowBlockedUpdatingBody":
    "Phần mềm bảo mật trên máy tính này có thể đã ngăn BO&CO mở cửa sổ. BO&CO cài đặt phiên bản mới nhất và sau đó mở lại.\n\nDữ liệu cục bộ của bạn không bị làm mới hoặc ghi đè.",
  "startup.recoveryBody": {
    one: "BO&CO {version} dừng trước khi mở, {count} lần liên tiếp. Dữ liệu cục bộ của bạn không bị xóa hoặc ghi đè.",
    other:
      "BO&CO {version} dừng trước khi mở, {count} lần trong liên tiếp. Dữ liệu cục bộ của bạn không bị xóa hoặc ghi đè.",
  },
  "startup.recoveryHint":
    "Thử lại, hoặc cài đặt phiên bản cuối cùng đã mở. Để được hỗ trợ, hãy xuất thông tin chẩn đoán và gửi tệp với báo cáo của bạn.",
  "startup.recoveryHintLatest":
    "BO&CO không tìm thấy phiên bản sớm hơn có thể mở dữ liệu của bạn. Thử lại, hoặc cài đặt phiên bản mới nhất. Để được hỗ trợ, hãy xuất thông tin chẩn đoán và gửi tệp với báo cáo của bạn.",
  "startup.recoveryHintDamagedData":
    "Dữ liệu BO&CO trên máy tính này bị hỏng. Phiên bản khác của BO&CO không thể mở được. Không xóa thư mục dữ liệu: mở nó và sao chép. Sau đó xuất thông tin chẩn đoán và gửi tệp với báo cáo của bạn.",
  "startup.recoveryRetry": "Thử lại",
  "startup.recoveryPreviousVersion": "Tải phiên bản trước",
  "startup.recoveryLatestVersion": "Tải phiên bản mới nhất",
  "startup.recoveryExportDiagnostics": "Xuất thông tin chẩn đoán",
  "startup.recoveryOpenDataFolder": "Mở thư mục dữ liệu",
  "startup.recoveryQuit": "Thoát",
  "startup.recoveryDiagnosticsSaved": "Tệp thông tin chẩn đoán đã được lưu.",
  "startup.recoveryActionFailed": "BO&CO không thể thực hiện hành động này.",
  "startup.databaseCheckTitle": "Đang kiểm tra cơ sở dữ liệu",
  "startup.databaseCheckBody":
    "BO&CO kiểm tra dữ liệu của bạn trước khi mở. Với cơ sở dữ liệu lớn, quá trình này có thể mất vài phút.",
} as const satisfies PartialTranslation<typeof source>;
