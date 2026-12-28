import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/skill";

export const messages = {
  "error.skill.symlinks": "Skill packages không thể chứa liên kết symbolic.",
  "error.skill.expandedTooLarge": "Kỹ năng mở rộng phải dưới 10 MB.",
  "error.skill.irregularEntry": "Skill packages chỉ có thể chứa các tập tin và thư mục thông thường.",
  "error.skill.packageTooLarge": "Skill package phải dưới 1:10 MB.",
  "error.skill.missingSkillFile": "Skill package phải chứa SKILL.md ở gốc thư mục.",
  "error.skill.frontmatterMissing": "SKILL.md phải bắt đầu bằng YAML frontmatter.",
  "error.skill.metadataInvalid": "Thông tin SKILL.md không hợp lệ.",
  "error.skill.nameAndDescriptionRequired": "SKILL.md cần có tên và mô tả hợp lệ.",
  "error.skill.zipInvalid": "ZIP được chọn không hợp lệ.",
  "error.skill.fileCountInvalid": "Skill package có số lượng tập tin không hợp lệ.",
  "error.skill.slugInvalid": "Tên kỹ năng không thể tạo thành slug hợp lệ.",
  "error.skill.tooManyFiles": "Một kỹ năng có thể chứa tối đa {limit} tập tin.",
  "error.skill.unsafeFile": "Bộ kỹ năng chứa một tệp không an toàn: {name}",
  "error.skill.markdownTooLarge": "SKILL.md vượt quá 256 KB.",
  "error.skill.markdownUnreadable": "Không thể đọc SKILL.md.",
  "error.skill.frontmatterInvalid": "Thông tin đầu tiên của SKILL.md không phải là YAML hợp lệ.",
  "error.skill.descriptionLength": "SKILL.md cần có mô tả từ 1 đến {limit} ký tự.",
  "error.skill.nameMismatch": "SKILL.md cần có 'name: {slug}', giống như tên thư mục.",
  "error.skill.draftExpired": "Bộ kỹ năng đã chọn đã hết hạn. Vui lòng chọn lại.",
  "error.skill.localHasNoVersion": "Một kỹ năng cục bộ không có phiên bản đã công bố.",
  "error.skill.publishLocalFirst": "Hãy công bố kỹ năng cục bộ riêng trước khi công bố tác nhân này.",
  "error.skill.bundleMismatch": "Kỹ năng đã tải xuống không khớp với bản ghi đã ký của nó.",
  "error.skill.metadataMismatch": "Thông tin kỹ năng đã tải xuống không khớp với catalog.",
  "error.skill.folderTaken": "Một kỹ năng đã cài đặt khác đang sử dụng tên thư mục này.",
  "error.skill.replaceModified": "Kỹ năng này có thay đổi cục bộ. Xác nhận thay thế để tiếp tục.",
  "error.skill.removeModified": "Kỹ năng này có thay đổi cục bộ. Xác nhận xóa để xóa chúng.",
  "error.skill.notFound": "Kỹ năng không tìm thấy.",
  "error.skill.disableModified":
    "Kỹ năng này có thay đổi cục bộ. Lưu hoặc đồng bộ cả hai bản sao của nhà cung cấp trước khi tắt nó.",
  "error.skill.disableDifferentChanges":
    "Kỹ năng này đã được sửa theo hai cách khác nhau. Hãy giữ lại một phiên bản rồi tắt kỹ năng lần nữa.",
  "error.skill.disableNeedsRepair": "Kỹ năng này cần được sửa chữa trước khi có thể bị tắt.",
  "error.skill.enableNeedsRepair": "Kỹ năng này cần được sửa chữa trước khi có thể được bật.",
  "error.skill.providerFolderOccupied":
    "Thư mục nhà cung cấp của kỹ năng này bị chiếm dụng. Di chuyển hoặc đồng bộ các tệp của nó trước khi bật nó.",
  "error.skill.chooseLocalAgent": "Chọn một tác nhân cục bộ trước.",
  "error.skill.localLibraryUnavailable": "Thư viện kỹ năng đã cài đặt không khả dụng.",
  "error.skill.lockInvalid": "Điều kiện kỹ năng đã cài đặt là không hợp lệ. Nó đã không thay đổi.",
  "error.skill.installPathSymlink": "Đường dẫn cài đặt kỹ năng không thể chứa liên kết tượng trưng.",
  "error.skill.duplicateSlug": 'Hai kỹ năng có tên là "{slug}". Đổi tên một trong chúng trước khi công bố.',
  "error.skill.publishNeedsRepair": "{name} có các thay đổi cục bộ hoặc cần được sửa chữa trước khi xuất bản.",
  "error.skill.publishUntracked":
    "{name} đã được cài đặt trước khi theo dõi phiên bản chính xác. Hãy cập nhật hoặc sửa chữa nó trước khi xuất bản.",
  "error.skill.tooManySkills": "Một tác nhân có thể có tối đa {limit} kỹ năng.",
  "error.skill.ownSkillExists":
    "Tác nhân này đã có kỹ năng tên {slug} riêng. Hãy yêu cầu tác nhân thay tên hoặc xóa kỹ năng đó, sau đó thêm kỹ năng này lại.",
  "error.skill.managedSlug": "BO&CO cung cấp cho mỗi tác nhân một kỹ năng {slug} riêng. Hãy đặt tên kỹ năng này khác.",
  "error.skill.templateMarkdownTooLarge":
    "{name}: Tệp SKILL.md có kích thước lớn hơn 64 KB. Hãy rút ngắn nó trước khi xuất bản.",
  "error.skill.localNoRevisions": "Kỹ năng cục bộ không có phiên bản đã xuất bản.",
  "error.skill.localNotFound": "Kỹ năng cục bộ này không tồn tại. Kiểm tra ID của nó trong danh sách kỹ năng cục bộ.",
  "error.skill.localRevisionNotFound":
    "Kỹ năng cục bộ này không có phiên bản {revision}. Phiên bản mới nhất của nó là {latest}.",
  "error.skill.localRevisionAhead":
    "Phiên bản {revision} của kỹ năng này chưa tồn tại. Phiên bản mới nhất của nó là {latest}. Đặt expectedRevision thành {latest}.",
  "error.skill.localRevisionChanged":
    "Kỹ năng này đã thay đổi sau phiên bản {revision}. Phiên bản mới nhất của nó là {latest}. Đọc nó trước khi bạn sửa đổi nó.",
  "error.skill.localNameTaken": "Một kỹ năng cục bộ với tên này đã tồn tại. Hãy sửa đổi nó thay.",
  "error.skill.localNameClash":
    'Tên này và kỹ năng địa phương "{name}" đều trở thành "{slug}". Để thay đổi kỹ năng đó, hãy sửa nó. Để thêm một kỹ năng mới, hãy thay đổi chữ cái Latin hoặc chữ số trong tên này.',
  "error.skill.localKeepName": "Giữ tên kỹ năng không thay đổi khi sửa nó.",
  "error.skill.localRelativeFolder": "Sử dụng thư mục kỹ năng con bên trong không gian làm việc của tác nhân hiện tại.",
  "error.skill.localSourceOutside": "Nguồn kỹ năng phải nằm bên trong không gian làm việc của tác nhân.",
  "error.skill.localSourceNotFolder": "Nguồn kỹ năng phải là một thư mục.",
  "error.skill.localMissingSkillFile": "Thư mục kỹ năng cần có SKILL.md ở gốc.",
  "error.skill.pathSymlink": "Đường dẫn kỹ năng không được chứa liên kết tượng trưng.",
  "error.skill.folderNotRead": "{provider} không đọc {folder}. Sao chép thư mục này sang {target}.",
  "error.skill.githubLinkInvalid": "Dán một liên kết đến kho lưu trữ GitHub hoặc thư mục.",
  "error.skill.githubNotFound": "BO&CO không thể mở {repository}. Kho lưu trữ là riêng tư hoặc không tồn tại.",
  "error.skill.githubNoSkills": "Không có SKILL.md trong {folder}.",
  "error.skill.githubUnavailable": "BO&CO không thể đọc GitHub hiện tại. Hãy thử lại sau.",
  "error.skill.githubRateLimited":
    "GitHub giới hạn tần suất BO&CO đọc nó mà không cần tài khoản. Hãy thử lại sau một giờ.",
  "error.skill.githubTooLarge": "BO&CO không thể đọc tất cả các tệp của {repository}. Kho lưu trữ quá lớn.",
  "error.skill.githubHostTooOld": "Cập nhật máy chủ này để thêm kỹ năng từ GitHub.",
  "error.skill.publishGithub": "{name} đến từ GitHub. Bạn chỉ có thể công bố các kỹ năng mà bạn tự tạo.",
} as const satisfies PartialTranslation<typeof source>;
