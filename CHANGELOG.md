# Ghi chú phát hành / Changelog

## Tiếng Việt

Các thay đổi quan trọng của BO&CO được ghi ở đây bằng tiếng Việt và tiếng Anh. Dự án dùng
[Semantic Versioning](https://semver.org/). Ghi chú cho phiên bản tiếp theo nằm trong
[`changelog.d/`](changelog.d/README.md).

BO&CO bắt đầu lịch sử phiên bản riêng tại `0.1.0`. Lịch sử OpenBot trước khi tách dự án nằm trong
[kho lưu trữ ghi chú upstream](docs/upstream-openbot-changelog.md).

### [Unreleased]

### [0.3.2] - 2026-12-27

#### Mới

- Thêm Claude Opus 5.6 và Claude Sonnet 5.6 vào danh sách mô hình tích hợp, đồng thời ước tính chi phí token khi nhà cung cấp không báo chi phí.
- Hiện dung lượng ổ đĩa trong bảng tài nguyên máy chủ và mở Lưu trữ từ nút ổ đĩa.
- Kết nối Paper Cloud qua luồng đăng nhập MCP local mà không cần cài Paper Desktop.
- Thêm trang Mô hình và mức suy luận trong thiết lập tác nhân để đổi một hoặc nhiều tác nhân, có Hoàn tác khi mô hình chưa bị đổi tiếp.
- Hỏi trước khi tác nhân tự giải kiểm tra bảo mật của trang mà nó chưa thử, ghi nhớ quyền theo tác nhân và trang, cho thu hồi bằng cách xóa bộ nhớ. Cập nhật cả máy chủ.
- Thiết lập desktop local bằng câu hỏi trong chat và ghim các trang phù hợp với công việc đã chọn.
- Đề xuất ba tác nhân chuyên môn từ lịch sử provider cục bộ có giới hạn. Chỉ tạo tác nhân được chọn và chờ bạn bắt đầu công việc đầu tiên.
- Đề xuất công việc hằng tuần để bạn xem lại. Chỉ tạo lịch khi bạn lưu và có quyền cần thiết trên máy chủ.
- Hiện tối đa bốn lựa chọn đầu chat, gồm kết nối hộp thư khi được hỗ trợ; ẩn khi bạn soạn hoặc gửi tin nhắn.
- Hỏi về thông báo desktop sau công việc đầu tiên của người dùng.
- Hiện cảnh khinh khí cầu thiết lập với tên bạn, tác nhân được chọn và hỗ trợ giảm chuyển động.

#### Cải tiến

- Khi ứng dụng báo đã hiển thị sơ đồ nhưng BO&CO không thể hiển thị, tác nhân sẽ đưa sơ đồ vào cuộc trò chuyện.
- Bỏ Excalidraw khỏi danh mục Ứng dụng mặc định cho tới khi BO&CO có thể hiển thị giao diện của ứng dụng MCP. Các kết nối đã cài vẫn dùng được.
- Bỏ HeyReach khỏi danh mục Ứng dụng mặc định vì dịch vụ này không cho BO&CO đăng nhập. Các kết nối đã cài vẫn dùng được.
- Dùng mức suy nghĩ Trung bình mặc định cho Claude Opus 5.6 và Claude Sonnet 5.6. Giữ lựa chọn đã lưu.
- Dừng tiến trình tìm kiếm chat sau mười phút không dùng và khởi động lại khi có tìm kiếm mới.
- Dừng sớm hơn các tiến trình nhà cung cấp không được dùng sau khi khởi động. Giữ danh sách mô hình và khởi động lại khi cần.
- Dùng Claude Sonnet 5.6 cho tác nhân Claude mới. Giữ mô hình đã lưu và dùng mô hình nhẹ khi kiểm tra mức sử dụng tài khoản.
- Hiện trạng thái sửa tệp ngay khi Claude bắt đầu ghi đầu vào công cụ. Cập nhật host cho tác nhân trên máy chủ đã tham gia.
- Hiện trạng thái sửa tệp của Pi trước khi nhận đủ nội dung tệp. Cập nhật host cho tác nhân trên máy chủ đã tham gia.
- Dùng giao diện checkbox chung trong ứng dụng, web, tiện ích và trang giá; ô chọn trong danh sách tác nhân có màu của tác nhân.
- Hiện dấu gạch ở ô chọn tất cả khi mới chọn một phần danh sách.
- Dùng kiểu checkbox chung cho danh sách công việc trong trang dashboard được xuất bản lại.
- Cho liên kết tệp dùng chiều rộng tin nhắn và rút gọn tên dài ở giữa để giữ phần đầu cùng đuôi tệp.
- Tạm dừng chuyển động trang trí sau một phút không thao tác và chạy lại khi có thao tác mới.
- Dùng Bun 1.5.0 được quản lý để chạy máy chủ MCP khi không có Node. Dung lượng tải về và cài đặt lớn hơn.
- Tải catalog ngôn ngữ của tiến trình chính desktop khi cần để giảm bộ nhớ, giữ tiếng Anh làm phương án dự phòng.
- Khi bật phân tích sản phẩm, bổ sung tổng bộ nhớ/CPU của các máy chủ local khác và tỷ lệ mẫu ghi nhận từng provider đang hoạt động.
- Làm chấm suy nghĩ trên tác nhân chuyển động mượt hơn, giữ chế độ giảm chuyển động và giới hạn hoạt ảnh khi nhàn rỗi.

#### Sửa lỗi

- Hiển thị kết quả kiểm tra cập nhật hoàn tất khi cửa sổ BO&CO vẫn đang tải.
- Hoàn tất việc xóa tác nhân khi nhà cung cấp không phản hồi; chờ tối đa 15 giây cho mỗi bước của nhà cung cấp.
- Hiển thị khi tác nhân kết thúc mà không trả lời sau khi tự rút gọn ngữ cảnh, và dùng mô hình dự phòng nếu đã đặt. Lệnh `/compact` do người dùng gọi vẫn kết thúc yên lặng.
- Đưa văn bản và tên tệp của tin nhắn cũ cho tác nhân khi bạn trả lời tin nhắn đó.
- Giữ tin nhắn của tác nhân khác trong hàng đợi khi tác nhân nhận bắt đầu cuộc trò chuyện mới.
- Thử cách kết nối MCP mới khi cách kết nối cũ bị lỗi.
- Bắt đầu một lượt workflow cho mỗi email mới, kể cả khi nhiều email đến gần nhau.
- Đưa tin nhắn dài trong chat được kết nối cho tác nhân tới giới hạn của trang, thay vì cắt mọi tin nhắn ở 2.000 ký tự.
- Giữ tệp trong tin nhắn chưa gửi sau khi tải lại cửa sổ hoặc khởi động lại ứng dụng. Nếu tệp không còn, khung tin nhắn yêu cầu đính kèm lại trước khi gửi.
- Tiếp tục tải tệp lên máy chủ đã tham gia sau khi kết nối thay đổi. Máy chủ xóa phần tệp đã giữ khi phiên kết thúc.
- Giải thích vì sao tác nhân tiếp tục công việc đã bắt đầu bằng mô hình dự phòng khi đạt giới hạn sử dụng dù đã bật Hỏi trước khi chuyển đổi.
- Giữ nguyên hướng dẫn dài của routine khi tác nhân sửa. Danh sách routine giờ yêu cầu tác nhân đọc toàn bộ hướng dẫn trước.
- Hiển thị kênh trống sau khi Xóa lịch sử trên máy chủ đã tham gia, kể cả khi kênh có hơn 100 tin nhắn.
- Giữ toàn bộ hướng dẫn của tác nhân Claude sau khi chat được tóm tắt.
- Cảnh báo trước khi gửi bản nháp Gmail nếu Gmail đổi liên kết thành liên kết chuyển hướng của Google. Báo cho tác nhân biết các liên kết gốc đã bị đổi.
- Cho phép tác nhân sửa hoặc xóa bảng dùng chung sau khi tác nhân sở hữu bảng đã bị xóa, khi người dùng yêu cầu. Bảng của tác nhân còn tồn tại vẫn được bảo vệ.
- Giữ trang Lịch trình phản hồi tốt khi máy chủ có nhiều lượt chạy routine.
- Bắt đầu chat với tác nhân ACP tùy chỉnh mà không kiểm tra trước mức suy luận của mọi mô hình.
- Khi tác nhân không thể dùng CRM vì thành viên nhóm có thể thấy tác nhân, hướng dẫn sẽ chỉ tới Cài đặt máy chủ > Quyền. Trước đây, hướng dẫn nêu mục Vai trò không tồn tại.
- Cho kết nối ứng dụng thêm thời gian trên mạng chậm. Trước đây, đăng nhập ứng dụng MCP có thể dừng dù trình duyệt vẫn hoạt động.
- Thanh địa chỉ chỉ gợi ý tab đang mở trong cùng hồ sơ trình duyệt. Trước đây, thanh địa chỉ có thể chuyển sang tab trong hồ sơ của tác nhân khác.
- Thử lại việc đọc mức sử dụng Gemini trong khi Google xác minh tài khoản.
- Bỏ qua đoạn im lặng trong bản chép lời Whisper.
- Tách riêng các phiên điều khiển máy tính dùng chung và kết thúc chúng khi lượt làm việc kết thúc.
- Giữ thanh điều khiển trình duyệt trong tầm nhìn khi mở trang trình duyệt đầy đủ.
- Gửi kết quả kênh Claude một lần khi tác nhân kết thúc lượt.
- Hiển thị nút cấp quyền của webhook khi bí mật mới còn đang hiện.
- Áp dụng hướng dẫn ACP vừa sửa vào tin nhắn kế tiếp.
- Xử lý yêu cầu hình ảnh gửi tới mô hình OpenCode chỉ nhận văn bản mà không làm mất cuộc trò chuyện.
- Giải thích lỗi thanh toán của nhà cung cấp tùy chỉnh không cần khóa và lỗi dịch vụ OpenCode cục bộ bị chặn.
- Dùng tài khoản và mô hình của tác nhân gọi khi tạo tác nhân khác.
- Giữ các nhà cung cấp khả dụng khi shell đăng nhập phản hồi chậm sau lúc máy thức dậy.
- Tiếp tục phiên ACP đang bận sau khi lượt đã dừng giải phóng phiên.
- Báo cho tác nhân biết khóa API vừa xóa vẫn còn trong Vault.
- Nhận JSON webhook với kiểu nội dung kết thúc bằng `+json`.
- Dùng tệp chứng chỉ của hệ thống để đọc video trực tuyến khi tệp đã được đặt.
- Hiện lại vòng mức sử dụng của nhà cung cấp sau lần kiểm tra đầu thất bại khi đổi tài khoản.
- Giữ thanh công cụ Hướng dẫn không trong suốt khi văn bản cuộn phía dưới.
- Giữ phần cài đặt routine dài trong bảng điều khiển tác nhân.
- Báo Cursor chưa được cài khi đường dẫn `cursor-agent` chạy một chương trình khác.
- Dừng cập nhật ảnh chụp trang trình duyệt lặp lại khi trang không có nội dung mới.
- Cho tác nhân ChatGPT dùng công cụ của máy chủ MCP trả lời bước khởi tạo bằng HTTP 200.
- Hiển thị bản xem trước HTML theo cỡ chữ của chat và giữ nội dung dài trong thẻ.
- Hiển thị các bước tiến độ công việc do tác nhân Gemini gửi.
- Giữ câu trả lời của Claude theo ngôn ngữ BO&CO sau thông báo của tác vụ nền.
- Kiểm tra lại mức sử dụng khi giới hạn được đặt lại bên ngoài BO&CO để tin nhắn đang chờ có thể tiếp tục.
- Không để Dynamic Island lấy thao tác ngoài vùng hiển thị trên XWayland.
- Cho tác nhân biết cách tìm mô hình đã tắt khi danh sách đó quá dài.
- Giữ Devin kết nối khi BO&CO khởi động từ Devin Desktop hoặc Windsurf.
- Bắt đầu tin nhắn Grok sau khi tác nhân Grok khác đóng phiên không hoạt động.
- Giải thích khi Cursor mất kết nối do kết nối bị treo.
- Cho tác nhân Cursor với quyền chỉ dùng Workspace đọc trang web mà không hỏi thêm qua thẻ quyền.
- Đưa cập nhật được tác nhân khác yêu cầu vào chat của chính tác nhân gửi.
- Hiển thị cảnh báo sandbox Claude khi lệnh Bash không khởi động được trên Linux.
- Cho thành viên kênh hỏi tác nhân đã gửi yêu cầu hiện tại.
- Giải thích khi không mở được chế độ xem trình duyệt của máy chủ đã tham gia và cho phép thử lại.
- Báo lỗi rõ ràng cho tác nhân khi công cụ cài đặt, Kho ứng dụng hoặc dữ liệu dùng chung nhận đầu vào sai.
- Báo cho tác nhân khi công việc mà nó bắt đầu đang ở hàng đợi và lý do phải chờ.
- Cho các mô hình Gemini và DeepSeek trong OpenCode thêm thời gian để bắt đầu trả lời dài.
- Chạy script kiểm tra routine PowerShell `.ps1` trên Windows.
- Giải thích khi OpenCode viết lời gọi công cụ dưới dạng văn bản JSON thay vì câu trả lời.
- Giữ bước tự kiểm tra hoàn tất trong phạm vi người dùng đã yêu cầu.
- Báo Gemini mất kết nối mà không xác định Google là kết nối bị lỗi.
- Giữ vị trí của dòng lịch sử khi tải tin nhắn cũ để chat không bị nhảy.
- Cho phép tắt nhà cung cấp sau khi mở trình tạo workflow; tác nhân đang dùng nhà cung cấp vẫn ngăn thao tác này.
- Từ chối câu hỏi của tác nhân khi các lựa chọn che mất nội dung người dùng cần để quyết định.
- Giữ biểu mẫu đăng nhập, thanh toán hoặc liên hệ của tác nhân khi bạn gửi tin nhắn chat khác.
- Đưa thẻ đăng nhập MCP vào chat chính khi tác vụ cần kết nối.
- Từ chối biểu mẫu đăng nhập Vault cho địa chỉ không phải trang web hoặc địa chỉ chứa thông tin đăng nhập.
- Hiển thị lỗi đầu vào rõ ràng trên máy chủ đã tham gia khi thẻ Vault từ chối giá trị cần lưu.
- Đặt lựa chọn trả lời dài phía dưới câu hỏi trong thẻ xác nhận.
- Đề xuất máy chủ trực tuyến khác khi máy chủ đang mở ngoại tuyến trong ứng dụng web.
- Mở máy chủ đang hiển thị khi máy chủ đã lưu bị ẩn lúc khởi động ứng dụng web.
- Tải lại câu trả lời bị lỡ trong chat mở trên máy chủ đã tham gia sau khi kết nối chậm hoặc khi quay lại ứng dụng.
- Kết thúc tìm kiếm rộng khi nguồn mới không còn thêm kết quả.
- Báo cho tác nhân biết vì sao tin nhắn của nó phải chờ tác nhân khác đang bận.
- Giữ tác nhân ở mô hình dự phòng khi bạn chọn mô hình đó trong lúc giới hạn sử dụng hoặc nhà cung cấp gặp lỗi.
- Giải thích rằng đăng nhập Claude cần gói có Claude Code và đưa ra lựa chọn dùng khóa API Anthropic.
- Ẩn quyền chỉ dùng Workspace khi Windows hoặc Linux không thể áp dụng quyền đó cho nhà cung cấp đã chọn.
- Kết nối máy chủ MCP có dịch vụ đăng nhập không cấp refresh token.
- Hiển thị tệp của luồng đang mở trong chat, gồm bảng tệp trống cho luồng nháp mới.
- Hiển thị khi tác nhân chờ chuyển sang mô hình dự phòng sau lỗi nhà cung cấp.
- Tránh chồng chữ số tiền trên thanh trượt Mua tín dụng trong cửa sổ hẹp.
- Hiển thị đúng kết quả khi OpenCode nén chat mà không gửi dấu kết thúc.
- Chuyển tác nhân Gemini sang mô hình dự phòng khi Google báo hết hạn mức nhưng chưa kết thúc yêu cầu đang mở.
- Chuyển tin nhắn Gemini sang mô hình dự phòng khi Google trả lỗi 404 cho mô hình đã trả lời trước đó trong phiên.
- Trả kết quả công cụ MCP của BO&CO ở dạng thường khi nhà cung cấp Gemini bỏ qua luồng tiến trình.
- Loại khối suy luận của Hermes khỏi câu trả lời và bản xem trước trong danh sách tác nhân.
- Cho tác nhân OpenCode đọc hướng dẫn Computer Use trước khi điều khiển ứng dụng.
- Giữ trang trình duyệt mở khi tác nhân mở cho bạn với `keep: true`.
- Chạy thời điểm gần nhất bị lỡ của lịch sau khi khởi động lại làm gián đoạn lần chạy trước.
- Tiếp tục yêu cầu Gemini một lần khi Google từ chối giữa chừng, không lặp lại hành động đã hoàn tất.
- Cho tác nhân kết thúc lượt nhận kết quả kênh mà không gửi thêm tin khi không có thông tin mới cho người dùng.
- Điều chỉnh chiều cao biểu đồ Sankey trên trang Dashboard khi có nhiều mục và giữ nhãn không chồng lên nhau.
- Giới hạn thời gian Computer Use chờ khi ứng dụng Windows không phản hồi thao tác bấm.
- Dừng tiến trình con của nhà cung cấp khi BO&CO thoát bất thường trên Linux.
- Khôi phục thao tác Computer Use sau khi phiên cổng Wayland trên Linux kết thúc.
- Chọn nơi lưu tệp từ máy chủ đã kết nối trước khi bắt đầu tải xuống.
- Hiện tên liên hệ được nhắc đến trong tin nhắn WhatsApp đã lưu, kể cả tin nhắn đã sửa.
- Tải lại chương trình nhà cung cấp do BO&CO quản lý khi tệp bị hỏng và chương trình không khởi động được.
- Khôi phục chương trình Gemini CLI hiện tại khi thay đổi bên ngoài khiến BO&CO dùng bản cũ.
- Xin người dùng chấp thuận trước khi ứng dụng đã kết nối dùng tín dụng để tạo nội dung đa phương tiện.
- Chờ câu trả lời của người dùng khi tác nhân yêu cầu chấp nhận chi phí.
- Giải thích rằng Computer Use không khả dụng trong tác vụ do máy chủ khác hoặc ứng dụng gửi đến.
- Tắt kỹ năng đã sửa mà không làm mất thay đổi cục bộ.
- Nêu tên tệp hoặc thư mục chặn quá trình xuất dữ liệu máy chủ và lý do không thể đọc.
- Cho phép gửi tin nhắn hoặc hủy nhập bằng giọng nói khi đang tải mô hình giọng nói.
- Chấp nhận tham chiếu phần tử của tab Chrome trong công cụ trình duyệt và từ chối tham chiếu chưa đầy đủ.
- Hướng dẫn kết nối Chrome hoặc Edge khi Computer Use không thể chuẩn bị cửa sổ trình duyệt.
- Đưa bàn phím vào trang trình duyệt khi bạn mở trang để tiếp quản tác vụ của tác nhân.
- Hiển thị lý do từ chối an toàn khi nhà cung cấp OpenCode tùy chỉnh từ chối yêu cầu.
- Giải thích khi cuộc trò chuyện OpenCode dùng hết cửa sổ ngữ cảnh của mô hình.
- Hiển thị khoảng lặp và thời gian bắt đầu khi sửa lịch chạy theo khoảng thời gian.
- Đóng thẻ góp ý khi chủ thẻ gửi tin nhắn mới trong chat mà không gửi báo cáo.
- Cho phép tác nhân hiện lại thẻ góp ý khi người dùng yêu cầu sau khi chọn Để sau.
- Cho phép Claude dùng công cụ dành riêng cho người dùng khi đọc tin nhắn chờ sau khi hoàn tất việc đang làm.
- Hiển thị lựa chọn cấp quyền công cụ MCP bằng ngôn ngữ ứng dụng mà vẫn giữ giá trị câu trả lời ổn định.
- Hiển thị tệp đính kèm của tác vụ cùng báo cáo trong chat chính.
- Cung cấp tên đã dịch của các mục Cài đặt máy chủ để tác nhân hướng dẫn người dùng tìm mục cần thiết.
- Hiển thị vị trí của từng yêu cầu phê duyệt nội dung trả phí trong một nhóm.
- Giữ trạng thái chờ của tác nhân Claude khi tác nhân phụ của nó vẫn chạy sau lượt chat tiếp theo.
- Hướng dẫn cách tiếp tục khi ChatGPT dừng chat chính, luồng phụ hoặc chat liên kết để phòng ngừa.
- Thử lại quy trình OpenCode khi thiết lập phiên lỗi trước lời nhắc; giữ cách xử lý thông thường cho lỗi đăng nhập.
- Nêu nguyên nhân Gemini đăng nhập thất bại sau bước Google dựa trên log mới, thay cho thông báo hết thời gian chờ.
- Chờ trang trình duyệt được bảo vệ khôi phục trước khi tác nhân tiếp tục sau khi người dùng điều khiển.
- Nêu lý do bỏ qua mục đăng nhập Bitwarden được chia sẻ mà không lộ mật khẩu hay địa chỉ đã lưu.
- Giữ nhóm mức sử dụng và lỗi đọc dữ liệu của tài khoản nhà cung cấp bổ sung trên máy chủ đã tham gia.
- Hiển thị tiến độ tải xuống khi xuất máy chủ đã tham gia và làm rõ dung lượng chỉ tính tệp trong không gian làm việc.
- Cho phép dừng tác vụ nền của tác nhân Claude trong chat, kể cả trên máy chủ đã tham gia.
- Khởi chạy quy trình Telegram từ chat trực tiếp với bot khi tin nhắn khớp từ khóa. Tin nhắn không khớp vẫn đến tác nhân. Máy chủ đã tham gia cần phiên bản này.
- Hiển thị lý do tác vụ kênh đang chờ trong hàng đợi của tác nhân thay cho trạng thái đang suy nghĩ. Máy chủ đã tham gia cần phiên bản này.
- Cho phép ghi bảng chia sẻ trong tối đa 30 giây trên ổ đĩa chậm, đồng thời giữ thời hạn đọc ngắn hơn. Cập nhật máy chủ đã tham gia để dùng bản sửa tại đó.
- Cung cấp quy tắc tên tệp đính kèm MCP mà ChatGPT đọc được, đồng thời từ chối dấu phân cách đường dẫn và ký tự điều khiển. Cập nhật máy chủ MCP để dùng bản sửa.
- Chấp nhận mã mô hình nhà cung cấp tùy chỉnh có dấu cách, ví dụ OpenAI GPT OSS 120B. Cập nhật máy chủ đã tham gia để dùng bản sửa tại đó.
- Thông báo đăng nhập bằng mã chưa hoàn tất khi nhà cung cấp thoát do lỗi, thay vì luôn báo mã bị từ chối.
- Giải thích giới hạn danh sách của Pi khi thiếu mô hình OpenRouter và hướng dẫn thêm bằng nhà cung cấp tùy chỉnh.
- Cho Google Meet thêm thời gian tải trên kết nối chậm, với thời hạn riêng cho biểu mẫu khách và yêu cầu tham gia.
- Phân biệt tệp không đọc được với ảnh không đọc được trong hướng dẫn lỗi Gemini và đề nghị đổi mô hình khi cần.
- Giữ kỹ năng đã học trong thư viện khi cài thành công nhưng tác nhân không tải lại được.
- Không đề nghị cập nhật kỹ năng đã mất khỏi thư viện kỹ năng.
- Hướng dẫn khôi phục kỹ năng đã cài nhưng mất khỏi thư viện, đồng thời giữ bản sửa cục bộ và kỹ năng của tác nhân khác.
- Hướng dẫn người dùng bắt đầu luồng tác vụ mới sau khi kênh gửi bản tóm tắt sang chat chính. Ghi chú đó không khởi chạy tác vụ hoặc được coi là phê duyệt.
- Khôi phục phiên tác nhân tùy chỉnh khi không mở được mô hình đã lưu, sau một lần thử lại. Giữ cách xử lý thông thường cho các lỗi khôi phục khác.
- Nêu tên tác nhân bị thiếu chương trình và hướng dẫn cài lại hoặc đổi lệnh. Chỉ hiện cảnh báo một lần qua các lần làm mới danh sách mô hình.
- Cấp lại ngân sách bàn giao của kênh cho tin nhắn theo dõi hoặc thao tác Tiếp tục của người dùng, đồng thời giữ giới hạn bàn giao tự động.
- Mở phiên Devin hoặc tác nhân tùy chỉnh mới khi lỗi Internal error không có chi tiết chặn việc mở phiên đã lưu. Giữ cách xử lý thông thường cho lỗi có phân loại.
- Hủy các lượt còn chờ khi tạm dừng lịch chạy. Giữ lượt đã bắt đầu và cho phép chạy thử mới khi lịch đang tạm dừng. Cập nhật máy chủ đã tham gia để dùng bản sửa tại đó.
- Mở tệp đính kèm bằng ứng dụng của tệp, hoặc tải xuống trên web, khi không hỗ trợ xem trước trong chat.
- Hiển thị Đã nhận đủ câu trả lời khi mọi tác nhân đã trả lời.
- Xóa nội dung tìm kiếm cài đặt khi liên kết mở Chuyển dữ liệu hoặc Điều khiển từ xa để hiện đúng mục đích.
- Mở menu lịch chạy khi nhấn phím có thể đổi lựa chọn, thay vì lưu lịch ngay lập tức.
- Cho phép nhận xong tin nhắn lớn từ máy chủ đã tham gia sau khoảng dừng dài trên kết nối chậm. Giữ giới hạn bộ nhớ hiện có.
- Giữ thẻ câu hỏi khi script cục bộ gửi tin nhắn. Câu trả lời muộn vẫn đến tác nhân. Cập nhật máy chủ đã tham gia để dùng bản sửa tại đó.
- Cho boco-cli run --wait tiếp tục khi câu hỏi không còn giữ lượt chạy. Đánh dấu các câu hỏi này bằng detached: true trong phản hồi pending.
- Chỉ hiện dấu chưa đọc trên nút menu luồng khi một luồng trong danh sách cũng hiện dấu chưa đọc.
- Ưu tiên dấu chưa đọc cho luồng bị lỗi còn câu trả lời chưa đọc. Hiện lại dấu lỗi sau khi đọc các câu trả lời.
- Nhận diện tên công cụ BO&CO của Pi, gồm lượt im lặng sau phản ứng emoji và các bước tìm bộ nhớ.
- Hiện lại mẹo chọn ngôn ngữ đọc chính tả một lần trên máy tính dùng ngôn ngữ khác tiếng Anh.
- Xóa số token cũ trong phần chat chép sang bản tóm tắt Claude đã chuẩn bị, tránh kích hoạt thu gọn lần nữa ngay sau đó.
- Mở lại chat ở tin mới nhất nếu vị trí trước chỉ do ứng dụng đưa về đầu câu trả lời dài.
- Giữ đăng nhập MCP khi gia hạn token gặp lỗi kết nối tạm thời. Hướng dẫn thử lại thay vì yêu cầu đăng nhập mới.
- Dùng địa chỉ đăng nhập Google công bố khi không đọc được metadata và bỏ dữ liệu discovery cũ trước lần đăng nhập mới.
- Chuyển vòng ngữ cảnh sang cam gần ngưỡng thu gọn thực tế của model, gồm cả trên điện thoại.
- Đặt lại mốc chờ provider khi bước dài kết thúc, tránh hiện thoáng qua cảnh báo không có cập nhật cũ.
- Kết nối lại MCP cục bộ bị mất trong chat Claude hiện tại sau lần gọi công cụ lỗi.
- Đưa câu trả lời tiếp của tác nhân về đúng luồng Slack, Discord, Telegram hoặc WhatsApp; từ chối dùng ID tin BO&CO làm ID trả lời nền tảng.
- Chỉ hiện mỗi ảnh một lần trong bộ ảnh nhỏ và làm mờ các ảnh bên cạnh.
- Thử đường callback được hỗ trợ khác khi dịch vụ MCP từ chối địa chỉ trở về đầu tiên trên máy chủ đã tham gia.
- Giữ trình phát âm thanh hoặc video hiện tại khi tệp đính kèm hay tin nhắn được cập nhật.
- Tránh tính lại phần tra lịch đã lưu cho từng ký tự nhập vào hướng dẫn dài.
- Giữ thông tin nhắc trực tiếp trên WhatsApp khi lọc hoặc gộp tin nhắn nhóm.
- Chạy tin đang chờ sau khi chọn model dự phòng thay vì để lại trong hàng đợi.
- Phân biệt yêu cầu thêm quyền MCP với đăng nhập hết hạn và chỉ hiện tên quyền an toàn.
- Đánh dấu lượt ACP tùy chỉnh thất bại khi toàn bộ phản hồi cho biết model chưa làm việc vì giới hạn ngữ cảnh hoặc nội dung.
- Cho OpenCode Go dùng khóa lưu trong BO&CO thay cho khóa cũ trong OpenCode, đồng thời giữ plugin của người dùng.
- Hủy các yêu cầu đang chờ của tác nhân khi nó yêu cầu tác nhân khác dừng, kể cả khi lượt của tác nhân kia đang khởi động.
- Kết nối khóa API Claude đã lưu mà không chờ CLI kiểm tra tài khoản chậm. Giữ kiểm tra gateway và trình trợ giúp khóa.
- Tránh hai cửa sổ tiện ích liên tục chiếm kết nối của nhau; kết nối nhanh cửa sổ đang được dùng.
- Nhóm model Pi theo nguồn và tìm được model khi tìm tên nguồn. Giữ tên endpoint đã lưu.
- Tìm tên công cụ đã lưu cùng kết quả trong lịch sử chat, kể cả sau khi tóm tắt, đồng thời che dữ liệu bí mật.
- Giữ Dynamic Island trống trong suốt trên desktop GNOME và Cinnamon dùng X11.
- Chuẩn bị âm báo trả lời cổ điển mà không mở thiết bị âm thanh lúc khởi động.
- Gom các phép đo bố cục khi vẽ chat dài để giảm tính lại layout.
- Kết thúc renderer trình duyệt không phản hồi mà không yêu cầu tạo crash report trước, có đường dự phòng Electron khi cần.
- Giữ yêu cầu thẻ Health, Vault và vị trí trong sự kiện luồng phụ để client hỗ trợ hiện đúng thẻ. Cần cập nhật cả host.
- Giữ trong bộ nhớ bản đọc chính tả bị lỗi từ model cục bộ hoặc máy chủ đã lưu và cho Thử lại, kể cả sau khi đổi chat.
- Giữ văn bản đã nhập và cho Thử lại khi bản ghi âm dài chỉ trả về vài ký tự.
- Tự thử lại lỗi kết nối tạm thời của tiện ích, giữ khoảng chờ tăng dần hiện có.
- Hiện tên máy tính hoặc máy chủ sẽ chạy tác nhân mới khi có nhiều máy chủ.
- Giữ phiên HTTP MCP cho các lần gọi từ cùng chat để tiếp tục sau phê duyệt trong trình duyệt. Đóng phiên khi kết thúc chủ sở hữu hoặc hết thời gian nhàn rỗi.
- Thu thanh tác nhân không dùng vào cạnh màn hình khi BO&CO ở phía trước để tránh che các nút điều khiển.
- Hiện thẻ phê duyệt trong bảng bên của tiện ích Chrome và cho phép chấp thuận hoặc từ chối tại đó.
- Giữ bước xác nhận hành động khi đổi chat hoặc kết nối lại, không tự gửi hành động.
- Mở liên kết trong bảng Trình duyệt của máy chủ trên máy này khi máy chủ hỗ trợ và tùy chọn đã bật.
- Mở tệp đính kèm duy nhất từ câu trả lời trước trong cùng chat khi đường dẫn tệp không còn tồn tại.
- Chờ phê duyệt khi tác nhân đề xuất kế hoạch, đồng thời giữ khả năng tiếp tục công việc đã được yêu cầu. Ngăn tự động tiếp tục quay lại chủ đề cũ ngoài yêu cầu hiện tại. Cần cập nhật cả máy chủ.
- Tránh đọc hai lần câu trả lời thoại đã được đọc trong cập nhật tiến độ. Cần cập nhật cả máy chủ.
- Nhận model Pi mới sau thời gian nghỉ và mở lại phiên Pi rảnh khi chat hiện tại chọn model vừa thêm.
- Cho phép dùng lại phiên Computer Use có tên ở lượt tiếp theo sau khi người dùng dừng phiên.
- Giải thích khi bảo mật Windows chặn tệp runtime của provider.
- Giữ và kết nối lại phiên bản provider đang hoạt động khi Windows chặn bản cập nhật.
- Hiện khoảng sự kiện GitHub bị mất khi khởi động lại hoặc ngoại tuyến.
- Cài archive provider trên Windows khi tên thư mục người dùng có ký tự Unicode.
- Hiện lý do từ provider khi máy chủ không tạo được tác nhân, không lộ chi tiết riêng của driver.
- Nhận diện giới hạn chi tiêu Claude có giờ đặt lại hạn mức và giữ yêu cầu qua tài khoản khác trong pool, provider dự phòng hoặc chờ đặt lại. Vẫn báo lỗi khi thực sự hết tín dụng. Cập nhật cả máy chủ.
- Hiện lại thông báo đợi tác nhân rảnh khi yêu cầu Khởi động lại lần nữa sau khi đã đóng thông báo.
- Báo đăng nhập MCP lỗi hoặc cần làm lại khi tác nhân thử ứng dụng, kể cả khi vẫn đọc được công cụ công khai.
- Giữ WebGL trên máy chủ Linux sau một lần GPU lỗi, đồng thời chặn vòng lặp khởi động GPU.
- Giải thích rằng máy tính được chia sẻ phải dùng trong chat trực tiếp với tác nhân, không dùng trong kênh.
- Giải thích lỗi ghi của Pi do quyền Chỉ workspace chặn, đồng thời giữ nguyên thiết lập quyền truy cập.
- Cập nhật trạng thái trong cài đặt Computer Use khi driver dừng và cho phép Thử lại.
- Áp dụng bộ lọc chữ của workflow Slack cho mention trong thread đã liên kết, tránh chạy trùng workflow không có bộ lọc.
- Hỏi ý kiến trước khi thay yêu cầu hẹn giờ hoặc báo thức bằng lời nhắc trong chat.
- Chụp đúng màn hình qua cổng chia sẻ màn hình Linux và giải thích khi không xác định được màn hình.
- Thử lại một lần khi provider ACP thoát trước khi nhận tin nhắn, không chạy lại công việc đã bắt đầu. Cần cập nhật cả máy chủ.
- Giữ nền quanh Dynamic Island và dock tác nhân trong suốt trên màn hình Hyprland có đổi tỉ lệ.
- Dùng đường dẫn callback mà đăng nhập New Relic MCP yêu cầu trên máy chủ đã tham gia. Cần cập nhật cả máy chủ.
- Giữ công việc của lịch chạy và kênh trong hàng đợi khi giới hạn tần suất ngắn đang chờ model dự phòng. Giữ chính sách Bỏ qua cho giới hạn thật. Cập nhật cả máy chủ.
- Báo tên micro không gửi âm thanh sau tám giây đọc chính tả và xóa thông báo khi có âm thanh trở lại.
- Hiện WhatsApp đang kết nối lại khi mất kết nối và cho phép Kết nối lại trong lúc ứng dụng tự khôi phục.
- Giải thích vì sao lượt chạy lịch trước vẫn đợi khi các lượt theo lịch tiếp theo bị bỏ qua.
- Hiện nhãn và trạng thái trả lời giữa tác nhân theo ngôn ngữ ứng dụng, giữ nguyên nội dung và khối mã.
- Giải thích khi đổi model phải đợi luồng phụ và cho phép giữ model hiện tại.
- Giữ /compact và lệnh kỹ năng Claude được hỗ trợ dưới dạng lệnh, thay vì gửi như văn bản chat thường.
- Hướng dẫn khôi phục chia sẻ tab Chrome nếu việc chia sẻ dừng trước khi tác nhân dùng tab, và hỏi trước khi chuyển sang trình duyệt khác.
- Giữ ngữ cảnh chat khi BO&CO tự tạo hoặc cập nhật kỹ năng, đồng thời giữ cách làm mới kỹ năng thủ công.
- Thử lại lịch chạy Claude dừng trước khi nhận tin nhắn và hiện đúng trạng thái đang đợi hoặc thất bại.
- Cho Chỉ dẫn thêm và Dừng tác động đúng công việc Claude đang hiện khi lịch chạy hoặc sự kiện chờ dùng chung chat.
- Mở đúng đường dẫn tệp chia sẻ có dấu cách hoặc dấu ngoặc, giữ cách mở bản đính kèm dự phòng hiện có.
- Hiện tên thư mục chia sẻ trên nút mở tệp.
- Hủy an toàn hộp thoại nhập chữ không được hỗ trợ và yêu cầu tác nhân kiểm tra trang trước khi báo thành công.
- Giữ tỉ lệ ảnh chụp khi khung trang tùy chỉnh đổi kích thước trong lúc chụp và báo lỗi nếu khung bị cắt thay vì trả ảnh méo.
- Nhớ model dự phòng đã thất bại trong lượt hiện tại để tác nhân không liên tục quay lại model đó.
- Hướng dẫn cài và mở Paper Desktop khi thiếu lệnh, đồng thời giới thiệu lựa chọn Paper Cloud. Cập nhật cả máy chủ.
- Chia việc dọn hoạt động cũ và nén lịch sử đã nhập thành các đợt ngắn để xử lý yêu cầu khác giữa các đợt.
- Nhường lượt xử lý khi nhập lịch sử provider dài và tái sử dụng truy vấn để giảm thời gian ứng dụng và máy chủ không phản hồi.
- Mở kênh có tin nhắn lưu bị lỗi bằng cách sửa phần đọc được hoặc chỉ bỏ qua tin nhắn hỏng. Giữ bản ghi gốc cho đến khi xóa lịch sử. Cập nhật cả máy chủ.
- Nén lượt chat Codex và Claude lớn theo các đợt giới hạn để giảm dùng bộ nhớ khi nhập lịch sử và tiếp tục việc dọn dẹp. Cập nhật cả máy chủ.
- Giữ quyền chạy lệnh và chỉnh sửa tệp khi OpenCode tiếp tục tác vụ nền, đồng thời dừng được lệnh trong các lượt đó. Cập nhật cả máy chủ.
- Làm mới phiên ChatGPT có danh sách công cụ MCP trống hoặc cũ sau khi Kiểm tra kết nối thành công, đồng thời giữ công việc đang chạy. Cập nhật cả máy chủ.
- Hiện thông tin đăng nhập Claude bị từ chối và cách khắc phục trong cài đặt nhà cung cấp, đồng thời vẫn cho phép Ngắt kết nối. Cập nhật cả máy chủ.
- Mở lại phiên Hermes một lần khi chưa tải được công cụ và hiện một cảnh báo nếu công cụ vẫn thiếu. Cập nhật cả máy chủ.
- Hiện thẻ ứng dụng Marketplace trong kênh, không tính thẻ vào số chưa đọc hay bản xem trước và ẩn thẻ với client cũ. Cập nhật cả máy chủ.
- Dừng tác nhân khi phiên đăng nhập gói Claude hết hạn thay vì âm thầm chuyển sang API key Anthropic đã lưu. Giải thích khi nào Ngắt kết nối chuyển tác nhân sang tín dụng API.
- Tìm được cài đặt CarPlay và Chỉ giọng nói của tôi khi tác nhân tra cứu, đồng thời hướng dẫn thiết lập trong ứng dụng điện thoại.
- Giữ bảng cài đặt tác nhân mở khi phím Escape đóng danh sách mô hình đang mở.
- Tìm được cài đặt Remote desktop khi hỏi về điều khiển từ xa, chia sẻ màn hình hoặc Sunshine và hướng dẫn mở trang đó.
- Giữ các tab Chrome được chia sẻ khi mất kết nối ngắn, tiếp tục sau khi kết nối lại và dừng chia sẻ ngay khi đăng xuất hoặc thu hồi phiên. Không tự gửi lại thao tác có thể đã chạy.
- Hướng dẫn đúng cách chia sẻ máy tính với tác nhân và phân biệt máy gửi tin nhắn với một máy tính khác.
- Cập nhật tên tác nhân trong bản xem trước ở thanh bên, phản hồi đang chờ, thẻ tác vụ đã dừng và nhãn chat khi đổi tên, đồng thời giữ nguyên lịch sử chat.
- Hiện tin nhắn đầu tiên trong luồng mới trong lúc provider khởi động và giữ tin nhắn cùng lỗi nếu khởi động thất bại.
- Vô hiệu hóa thao tác chỉ dành cho chủ máy chủ trên thẻ của thành viên và giải thích lý do, đồng thời giữ các thao tác thành viên được dùng. Cập nhật cả máy chủ.
- Giữ báo cáo tác vụ trong chat và cho tác nhân im lặng khi tác vụ nền của chính nó không có thông tin mới. Giữ xử lý các báo cáo cần trả lời. Cập nhật cả máy chủ.
- Kiểm tra kết quả từ tác nhân khác khi đã chạy công cụ nhưng chưa trả lời, rồi tiếp tục hoặc hiện thông báo. Chưa báo thiếu câu trả lời khi tác vụ con đã giao vẫn chạy. Cập nhật không cần trả lời vẫn im lặng. Cập nhật cả máy chủ.
- Ẩn câu trả lời chỉ có "No response requested." cho cập nhật và kết quả từ tác nhân khác, cả sau khi nhập lịch sử. Giữ câu này trong yêu cầu của người dùng. Cập nhật cả máy chủ.
- Cho bước kiểm tra hoàn tất đọc các bước công cụ từ lượt trước của cùng yêu cầu, kể cả lượt kết thúc không có văn bản. Cập nhật cả máy chủ.
- Tôn trọng sự kiện đang chờ và tác vụ chưa xong trong đúng lane trước khi lặp công việc. Cho yêu cầu độc lập tiếp tục khi tác vụ trước vẫn chạy. Cập nhật cả máy chủ.
- Chỉ bỏ ghim chat sau khi chuyển vào thư mục thành công. Giữ ghim nếu chuyển thất bại.
- Cập nhật liên tục phần xem trước câu trả lời trên Dynamic Island khi tác nhân đang viết.
- Nhập mã đăng nhập từ ô trống kế tiếp sau khi bấm vào ô, đồng bộ mã khi dán hoặc che ký tự.
- Đánh thức tác nhân chính khi tác vụ trả kết quả đã hiện trong chat, không thêm câu trả lời lặp lại nếu không có gì mới. Cập nhật cả máy chủ.
- Giải thích cách khôi phục truy cập sau khi Xóa máy chủ trên mọi thiết bị và với thành viên khác, hiện lại hướng dẫn sau khi xóa.
- Từ chối kết quả tạo ảnh/video chứa trang web hoặc media không hợp lệ, tránh tính credits cho các kết quả đó. Vẫn cần dịch vụ media đã cấu hình.
- Chỉ hiện vùng CAPTCHA an toàn sau khi nhập mật khẩu, tiếp tục chặn ảnh toàn trang. Cập nhật cả máy chủ.
- Bỏ qua phần tử kiểm tra Akamai bị ẩn để trang trống không bị nhận nhầm là đang kiểm tra bảo mật. Cập nhật cả máy chủ.
- Khôi phục bộ theo dõi yêu cầu cập nhật máy chủ bị lỗi, bỏ yêu cầu cài đặt đã hết hạn để không chạy lại lần cài đã báo lỗi. Cập nhật cả helper của máy chủ.
- Tạo máy chủ local từ trang giá khi chọn Máy tính của bạn và Không có giấy phép, thay vì chỉ đóng trang.
- Đọc thông tin tài khoản mới sau khi hồ sơ hoặc cài đặt Chủ động thay đổi trên thiết bị khác; giữ các cập nhật phiên mobile đồng thời.
- Hiện lỗi hủy giấy phép trong hộp thoại đang mở và xóa lỗi khi đóng hoặc thử lại.
- Giải phóng chỗ đã giữ khi xác nhận lượt tải trang web mới bị lỗi. Giữ lượt tải đang hoạt động và bản thay thế, đồng thời hướng dẫn tiếp tục khi chưa rõ kết quả.
- Giữ ẩn lời nhắc thiết lập đã lưu khi nhập lại lịch sử provider; vẫn giữ tin nhắn người dùng cùng nội dung ở vị trí sau. Cần cập nhật host.
- Giữ câu trả lời Gemini trong chat khi lệnh nền hoặc hẹn giờ đánh thức cùng lượt, kể cả sau khi khởi động lại. Cần cập nhật host.
- Tạm dừng tác nhân khi bạn gõ hoặc nhấp trong trang trình duyệt đầy đủ; giữ quyền đến khi trả lại hoặc rời trang. Giữ lượt tiếp quản bạn chọn khi yêu cầu tự nhường còn chờ. Cần cập nhật host cho trang của máy chủ đã tham gia.
- Luôn hiện lựa chọn thống kê trong thiết lập đầu tiên, kể cả khi giá trị đã lưu đang bật.
- Chờ mô hình miễn phí sẵn sàng trước khi lưu thiết lập đầu tiên; hướng dẫn kiểm tra mạng khi danh sách mô hình chưa sẵn sàng.
- Trở lại câu hỏi thiết lập khi tải AI miễn phí thất bại; cho hủy chờ tải mà chưa lưu thiết lập.
- Bảo vệ tác nhân hướng dẫn BO&CO khỏi bị xóa; vẫn cho ẩn, khôi phục, bỏ ghim và sao chép. Cập nhật cả máy chủ và máy khách đã tham gia để nhận cờ hướng dẫn.
- Giữ gói AI đã kết nối được chọn khi bỏ qua thiết lập.
- Giữ câu hỏi đã trả lời trong chat, giữ câu trả lời khi Quay lại và xóa lựa chọn lịch cũ khi đổi công việc.
- Hiện tiến độ tải provider và lưu tác nhân trong thiết lập.
- Giữ bản nháp thiết lập và lựa chọn đầu chat sau khi bỏ qua hoặc khởi động lại, theo đúng tài khoản và máy chủ.
- Cho bỏ qua thiết lập trước khi chọn công việc.
- Giữ focus bàn phím trên lựa chọn đã chọn khi câu hỏi thiết lập tiếp theo hiện ra.
- Không tiếp tục kế hoạch trống sau lời chào thiết lập. Hiện lựa chọn đầu chat sau lời chào.
- Giữ lựa chọn miễn phí trong vùng nhìn thấy ở câu hỏi đầu trên cửa sổ hẹp.
- Yêu cầu chọn trong danh sách khi tên AI đã nhập không nhận diện được.
- Mở chat đầu với sidebar đầy đủ và ẩn thẻ quảng bá cho đến khi bắt đầu chat đó.

### [0.3.1] - 2026-12-24

#### Sửa lỗi

- Cập nhật các thư viện phân tích HTML, lưu bộ nhớ đệm HTTP và biểu đồ để dùng các bản vá bảo mật đã có.
- Giữ lệnh slash như `/graphify`, trợ giúp Git và thao tác cuộc họp trong lịch sử chat để xem lại.
- Hiện trạng thái tạo sơ đồ trong lúc `/graphify` xử lý dự án lớn.
- Hiện Google Drive, Docs, Sheets và Slides trong Kho ứng dụng khi bản build có OAuth client BO&CO.
- Cho phép đăng nhập từng ứng dụng Google bằng tài khoản Google qua OAuth client BO&CO.

### [0.3.0] - 2026-12-23

#### Mới

- Mở trang changelog local từ hộp Cập nhật mới hoặc menu Trợ giúp. Đọc ghi chú chi tiết của từng phiên bản BO&CO bằng tiếng Việt hoặc tiếng Anh mà không cần mạng.
- Dùng email thử nghiệm trên điện thoại đã ghép nối với BO&CO: đọc, gửi, quản lý thư mục, bản nháp và tài khoản.
- Xoay ngang trình duyệt của agent trên điện thoại.
- Chọn BO&CO làm trợ lý kỹ thuật số mặc định trên Android và mở agent local bằng nút hoặc cử chỉ trợ lý.
- Chọn cử chỉ Back để mở thanh bên hoặc trở về danh sách Agents.
- Tự lưu trữ luồng tác nhân đã kết thúc sau 14 ngày không hoạt động. Khi có 50 luồng đang mở, BO&CO lưu trữ luồng cũ nhất đã kết thúc trước khi mở luồng mới.
- Bắt đầu hoặc dừng nhập bằng giọng nói với Cmd/Ctrl+Shift+D. Chuyển đến tác nhân hiển thị trước hoặc sau bằng Cmd+Option/Ctrl+Alt+Up hoặc Down.
- Gợi ý ứng dụng phù hợp chưa kết nối trong menu @ của chat.
- Chọn số tác nhân có thể cùng làm việc trong một kênh, từ 1 đến 8; mặc định là 2. **Cập nhật máy chủ đã ghép nối để dùng cài đặt này.**
- Đặt tin nhắn trạng thái cho từng kết nối nhắn tin. Trường trống dùng nội dung mặc định. **Cập nhật máy chủ đã ghép nối để chỉnh tại đó.**
- Hiện một cảnh báo trong chat tác nhân sau ba lần lỗi nhà cung cấp liên tiếp của lịch chạy. Lịch chạy vẫn hoạt động.
- Gửi thông báo lỗi nhóm WhatsApp đến “Nhắn cho chính mình” khi bật cho số đã liên kết. Chọn ngôn ngữ thông báo cho từng số. **Cập nhật máy chủ đã ghép nối để dùng tính năng này.**
- Cho Computer Use dùng hồ sơ Chrome đã đăng nhập theo mặc định. Bạn có thể tắt quyền này trong Cài đặt.
- Lưu tệp đính kèm từ luồng hoặc thư Gmail vào không gian làm việc của tác nhân khi tác nhân được dùng Gmail đã đăng nhập. **Cập nhật máy chủ đã ghép nối để dùng công cụ này.**
- Đổi tên tài khoản đầu tiên của một ứng dụng trong Ứng dụng. BO&CO giữ kết nối và tác nhân có thể tìm tài khoản theo tên mới.
- Thêm nhiều tài khoản OpenCode Go. Khóa của từng tài khoản được lưu trên máy chủ và nhóm tài khoản chuyển việc khi gói dùng hết hạn mức.
- Kết nối máy chủ bộ nhớ Hindsight local hoặc tự lưu trữ với tác nhân, có thể thêm khóa API và ngân hàng bộ nhớ.
- Cho tác nhân mở chat mới cho tác nhân khác khi tác nhân nhận cho phép trong cài đặt. Nếu đang bận, tác nhân nhận mở chat sau khi hoàn tất việc hiện tại.
- Đọc văn bản đã chọn trên desktop bằng giọng nói local. Bật trong Cài đặt > Bàn phím, rồi chọn văn bản trong ứng dụng và dùng nút loa hoặc phím tắt.
- **Cập nhật máy chủ đã ghép nối để dùng chat do tác nhân khởi tạo, lịch chạy tải theo trang và thẻ câu hỏi trong cuộc gọi giọng nói trực tiếp.**
- Sửa ô trong sổ Excel ở bảng bên tệp trên desktop và web, gồm công thức, với kiểm tra quyền trên máy chủ đã ghép nối. **Cập nhật máy chủ đã ghép nối để sửa tệp trên đó.**
- Lưu trữ ký ức tác nhân cũ, khôi phục qua tìm kiếm hoặc cài đặt, và giữ trong dữ liệu chuyển phiên local.
- Đặt giờ kết thúc cho lịch chạy. Việc chờ kết thúc vào giờ đó hoặc khi có câu trả lời, và BO&CO chỉ gửi một thông báo kết thúc.
- Hiện ghi chú hoàn tất của tác nhân ACP trong chat khi bạn bật cài đặt trên thiết bị. Mặc định tắt vì ghi chú có thể chứa suy luận của tác nhân.
- Vẽ biểu đồ waterfall, box plot, band, thanh và đường kết hợp, dự báo, mục tiêu và chọn khoảng trong chat và Dashboard.
- Làm mới một thẻ Dashboard từ tiêu đề mà không bắt đầu lượt tác nhân, và xem giá trị biểu đồ trong bảng dữ liệu phân trang.
- Mở liên kết `boco://mcp/install` trong biểu mẫu xem trước khi lưu máy chủ HTTP MCP. Từ chối liên kết lệnh, SSE và thông tin đăng nhập.
- Cho tác nhân chính của mỗi máy chủ kiểm tra chat và thư được giao để tìm hạn chót, câu trả lời và xung đột lịch. Giữ bản nháp riêng tư, áp dụng giờ cảnh báo và giới hạn chi tiêu tùy chọn, rồi xác minh câu trả lời trước hạn.
- Chuẩn bị Outlook Mail và Calendar qua Microsoft Graph trên máy chủ. BO&CO dùng Microsoft Entra Client ID riêng theo mặc định và chỉ gửi bản nháp Outlook sau khi chủ sở hữu hoặc quản trị viên duyệt.
- Hiện Outlook Mail và Calendar đầu danh sách ứng dụng Năng suất mặc định với biểu tượng tích hợp, và thêm thao tác Meet vào menu lệnh slash khi máy chủ hỗ trợ.
- Tham gia Google Meet như khách riêng từ chat tác nhân, chép lời nói, trả lời trong chat Meet và lưu ghi chú, tệp trong luồng công việc. **Máy chủ đã ghép nối cần cùng phiên bản.**
- Trả lời khi người tham gia Google Meet gọi tên BO&CO bằng giọng nói.

#### Cải tiến

- Dỡ các thư mục OpenCode không hoạt động sau mười phút nếu phiên bản OpenCode hỗ trợ và người dùng chưa đặt thời hạn khác.
- **Cài bản build BO&CO Mobile mới để dùng trình duyệt xoay ngang và Android Assistant.**
- Cập nhật Electron lên 45.8.1 và Vite lên 8.3.8, đồng bộ bản sửa môi trường chạy và công cụ build của OpenBot 0.93.0.
- Hiện các lần chạy lịch dưới dạng thẻ gọn. Mở một nhóm để xem năm lần chạy mới nhất, rồi tải các lần cũ hơn theo đợt.
- Chuyển Dùng làm phông nền vào menu Tác vụ khác của trang chat để tránh thay đổi ngoài ý muốn.

#### Sửa lỗi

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
- Đọc ghi chú BO&CO song ngữ trên trang changelog công khai để hiện từng phiên bản và các thay đổi.
- Dừng tác vụ Claude ngay cả khi Claude đã đóng chat. Trước đây, tác vụ và tin nhắn đang chờ có thể còn mở đến khi BO&CO khởi động lại.
- Đóng phản hồi còn đang chạy sau khi lượt kết thúc, kể cả sau khi khởi động lại.
- Đi tới tin chưa đọc mở tại dòng MỚI phía trên phần tiến độ trong chat hoặc kênh dài. Trước đây, thao tác có thể chỉ hiện cuối phản hồi hoặc ở vị trí cũ.
- Chờ mô hình OpenCode khi OpenCode còn đang tải. Trước đây, lượt có thể dừng vì mô hình chưa xuất hiện trong danh sách.
- Giữ chat dài chạy nhanh với endpoint mô hình tùy chỉnh bằng cách tránh yêu cầu kết thúc và đặt tiêu đề làm mất bộ đệm prompt.
- Làm mới danh sách kỹ năng khi bạn quay lại chat tác nhân, để kỹ năng mới được chia sẻ xuất hiện trong menu $.
- Giải phóng tab trình duyệt đã khôi phục khi trang lưu trước đó không phản hồi. Trước đây, thao tác sau có thể bị chặn đến khi đóng tab.
- Tải lịch chạy lớn theo trang trên máy chủ đã cập nhật, để lịch không làm chậm yêu cầu khác. Máy chủ cũ giữ cách tải hiện tại.
- Đo bản xem trước HTML theo chiều rộng yêu cầu dù rộng hơn màn hình, tránh ảnh chụp có khoảng trống lớn trên Linux.
- Mở được hộp thư lớn hơn giới hạn chuỗi JavaScript và hoàn tất kiểm tra cơ sở dữ liệu nhanh hơn trên ổ đĩa chậm khi còn đủ bộ nhớ.
- Giữ kết nối LAN mới khi lần kết nối trước hết thời gian chờ sau khi máy khách kết nối lại.
- Ngừng chờ sau 20 giây nếu máy chủ công cụ GitHub bị treo lúc kết nối, rồi thử kết nối mới ở lần sau.
- Cho tác nhân hoàn tất yêu cầu về ảnh đính kèm mà không coi chính ảnh đó là một tác vụ.
- Hiện kết quả tìm kiếm mới nhất của mỗi chat trước kết quả cũ, để tác nhân tìm được luồng phụ.
- Hiện lỗi Hermes hữu ích khi mô hình không đưa ra lý do, thay vì quy lỗi cho máy chủ MCP.
- Báo cho tác nhân khi mọi câu hỏi trên thẻ tách rời đều bị bỏ qua, để tác nhân có thể tiếp tục.
- Dùng phông chữ Giao diện đã chọn trong Dynamic Island.
- Đặt tên trường câu trả lời tùy chỉnh là “Khác” trên thẻ câu hỏi.
- Giải thích rằng Chat mới từ luồng phụ sẽ mở chat chính mới, kèm thao tác để mở chat đó.
- Chụp toàn trang trình duyệt và phần tử được chọn ở tỷ lệ lớn hơn trong bản ghi tab.
- Nêu tên các thư mục được thêm trong cài đặt tác nhân khi đường dẫn tệp đính kèm nằm ngoài vùng được phép.
- Hiện “Không có đầu ra” khi bước tác nhân trong quy trình kết thúc mà không có phản hồi.
- Nêu trường không hợp lệ khi tác nhân mở một lần chờ với trường đó.
- Hướng dẫn tác nhân dùng cách đăng nhập khác cho passkey trên macOS hoặc Linux, nơi trình duyệt BO&CO không thể hoàn tất bước đó.
- Giải thích rằng không thể thêm cả ổ đĩa làm thư mục tác nhân và yêu cầu chọn thư mục bên trong.
- Cho Devin và tác nhân Devin tùy chỉnh 12 phút để hoàn tất bước không có hoạt động trước khi báo bị treo.
- Áp dụng cài đặt “Nén chat tại” đã lưu của Claude khi biến môi trường cũng đặt kích thước ngữ cảnh.
- Giữ thẻ câu hỏi Hermes mở khi giới hạn 30 giây của lệnh gọi MCP kết thúc, rồi chuyển câu trả lời sang tin nhắn mới.
- Chuyển tác nhân Hermes sang mô hình dự phòng khi Google AI Ultra báo đã hết hạn mức tháng cho ứng dụng bên thứ ba.
- Giải phóng tin nhắn đang xếp hàng sau khi dừng lượt và đổi mô hình, mà không chạy lại tin nhắn đang chờ.
- Khôi phục phiên nhà cung cấp từ chối kết quả công cụ trùng lặp, giữ lịch sử chat và tránh thực hiện thao tác công cụ lần hai.
- Bắt đầu phiên Gemini mới khi lịch sử ảnh vượt giới hạn nội dung gửi trực tiếp. Thử lại yêu cầu chưa thực hiện công việc nào.
- Chọn mô hình đang hiển thị khi tác nhân hoặc tự động hóa local nêu nhà cung cấp mà không nêu mô hình.
- Hiện lý do dừng ngay dưới phản hồi đã dừng trong chat điện thoại.
- Bỏ dấu Markdown khỏi phản hồi gửi đến đồng hồ hoặc widget đã ghép nối, nhưng giữ đoạn và danh sách.
- Gửi nhiều lựa chọn Dashboard từ một danh sách trong một yêu cầu và hiện lý do nếu yêu cầu quá dài.
- Giữ bản xem trước tệp gắn bên phản hồi nhanh bằng cách bỏ hiệu ứng mờ khi chuyển.
- Hiện hộp đăng nhập nhìn thấy được trong ảnh chụp trình duyệt dù trang đánh dấu ẩn đối với trình đọc màn hình.
- Hiện “Đăng nhập lại” khi tài khoản nhà cung cấp đã thêm mất phiên đăng nhập lúc đọc mức sử dụng.
- Thử đọc lại mức sử dụng Gemini sớm sau khi nhà cung cấp hoạt động lại hoặc máy tính thức dậy.
- Chỉ tính token của tác nhân con Codex một lần cho mỗi mô hình và tính công việc trợ giúp Claude sau khi phiên tiếp tục.
- Báo cho tác nhân trong tác vụ MCP đến khi công cụ BO&CO đã tắt, nhưng vẫn xử lý đúng lỗi tham số và việc giao tác vụ được phép.
- Đọc thẻ câu hỏi đang chờ một lần trong cuộc gọi giọng nói GPT trực tiếp, không đọc thẻ đã đóng hoặc có dữ liệu bí mật.
- Vẽ dữ liệu biểu đồ donut và doughnut thành biểu đồ tròn, và lưu thẻ Dashboard bằng loại biểu đồ tròn tương thích.
- Báo cho tác nhân Pi rằng công cụ đã tải từ lần tìm MCP trước vẫn dùng được khi lần tìm sau không thấy công cụ mới.
- Giải thích vì sao tác nhân không thể dùng máy tính chia sẻ trong một lượt hỗn hợp, và nêu lý do kết nối khi máy người dùng không truy cập được.
- Nêu tác nhân sở hữu khi lịch webhook thuộc tác nhân khác, để bên gọi không chờ khóa ký của tác nhân sở hữu.
- Mô tả các loại trình kích hoạt có trong read_workflow, để tác nhân không hiểu nhầm danh sách trống là lỗi GitHub hoặc chat.
- Hiện từng câu trả lời tác vụ đã hoàn tất khi tác nhân còn chờ việc tiếp theo, và cho biết tác vụ vẫn đang tiếp tục đến khi việc đó kết thúc.
- Nêu các màu avatar được chấp nhận khi tác nhân yêu cầu một màu không được BO&CO hỗ trợ.
- Gửi ảnh xem trước của video hoặc GIF trên X cho tác nhân X khi ảnh đến từ pbs.twimg.com.
- Sửa đăng nhập Outlook và thăm dò MCP để địa chỉ MCP nội bộ không chặn trang cấp quyền Microsoft.
- Giải thích khi Google tự chặn khách Meet trước khi chủ phòng có thể duyệt, và gợi ý mở quyền truy cập cuộc họp.
- Gửi cùng định dạng danh tính trình duyệt như OpenBot khi BO&CO mở tab khách Google Meet.
- Kiểm tra tệp Excel ngay trước khi lưu một ô. Nếu ứng dụng khác đã đổi tệp, BO&CO từ chối lưu và giữ phiên bản mới hơn.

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

### [0.3.2] - 2026-12-27

#### Added

- Include Claude Opus 5.6 and Claude Sonnet 5.6 in the built-in model list and estimate their token costs when the provider does not report a cost.
- Show disk usage in the server resource popover and open Storage from its disk button.
- Connect Paper Cloud through the local MCP sign-in flow without installing Paper Desktop.
- Add a Model and effort page in agent defaults to change one agent or many agents, with Undo for models that have not changed again.
- Ask before an agent solves a site security check that it has not tried, remember your permission for that agent and site, and let you revoke it by deleting the memory. Update the host too.
- Use chat questions for local desktop setup and pin the pages that match the selected tasks.
- Suggest three specialists from bounded local provider history. Create only selected specialists and wait for the user to start their first task.
- Offer a weekly task for review. Create its routine only when the user saves it, with the required server permission.
- Offer up to four first-chat actions, including supported inbox connections, and hide them while the user writes or sends a message.
- Ask about desktop notifications after the first user task.
- Show the setup balloon scene with the user name, selected agents and reduced-motion support.

#### Changed

- When an app says it showed a diagram that BO&CO cannot display, the agent now puts a diagram in the chat.
- Remove Excalidraw from the default Apps catalog until BO&CO can show MCP app views. Installed connections stay available.
- Remove HeyReach from the default Apps catalog because it does not allow BO&CO to sign in. Installed connections stay available.
- Use Medium as the default effort for Claude Opus 5.6 and Claude Sonnet 5.6. Keep saved effort choices.
- Stop the conversation search worker after ten idle minutes and start it again for the next search.
- Stop unassigned provider processes sooner after startup. Keep their model lists and start them again when needed.
- Use Claude Sonnet 5.6 for new Claude agents. Keep saved models and use the light model for account usage checks.
- Show file-editing progress as soon as Claude starts writing the tool input. Update the host for joined-server agents.
- Show Pi file-editing progress before the complete file text arrives. Update the host for joined-server agents.
- Use the shared checkbox design across the app, web client, extension and pricing page, with the agent color in agent lists.
- Show a dash in a select-all checkbox when only some items are selected.
- Use the shared checkbox style for task lists in newly published dashboard pages.
- Give file links the message width and shorten long names in the middle while keeping their beginning and extension visible.
- Pause decorative motion after one minute without input and resume it when input returns.
- Use managed Bun 1.5.0 for MCP servers when Node is unavailable. Its download and installed size are larger.
- Load desktop main-process language catalogs when needed to reduce memory use, while keeping the English fallback.
- When product analytics is on, include the aggregate memory and CPU use of other local servers and the share of samples with each provider present.
- Animate the thinking dots above an agent smoothly while preserving reduced motion and idle animation limits.

#### Fixed

- Show the result of an update check that finishes while the BO&CO window is loading.
- Finish deleting an agent when its provider does not answer; wait at most 15 seconds for each provider step.
- Show when an agent ends without an answer after automatic context compaction, and use a backup model when set. A user `/compact` still ends quietly.
- Give an agent the text and file names of an older message when you reply to it.
- Keep a teammate message in the queue while the recipient starts a new chat.
- Test an MCP server with the newer handshake when its older handshake fails.
- Start a workflow for each new email, including messages that arrive close together.
- Give agents long connected-chat messages in full up to the page limit, instead of cutting every message at 2,000 characters.
- Keep files in an unsent message after the window reloads or the app starts again. If a file is no longer available, the message asks you to attach it again before sending.
- Continue a file upload to a joined server after the connection changes. The host removes saved upload parts when the session ends.
- Explain why an agent continues started work on a backup model when the usage limit is reached with Ask before switching on.
- Keep the full instruction of a long routine when an agent changes it. The routine list now asks the agent to read the full instruction first.
- Show an empty channel after Delete history on a joined server, even when the channel had more than 100 messages.
- Keep a Claude agent's full instructions after its chat is compacted.
- Warn before sending a Gmail draft when Gmail changed its links to Google redirect links. Tell the agent which original links changed.
- Let an agent change or remove a shared table after its owner agent was deleted, when the user asks. Tables of existing agents stay protected.
- Keep the Schedule page responsive when a server has many routine runs.
- Start a custom ACP agent chat without checking the effort levels of every model first.
- When an agent cannot use the CRM because team members can see it, the help now points to Server settings > Permissions. Before, it named a Roles section that does not exist.
- Give app connections more time on a slow network. Before, an MCP app sign-in could stop while the browser still worked.
- Suggest an open browser tab only from the current profile. Before, the address bar could switch to a tab in another agent's profile.
- Retry a Gemini account usage check while Google verifies the account.
- Skip silent segments from Whisper transcription.
- Keep shared computer sessions separate and end them when their turn ends.
- Keep the browser dock in view when the full browser page opens.
- Send a Claude channel result once when the agent ends its turn.
- Show the webhook endpoint's Give button while a new secret is visible.
- Apply edited ACP agent instructions on the next message.
- Handle an image request to a text-only OpenCode model without losing the chat.
- Explain a keyless custom provider payment error and a blocked local OpenCode service.
- Give a new teammate the caller's account and model choice.
- Keep providers available when the login shell is slow after wake.
- Resume a busy ACP session after its stopped turn releases it.
- Tell the agent when a removed API key still exists in the Vault.
- Accept webhook JSON content types that end in `+json`.
- Use the system certificate file for online video reading when one is set.
- Restore a provider's usage ring after a failed first check following an account change.
- Keep the Instructions toolbar opaque while text scrolls under it.
- Keep long routine settings inside the agent panel.
- Report a non-Cursor program at the `cursor-agent` path as Cursor missing.
- Stop repeated browser snapshot updates when the page has no new content.
- Let ChatGPT agents use tools from MCP servers that answer initialization with HTTP 200.
- Show HTML chat previews at the chat's text size and keep long previews within the card.
- Show the task progress steps sent by Gemini agents.
- Keep Claude replies in the BO&CO application language after background task notifications.
- Recheck a provider's usage after its limit resets outside BO&CO, so held messages can continue.
- Keep the Dynamic Island from taking input outside its visible shape on XWayland.
- Tell agents how to find disabled models when the disabled list is long.
- Keep Devin connected when BO&CO starts from Devin Desktop or Windsurf.
- Start a Grok message after another Grok agent closes an idle session.
- Explain when Cursor loses a stalled connection.
- Let Cursor agents with Workspace only access read web pages without another approval card.
- Put a requested teammate update in that agent's own chat.
- Show a Claude sandbox warning when a Bash call fails to start on Linux.
- Let channel members ask the agent that sent their current request a question.
- Explain a failed joined-server browser live view and offer Try again.
- Give agents a useful error for invalid settings, Marketplace, and shared data tool input.
- Tell an agent when a task it starts is queued and why it waits.
- Give OpenCode's Gemini and DeepSeek models more time to start a long response.
- Run a PowerShell `.ps1` routine check script on Windows.
- Explain when OpenCode writes a tool call as JSON text instead of a reply.
- Keep the automatic finish check within the scope that the user named.
- Say that Gemini lost its connection without naming Google as the failed connection.
- Keep the older-history line in place while earlier chat messages load, so the chat does not jump.
- Let you turn off a provider after opening the workflow builder, while an agent that uses the provider still blocks the change.
- Reject an agent question when its choices hide the text the user needs to decide.
- Keep an agent's login, payment, or contact form open when you send another chat message.
- Put an MCP Sign in card in the main chat when a task needs the connection.
- Refuse a Vault login form for a non-web address or an address that contains credentials.
- Show a clear input error on a joined server when a Vault card rejects a saved value.
- Put long answer choices below their questions in confirmation cards.
- Offer another online server when the open server is offline in the web app.
- Open a visible server when the saved server is hidden at web app start.
- Refresh missed replies in an open chat on a joined server after a slow connection or when the app returns to view.
- End a wide search when more sources no longer add results.
- Tell an agent why its message waits for a busy teammate.
- Keep an agent on the backup model when you choose that model during a usage limit or provider failure.
- Explain that Claude sign-in needs a plan with Claude Code, and offer an Anthropic API key as another option.
- Hide Workspace only access where Windows or Linux cannot enforce it for the selected provider.
- Connect an MCP server whose sign-in service does not issue refresh tokens.
- Show the files of the thread open in the chat, including an empty file panel for a new draft thread.
- Show when an agent waits to move to a backup model after a provider failure.
- Prevent credit amounts above the Buy credits slider from overlapping in a narrow window.
- Show the correct result when OpenCode compacts a chat without a completion marker.
- Move a Gemini agent to its backup when Google reports a quota limit without ending the open request.
- Move a Gemini message to its backup after Google returns a 404 for a model that answered earlier in the session.
- Give Gemini agents plain replies from BO&CO MCP tools when the provider ignores progress streams.
- Keep Hermes reasoning blocks out of the answer and agent list preview.
- Let OpenCode agents read the Computer Use guide before they control an app.
- Keep a browser page open when an agent opens it for you with `keep: true`.
- Run the newest missed routine time after a restart interrupts its last run.
- Continue a Gemini request once after Google refuses it during work, without repeating completed actions.
- Let an agent end a channel result turn quietly when it has no new information for the user.
- Fit Sankey charts to Dashboard pages with many items and keep their labels apart.
- Limit how long Computer Use waits when a Windows app does not answer a click.
- Stop provider child processes when BO&CO exits unexpectedly on Linux.
- Restore Computer Use input after a Linux Wayland portal session ends.
- Choose where to save a joined-server file before its download starts.
- Show contact names for mentions in saved WhatsApp messages, including edits.
- Download a managed provider CLI again when its files are damaged and it cannot start.
- Restore the current Gemini CLI after an external change makes BO&CO use an older copy.
- Ask for the user's approval before a connected app spends credits on media generation.
- Wait for the user's answer when an agent asks them to accept a cost.
- Explain that Computer Use is unavailable in a task sent from another server or app.
- Turn off a changed skill without losing its local edits.
- Name a file or folder that blocks a server transfer export and explain why it cannot be read.
- Let users send a message or cancel voice input while a voice model downloads.
- Accept Chrome tab element references in browser tools and reject incomplete references.
- Explain how to connect Chrome or Edge when Computer Use cannot prepare the browser window.
- Focus the browser page when you open it to take over an agent's browser task.
- Show a safe refusal reason when a custom OpenCode provider rejects a request.
- Explain when an OpenCode chat fills the model's context window.
- Show the interval and start time when you edit an interval routine.
- Close a feedback card when its owner sends a new chat message, without sending the report.
- Let an agent show a feedback card again when the user asks after selecting Not now.
- Let Claude use person-only tools when it reads a queued message after its current work ends.
- Show MCP tool approval choices in the app's language while keeping the answer values stable.
- Show a task's attached files with its report in the main chat.
- Give agents translated names for Server settings sections when they explain where to find a setting.
- Show the position of each paid media approval in a batch.
- Keep a Claude agent waiting when its own background subagent still runs after a later chat turn.
- Explain how to continue when ChatGPT stops a main, side or linked conversation as a precaution.
- Retry an OpenCode routine when session setup fails before the prompt, while leaving sign-in refusals on their normal path.
- Explain why Gemini sign-in failed after Google login, using the new sign-in log instead of a timeout.
- Wait for a protected browser page to recover before an agent continues after user takeover.
- Explain why a shared Bitwarden login was skipped, without exposing its secret or saved address.
- Keep usage groups and read failures for additional provider accounts on a joined server.
- Show download progress while exporting a joined server and clarify that the file size counts workspace files.
- Let users stop a Claude agent's background work from the chat, including on a joined server.
- Start a Telegram workflow from a direct bot chat when its trigger text matches. Messages without the text still reach the agent. A joined server needs this version.
- Show why a channel task is waiting in an agent's queue instead of showing the agent as thinking. A joined server needs this version.
- Let shared-table writes continue for up to 30 seconds on a slow disk while keeping the shorter read deadline. Update a joined server to use this fix there.
- Publish MCP attachment-name rules that ChatGPT can read while rejecting path separators and control characters. Update the MCP host to use this fix.
- Accept custom provider model IDs with spaces, such as OpenAI GPT OSS 120B. Update a joined server to use this fix there.
- Explain that a code sign-in did not finish when the provider exits with an error, instead of always blaming the code.
- Explain Pi's catalog limit when an OpenRouter model is missing and show how to add it through a custom provider.
- Give Google Meet more time to load on a slow connection, with separate deadlines for the guest form and the join request.
- Distinguish an unreadable file from an unreadable image in Gemini error guidance and suggest another model when needed.
- Keep a learned skill in the library when installation succeeded but the agent could not reload it.
- Do not suggest an update to a skill that is absent from the skill library.
- Give recovery steps for installed skills that are missing from the library, while keeping local edits and other agents' skills.
- Explain how the user can start a new task thread after a channel sends a brief to the main chat. The note does not start a task or count as approval.
- Recover a custom agent session when its saved model cannot be restored, after one retry. Keep other restore errors on their normal path.
- Name a missing custom agent program and show how to reinstall it or change its command. Show the alert once across model refreshes.
- Reset a channel's handoff budget for a user's follow-up or Continue action while keeping the limit on automatic handoffs.
- Start a new Devin or custom agent session after a bare Internal error prevents opening the saved session. Keep classified errors on their normal path.
- Cancel waiting runs when a routine is paused. Keep runs that already started and allow a new test run while paused. Update a joined server to use this fix there.
- Open an attachment in its application, or download it in the web client, when no inline preview is available.
- Show All replies in when every teammate has replied.
- Clear the settings search when a link opens Transfer or Remote desktop, so the destination is visible.
- Open a routine schedule menu for a key that would change the choice instead of saving the schedule at once.
- Let large messages from a joined server finish after a long pause on a slow connection. Keep the existing memory limits.
- Keep question cards open when a local script sends a message. Late answers still reach the agent. Update a joined server to use this fix there.
- Let boco-cli run --wait continue past questions that no longer hold the turn. Mark these questions with detached: true in pending responses.
- Show the thread menu unread dot only when a listed thread shows its unread dot.
- Show unread replies before the failed mark on a failed thread. Restore the failed mark after the replies are read.
- Recognize Pi's BO&CO tool names, including quiet runs after an emoji reaction and memory-search steps.
- Show the dictation language tip once more on a computer that uses a language other than English.
- Clear old token counts in the tail copied to a prepared Claude summary, so it does not trigger another compaction at once.
- Reopen a chat at the latest message when its earlier position only came from showing the start of a long answer.
- Keep an MCP sign-in after a temporary connection failure during token renewal. Explain when to retry without asking for a new sign-in.
- Use Google's published sign-in addresses when discovery metadata is unavailable, and clear stale discovery data before a new sign-in.
- Turn the context ring orange near the model's actual compaction point, including on mobile.
- Reset the provider-wait timer when a long step ends, so the chat does not briefly show an old no-update warning.
- Reconnect a lost local MCP server in the current Claude chat after a failed tool call.
- Return a teammate's later answer to the same Slack, Discord, Telegram or WhatsApp thread and reject BO&CO message IDs as platform reply IDs.
- Show each photo once in small image galleries and dim neighboring photos.
- Try another supported callback path when an MCP service refuses the first sign-in return address on a joined server.
- Keep the same audio or video player when an attachment or chat message updates.
- Avoid rebuilding the saved routine lookup for each character typed into long instructions.
- Keep direct WhatsApp mentions when filtering or combining group messages.
- Start a waiting message after a backup model is selected instead of leaving it in the queue.
- Distinguish extra MCP permissions from an expired sign-in and show only safe permission names.
- Fail a custom ACP turn when its whole reply says that the model did no work because of context or content limits.
- Make OpenCode Go use the key saved in BO&CO instead of an older key in OpenCode, while preserving user plugins.
- Cancel an agent's queued requests when it asks a teammate to stop, even while the teammate's turn is starting.
- Connect a saved Claude API key without waiting for a slow CLI account check. Keep gateway and key-helper checks.
- Keep two extension panels from repeatedly replacing each other's connection and connect the focused panel promptly.
- Group Pi models by their source and find them when searching for that source. Keep saved endpoint names.
- Find saved tool names and their results in chat history, including after a summary, while redacting secrets.
- Keep an empty Dynamic Island transparent on GNOME and Cinnamon X11 desktops.
- Prepare the classic reply notification without opening the audio device during startup.
- Batch layout measurements when drawing long chats to reduce repeated layout work.
- End an unresponsive browser renderer without requesting a crash report first, with the Electron fallback if needed.
- Keep Health, Vault and location card requests in side-thread events so supported clients can show the proper card. Update the host too.
- Keep a failed local or saved-server dictation recording in memory and offer Retry, including after changing chats.
- Keep typed text and offer Retry when a long recording produces only a few letters.
- Retry a temporary extension connection failure automatically while preserving the existing retry backoff.
- Name the computer or server that will run a new agent when more than one server is available.
- Keep an HTTP MCP session for tool calls from the same chat so an action can resume after browser approval. Close it when its owner ends or after idle expiry.
- Move the idle agent dock into the screen edge while BO&CO is in front so it does not cover controls.
- Show approval cards in the Chrome extension side panel and allow accepting or declining them there.
- Keep the confirmation step of an action when switching chats or reconnecting, without submitting the action automatically.
- Open links in the Browser panel for a server on this computer when it supports that panel and the setting is enabled.
- Open a unique attachment from an earlier reply in the same chat when its file path no longer exists.
- Wait for approval after an agent proposes a plan, without treating an offer to finish requested work as a new approval step. Keep automatic continuation from returning to an earlier topic outside the current request. Update the host too.
- Avoid reading the same live voice answer twice when it was already spoken as a progress update. Update the host too.
- Read new local Pi models after inactivity and reopen an idle Pi session when an existing chat selects a newly added model.
- Allow a named Computer Use session again on the next turn after the user stops it.
- Explain when Windows security blocks a provider runtime file.
- Keep and reconnect the working provider version when Windows blocks its update.
- Show lost GitHub workflow events across a restart or offline period.
- Install provider archives on Windows when the user folder contains Unicode characters.
- Show the provider reason when a server cannot create an agent, without exposing private driver details.
- Recognize a Claude spend limit that names a plan reset and keep the request through another pooled account, a backup provider or the reset wait. Keep exhausted credits as an error. Update the host too.
- Show the waiting-for-idle notice again when Restart is requested again after the notice was closed.
- Report a failed or stale MCP app sign-in when an agent tests the app, even if public tools are available.
- Keep WebGL on a Linux server after one GPU crash, and stop repeated GPU restart loops safely.
- Explain that a shared computer can be used from the agent direct chat, rather than from a channel.
- Explain a Pi write blocked by Workspace only access, while keeping the existing access setting.
- Update Computer Use settings when its driver stops and offer Try again.
- Match Slack workflow text filters for mentions in an existing linked thread without starting duplicate unfiltered runs.
- Ask before replacing a requested timer or alarm with a chat reminder.
- Capture the intended monitor through the Linux screen-sharing portal, and explain when the monitor cannot be identified.
- Retry once when an ACP provider exits before it receives the message, without replaying work that already started. Update the host too.
- Keep the Dynamic Island and agent dock background clear on scaled Hyprland displays.
- Use the callback path required by New Relic MCP sign-in on a joined server. Update the host too.
- Keep routine and channel work queued while a short rate limit waits for a backup model. Keep the Skip policy for real limits. Update the host too.
- Name a silent microphone after eight seconds of dictation and clear the notice when sound returns.
- Show WhatsApp as reconnecting after a connection loss and offer Reconnect while automatic recovery continues.
- Explain why a previous routine run remains queued when later scheduled runs are skipped.
- Show teammate reply labels and statuses in the app language while preserving the reply contents and code blocks.
- Explain when a model change waits for side threads and let the user keep the current model.
- Keep /compact and supported Claude skill commands as typed commands instead of sending them as ordinary chat text.
- Explain how to restore Chrome tab sharing when it stops before the agent uses the shared tabs, and ask before moving the work to another browser.
- Keep chat context when BO&CO automatically creates or updates a skill, while retaining manual skill refresh behavior.
- Retry a Claude routine that stopped before its message was received and show its actual queued or failed status.
- Make Steer and Stop target the Claude work shown in the chat when a routine or awaited event uses the same chat.
- Open shared file paths with spaces or brackets correctly, while preserving the existing attachment fallback.
- Show the shared folder name on its file button.
- Cancel unsupported browser prompt dialogs safely and tell the agent to check what the page did before it reports success.
- Preserve screenshot proportions when a custom browser viewport changes size during capture, and report a clipped viewport instead of returning a squeezed image.
- Remember a failed backup model for the current turn so the agent does not repeatedly return to it.
- Explain how to install and open Paper Desktop when its command is missing, and offer Paper Cloud as an alternative. Update the host too.
- Process activity retention and imported-history compaction in short batches so other requests can run between them.
- Yield during long provider-history imports and reuse database reads to reduce pauses in the app and joined server.
- Open channels with unreadable stored messages by repairing readable fields or skipping only the damaged messages. Keep the stored rows until history is deleted. Update the host too.
- Compact large Codex and Claude turns in bounded batches to reduce memory use during history import and resume cleanup. Update the host too.
- Keep command and file-edit approvals working when OpenCode resumes from background work, and stop commands in those turns. Update the host too.
- Refresh a ChatGPT chat with stale or empty MCP tools after a successful Test connection, while preserving work already in progress. Update the host too.
- Show a refused Claude account credential and the recovery steps in provider settings, while keeping Disconnect available. Update the host too.
- Reopen a Hermes session once when its tools did not load, and show one warning if the tools are still missing. Update the host too.
- Show Marketplace app cards in channels, keep them out of unread counts and previews, and hide them from older clients. Update the host too.
- Stop agents on an expired Claude plan sign-in instead of silently moving them to a saved Anthropic API key. Explain when Disconnect switches agents to API credit.
- Find the phone settings for CarPlay and Only my voice when an agent searches for them, and give their phone-only setup steps.
- Keep the agent settings panel open when Escape closes its open model list.
- Find Remote desktop settings from questions about remote control, screen sharing or Sunshine and show where to open the page.
- Keep shared Chrome tabs through a short connection loss, resume after reconnect, and end sharing immediately on sign-out or revocation. Do not resend an action that might already have run.
- Give the correct steps for sharing a computer with agents, and distinguish the computer that sent the message from another computer.
- Update agent names in sidebar and waiting-reply previews, stopped-task cards and current chat labels after a rename, without rewriting chat history.
- Show the first message in a new thread while its provider starts, and keep the message with its error if startup fails.
- Disable owner-only card actions for server members and explain why, while keeping the actions that members can use. Update the host too.
- Keep task reports visible while allowing an agent to stay quiet when its own background tasks have no new information. Preserve reports that need an answer. Update the host too.
- Check a teammate result that ended after tool steps without an answer, then continue or show a notice. Defer the notice while a task that the agent briefed still works. Keep quiet updates quiet. Update the host too.
- Hide replies that say only "No response requested." for teammate updates and results, including after history import. Keep that text in user requests. Update the host too.
- Give the finish check the tool steps from earlier turns of the same request, including turns that ended without text. Update the host too.
- Respect event waits and unfinished tasks in the caller lane before repeating work. Let independent requests continue while an earlier task still works. Update the host too.
- Remove a chat pin only after its move to a folder succeeds. Keep the pin when the move fails.
- Keep the Dynamic Island reply preview in sync while an agent writes.
- Start sign-in code entry at the next available box after a click, and keep pasted or masked codes in sync.
- Wake the main agent when its task reports a result that already appears in the chat, without adding a repeat answer when nothing is new. Update the host too.
- Explain how to restore access after Remove server, on all devices and for other members, and show the steps again after removal.
- Reject generated image or video results that contain a web page or invalid media, and avoid charging credits for them. Configured media services remain required.
- Show only the safe CAPTCHA rectangle after password entry while keeping full-page screenshots blocked. Update the host too.
- Ignore hidden Akamai check elements so an empty page does not cause a false security-check wait. Update the host too.
- Repair a failed server update request watcher and discard expired install requests without replaying an install that already failed. Update the server helper too.
- Create a local server from the pricing page when Your computer and No license are selected, instead of only closing the page.
- Read current account details after a profile or Proactivity change on another device, and keep concurrent mobile session updates.
- Show a failed license cancellation inside its open dialog and clear the error when you close it or try again.
- Free the reserved slot after a confirmed failure of a new site upload. Keep active uploads and replacements, and explain how to resume an upload with an uncertain result.
- Keep the saved setup prompt hidden after provider history is imported again, while preserving matching text in later user messages. Update the host too.
- Keep a Gemini answer visible when a background command or timer wakes the same turn, including after a restart. Update the host too.
- Pause an agent when you type or click in its full browser page, and keep control until you release it or leave the page. Preserve explicit takeover during a pending automatic hold. Update the host for joined-server pages.
- Keep the analytics choice visible during first setup even when its saved value is on.
- Wait for an available free model before saving first setup, and show connection advice when its catalog is not ready.
- Return to the setup question after a free AI download fails, and let you cancel the download wait without saving setup.
- Protect the BO&CO setup guide from deletion while keeping hide, restore, unpin and copy available. Update joined hosts and clients for the guide flag.
- Keep the selected connected AI plan when setup is skipped.
- Keep answered setup questions in the chat, preserve answers with Back and clear a stale weekly choice after task changes.
- Show provider download and agent-save progress during setup.
- Keep setup drafts and first-chat choices across Skip and restart, scoped to the account and server.
- Allow setup to be skipped before a task is selected.
- Keep keyboard focus on the selected option when the next setup question appears.
- Do not continue an empty work plan after a setup greeting. Show first-chat choices after the greeting.
- Keep the free option in view on the first setup question in a narrow window.
- Ask the user to select a plan from the list when a typed AI name is unknown.
- Open the first chat with the full sidebar and hide promotion cards until that chat starts.

### [0.3.1] - 2026-12-24

#### Fixed

- Update HTML parsing, HTTP caching, and diagram dependencies to include available security fixes.
- Keep slash commands such as `/graphify`, Git help, and meeting actions in chat history for later review.
- Show graph creation status while `/graphify` processes a large project.
- Show Google Drive, Docs, Sheets and Slides in the Marketplace when the build has BO&CO's OAuth client.
- Let users sign in to each Google app with their Google account through BO&CO's OAuth client.

### [0.3.0] - 2026-12-23

#### Added

- Open a local BO&CO changelog website from What's New or Help. Read each version's detailed notes in English or Vietnamese without an internet connection.
- Use experimental email on a paired BO&CO phone, including reading, sending, folders, drafts, and account settings.
- Rotate the agent browser to landscape on a phone.
- Choose BO&CO as the default Android digital assistant and open a paired local agent with the assistant button or gesture.
- Choose whether the Back gesture opens the sidebar or returns to Agents.
- Archive a finished agent thread after 14 days without activity. When an agent reaches 50 open threads, archive its oldest finished thread before opening another one.
- Start or stop chat dictation with Cmd/Ctrl+Shift+D. Move to the previous or next visible agent with Cmd+Option/Ctrl+Alt+Up or Down.
- Suggest matching unconnected apps in the chat @ menu.
- Set how many agents can work in a channel at once, from 1 to 8. The default is 2. **Update a joined server to change this setting there.**
- Set status messages for each messaging connection. Empty fields use the default text. **Update a joined server to edit them there.**
- Show one warning in an agent chat after three scheduled provider failures in a row. The schedule stays active.
- Send WhatsApp group failure notices to “Message yourself” when enabled for a linked number. Choose the notice language for each number. **Update a joined server to use this setting.**
- Let Computer Use access a signed-in Chrome profile by default. You can turn off this access in Settings.
- Save attachments from a Gmail thread or message to the agent's workspace when that agent can use the signed-in Gmail app. **Update a joined server to use this tool.**
- Rename the first account of an app in Apps. BO&CO keeps the account connected and lets agents find it by its new name.
- Add more than one OpenCode Go account. Save each added account's key on the host and use account pools to move work when a plan limit is reached.
- Connect a local or self-hosted Hindsight memory server to an agent, with an optional API key and memory bank.
- Let an agent start a new chat for another agent when the receiving agent allows it in settings. A busy agent starts the new chat after its current work.
- Read selected text aloud on desktop with a local voice. Turn it on in Settings > Keyboard, then select text in an app and use the speaker or shortcut.
- **Update a joined server to use agent-initiated chats, paged routine calendars, and live voice question cards.**
- Edit Excel workbook cells in the file side panel on desktop and web, including formulas, with permission checks on joined servers. **Update a joined server to edit files there.**
- Archive older agent memories, restore them through search or settings, and keep them in local instance transfer.
- Set an end time for a routine. A waiting follow-up ends at that time or when its answer arrives, and BO&CO posts one end notice even if the agent cannot run.
- Show completed notes from ACP agents in the chat when the user turns on the device setting. It is off by default because notes can contain the agent's reasoning.
- Draw waterfall, box plot, band, mixed bar and line, forecast, goal, and range selection charts in chat and Dashboard views.
- Refresh one Dashboard card from its header without starting an agent turn, and inspect chart values in a paged data table.
- Open a `boco://mcp/install` link in a review form before saving an HTTP MCP server. Refuse command, SSE and credential links.
- Let each server's primary agent check its chats and assigned mail for deadlines, replies and schedule conflicts. Keep drafts private, apply alert hours and optional spending limits, and verify replies before a deadline.
- Prepare Outlook Mail and Calendar through Microsoft Graph on the host. BO&CO uses its own Microsoft Entra Client ID by default, and sends an Outlook draft only after owner or admin approval.
- Show Outlook Mail and Calendar at the top of the default app list with built-in icons, and add Meet actions to the chat slash menu when the host supports them.
- Join Google Meet as a separate guest from an agent chat, transcribe speech, answer in Meet chat, and save meeting notes and files in a work thread. **On a joined server, the host must also have this version.**
- Answer when a Google Meet participant calls BO&CO by name aloud.

#### Changed

- Unload idle OpenCode folders after ten minutes when the installed OpenCode version supports this setting and the user has not set another timeout.
- **Install a new BO&CO mobile build to use browser rotation and Android Assistant.**
- Update Electron to 45.8.1 and Vite to 8.3.8, matching the runtime and build fixes included in OpenBot 0.93.0.
- Show routine runs as compact cards. Open a group to see its newest five runs, then show earlier runs in batches.
- Put Use as backdrop in a chat page's More actions menu to prevent an accidental change.

#### Fixed

- Keep a Google MCP account signed in when a tool asks for access that BO&CO cannot grant, and tell the agent when signing in again cannot help.
- Let channel agents forget selected saved memories when channel memory is full.
- Keep background OpenCode subagents on their chat cards after a turn ends.
- Retry Slack and Discord mobile setup messages that stopped before they were sent.
- Let updates finish when queued channel tasks cannot make progress.
- Resolve the Expo Widgets project path before building its layout registry.
- Pause the Your Year promotional plush animation when it is outside the sidebar.
- Use a stable ZIP entry date across time zones in the production catalog.
- Keep Codex Workspace only jobs running on Linux after the agent turn ends. Before, a long job could stop when BO&CO released the Codex process.
- Show the recipient's name and picture in Sent email rows, including when using a joined server that supports this update. Before, these rows showed the sender.
- Read the bilingual BO&CO release notes on the public changelog page, so it lists each version and its changes.
- Stop ends a Claude task even when Claude has already closed its chat. Before, the task and its queued messages could stay open until BO&CO restarted.
- Close replies left in progress after their turn ends, including after a restart.
- Jump to unread opens the NEW line above progress updates in a long chat or channel. Before, it could show only the end of the reply or stay at the old position.
- Wait for an OpenCode model while OpenCode is still loading it. Before, the turn could stop because the model was not yet listed.
- Keep long chats fast on a custom model endpoint by avoiding finish and title requests that use the same model and displace its prompt cache.
- Refresh the skill list when you return to an agent's chat, so a new shared skill appears in the $ menu.
- Free a restored browser tab when its saved page does not answer. Before, later actions on the tab could stay blocked until it was closed.
- Load large routine calendars in pages on an updated host, so schedules do not delay other server requests. Older hosts keep the existing calendar path.
- Measure an HTML preview at its requested width, even when it is wider than the display. This prevents a tall empty capture on Linux.
- Start with a mailbox larger than the JavaScript string limit, and finish database checks faster on slow storage when enough memory is free.
- Keep a new LAN connection open when an earlier connection attempt times out after the client reconnects.
- Stop waiting after 20 seconds when a GitHub tool server stalls during connection, and retry with a new connection next time.
- Let an agent finish a request about an attached picture without treating the picture itself as a task.
- Show the newest search result from each chat before older results, so an agent can find a side thread.
- Show a useful Hermes error when its model gives no reason, without blaming an MCP server.
- Tell an agent when every question on a detached card was skipped, so it can continue.
- Use the selected Interface font in the Dynamic Island.
- Name the custom answer field "Other" on question cards.
- Explain when New chat from a side thread starts a fresh main chat, with an action to open it.
- Capture a whole browser page and selected element during tab recording at a larger page scale.
- Name the folders added in agent settings when an attachment path is outside the agent's allowed locations.
- Show "No output" when a workflow agent step finishes without a reply.
- Name an invalid field when an agent opens a wait with that field.
- Ask an agent to use another sign-in method for a passkey on macOS or Linux, where the BO&CO browser cannot complete that step.
- Explain that a whole drive cannot be added as an agent folder and ask for a folder inside it.
- Give Devin and custom Devin agents 12 minutes to finish a quiet step before reporting a stall.
- Apply Claude's saved "Compact chats at" setting when an environment variable also sets its context size.
- Keep Hermes question cards open when its 30-second MCP call limit ends, then deliver the answer in a new message.
- Move a Hermes agent to its backup model when Google AI Ultra reports its monthly allowance for third-party apps is used up.
- Release queued messages after a stopped turn and model change, without running a pending message twice.
- Recover a provider session that rejects a duplicate tool result while preserving chat history and avoiding a second tool action.
- Start a fresh Gemini session when its image history exceeds the inline media limit. Retry a request that did no work.
- Choose a visible model when an agent or local automation names a provider without a model.
- Show the stop reason directly under a stopped reply in the mobile chat.
- Remove Markdown marks from a reply sent to a paired watch or widget while keeping paragraphs and lists.
- Send many Dashboard choices from one list as one request, and show the reason when a request is too long.
- Keep a docked file preview responsive by removing its blur transition.
- Show visible sign-in dialogs in browser snapshots even when the page incorrectly marks them hidden from screen readers.
- Show "Sign in again" when an added provider account loses its sign-in during a usage read.
- Retry Gemini usage soon after its provider recovers or the computer wakes.
- Count Codex subagent tokens once for each model and count Claude helper work after a session resumes.
- Tell an agent in an incoming MCP task when BO&CO tools are off, while keeping argument errors and permitted delegation working.
- Read a waiting question card aloud once during a GPT live voice call, without reading a closed or secret card.
- Draw donut and doughnut chart input as a pie chart and save a dashboard card with the compatible pie type.
- Tell Pi agents that tools loaded by an earlier MCP search remain available when a later search finds no new tools.
- Tell an agent why it cannot use a shared computer during a mixed turn, and give a reachability reason when the person's computer is unavailable.
- Name the owner agent when a webhook routine belongs to another agent, so the caller does not wait for the owner's signing key.
- Describe which trigger kinds appear in read_workflow, so an agent does not mistake an empty list for a broken GitHub or chat trigger.
- Show each finished task answer when an agent has queued a follow-up, and show that the task still has work until the follow-up ends.
- Name the accepted avatar colors when an agent asks for a color that BO&CO does not offer.
- Send the preview picture of an X video or GIF to the X agent when the picture comes from pbs.twimg.com.
- Fix Outlook sign-in and MCP probing so the internal MCP address does not block the Microsoft authorization page.
- Explain when Google blocks a Meet guest before the host can admit it, and suggest Open meeting access as a possible remedy.
- Send the same browser identity format as OpenBot when BO&CO opens a Google Meet guest tab.
- Check an Excel workbook just before saving a cell. If another app changed the file, refuse the save and keep the newer version.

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
