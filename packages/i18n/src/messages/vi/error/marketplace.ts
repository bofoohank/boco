import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/marketplace";

export const messages = {
  "error.marketplace.timezoneInvalid": "Thời gian địa phương không hợp lệ.",
  "error.marketplace.installedAgentMissing": "Tác nhân đã cài đặt không còn tồn tại.",
  "error.marketplace.differentListing": "Tác nhân địa phương này đã được cài đặt từ một tác nhân thị trường khác.",
  "error.marketplace.marketplaceAvatarInvalid": "Hình ảnh đại diện tác nhân thị trường không hợp lệ.",
  "error.marketplace.shareCardInvalid": "Card chia sẻ không hợp lệ.",
  "error.marketplace.cannotPublish": "Tác nhân này không thể được công bố.",
  "error.marketplace.templateName": {
    one: "Đặt tên cho tác nhân này với độ dài từ 1 đến {count} ký tự.",
    other: "Đặt tên cho tác nhân này với độ dài từ 1 đến {count} ký tự.",
  },
  "error.marketplace.templateRole": {
    one: "Vai trò dài hơn {count} ký tự. Hãy rút ngắn nó.",
    other: "Vai trò dài hơn {count} ký tự. Hãy rút ngắn nó.",
  },
  "error.marketplace.templateNoInstructions": "Thêm hướng dẫn cho tác nhân này trước khi công bố nó.",
  "error.marketplace.templateInstructions": {
    one: "Hướng dẫn dài hơn {count} ký tự. Hãy rút ngắn chúng.",
    other: "Các hướng dẫn vượt quá số ký tự {count}. Vui lòng rút ngắn chúng.",
  },
  "error.marketplace.templateAvatar": "Đầu tư của tác nhân này không hợp lệ. Vui lòng chọn lại trong cài đặt tác nhân.",
  "error.marketplace.templateSkills": {
    one: "Một tác nhân có thể công bố tối đa {count} kỹ năng. Vui lòng loại bỏ một số trong số đó.",
    other: "Một tác nhân có thể công bố tối đa {count} kỹ năng. Vui lòng loại bỏ một số trong số đó.",
  },
  "error.marketplace.templateLocalSkills": {
    one: "Một tác nhân có thể công bố tối đa {count} kỹ năng địa phương. Vui lòng loại bỏ một số trong số đó.",
    other: "Một tác nhân có thể công bố tối đa {count} kỹ năng địa phương. Vui lòng loại bỏ một số trong số đó.",
  },
  "error.marketplace.templateSkill": 'Kỹ năng "{name}" không thể công bố. Kiểm tra tên và SKILL.md của nó.',
  "error.marketplace.templateRoutines": {
    one: "Một tác nhân có thể công bố tối đa {count} quy trình. Vui lòng loại bỏ một số trong số đó.",
    other: "Một tác nhân có thể công bố tối đa {count} quy trình. Vui lòng loại bỏ một số trong số đó.",
  },
  "error.marketplace.templateRoutine": {
    one: 'Quy trình "{name}" cần một tên tối đa {count} ký tự và một hướng dẫn.',
    other: 'Quy trình "{name}" cần một tên tối đa {count} ký tự và một hướng dẫn.',
  },
  "error.marketplace.templateRoutineNoName": "không có tên",
  "error.marketplace.templateTooLarge":
    "Tác nhân này quá lớn để công bố. Hãy rút ngắn hướng dẫn, kỹ năng hoặc quy trình của nó.",
  "error.marketplace.linkInvalid": "Liên kết tác nhân không hợp lệ.",
  "error.marketplace.changedSinceOpened":
    "Tác nhân đã thay đổi sau khi bạn mở nó. Mở lại liên kết để xem phiên bản mới.",
  "error.marketplace.avatarInvalid": "Hình ảnh đại diện tác nhân không hợp lệ.",
  "error.marketplace.secretInName": "Loại bỏ địa chỉ email hoặc mật khẩu khỏi tên trước khi công bố.",
  "error.marketplace.secretInTitle": "Loại bỏ địa chỉ email hoặc mật khẩu khỏi tiêu đề trước khi công bố.",
  "error.marketplace.secretInInstructions": "Loại bỏ địa chỉ email hoặc mật khẩu khỏi hướng dẫn trước khi công bố.",
  "error.marketplace.secretInRoutine": 'Loại bỏ địa chỉ email hoặc mật khẩu khỏi quy trình "{name}" trước khi công bố.',
  "error.marketplace.secretInSkill": 'Loại bỏ địa chỉ email hoặc mật khẩu khỏi kỹ năng "{name}" trước khi công bố.',
  "error.marketplace.savedSecretInName":
    "Một từ trong tên chứa mật khẩu hoặc thông tin bí mật mà BO&CO lưu trữ. Thay đổi từ đó hoặc thông tin bí mật đó, sau đó công bố lại.",
  "error.marketplace.savedSecretInTitle":
    "Một từ trong tiêu đề chứa mật khẩu hoặc thông tin bí mật mà BO&CO lưu trữ. Thay đổi từ đó hoặc thông tin bí mật đó, sau đó công bố lại.",
  "error.marketplace.savedSecretInInstructions":
    "Một từ trong hướng dẫn chứa mật khẩu hoặc thông tin bí mật mà BO&CO lưu trữ. Thay đổi từ đó hoặc thông tin bí mật đó, sau đó công bố lại.",
  "error.marketplace.savedSecretInRoutine":
    'Một từ trong quy trình "{name}" có, hoặc chứa, mật khẩu hoặc thông tin bí mật mà BO&CO lưu trữ. Vui lòng thay đổi từ đó hoặc thông tin bí mật đó, sau đó đăng lại.',
  "error.marketplace.savedSecretInSkill":
    'Một từ trong kỹ năng "{name}" có, hoặc chứa, mật khẩu hoặc thông tin bí mật mà BO&CO lưu trữ. Vui lòng thay đổi từ đó hoặc thông tin bí mật đó, sau đó đăng lại.',
  "error.marketplace.catalogLoadFailed": "Không thể tải marketplace. Hãy thử lại.",
  "error.marketplace.templateUnreadable":
    "Chỉ định tác nhân chia sẻ này không thể được đọc. Người sở hữu có thể đã xóa nó.",
} as const satisfies PartialTranslation<typeof source>;
