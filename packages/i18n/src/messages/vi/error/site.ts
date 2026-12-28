import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/site";

export const messages = {
  "error.site.absolutePath": "Chọn đường dẫn thư mục tuyệt đối của trang web.",
  "error.site.rootSymlink": "Symlinks không được phép trong các trang web được lưu trữ.",
  "error.site.notDirectory": "Nguồn trang web phải là một thư mục.",
  "error.site.outsideWorkspace": "Trang web phải nằm trong thư mục làm việc của tác nhân này hoặc BO&CO Shared.",
  "error.site.packageJsonInvalid": "Tệp package.json của dự án trang web không hợp lệ.",
  "error.site.astroServerOutput": "Astro phải sử dụng đầu ra tĩnh.",
  "error.site.astroAdapter": "Các adapter của Astro và tích hợp React không được phép.",
  "error.site.astroApiRoutes": "Các route API và hành động server của Astro không được phép.",
  "error.site.astroMiddleware": "Middleware và nguồn server của Astro không được phép.",
  "error.site.astroNotBuilt": "Xây dựng dự án Astro trước. Thư mục dist/ hiện có là bắt buộc.",
  "error.site.astroDistNotDirectory": "Thư mục dist/ của Astro phải là một thư và thực tế.",
  "error.site.astroDistOutside": "Thư mục dist/ của Astro phải nằm bên trong thư mục dự án.",
  "error.site.directoryOutsideRoot": "Các thư mục trang web phải nằm trong gốc nguồn.",
  "error.site.siteTooLarge": "Trang web vượt quá giới hạn 2 MB.",
  "error.site.missingIndex": "Gốc trang web phải chứa index.html.",
  "error.site.symlink": "Chỉ định thư mục không được phép: {name}",
  "error.site.unsupportedEntry": "Đối tượng trang web không được hỗ trợ: {name}",
  "error.site.tooManyFiles": "Một trang web có thể chứa tối đa {limit} tập tin.",
  "error.site.hiddenFile": "Tệp ẩn không được phép: {path}",
  "error.site.unsafePath": "Đường dẫn tệp này không được phép: {path}",
  "error.site.secretFile": "Chứng chỉ, khóa riêng tư và nguồn máy chủ không được phép: {path}",
  "error.site.fileType": "Loại tệp này không được phép: {path}",
  "error.site.fileOutsideRoot": "Tệp trang web phải nằm trong gốc nguồn: {path}",
  "error.site.fileTooLarge": "Một tệp vượt quá giới hạn 1 MB: {path}",
  "error.site.uploadReleased":
    "BO&CO đã giải phóng chỗ dành cho trang web. Lần xuất bản tiếp theo sẽ tải lên lại từ đầu. {reason}",
  "error.site.uploadUnconfirmed":
    "Kiểm tra danh sách trang web. Nếu không thấy trang, hãy giữ BO&CO chạy và thử lại trên cùng máy tính hoặc máy chủ với cùng tệp và cài đặt. Lượt tải lên chưa hoàn tất có thể giữ một chỗ trong tối đa {minutes} phút mà không xuất hiện trong danh sách. {reason}",
  "error.site.hiddenUploadLimit":
    "Một lượt tải lên chưa hoàn tất đang giữ một chỗ trong tối đa {minutes} phút và chưa có trong danh sách trang web. Để hoàn tất, hãy xuất bản lại cùng các tệp. {reason}",
  "error.site.serverLimit": {
    one: "Tác nhân này đã đạt giới hạn số lượng trang {count} đang hoạt động. Để đăng xuất một trang mới, xóa một trang hoặc sử dụng máy chủ đám mây có gói dịch vụ chứa nhiều trang hơn.",
    other:
      "Tác nhân này đã đạt giới hạn số lượng trang {count} đang hoạt động. Để đăng xuất một trang mới, xóa một trang hoặc sử dụng máy chủ đám mây có gói dịch vụ chứa nhiều trang hơn.",
  },
  "error.site.sharedLimit":
    "Máy chủ của tài khoản bạn không có gói dịch vụ chia sẻ các trang đang hoạt động, và tất cả đều đang được sử dụng. Để đăng xuất một trang ở đây, xóa một trang trên một trong các máy chủ này, thêm người dùng vào giấy phép của bạn, hoặc sử dụng máy chủ đám mây có gói dịch vụ chứa nhiều trang hơn.",
  "error.site.accountLimit":
    "Tài khoản của bạn có số lượng trang đang hoạt động tối đa trên tất cả các máy chủ: {count}. Để đăng xuất một trang mới, xóa một trang.",
  "error.site.unlinkedLimit": {
    one: "Máy tính này không phải là máy chủ, và tài khoản của nó đã đạt giới hạn số lượng trang {count} đang hoạt động. Để đăng xuất một trang mới, xóa một trang hoặc sử dụng máy chủ đám mây có gói dịch vụ chứa nhiều trang hơn.",
    other:
      "Máy tính này không phải là máy chủ, và tài khoản của nó đã đạt giới hạn số lượng trang {count} đang hoạt động. Để đăng xuất một trang mới, xóa một trang hoặc sử dụng máy chủ đám mây có gói dịch vụ chứa nhiều trang hơn.",
  },
} as const satisfies PartialTranslation<typeof source>;
