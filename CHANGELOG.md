# Ghi chú phát hành / Changelog

## Tiếng Việt

Các thay đổi quan trọng của BO&CO được ghi ở đây bằng tiếng Việt và tiếng Anh. Dự án dùng
[Semantic Versioning](https://semver.org/). Ghi chú cho phiên bản tiếp theo nằm trong
[`changelog.d/`](changelog.d/README.md).

BO&CO bắt đầu lịch sử phiên bản riêng tại `0.1.0`. Lịch sử OpenBot trước khi tách dự án nằm trong
[kho lưu trữ ghi chú upstream](docs/upstream-openbot-changelog.md).

### [Unreleased]

### [0.2.0] - 2026-12-23

#### Mới

- Dùng BO&CO mà không cần tài khoản OpenBot. Cuộc trò chuyện, tệp và cơ sở dữ liệu vẫn nằm trên máy chạy BO&CO.
- Dùng mã gồm 6 chữ số để ghép nối điện thoại hoặc trình duyệt trong mạng riêng. Trình duyệt đã ghép nối có thể mở toàn bộ không gian làm việc.
- Tạo và cài đặt plugin cục bộ từ tệp khai báo trên GitHub, rồi dùng các lệnh bắt đầu bằng dấu / của plugin trong cuộc trò chuyện.
- Chạy /graphify trong thư mục của tác nhân để tạo đồ thị mã nguồn và mở báo cáo mà không dùng token của mô hình.
- Duyệt và cài đặt 29 tác nhân và 41 kỹ năng trong danh mục có sẵn mà không cần dịch vụ tài khoản.
- Thêm tiện ích Màn hình chính trên điện thoại do tác nhân tạo.
- Dùng lệnh /git để xem hướng dẫn từng bước khi xem xét, lập kế hoạch, phê duyệt và thực hiện các thao tác Git.
- Mở thư mục của tác nhân trong mục Tệp. Mỗi thẻ CMD có trình dòng lệnh và thư mục làm việc riêng.
- Xem mức sử dụng CPU và bộ nhớ của BO&CO bên cạnh mức sử dụng của toàn máy. Số liệu của BO&CO bao gồm cả các tiến trình con của tác nhân.

#### Cải tiến

- Có thể cài BO&CO song song với OpenBot. Các hồ sơ BoCo và BoCo-Dev mới dùng boco.db và lưu dữ liệu riêng biệt.
- BO&CO mở liên kết email bằng boco://email. Ứng dụng và các trình kết nối đều hiển thị tên BO&CO.
- Tiếng Việt là ngôn ngữ mặc định. Bạn cũng có thể chọn tiếng Anh hoặc tiếng Trung giản thể. Tác nhân trả lời, chào hỏi và trò chuyện bằng giọng nói theo ngôn ngữ đã chọn.
- Kho ứng dụng có nút riêng trên thanh điều hướng của ứng dụng máy tính. Danh mục hiển thị hình ảnh của plugin.
- Trình duyệt đã ghép nối có thể truyền tệp trong cuộc trò chuyện và Thư viện qua phiên kết nối cục bộ được mã hóa, cấp mã ghép nối mới và tự thu hồi quyền truy cập.
- Mục Cài đặt > Cập nhật hiển thị phiên bản đã cài, loại bản dựng và ghi chú phát hành ngay cả khi ngoại tuyến. Chức năng kiểm tra cập nhật vẫn tắt cho đến khi BO&CO được phát hành.
- BO&CO ẩn các công cụ cần dịch vụ tài khoản cũ và tắt chức năng xuất bản trang web lên đám mây của các tác nhân cục bộ.
- BO&CO tích hợp các cải tiến về cuộc trò chuyện và tác nhân từ OpenBot 0.92.0, đồng thời giữ nguyên dữ liệu và plugin cục bộ.
- Kho mã BO&CO đã ngừng chạy các quy trình triển khai OpenBot lên Cloudflare không còn sử dụng.

#### Sửa lỗi

- Trình duyệt đã ghép nối giữ kết nối khi bạn nhập tin nhắn và hiển thị nội dung trò chuyện ngay sau lần đồng bộ đầu tiên mà không phải chờ sự kiện tiếp theo.
- Cuộc trò chuyện trên ứng dụng máy tính và trình duyệt hiển thị đúng tên chủ sở hữu máy chủ cục bộ khi họ gửi tin nhắn.
- Lệnh /graphify dùng thư mục hiện tại khi bạn không nhập đường dẫn. Các lệnh /git xuất hiện khi bạn bắt đầu cuộc trò chuyện mới bằng dấu /.
- Mục Cài đặt > Cập nhật hiển thị đúng phiên bản BO&CO thay vì phiên bản Electron.
- Đã sửa các nhãn và tiêu đề mục bằng tiếng Việt trên máy tính và thiết bị di động.
- Ứng dụng di động giải thích vì sao bạn không thể cập nhật khi BO&CO chưa có máy chủ cập nhật OTA.
- Cập nhật Vite lên 8.3.7 để sửa lỗi GHSA-p4f5-76q4-ffq7 trên máy chủ phát triển.

### [0.1.0] - 2026-12-20

#### Mới

- BO&CO bắt đầu từ một nhánh riêng của OpenBot 0.90.0 và có lịch sử phiên bản riêng.

## English

Notable changes to BO&CO appear here in Vietnamese and English. The project follows
[Semantic Versioning](https://semver.org/). Notes for the next release are in
[`changelog.d/`](changelog.d/README.md).

BO&CO starts its own version history at `0.1.0`. The OpenBot history before the fork is in
[the upstream changelog archive](docs/upstream-openbot-changelog.md).

### [Unreleased]

### [0.2.0] - 2026-12-23

#### Added

- Use BO&CO without an OpenBot account. Chats, files, and the database stay on the local host.
- Pair a phone or private-network browser with a six-digit code. The paired browser can open the full workspace.
- Create and install local plugins from GitHub manifests, then use their slash commands in chat.
- Run /graphify on an agent folder to build a code graph and open its report without model tokens.
- Browse the built-in catalog and install any of its 29 agents and 41 skills without an account service.
- Add mobile Home Screen widgets that agents can create.
- Use guided /git commands to review, plan, approve, and run Git actions.
- Open agent folders in Files and use separate CMD tabs that keep their own shell and folder.
- Show BO&CO CPU and memory use beside machine usage, including agent child processes.

#### Changed

- Install BO&CO beside OpenBot. New BoCo and BoCo-Dev profiles use boco.db and keep their data separate.
- Open BO&CO email links with boco://email and show BO&CO names in the app and its connectors.
- Use Vietnamese by default, with English and Simplified Chinese available. Agents follow the selected language in replies, greetings, and voice.
- Put the Marketplace on the desktop page rail and show plugin pictures in the catalog.
- Let a paired browser transfer chat and Library files through an encrypted local session, issue another pairing code, and revoke its access.
- Show the installed version, build type, and offline release notes in Settings > Updates. Update checks stay off until BO&CO is released.
- Hide tools that require the former account service and disable cloud site publishing in local BO&CO agents.
- Bring OpenBot 0.92.0 chat and agent improvements into BO&CO while keeping local data and plugins.
- Stop unused OpenBot Cloudflare deployment workflows in the BO&CO repository.

#### Fixed

- Keep the paired browser connected while typing and show its first chat sync without waiting on a second event.
- Show messages from the local owner as that owner in desktop and browser chats.
- Use the current folder for /graphify when no path is given and show /git commands when a new chat starts with a slash.
- Show the BO&CO version instead of the Electron version in Settings > Updates.
- Correct Vietnamese labels and section headings on desktop and mobile.
- Explain when mobile updates are unavailable because BO&CO has no OTA update server.
- Update Vite to 8.3.7 to fix GHSA-p4f5-76q4-ffq7 in the development server.

### [0.1.0] - 2026-12-20

#### Added

- BO&CO starts as a fork of OpenBot 0.90.0 with its own version history.
