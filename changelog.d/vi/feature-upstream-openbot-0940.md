### Fixed

- Đọc ghi chú BO&CO song ngữ trên trang changelog công khai để hiện từng phiên bản và các thay đổi.
- Giữ tài khoản Google MCP đã đăng nhập khi công cụ yêu cầu quyền mà BO&CO không thể cấp, đồng thời báo rõ khi đăng nhập lại không giải quyết được lỗi.
- Cho phép agent trong kênh quên các mục ghi nhớ đã chọn khi bộ nhớ kênh đầy.
- Giữ subagent OpenCode chạy nền trên thẻ trò chuyện sau khi lượt kết thúc.
- Thử gửi lại tin nhắn thiết lập Slack và Discord trên điện thoại nếu tin nhắn chưa được gửi.
- Cho phép hoàn tất cập nhật khi tác vụ kênh trong hàng đợi không thể tiếp tục.
- Xác định đường dẫn dự án Expo Widgets trước khi tạo danh mục bố cục.
- Tạm dừng hiệu ứng thú bông quảng bá Your Year khi nằm ngoài thanh bên.
- Dùng ngày ổn định cho mục ZIP của danh mục sản phẩm ở mọi múi giờ.
- Giữ tác vụ Codex ở chế độ chỉ dùng không gian làm việc trên Linux chạy sau khi lượt trò chuyện kết thúc. Trước đây, tác vụ dài có thể dừng khi BO&CO giải phóng tiến trình Codex.
- Hiển thị tên và ảnh của người nhận trong danh sách thư Đã gửi, kể cả khi dùng máy chủ đã ghép nối có hỗ trợ bản cập nhật này. Trước đây, các dòng này hiển thị người gửi.

### Added

- Mở trang changelog local từ hộp Cập nhật mới hoặc menu Trợ giúp. Đọc ghi chú chi tiết của từng phiên bản BO&CO bằng tiếng Việt hoặc tiếng Anh mà không cần mạng.
- Dùng email thử nghiệm trên điện thoại đã ghép nối với BO&CO: đọc, gửi, quản lý thư mục, bản nháp và tài khoản.
- Xoay ngang trình duyệt của agent trên điện thoại.
- Chọn BO&CO làm trợ lý kỹ thuật số mặc định trên Android và mở agent local bằng nút hoặc cử chỉ trợ lý.
- Chọn cử chỉ Back để mở thanh bên hoặc trở về danh sách Agents.

### Changed

- Cập nhật Electron lên 45.8.1 và Vite lên 8.3.8, đồng bộ bản sửa môi trường chạy và công cụ build của OpenBot 0.93.0.
- Dỡ các thư mục OpenCode không hoạt động sau mười phút nếu phiên bản OpenCode hỗ trợ và người dùng chưa đặt thời hạn khác.
- **Cài bản build BO&CO Mobile mới để dùng trình duyệt xoay ngang và Android Assistant.**
