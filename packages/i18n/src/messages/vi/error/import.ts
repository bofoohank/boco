import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/import";

export const messages = {
  "error.import.manifestNotJson": "{manifest} không phải là định dạng JSON hợp lệ.",
  "error.import.notAgentExport": "{manifest} không phải là một tác nhân BO&CO xuất khẩu.",
  "error.import.newerExportSkill":
    "Hồ sơ xuất khẩu này được tạo bởi một kỹ năng xuất khẩu mới hơn. Cập nhật BO&CO và thử lại.",
  "error.import.noAgents": "Tệp xuất không chứa bất kỳ tác nhân nào.",
  "error.import.tooManyAgents": "Tệp xuất chứa hơn {limit} tác nhân.",
  "error.import.tooManyChannels": "Tệp xuất chứa hơn {limit} kênh.",
  "error.import.channelSkipped": "{name}: Kênh bị bỏ qua vì không có tác nhân nào trong quá trình xuất.",
  "error.import.membersLeftOut":
    "{name}: Các thành viên không phải là tác nhân trong quá trình xuất này sẽ bị loại bỏ.",
  "error.import.leadNotMember": "{name}: Người dẫn đầu không phải là thành viên, do đó kênh không có người dẫn đầu.",
  "error.import.routineLimit": "{name}: Chỉ có các quy trình {limit} đầu tiên được nhập.",
  "error.import.routineInvalid":
    '{name}: Quy trình "{routine}" bị bỏ qua vì tên, nội dung hoặc lịch trình của nó không hợp lệ.',
  "error.import.memoriesSkipped": "{name}: Các bộ nhớ {skipped} bị bỏ qua vì chúng trống hoặc dài hơn {limit} ký tự.",
  "error.import.memoryLimit": "{name}: Chỉ có các bộ nhớ {limit} đầu tiên được nhập.",
  "error.import.manifestMissing": "Xuất khẩu phải chứa {manifest}.",
  "error.import.skillFolderMissing": "{name}: Thư mục kỹ năng {skill} không có SKILL.md.",
  "error.import.avatarSkipped": "{name}: Hình ảnh avatar bị bỏ qua vì không phải là PNG, JPEG hoặc WebP dưới 512 KB.",
  "error.import.exportClosed": "Xuất khẩu không còn mở. Vui lòng chọn lại.",
  "error.import.agentNotInExport": "Tính chọn tên một tác nhân không có trong xuất khẩu.",
  "error.import.channelNotInExport": "Tên kênh được chọn không tồn tại trong danh sách xuất.",
  "error.import.serverAgentLimit": "Một máy chủ có thể có tối đa {limit} tác nhân.",
  "error.import.exportChanged": "Danh sách xuất đã thay đổi sau khi được kiểm tra. Vui lòng chọn lại.",
  "error.import.noMembersImported": "Không có tác nhân nào được nhập vào.",
  "error.import.leadNotImported": "{name}: không có lead được nhập, do đó không có lead.",
  "error.import.routineSkipped": '{name}: quy trình "{routine}" bị bỏ qua. {reason}',
  "error.import.fileRenamed": "{name}: {file} đã tồn tại, do đó bản sao này được lưu dưới tên {saved}.",
  "error.import.fileSkipped": "{name}: Tệp {file} bị bỏ qua. {reason}",
  "error.import.chooseZip": "Chọn một tệp .zip.",
  "error.import.unsafeFile": "Tệp xuất hiện chứa tệp không an toàn: {name}",
  "error.import.tooManyFiles": "Xuất phải có số lượng tệp {limit} hoặc ít hơn.",
  "error.import.diskSpace":
    "{name}: Các tệp của nó cần {size} GB dung lượng trống trên đĩa, và {free} GB đã trống. Hãy giải phóng không gian, sau đó nhập lại tác nhân.",
  "error.import.remoteExpandedTooLarge": "Tệp xuất phải nhỏ hơn 500 MB và có định dạng {limit}.",
  "error.import.zipInvalid":
    "Tệp được chọn không phải là định dạng .zip. Nếu Grok Bot vẫn đang lưu tệp, vui lòng chờ và chọn lại.",
  "error.import.entryDamaged": "Tệp xuất bị hỏng.",
  "error.import.foldersSkipped":
    "Tệp {number} trong thư mục .git và node_modules bị loại bỏ. Một công cụ có thể tạo lại chúng.",
  "error.import.empty": "Tệp xuất trống.",
  "error.import.remoteZipTooLarge": "Để nhập vào máy chủ đã kết nối, tệp xuất phải là định dạng .zip nhỏ hơn 100 MB.",
  "error.import.hostBusy": "Server đang đọc các xuất khác. Hãy thử lại sau vài phút.",
  "error.import.uploadDiskSpace":
    "Xuất này cần {size} GB không gian trống trên máy chủ, và {free} GB đã trống. Giải phóng không gian trên máy chủ, sau đó chọn xuất lại.",
  "error.import.remoteZipTooLargeOldHost":
    "Máy chủ này chấp nhận xuất tối đa 100 MB. Cập nhật BO&CO trên máy chủ để nhập xuất lớn hơn.",
  "error.import.skillKept":
    '{name}: Máy chủ đã có kỹ năng "{skill}", do đó tác nhân sử dụng kỹ năng đó. Hãy yêu cầu admin cập nhật nó.',
  "error.import.skillRenamed":
    '{name}: Tên kỹ năng "{skill}" quá giống tên kỹ năng khác, do đó nó được lưu dưới tên "{renamed}".',
  "error.import.hermesNoProfiles":
    "Thư mục này không có profile Hermes. Chọn thư mục Hermes, nơi chứa config.yaml hoặc SOUL.md.",
  "error.import.hermesClosed": "Các profile Hermes không còn mở. Đọc lại chúng.",
  "error.import.hermesProfileMissing": "Lựa chọn tên profile Hermes đã không được đọc.",
  "error.import.hermesSoulLong":
    "{name}: SOUL.md dài hơn {limit} ký tự, do đó hướng dẫn giữ phần đầu của nó. Tệp đầy đủ nằm ở imported/hermes/SOUL.md.",
  "error.import.hermesSkillSkipped": '{name}: Kỹ năng "{skill}" bị bỏ qua. {reason}',
  "error.import.hermesSkillCodeAdded":
    "Nó có mã mà trước đây không có khi các profile được đọc. Đọc lại chúng để cho phép nó.",
  "error.import.hermesLinkNotSaved":
    "{name}: BO&CO không thể lưu lại tác nhân nào đến từ profile này, do đó lần nhập tiếp theo sẽ thêm nó như một tác nhân mới.",
  "error.import.transferRemoteTooLarge":
    "Tệp chuyển đổi cho máy chủ đã tham gia phải dưới 100 MB. Vui lòng tắt tệp workspace hoặc xuất ít hơn các tác nhân.",
  "error.import.transferNotFile": "Tệp này không phải là tệp chuyển đổi của BO&CO.",
  "error.import.transferNewer": "Phiên bản mới của BO&CO đã tạo tệp này. Cập nhật BO&CO và thử lại.",
  "error.import.transferEmpty": "Tệp không chứa bất kỳ tác nhân nào và không có cài đặt nào.",
  "error.import.transferTooLarge":
    "Tệp chuyển đổi phải dưới 2 GB và 50.00. Vui lòng tắt tệp workspace hoặc xuất ít hơn các tác nhân.",
  "error.import.transferOverLimit":
    "Tệp chuyển đổi phải dưới 64 GB và 500.000 tệp. Vui lòng tắt tệp workspace hoặc xuất ít hơn các tác nhân.",
  "error.import.transferHostUpdate":
    "Máy chủ này chỉ chấp nhận tệp chuyển đổi dưới 2 GB và 50.000 tệp. Cập nhật máy chủ để gửi tệp lớn hơn.",
  "error.import.transferAgentInvalid": "Tác nhân {number} trong tệp này không hợp lệ, do đó bị bỏ qua.",
  "error.import.transferSettingsInvalid": "Cài đặt ứng dụng trong tệp không hợp lệ, do đó không được nhập.",
  "error.import.transferModelMissing":
    '{name}: mô hình "{model}" chưa được cung cấp ở đây, do đó tác nhân sử dụng mô hình mặc định. Vui lòng chọn lại mô hình khi nhà cung cấp sẵn sàng.',
  "error.import.transferAgentSettingSkipped": "{name}: một cài đặt của tác nhân không được áp dụng. {reason}",
  "error.import.transferChannelInstructionsCut":
    "{name}: chỉ có {limit} ký tự đầu tiên của hướng dẫn kênh trong tệp, vì một kênh mới có thể có {limit}.",
  "error.import.transferSettingSkipped": "{name} không được nhập. {reason}",
  "error.import.transferRunsSkipped": "{name}: Lịch sử chạy của quy trình '{routine}' chưa được nhập.",
  "error.import.transferSharedSkillsSkipped":
    "Các kỹ năng chia sẻ không thể đọc được, do đó chúng không có trong tập tin.",
  "error.import.transferSharedSkillsNotAdded": "Các kỹ năng chia sẻ trong tệp không thể được thêm vào máy chủ này.",
  "error.import.transferMemberPreferencesSkipped": {
    one: "Các lựa chọn của thành viên {count} không thể được lưu.",
    other: "Các lựa chọn của các thành viên {count} không thể được lưu.",
  },
  "error.import.transferSharedSkillExists": "Một kỹ năng có tên này đã được chia sẻ trên máy chủ này và các tệp khác.",
  "error.import.transferServerPreferencesSkipped": {
    one: "Tài liệu {count} trên tệp không hợp lệ ở đây, do đó không được nhập.",
    other: "Các tài liệu {count} trên tệp không hợp lệ ở đây, do đó không được nhập.",
  },
  "error.import.transferRoutineFlowSkipped": "Quy trình nhập đã bỏ qua một luồng quy trình. {reason}",
  "error.import.transferCustomAgentCommand":
    '{name}: Các tác nhân tùy chỉnh không được nhập, vì chúng chạy một lệnh. Kiểm tra lệnh "{command}" và thêm lại tác nhân trong Cài đặt.',
  "error.import.transferSkillLimit":
    "{name}: Chỉ có {limit} đầu tiên của các kỹ năng {total} được lưu trong tệp, vì một tác nhân có thể có {limit} kỹ năng.",
  "error.import.transferFilesGone":
    "Tệp {number} đã bị xóa khi quá trình xuất đang chạy, do đó chúng không nằm trong tệp.",
  "error.import.transferFileBusy":
    "Chương trình khác đang dùng “{item}” nên không thể đọc tệp để xuất. Hãy đóng chương trình đó rồi thử lại.",
  "error.import.transferFileNoAccess": "BO&CO không có quyền đọc “{item}”. Hãy đổi quyền truy cập rồi thử lại.",
  "error.import.transferFilePathLong":
    "Đường dẫn của “{item}” quá dài nên không thể đọc tệp để xuất. Hãy di chuyển hoặc đổi tên để rút ngắn đường dẫn rồi thử lại.",
  "error.import.transferFileUnreadable":
    "Không thể đọc “{item}” để xuất. Hãy đóng chương trình đang dùng tệp hoặc chuyển nó ra khỏi thư mục này rồi thử lại.",
  "error.import.transferProviderKey": "{name}: Vui lòng nhập lại khóa API của nó trong Cài đặt.",
  "error.import.transferAgentEnv": "{name}: Vui lòng nhập lại các giá trị của {names} trong Cài đặt.",
  "error.import.transferMcpValues":
    "{name}: Máy chủ MCP đã được thêm và tắt. Kiểm tra lệnh của nó, nhập lại các giá trị và địa chỉ đầy đủ, sau đó bật nó trong Marketplace, Ứng dụng.",
  "error.import.transferMcpSignIn":
    "{name}: Ứng dụng đã được thêm và tắt. Kết nối lại và bật nó trong Marketplace, Ứng dụng.",
  "error.import.transferValuesCleared":
    "{name}: Các giá trị có thể chứa bí mật đã bị loại khỏi các tham số hoặc địa chỉ của nó. Vui lòng nhập lại trong Cài đặt.",
  "error.import.transferSharedKept": "Các tệp {number} trong thư mục Chia sẻ đã tồn tại, do đó chúng được giữ nguyên.",
  "error.import.transferPartSkipped":
    "Một số phần của tệp không thể được nhập khẩu. Các phần còn lại nằm trên máy chủ này, do đó không nhập khẩu tệp lại.",
  "error.import.transferChannelInvalid": "Kênh {number} trong tệp là không hợp lệ, do đó bị bỏ qua.",
  "error.import.transferChannelLimit": "Chỉ có các kênh {limit} đầu tiên trong tệp.",
  "error.import.transferWorkflowInvalid": "Một quy trình trong tệp không hợp lệ, do đó bị bỏ qua.",
  "error.import.transferRoutineWebhook":
    "{name}: Quy trình '{routine}' có địa chỉ webhook mới. Mở nó, tạo một mật khẩu mới và cho cả hai bên gửi.",
  "error.import.transferWorkflowWebhook":
    "{name}: Công việc cần một địa chỉ webhook mới. Mở nó, thay đổi địa chỉ và cho người gửi.",
  "error.import.transferWorkflowConnection":
    "{name}: Chọn lại kết nối Slack, Discord hoặc Telegram của công việc sau khi kết nối ở đây.",
  "error.import.transferWorkflowNewer":
    "{name}: Một số bước cần phiên bản mới của BO&CO. Chúng được giữ như ghi chú bị khóa.",
  "error.import.transferWorkflowNewerSettings":
    "{name}: Một số cài đặt cần phiên bản mới hơn của BO&CO. Mở quy trình làm việc và kiểm tra từng bước của nó.",
  "error.import.transferWorkflowPaused":
    "Các quy trình làm việc đã được nhập và tạm dừng. Kiểm tra từng quy trình làm việc, sau đó tiếp tục nó.",
  "error.import.transferHistorySkipped": "{name}: Lịch sử trò chuyện trong tệp không hợp lệ, do đó không được nhập.",
  "error.import.transferChatsSkipped": {
    one: "{name}: {count} chat không được nhập.",
    other: "{name}: {count} chats không được nhập.",
  },
  "error.import.transferLocalScripts":
    "{name}: 'Local scripts' đã được bật cho tác nhân này. Vui lòng bật lại trong cài đặt nếu bạn tin tưởng tệp.",
  "error.import.transferAgentNewChats":
    "{name}: 'Agent starts new chats' đã được bật cho tác nhân này. Vui lòng bật lại trong cài đặt nếu bạn tin tưởng tệp.",
  "error.import.transferAlwaysAllow":
    "ZX: {name}: Bạn luôn được phép cho tác nhân này trên máy tính khác. Ở đây nó yêu cầu bạn chấp nhận lại.",
  "error.import.transferFolders":
    "{name}: Tác nhân này đã sử dụng thư mục {number} ngoài không gian làm việc của nó. Vui lòng thêm lại trong cài đặt, trong phần Thư mục.",
  "error.import.transferPartsClosed": "Tài khoản không được xác thực. Vui lòng thử lại.",
  "error.import.transferPartInvalid": "Phần tệp chuyển phát không được gửi đúng. Vui lòng thử lại.",
  "error.import.transferStepFailed": "Tài khoản này không được lưu trữ.",
  "error.import.transferNoSpace": "Không đủ không gian trống trên máy chủ để chuyển tệp này.",
  "error.import.transferFoldersLeftOut":
    "Các thư mục như node_modules, .venv và .git được bỏ qua khi xuất tệp workspace.",
} as const satisfies PartialTranslation<typeof source>;
