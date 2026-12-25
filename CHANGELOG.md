# Ghi chú phát hành / Changelog

## Tiếng Việt

Các thay đổi quan trọng của BO&CO được ghi ở đây bằng tiếng Việt và tiếng Anh. Dự án dùng
[Semantic Versioning](https://semver.org/). Ghi chú cho phiên bản tiếp theo nằm trong
[`changelog.d/`](changelog.d/README.md).

BO&CO bắt đầu lịch sử phiên bản riêng tại `0.1.0`. Lịch sử OpenBot trước khi tách dự án nằm trong
[kho lưu trữ ghi chú upstream](docs/upstream-openbot-changelog.md).

### [Unreleased]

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
