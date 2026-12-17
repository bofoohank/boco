# BO&CO: trạng thái phát triển

## Desktop local

Bản desktop hiện vào workspace local bằng danh tính trên máy, không yêu cầu mã đăng nhập email. Lệnh `bun run dev` chỉ mở Electron và trình phục vụ giao diện local; nó không khởi động Auth API hoặc Signal. Dữ liệu BO&CO nằm trong thư mục riêng của ứng dụng. Đăng nhập của nhà cung cấp mô hình, nếu cần, vẫn do nhà cung cấp đó quản lý.

Chạy local hoặc tạo DMG chưa ký không cần domain, Apple Team ID hay dịch vụ tài khoản. Quy trình phát hành có ký vẫn cần thông tin phát hành riêng của BO&CO.

Các phần phụ thuộc tài khoản OpenBot như credit, máy chủ đã tham gia, Mobile Connect và cập nhật tự động đã được tắt trên desktop. Mã tương thích vẫn còn trong nguồn để giữ dữ liệu và giao thức cũ; không dùng nó làm cơ chế đăng nhập desktop. Tích hợp cần dịch vụ OpenBot, gồm một số luồng OAuth, chưa có phương án local và không nên dùng trong chế độ này. Web và mobile chưa được chuyển sang kết nối LAN.

BO&CO bắt đầu từ bản phát hành ổn định OpenBot `v0.90.0` (commit `6716a8bd56`). Nhánh `main` giữ mã BO&CO đã kiểm tra; nhánh `dev` nhận các thay đổi tiếp theo. Remote `upstream` trỏ đến `openbot-hub/openbot`, còn `origin` trỏ đến `bofoohank/boco`.

Giai đoạn đầu đã giữ các chức năng và dịch vụ hiện có. Những định danh đã phát hành như `openbot://`, `@openbot/*` và giao thức mạng vẫn giữ nguyên để tránh làm hỏng kết nối. BO&CO có app ID, thư mục dữ liệu desktop và mobile riêng để cài song song với OpenBot. Web, mobile và một số tích hợp vẫn dùng dịch vụ OpenBot theo cấu hình tạm thời; desktop đã chuyển sang chế độ local nêu trên.

Mã nguồn hiện chỉ chọn tiếng Việt, tiếng Anh và tiếng Trung giản thể; tiếng Việt là ngôn ngữ mặc định. Tài liệu hướng dẫn chính đặt tiếng Việt trước tiếng Anh. Bản dịch giao diện cần được người dùng bản ngữ rà soát thêm. BO&CO chưa phát hành gói cài đặt, ứng dụng mobile, Docker image hoặc dịch vụ tài khoản riêng. Không phát hành mobile với URL OTA OpenBot hiện tại.

BO&CO vẫn dùng liên kết `openbot://` cho dịch vụ tài khoản tạm thời. Khi cài song song hai ứng dụng, hệ điều hành có thể mở liên kết đó bằng OpenBot thay vì BO&CO. Trước khi phát hành độc lập, BO&CO cần domain, cơ chế callback và URL OTA riêng.

Quy trình phát hành desktop yêu cầu `BOCO_WEB_ORIGIN`, Apple Team ID và hồ sơ ký riêng của BO&CO. Nó sẽ dừng trước khi tạo bản phát hành nếu các giá trị này chưa có. Không dùng chứng chỉ, domain hoặc hồ sơ ký của OpenBot cho BO&CO.

Các workflow triển khai Cloudflare, OTA mobile, phát hành mobile và đăng thông báo lên kênh OpenBot chỉ chạy trong repo OpenBot. CI của BO&CO không triển khai dịch vụ production OpenBot khi cập nhật `main`. Cần cấu hình hạ tầng BO&CO riêng trước khi bật lại các workflow này.

Giấy phép và thông báo bản quyền của OpenBot nằm trong `LICENSE` và `NOTICE`.

## Nhận bản cập nhật OpenBot

Chạy `git fetch upstream --tags` để lấy tag mới. Kiểm tra bản phát hành ổn định trên GitHub, rồi hợp nhất tag đó vào `dev` để xử lý xung đột với nhận diện và bản dịch của BO&CO. Chạy các kiểm tra liên quan trước khi đưa thay đổi đã kiểm tra sang `main`. Không tự động hợp nhất `upstream/main`, vì nhánh đó có thể đi trước bản phát hành ổn định.

# BO&CO: development status

## Local desktop

The desktop now opens the local workspace with an on-device identity and does not ask for an email code. `bun run dev` starts only Electron and the local renderer server; it does not start the Auth API or Signal. BO&CO keeps its data in a separate app folder. Provider sign-in, when needed, stays with that provider.

Local use and an unsigned DMG do not need a domain, Apple Team ID, or account service. The signed release workflow still needs BO&CO's own release details.

OpenBot account features such as credits, joined servers, Mobile Connect, and automatic updates are off on desktop. Compatibility code remains in the source to preserve existing data and protocols; it is not used for desktop email sign-in. Integrations that need OpenBot services, including some OAuth flows, do not yet have a local replacement and should not be used in this mode. Web and mobile have not yet moved to LAN connections.

BO&CO starts from the stable OpenBot release `v0.90.0` (commit `6716a8bd56`). The `main` branch holds verified BO&CO source; the `dev` branch takes the next changes. The `upstream` remote points to `openbot-hub/openbot`, and `origin` points to `bofoohank/boco`.

The initial phase retained existing features and services. Released identifiers such as `openbot://`, `@openbot/*`, and network protocols remain unchanged to preserve connectivity. BO&CO has separate desktop and mobile app IDs and data directories so it can be installed beside OpenBot. Web, mobile, and some integrations still use OpenBot services temporarily; desktop now uses the local mode described above.

The source now selects only Vietnamese, English, and Simplified Chinese, with Vietnamese as the default. The main user guides place Vietnamese before English. Native speakers should review the translated interface text. BO&CO has not published installers, a mobile app, a Docker image, or its own account service. Do not publish mobile with the current OpenBot OTA URL.

BO&CO still uses `openbot://` links for the temporary account service. When both apps are installed, the operating system may open such a link in OpenBot instead of BO&CO. Independent distribution needs a BO&CO domain, callback flow, and OTA URL.

The desktop release workflow requires `BOCO_WEB_ORIGIN`, an Apple Team ID, and a BO&CO signing profile. It stops before a release when these values are missing. Do not use OpenBot certificates, domains, or signing profiles for BO&CO.

Cloudflare deployment, mobile OTA, mobile publishing, and OpenBot channel announcement workflows run only in the OpenBot repository. BO&CO CI does not deploy OpenBot production services when `main` changes. Set up BO&CO infrastructure before enabling these workflows for this repository.

The OpenBot license and copyright notices remain in `LICENSE` and `NOTICE`.

## Getting OpenBot updates

Run `git fetch upstream --tags` to get new tags. Check the latest stable GitHub release, then merge that tag into `dev` and resolve conflicts with BO&CO branding and translations. Run the relevant checks before moving the verified change to `main`. Do not merge `upstream/main` automatically; it may be ahead of the stable release.
