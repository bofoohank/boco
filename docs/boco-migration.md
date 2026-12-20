# BO&CO: trạng thái phát triển

## Desktop local

Bản desktop hiện vào workspace local bằng danh tính trên máy, không yêu cầu mã đăng nhập email. Lệnh `bun run dev` chỉ mở Electron và trình phục vụ giao diện local; nó không khởi động Auth API hoặc Signal. Dữ liệu BO&CO nằm trong thư mục riêng của ứng dụng. Đăng nhập của nhà cung cấp mô hình, nếu cần, vẫn do nhà cung cấp đó quản lý.

Chạy local hoặc tạo DMG chưa ký không cần domain, Apple Team ID hay dịch vụ tài khoản. Quy trình phát hành có ký vẫn cần thông tin phát hành riêng của BO&CO.

Các phần phụ thuộc tài khoản OpenBot như credit, máy chủ đã tham gia, Mobile Connect, báo cáo qua tài khoản, ví NEAR và cập nhật tự động đã được tắt trên desktop. BO&CO tải danh sách phiên bản CLI bị chặn từ repo BOCO và dùng URL biểu tượng plugin gốc, không dùng proxy hình ảnh OpenBot. OAuth của MCP có thể dùng callback local; luồng cần relay hoặc ứng dụng OAuth đăng ký riêng của OpenBot không hoạt động. Google MCP qua broker OpenBot cũng đã tắt. Mã tương thích vẫn còn trong nguồn để giữ dữ liệu và giao thức cũ. Web và mobile chưa được chuyển sang kết nối LAN.

BO&CO bắt đầu từ bản phát hành ổn định OpenBot `v0.90.0` (commit `6716a8bd56`). Nhánh `main` giữ mã BO&CO đã kiểm tra; nhánh `dev` nhận các thay đổi tiếp theo. Remote `upstream` trỏ đến `openbot-hub/openbot`, còn `origin` trỏ đến `bofoohank/boco`.

BO&CO dùng số phiên bản desktop riêng, bắt đầu từ `0.1.0`. Số `v0.90.0` ở trên chỉ ghi lại phiên bản OpenBot tại thời điểm fork.

Những định danh nội bộ như `@openbot/*`, tên tệp và giao thức mạng cũ vẫn giữ để tương thích. Bản desktop đăng ký `boco://` với hệ điều hành; bộ đọc liên kết vẫn hiểu `openbot://` cũ nếu liên kết được chuyển trực tiếp vào BO&CO. BO&CO có app ID và thư mục dữ liệu riêng để cài song song với OpenBot. Web và mobile vẫn dùng cấu hình dịch vụ OpenBot tạm thời.

Mã nguồn hiện chỉ chọn tiếng Việt, tiếng Anh và tiếng Trung giản thể; tiếng Việt là ngôn ngữ mặc định. Tài liệu hướng dẫn chính đặt tiếng Việt trước tiếng Anh. Bản dịch giao diện cần được người dùng bản ngữ rà soát thêm. BO&CO chưa phát hành gói cài đặt, ứng dụng mobile, Docker image hoặc dịch vụ tài khoản riêng. Không phát hành mobile với URL OTA OpenBot hiện tại.

Bản desktop dùng `boco://` và không cần domain để chạy local. Web, mobile và các tích hợp cần callback công khai vẫn cần phương án kết nối riêng của BO&CO trước khi phát hành.

Quy trình phát hành desktop yêu cầu `BOCO_WEB_ORIGIN`, Apple Team ID và hồ sơ ký riêng của BO&CO. Nó sẽ dừng trước khi tạo bản phát hành nếu các giá trị này chưa có. Không dùng chứng chỉ, domain hoặc hồ sơ ký của OpenBot cho BO&CO.

Các workflow triển khai Cloudflare, OTA mobile, phát hành mobile và đăng thông báo lên kênh OpenBot chỉ chạy trong repo OpenBot. CI của BO&CO không triển khai dịch vụ production OpenBot khi cập nhật `main`. Cần cấu hình hạ tầng BO&CO riêng trước khi bật lại các workflow này.

Giấy phép và thông báo bản quyền của OpenBot nằm trong `LICENSE` và `NOTICE`.

## Nhận bản cập nhật OpenBot

Chạy `git fetch upstream --tags` để lấy tag mới. Kiểm tra bản phát hành ổn định trên GitHub, rồi hợp nhất tag đó vào `dev` để xử lý xung đột với nhận diện và bản dịch của BO&CO. Chạy các kiểm tra liên quan trước khi đưa thay đổi đã kiểm tra sang `main`. Không tự động hợp nhất `upstream/main`, vì nhánh đó có thể đi trước bản phát hành ổn định.

# BO&CO: development status

## Local desktop

The desktop now opens the local workspace with an on-device identity and does not ask for an email code. `bun run dev` starts only Electron and the local renderer server; it does not start the Auth API or Signal. BO&CO keeps its data in a separate app folder. Provider sign-in, when needed, stays with that provider.

Local use and an unsigned DMG do not need a domain, Apple Team ID, or account service. The signed release workflow still needs BO&CO's own release details.

OpenBot account features such as credits, joined servers, Mobile Connect, account mediated reports, the NEAR wallet, and automatic updates are off on desktop. BO&CO reads the blocked CLI version list from its own repository and uses original plugin icon URLs instead of the OpenBot image proxy. MCP OAuth can use a local callback. Flows that need OpenBot's relay or registered OAuth app do not work, and the OpenBot Google MCP broker is off. Compatibility code remains in the source to preserve existing data and protocols. Web and mobile have not yet moved to LAN connections.

BO&CO starts from the stable OpenBot release `v0.90.0` (commit `6716a8bd56`). The `main` branch holds verified BO&CO source; the `dev` branch takes the next changes. The `upstream` remote points to `openbot-hub/openbot`, and `origin` points to `bofoohank/boco`.

BO&CO uses its own desktop version numbers starting at `0.1.0`. The `v0.90.0` above only identifies the OpenBot release used for the fork.

Internal identifiers such as `@openbot/*`, file names, and older network protocols remain for compatibility. Desktop registers `boco://` with the operating system; its parser still accepts an old `openbot://` link passed directly to BO&CO. BO&CO has separate app IDs and data directories so it can be installed beside OpenBot. Web and mobile still use temporary OpenBot service settings.

The source now selects only Vietnamese, English, and Simplified Chinese, with Vietnamese as the default. The main user guides place Vietnamese before English. Native speakers should review the translated interface text. BO&CO has not published installers, a mobile app, a Docker image, or its own account service. Do not publish mobile with the current OpenBot OTA URL.

Desktop uses `boco://` and needs no domain for local use. Web, mobile, and integrations that require a public callback need BO&CO connection settings before release.

The desktop release workflow requires `BOCO_WEB_ORIGIN`, an Apple Team ID, and a BO&CO signing profile. It stops before a release when these values are missing. Do not use OpenBot certificates, domains, or signing profiles for BO&CO.

Cloudflare deployment, mobile OTA, mobile publishing, and OpenBot channel announcement workflows run only in the OpenBot repository. BO&CO CI does not deploy OpenBot production services when `main` changes. Set up BO&CO infrastructure before enabling these workflows for this repository.

The OpenBot license and copyright notices remain in `LICENSE` and `NOTICE`.

## Getting OpenBot updates

Run `git fetch upstream --tags` to get new tags. Check the latest stable GitHub release, then merge that tag into `dev` and resolve conflicts with BO&CO branding and translations. Run the relevant checks before moving the verified change to `main`. Do not merge `upstream/main` automatically; it may be ahead of the stable release.
