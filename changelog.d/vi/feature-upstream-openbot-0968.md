### Added

- Nhờ tác nhân tạo thư mục sidebar trong thư mục khác, hoặc di chuyển thư mục cùng tác nhân và kênh vào hay ra khỏi thư mục cha. Giới hạn độ sâu hiện có vẫn áp dụng. Cần cập nhật máy chủ đã ghép nối để dùng các công cụ này trên đó.
- Kết nối Plugent tại Marketplace > Apps bằng đăng nhập trình duyệt để dùng các ứng dụng nghiệp vụ đã kết nối trong tài khoản Plugent.
- Kết nối Monid tại Marketplace > Apps bằng đăng nhập trình duyệt để tìm và chạy công cụ dữ liệu. Công cụ trả phí dùng số dư Monid của bạn.

### Changed

- Khởi động MCP stdio local khi tool được dùng lần đầu; dùng lại danh sách tool đã kiểm tra cho chat chưa dùng và làm mới khi server hoặc cấu hình đổi.

- Chuẩn bị trang desktop khi services khởi động, giữ entry script chờ IPC và cài đặt sẵn sàng, đồng thời giảm nạp tệp module lúc startup.

- Chat có nhiều khối mã chỉ giữ tô màu cú pháp gần vùng đang xem, giảm phần giao diện phải giữ và xử lý. Vẫn chọn, sao chép mã và xem câu trả lời đang stream được.

- Dashboard và widget làm mới theo lịch dùng lại PATH của login shell tối đa một giờ khi các tệp profile không đổi. Lần chạy thủ công đọc lại cache đã được kéo dài.

- Máy chủ headless đóng process provider chưa được tác nhân dùng sau khi dò xong, giữ danh sách model và mở lại khi cần. Provider đang được tác nhân dùng giữ thời hạn idle hiện có. Cần cập nhật máy chủ đã ghép nối để có cải thiện này.

- Máy chủ headless bỏ cửa sổ chính và controller desktop, chỉ nạp IPC desktop khi cần và hoãn cấu hình session renderer. Browser của tác nhân và dịch vụ host vẫn hoạt động. Cần cập nhật máy chủ đã ghép nối để có cải thiện này.

- Chỉ nạp WhatsApp SDK khi có số đã lưu hoặc thao tác WhatsApp. Dùng chung lần nạp đồng thời và đóng runtime nạp xong sau khi dịch vụ dừng.

- Thêm extension của phản hồi HTTP trước lần mã hóa JSON cuối và dùng lại đối tượng phản hồi đồng bộ. Giữ tương thích client cũ và bộ lọc quyền xem.

- Dùng lại metadata tin nhắn kênh đã được xác thực khi đồng bộ. Giữ đường đọc trang hiện có cho client cũ, dòng không đọc được và frame lớn.

- Giải mã thay đổi đồng bộ của máy chủ được kết nối theo lô và dùng lại tin nhắn đã giải mã. Bỏ rà soát mailbox cho cập nhật stream thuần khi mailbox không có công việc; vẫn xử lý reaction và trao đổi.

- Chỉ nạp thư viện email và MCP mới khi cần để giảm công việc lúc khởi động. Giữ đóng SMTP an toàn trong khi thư viện đang nạp.

- Đồng bộ máy chủ dùng lại snapshot và bản cập nhật đã mã hóa cho các client có cùng góc nhìn dữ liệu, giảm xử lý lặp. Cần cập nhật máy chủ đã ghép nối.

- Câu trả lời hoàn tất được lập chỉ mục tìm kiếm ở nền, giảm ghi database khi stream. Tìm kiếm vẫn thấy câu trả lời hoàn tất trong lúc chờ lập chỉ mục. Cần cập nhật máy chủ đã ghép nối.

- Grok chờ ứng dụng kết nối tối đa 10 giây trước tin đầu tiên. Stop giữ prompt chưa gửi cho tin tiếp theo. Cần cập nhật máy chủ đã ghép nối.

- Câu trả lời dài giảm xử lý lại văn bản khi stream và giữ quy tắc che secret hiện có. Cần cập nhật máy chủ đã ghép nối.

- Lịch sử Claude dùng lại chỉ mục cục bộ đã lưu khi bản ghi chat không đổi, tránh tạo lại toàn bộ chỉ mục khi mở lại chat dài. Cần cập nhật máy chủ đã ghép nối để dùng cải tiến này.

- BO&CO lưu ít bản ghi hơn cho các yêu cầu Codex cùng mức giá trong một lượt. Báo cáo vẫn tính đủ số yêu cầu, token và chi phí. Cần cập nhật máy chủ đã ghép nối.

- Ảnh chụp trình duyệt gửi cho tác nhân dùng JPEG nếu ảnh không có vùng trong suốt và dung lượng giảm ít nhất ba lần. Ảnh lưu vẫn dùng PNG. Cần cập nhật máy chủ đã ghép nối.

### Fixed

- Cập nhật bản vá bảo mật cho dependency WebSocket và YAML của trình cập nhật; vá các dependency mobile và build bị ảnh hưởng, kiểm tra tương thích với các phần đang dùng.

- Dọn các session phụ BO&CO tạo trong Hermes để kiểm tra, tạo hồ sơ và rà soát bộ nhớ. Giữ session chat và đúng profile Hermes; chỉ thử lại một lần khi session còn bận.

- Tạm giữ lượt mới khi Mac thiếu RAM ở mức nguy cấp, giải phóng công việc idle và tiếp tục hàng đợi khi RAM phục hồi. Giữ thông báo về tác vụ nền đã dừng.
- Phục hồi Computer Use khi socket của chính driver biến mất, với kiểm tra nền và backoff có giới hạn; không restart vì câu trả lời chậm hoặc bị từ chối.
- Để trang trình duyệt lưu phiên đăng nhập trước khi ngủ, đóng tab hoặc thoát. Giới hạn thời gian chờ unload và giữ hiệu lực xóa session trong lúc tab đang đóng.
- Giảm công việc quét tổng dung lượng và xuất workspace bằng cách gộp lần quét đồng thời, bỏ dependency, môi trường Python và cache có thể tạo lại. Giữ thư mục thường tên venv và thông báo khi có thư mục bị bỏ qua.

- Thêm hỗ trợ Docker init cho MCP local khi Docker và image phù hợp, giúp tiến trình con trong container nhận tín hiệu dừng. Giữ lựa chọn init tường minh và image đã có tiến trình init.

- Sửa lỗi bản desktop đóng gói chỉ hiện “Not found” khi khởi động. Đặt chunk của main process cùng thư mục entry để trang giao diện, preload và worker dùng đúng đường dẫn.

- Tôn trọng Deny, không tự thử lại mục tiêu bị từ chối bằng lệnh/tool khác; yêu cầu sau vẫn tiếp tục bình thường.

- Giữ summary channel mới nhất còn hợp lệ sau khi sửa hoặc xóa tin, để chỉ cần tóm tắt lại phần lịch sử bị ảnh hưởng.

- Giữ follow-up của Claude bắt đầu đúng lúc turn trước kết thúc, kể cả khi có tin nhắn khác tới đồng thời.

- Trả kết quả routine hoàn tất từ thread riêng về chat chính; thử lưu lại báo cáo khi SQLite bận và sau restart, tránh câu trả lời trùng.

- Ngăn bản sao cục bộ cũ khôi phục API key đã đổi; khôi phục danh sách model đã ẩn khi tệp cấu hình hỏng.

- Yêu cầu WHERE rõ ràng khi UPDATE/DELETE bảng dùng chung; cho phép thêm cột CHECK trên bảng của agent và giữ bảo vệ quyền sở hữu.

- Thử lưu lại kết thúc turn và kết quả routine Codex đã khôi phục, tránh phát sự kiện trùng hoặc xóa turn mới.

- Đối chiếu bản sao tệp đính kèm với nguồn, sửa bản sao thiếu và từ chối tệp vẫn bị hỏng.

- Giữ công tắc provider phản hồi khi khởi động chậm, dừng custom agent đang khởi động và báo MCP của Claude lỗi sau trạng thái chờ ban đầu.

- Giải phóng bộ nhớ còn giữ sau turn, quay browser, tab riêng tư và cửa sổ đăng nhập; đóng cache khóa WhatsApp cũ sau reconnect.

- Đọc lịch sử Codex ở nền, tránh chồng các lần tìm chậm sau restart; process Codex treo thật vẫn được thay thế.

- Khởi động lại OpenCode khi agent mất quyền dùng app MCP. Công việc đang chạy được hoàn tất; tin mới chờ process có quyền đã cập nhật.

- Giữ khóa provider và kết nối nhắn tin sau lỗi đọc tệp tạm thời; bảo toàn mục chưa đọc được khi thay khóa khác.

- Giữ model mặc định đang hoạt động khi thêm custom provider, ưu tiên model chat và giữ nguyên dấu đô la, biến shell trong nội dung phê duyệt.

- Dừng hoặc lưu trữ thread đang chờ vẫn giữ tin nhắn và tệp đính kèm. Khôi phục thread không tự chạy lại yêu cầu. Agent đọc và tìm được tin đang chờ mà không bắt đầu làm việc đó. Cần cập nhật máy chủ đã ghép nối.

- Giữ phản hồi của agent khác khi provider nhận chưa khởi động được. BO&CO thử lại rồi đưa kết quả chưa đọc vào tin tiếp theo của đúng chat, không lặp lại sau khi đã đọc. Cần cập nhật máy chủ đã ghép nối.

- Tin đang chờ được giữ lại khi không lưu được trạng thái bắt đầu. BO&CO thử lại sau thời gian chờ thay vì lặp liên tục, và giữ tin qua lần khởi động lại. Cần cập nhật máy chủ đã ghép nối.

- Giữ lựa chọn model khi provider đang nghỉ khởi động lại. Pi giữ công việc đang chạy sau khi máy ngủ, nhưng vẫn kết thúc lượt bị treo thật. Cần cập nhật máy chủ đã ghép nối.

- Storage đo chat dài theo từng trang nhỏ và nhường xử lý giữa các trang, tránh giữ ứng dụng bận khi đọc toàn bộ chat. Cần cập nhật máy chủ đã ghép nối.

- Đọc tin Pi và dòng lịch sử Claude lớn theo từng phần, giảm xử lý văn bản lặp. Giữ đúng UTF-8, bản ghi chưa hoàn tất và giới hạn dung lượng hiện có. Cần cập nhật máy chủ đã ghép nối.

- Bảng dùng chung từ chối đổi cấu trúc khi không đọc được chủ sở hữu. Agent không thể thêm hoặc xóa index trên bảng của agent khác hay tạo view mới; view cũ vẫn đọc được. Cần cập nhật máy chủ đã ghép nối.

- Đóng tiến trình lệnh MCP của phiên cũ đã ngắt kết nối sau năm phút. Kết nối lại hủy thời gian chờ; giữ các lệnh đang chạy và phiên mới nhất. Cập nhật máy chủ đã tham gia để dùng bản vá này.

- Danh sách model theo thay đổi trong cấu hình OpenCode cả sau khi process đã dừng. Client dò tạm đóng sau khi đọc danh sách mới. Cần cập nhật máy chủ đã ghép nối để có bản vá này.

- BO&CO có thể khởi động OpenCode và cài bản cập nhật khi không truy cập được thư mục khởi động. Ứng dụng dùng thư mục home hoặc thư mục tạm có thể truy cập và giữ đúng profile đã chọn.

- Đọc trạng thái chat giữ nguyên thời hạn idle của provider. Thread đang mở không còn giữ process provider trong RAM qua các lần đọc trạng thái. Tin nhắn tiếp theo tiếp tục phiên đã lưu. Cần cập nhật máy chủ đã ghép nối để có bản vá này.

- Đóng renderer của ô nhắn tin browser sau một phút rời chế độ xem browser đầy đủ. Quay lại sớm dùng lại renderer; quay lại muộn khôi phục draft trong renderer mới.

- Gemini tiếp tục đúng yêu cầu trên mô hình dự phòng khi hết hạn mức sau lệnh nền; nếu không có dự phòng, yêu cầu được giữ trong hàng đợi. Máy chủ được kết nối cũng cần phiên bản mới.

- Hiển thị đúng hàng đợi thread và lý do workflow đang chờ, kèm thời điểm hết giới hạn khi có; tránh khởi chạy trùng. Máy chủ được kết nối cũng cần phiên bản mới.

- Gemini bỏ qua MCP HTTP không trả lời sau khi kiểm tra ở nền, giúp các tin tiếp theo tránh chờ server đó. MCP cần đăng nhập và công việc nền đang chạy vẫn được giữ. Cần cập nhật máy chủ đã ghép nối.

- Khởi động phục hồi chat dùng chỉ mục riêng cho tin chưa hoàn tất. Managed skills giảm kiểm tra thư mục lặp khi đã đồng bộ. Cần cập nhật máy chủ đã ghép nối.

- Xóa lịch sử chat hoặc kênh cũng xóa bản do nhà cung cấp CLI giữ khi có hỗ trợ. Codex chỉ chuyển chat vào lưu trữ. Một số nhà cung cấp và máy chủ cũ vẫn giữ bản của họ. Lịch sử ngoài phạm vi được giữ.

- Chat OpenCode có thể tiếp tục sau khi nhà cung cấp hủy yêu cầu có ảnh. BO&CO hiển thị thông báo rõ, bỏ ảnh gây lỗi khỏi lần tiếp theo và giữ cơ chế model dự phòng. Cần cập nhật máy chủ đã ghép nối.

- Nếu bạn trả lời câu hỏi sau khi lượt chat đã kết thúc và nhà cung cấp yêu cầu đăng nhập lại, BO&CO giữ câu trả lời trong hàng đợi đến khi kết nối lại. Cần cập nhật máy chủ đã ghép nối.

- Trình duyệt trên máy chủ tiếp tục nhận thao tác nhấp và cuộn khi kết nối WebRTC chậm nhờ gửi ảnh trang đúng thứ tự. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi GitHub từ chối refresh token đã dùng hoặc bị thu hồi, kết nối chuyển sang hết hạn và hiển thị Kết nối lại. Lỗi mạng hoặc dịch vụ tạm thời vẫn giữ kết nối. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Lượt gia hạn token GitHub đã bắt đầu có thể hoàn tất và lưu token mới khi ứng dụng thoát hoặc cập nhật. Kết nối đã bị xóa không tự khôi phục. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi tệp Telegram gửi không thành công, tác nhân nhận lý do của từng tệp, như tệp rỗng/quá lớn, lỗi đọc, nền tảng từ chối hoặc lỗi relay. Kết quả gửi một phần và tệp trùng tên được ghi nhận đúng. Upload chưa rõ kết quả vẫn có nhắc không tự gửi lại. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi Cursor tạm thời không chạy được model, chat giải thích giới hạn và cơ chế dự phòng hiện có có thể xử lý lỗi. Phần trả lời đã có vẫn được giữ; câu trích dẫn lỗi vẫn được coi là câu trả lời. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi quy tắc an toàn của Claude chặn trưởng kênh phân tuyến yêu cầu, kênh giải thích rằng tin nhắn trước cũng có thể gây chặn và hướng dẫn cách tiếp tục. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Quản trị viên máy chủ có thể nhờ tác nhân tạo, sửa hoặc xóa routine webhook trong chat chính hoặc luồng do người dùng mở. Yêu cầu bị từ chối được giải thích rõ về quyền hoặc ngữ cảnh chat cần dùng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi cơ chế chống prompt injection của OpenRouter chặn yêu cầu, thông báo giải thích nguyên nhân, hiển thị tên mẫu hợp lệ nếu có và hướng dẫn cách tiếp tục. Các lỗi từ chối khác giữ thông báo hiện có. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác nhân trong kênh có thể nhận bước tiếp theo của cùng yêu cầu sau khi hoàn tất tác vụ riêng. Tác nhân giao việc nhận câu trả lời trước đó rồi chỉ rõ tác vụ ấy trong bước tiếp theo. Tác vụ đang hoạt động vẫn được chặn giao trùng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác nhân đang dùng backup thấp hơn có thể quay lên backup ưu tiên cao hơn khi model hồi phục và có việc mới chờ. Model chính vẫn là đích quay về. Nếu chuyển lên thất bại, tác nhân quay xuống và chờ lâu hơn trước lần thử tiếp theo. Chế độ hỏi trước khi chuyển vẫn áp dụng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Trong thread Slack dài, tác nhân nhận tin mở đầu và các phản hồi mới nhất đọc được trong giới hạn trang hiện có. Tin trùng được bỏ; lỗi ở trang sau vẫn giữ ngữ cảnh đã đọc. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi model OpenCode không đọc được ảnh và chỉ lưu nguyên nhân trong dữ liệu session, chat giải thích giới hạn ảnh và cách tiếp tục. Yêu cầu không có nguyên nhân ảnh đã lưu giữ thông báo lỗi hiện có. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi Hermes không khởi động được do thiếu gói giao thức, thông báo lỗi hiển thị lệnh sửa do Hermes cung cấp. Lỗi crash và lỗi Windows chặn tệp vẫn được ưu tiên. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Sau khi Gemini báo hết hạn mức, tác nhân tiếp tục dùng model dự phòng khi quota còn không quá 1%, kể cả sau khi khởi động lại. Tác nhân có thể quay về khi quota hồi phục hoặc tới thời điểm đặt lại đã biết. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Stop vẫn dừng lượt Pi khi Pi từ chối xóa hàng đợi tin nhắn. Lỗi từ chính lệnh dừng vẫn được báo. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác vụ kênh báo lỗi khi hook của Codex hoặc Claude Code chặn yêu cầu trước khi bắt đầu làm việc. Tác vụ giữ lý do và không tự thử lại yêu cầu bị chặn. Việc đã làm và kết quả đã đăng giữ trạng thái hiện có. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi routine đóng lượt chờ lúc chat chính đang bận, sự kiện đến sau có thể kết thúc yên lặng nếu không còn việc. Chat không yêu cầu bạn lặp lại việc đã xong. Câu trả lời và lỗi khác vẫn hiển thị. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Pi có thể tìm công cụ của máy chủ MCP đã kết nối khi mô hình hỏi qua công cụ tìm kiếm hoặc gọi của BO&CO. Mô hình nhận đúng tên để gọi trực tiếp các công cụ đó. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Pi có thể khởi động khi extension của bạn đặt câu hỏi trước lúc Pi đọc được câu trả lời. Các câu hỏi sau đó vẫn hỏi bạn như trước. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Yêu cầu gửi tới tác nhân đang bận sẽ chờ một lượt riêng. Mỗi tác nhân gửi yêu cầu nhận đúng câu trả lời cho yêu cầu của mình. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi máy này không đọc được thông tin xác thực đã lưu của custom provider, bạn có thể nhập API key hoặc header mới rồi lưu. Hãy nhập lại đủ thông tin provider cần. Các chỉnh sửa khác giữ nguyên phần đã mã hóa. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác nhân ChatGPT có thể thấy các trường và thao tác của công cụ app lớn, chẳng hạn công cụ chỉnh sửa thiết kế. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Pi, DeepSeek, Inception và OpenRouter giữ một câu trả lời sau khi thử lại vì lỗi kết nối, kể cả trong kênh. Câu trả lời hoàn tất thay bản trước; nếu không lần nào hoàn tất, phần trả lời dở dài hơn được giữ lại. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Routine của tác nhân có thể yêu cầu mở chat mới khi bật Agent starts new chats. Yêu cầu chờ routine kết thúc và chat chính rảnh. Dừng routine sẽ hủy yêu cầu đó. Hai chế độ chat và thread hiện có được giữ nguyên. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Kênh có thể định tuyến tin nhắn bằng model đã lưu của tác nhân điều phối khi tác nhân tùy chỉnh còn tải danh sách model sau lúc khởi động. Model vắng trong danh sách đã xác nhận vẫn báo lỗi hiện có. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi thêm hộp thư Google Workspace trên tên miền riêng, thiết lập Email ưu tiên cấu hình Gmail theo bản ghi mail thay cho cấu hình của web host. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi Pi không kịp chuẩn bị trước một tin nhắn, ứng dụng hiện thông báo hết thời gian chờ dễ hiểu. Tác nhân dùng API key hiện đúng tên provider trong thông báo. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Kênh báo lỗi kết nối khi model của tác nhân điều phối gặp lỗi xác minh chứng chỉ trong lúc định tuyến. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Câu hỏi kế hoạch và lựa chọn của tác nhân ACP tùy chỉnh nay chờ bạn trả lời, kể cả khi bật Full access. Full access không còn tự chọn phương án đầu tiên. Đóng hoặc dừng câu hỏi không phê duyệt kế hoạch. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác nhân có thể tìm tệp đã gửi trong chat theo tên hoặc loại, kể cả khi tin nhắn không có văn bản. Kết quả tìm kiếm có danh sách tệp đính kèm. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Chat Hermes có thể khôi phục khi các ứng dụng kết nối quá lâu. BO&CO mở chat trước rồi gắn các ứng dụng. Chat đã lưu có thể thử lại sau khi khởi động lại; lần đọc lịch sử không thử lại khi đã trả tin nhắn. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Routine Grok đã báo không có cập nhật kết thúc khi model bắt đầu thử lại phản hồi rỗng, sau khi công cụ và câu hỏi đang mở hoàn tất. Lượt đã báo thất bại vẫn hiện trạng thái thử lại. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Codex có thể bắt đầu chat và yêu cầu nền khi các MCP server riêng của nó bị tắt. Server trùng tên vẫn dùng cấu hình BO&CO và chính sách công cụ đã đặt. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Review skill tự động chuyển sang hỏi bạn khi bộ lọc secret sẽ thay đổi nội dung hoặc khi có thêm marker lọc sao chép từ chat. Review không tự lưu skill bị thiếu mã hay văn bản. Marker hợp lệ đã có sẵn vẫn được giữ. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác nhân ACP tùy chỉnh đã nhận yêu cầu có thể kết thúc lượt tự tiếp tục kế hoạch mà không có câu trả lời mới. Chat báo kế hoạch còn bước mở, thay cho cảnh báo gửi lại yêu cầu. Yêu cầu đầu tiên rỗng vẫn báo lỗi. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Giữ yêu cầu đã hoàn tất khi Stop đến lúc BO&CO còn đang lưu kết quả cuối lượt. Bản ghi bắt đầu đến muộn không còn đánh dấu nhầm yêu cầu thành bị ngắt. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Khi Codex từ chối cấu hình, thông báo có thể hiện lý do đã che secret và bỏ đường dẫn thư mục riêng tư. Sửa cấu hình rồi gửi lại tin nhắn. Nhánh Computer Use vẫn có gợi ý tắt tính năng này. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Yêu cầu Codex có kết quả công cụ thiếu lệnh gọi tương ứng có thể chuyển sang phiên mới cùng lịch sử trò chuyện. BO&CO thử lại khi chưa bắt đầu làm việc. Nếu đã chạy công cụ, ứng dụng báo lỗi rõ và dùng phiên mới cho tin nhắn tiếp theo. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác nhân còn bước kế hoạch sẽ chờ khi kiểm tra hoàn tất xác định cần bạn phê duyệt, trả lời hoặc thao tác. Tác nhân có thể tiếp tục sau câu trả lời của bạn, kể cả sau khi khởi động lại. Lúc chờ không hiện thêm thông báo kế hoạch bị dừng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Trên Windows, CLI provider có thể tìm Node.js được cài khi BO&CO đang mở. Refresh đọc lại PATH từ registry; kiểm tra phiên bản, khởi chạy và đăng nhập dùng cùng PATH. Máy chủ Windows cũng cần bản cập nhật này.

- Claude có thể hiện model mới trong khoảng 10 phút sau khi bạn cập nhật Claude Code mà không cần khởi động lại. Phiên đang mở giữ ánh xạ tên model của phiên bản CLI đã dùng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Mỗi chat chỉ làm mới phiên một lần cho mỗi đợt cập nhật skill hoặc runtime khi chat khác của cùng tác nhân đang bận. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.
- Tác nhân chỉ hứa làm việc bằng tiếng Trung có thể được kiểm tra hoàn tất để tiếp tục. Câu chờ, xin phép và công việc đã xong giữ hành vi hiện có. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.
- Danh sách kênh Slack cho biết khi workspace có hơn 500 kênh để tác nhân hỏi link hoặc ID kênh còn thiếu. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Kiểm tra hoàn tất và rà soát bộ nhớ của Gemini dùng Hydrogen khi model này có trong danh sách và rẻ hơn. Tác vụ nền khác giữ model hiện có. Cần cập nhật máy chủ đã ghép nối cho thay đổi này.
- Sửa runtime provider do ứng dụng quản lý khi thiếu tệp thực thi hoặc thư mục phiên bản.
- Claude Pro có thể chọn các phiên bản Opus đã biết khi Claude bỏ sót trong danh sách model. Vẫn giữ cấu hình API tùy chỉnh và giới hạn model. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.
- Lượt nhập lịch sử Claude mới bỏ qua dòng lỗi API, gồm thông báo hết hạn mức tuần, và giữ câu trả lời bị ngắt do giới hạn đầu ra. Các dòng đã nhập trước đây được giữ nguyên. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Kiểm tra hoàn tất giữ nhiều nội dung hơn từ yêu cầu dài và các lời sửa ý sau đó, đọc hướng dẫn hiện tại đã lưu và biết thư mục chạy lệnh. Tệp chỉ gửi để nhận xét không còn làm phát sinh việc mới. Phê duyệt chỉ áp dụng cho phần việc bạn đã duyệt. Cần cập nhật máy chủ đã ghép nối cho các thay đổi này.
- Kiểm tra hoàn tất giữ lựa chọn trên câu hỏi hoặc thẻ, không đưa câu trả lời tự gõ hay bí mật vào danh sách này. Lựa chọn hẹn cung cấp thông tin sau không còn được coi là đã có thông tin đó. Cần cập nhật máy chủ đã ghép nối cho thay đổi này.
- Yêu cầu văn bản nền gửi ít hướng dẫn không dùng tới hơn cho ChatGPT. Yêu cầu văn bản Claude dùng một lần không còn ghi prompt cache không được đọc lại; câu trả lời có cấu trúc và cuộc họp vẫn giữ cache. Cần cập nhật máy chủ đã ghép nối cho các thay đổi này.
- Tìm model nay đọc `supports_image_input` từ máy chủ model tùy chỉnh. Model khai báo hỗ trợ ảnh có thể dùng ảnh mà không cần sửa thủ công. Danh sách định dạng đầu vào tường minh vẫn được ưu tiên. Với model đã lưu, tìm model lại rồi lưu provider. Cần cập nhật máy chủ đã ghép nối để dùng bản sửa này trên đó.

- Khi chương trình khác giữ cơ sở dữ liệu bận, routine theo lịch của agent và kênh chờ rồi thử lại. Run đã lưu giữ nguyên định danh và kết quả check script, nên lần thử lại không chạy check hai lần. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Routine đến ngày kết thúc khi cơ sở dữ liệu bận sẽ chờ để lưu thông báo kết thúc. Routine không chạy lượt đã hết hạn sau khi khóa được giải phóng. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Khóa cơ sở dữ liệu có thông báo dễ hiểu và hướng dẫn thử lại, kể cả yêu cầu tới máy chủ đã tham gia. Các lỗi cơ sở dữ liệu khác giữ thông báo hiện có. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Khi Google chấm dứt phiên đăng nhập Gemini đã lưu, BO&CO yêu cầu đăng nhập lại. Tin nhắn trong hàng đợi và routine có thể tiếp tục sau khi đăng nhập, kể cả khi phiên cũ đang mở vẫn trả lời. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Khi Gemini không kết nối được Google để kiểm tra đăng nhập, routine chờ và thử lại sau 5, 15 và 30 phút. Lỗi cuối hướng dẫn kiểm tra mạng, VPN và proxy. Chat đang mở tiếp tục hoạt động; lần chuyển lên model cao hơn bị lỗi có thể quay về backup thấp hơn. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Trên Windows, OpenCode wrapper đã cài chờ kết thúc đầu vào không còn thay thế bản được quản lý đang hoạt động sau lần kiểm tra phiên bản gây hiểu nhầm. Cập nhật máy chủ đã tham gia chạy Windows để dùng bản sửa này.

- Khi agent yêu cầu dùng chính model của mình làm backup, công cụ hồ sơ giải thích vì sao lựa chọn đó bị bỏ qua. Quy tắc cũng áp dụng cho model mà agent sẽ quay về sau khi dùng backup. Tài khoản khác vẫn là lựa chọn riêng. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Công cụ Outlook Mail có thể liệt kê thư mục ở mọi cấp, tạo thư mục và chuyển thư tới đó bằng ID. Danh sách có đường dẫn và điều khiển phân trang; thư mục cùng tên trong cùng thư mục cha được dùng lại. Kết quả thư có ID thư mục chứa nó. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Tin nhắn người dùng trong cùng hàng đợi không còn làm routine đang chờ thử khởi động provider bị lỗi. Tin nhắn có thể dùng chat đang mở trong lúc routine chờ. Routine giữ giới hạn thử lại và delivery đã lưu; Stop vẫn hủy routine. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Sau khi ChatGPT nghỉ do không hoạt động, BO&CO kiểm tra Codex đã cài còn tệp host chạy lệnh hay không. Nếu thiếu, BO&CO có thể dùng bản được quản lý hoặc báo cần tải lại. Đường dẫn thực thi do bạn chọn vẫn được ưu tiên. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- OpenCode có thể giữ lệnh shell đang chạy vượt giới hạn 30 phút của bước đang mở. Lời gọi app, bước chưa chạy và lượt nền bị mất yêu cầu phê duyệt vẫn có thời hạn và báo lỗi nếu bị kẹt. Stop vẫn kết thúc lệnh bị treo. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Khi bước agent hoặc LLM trong workflow nhận nhiều đầu vào văn bản, mỗi đầu vào có tên bước nguồn. Đầu vào trống hoặc lỗi giữ nguyên vị trí; nối lại đường vẫn gắn tên với đúng đầu vào. Định dạng của bước khác và đầu ra giữ nguyên. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Khi Gemini kết nối nhưng không trả model, mục Provider có thể giải thích rằng Google cần xác minh tài khoản, từ chối tài khoản hoặc không kết nối được. Kết nối cho phép chọn tài khoản khác sau khi bị từ chối và giữ tài khoản đang cần xác minh. Cập nhật máy chủ đã tham gia để dùng bản sửa này.

- Việc dò model ACP dùng lại thư mục tạm qua các lần khởi động, nên Cursor không thêm thư mục tin cậy mới mỗi lần. Nếu có tệp sẵn hoặc liên kết thư mục, ứng dụng dùng thư mục riêng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Ứng dụng chat không nhận tin khi tác nhân kết thúc bằng `[[no-update]]`, kể cả sau phần ghi chú tiến độ. Công cụ gửi tin từ chối dùng marker im lặng làm nội dung bài gửi. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Trên số WhatsApp cá nhân, lượt không có câu trả lời hoặc chuyển việc cho tác nhân khác không gửi thông báo nội bộ dưới tên chủ số. Số chuyên dụng vẫn có thông báo và câu trả lời thật vẫn được gửi. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Thông báo nén ngữ cảnh Claude được xóa khi Claude bỏ qua nén hoặc kết thúc lượt mà không có kết quả nén. Kết quả đến muộn và thay đổi chế độ quyền vẫn giữ đúng trạng thái. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Số tiền có dấu đô la ở sau giữ nguyên văn bản và liên kết trong chat, bản xem trước và Live Activity. Công thức thật vẫn được hiển thị như toán học.

- Tác nhân được giải thích rõ khi thay đổi bộ nhớ chờ lượt hoàn tất. Hướng dẫn giải thích vì sao việc đọc trong cùng lượt vẫn trả dữ liệu đã lưu. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Pi giữ các công cụ ứng dụng đã nạp khi chat mở lại sau khi nghỉ hoặc khởi động lại. Stop có thể kết thúc việc chờ ứng dụng chậm; lượt kế tiếp vẫn nạp lại được công cụ. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Công cụ ứng dụng của Pi nhận được đối số object hoặc array có cấu trúc khi model gửi chúng dưới dạng chuỗi JSON. Trường nhận văn bản vẫn giữ nguyên văn bản; đối số không hợp lệ vẫn bị từ chối. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tên tệp đính kèm giữ emoji và các dấu như ngoặc đơn, dấu phẩy, & và #. Ký tự không an toàn vẫn được thay thế; tên dài được rút gọn theo ranh giới ký tự. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Pi không còn coi tổng token do gateway cộng dồn vượt cửa sổ model là chat đã đầy. Nén không có gì để làm có thể hoàn tất; lỗi ngữ cảnh thực sự đầy vẫn được báo. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Stop đóng câu hỏi extension Pi đang chờ và coi câu hỏi là chưa được phê duyệt. Lượt kế tiếp vẫn có thể đặt câu hỏi mới. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tác nhân dùng được các Vault key đã ghi thành công, kể cả khi bản sao của key khác không lưu được. Bản sao chung chỉ được dùng khi giá trị hiện tại và quyền truy cập khớp. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Codex giải thích lỗi từ chối theo chính sách kể cả khi lỗi chỉ đến lúc kết thúc lượt. Cách khôi phục chat được giữ; giá trị đã lưu được che trước khi rút gọn lý do. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Codex ẩn cảnh báo metadata model lặp lại nhưng vẫn hiện cảnh báo cần hành động. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Kiro giữ lệnh đang chạy tối đa 30 phút; lệnh có tiến độ, yêu cầu phê duyệt và tác nhân phụ đang làm việc vẫn tiếp tục. Lệnh bị treo kết thúc với lỗi rõ ràng; tin nhắn tiếp theo vẫn chạy. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Cursor báo lỗi khi kết thúc yêu cầu của người dùng mà không trả lời. Phần tiếp tục kế hoạch rỗng và cập nhật từ đồng đội không cần hồi đáp vẫn yên lặng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Grok cập nhật danh sách model khi tiến trình vẫn chạy. Danh sách tạm thời thiếu model vẫn giữ model đã chọn; model thiếu qua nhiều lần khởi động vẫn có thể chuyển sang model dự phòng. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Gemini nhận diện các thông báo hết hạn mức mới, gồm giới hạn sử dụng 5 giờ. Luồng xử lý hạn mức hiện có nhận đúng nguyên nhân. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Đóng tab trình duyệt đã crash nay kết thúc các thao tác còn chờ tab đó. Tab khác và công việc của tác nhân có thể tiếp tục. Cần cập nhật máy chủ đã ghép nối cho bản sửa này.

- Tách skill cá nhân khỏi skill của template tác nhân chia sẻ và giữ chỉnh sửa khi cài lại.
- Phục hồi lịch routine khi đồng hồ hệ thống lùi và giới hạn chờ khi dừng tác nhân đang khởi động.
- Phục hồi rollout Codex rỗng và dừng Pi lặp nội dung. Hủy compaction Pi khi hết hạn.
- Thử lại nền khi gia hạn token MCP không nhận phản hồi, giữ quy tắc đổi token và thu hồi quyền.

- Hỏi trước khi thay hoặc xóa skill đã chỉnh sửa. Giữ chỉnh sửa phát sinh trong lúc chờ phê duyệt.
- Trả tin nhắn hoặc task gửi lỗi cùng tệp về ô soạn và gộp lần lưu draft xuống đĩa.
- Đọc văn bản PDF đính kèm qua worker có giới hạn và hướng dẫn theo provider.

- Giữ kết quả wait đã đóng qua phục hồi, đánh thức đúng chat một lần và xóa yêu cầu còn chờ của tác nhân đã bị xóa.
- Giữ provider tốt khi một endpoint đã lưu bị hỏng. Hiện endpoint hỏng để xóa và giữ nguyên bản ghi cho đến lúc đó.
- Hiện đủ mô hình provider cho client hỗ trợ capability mới. Giữ các mô hình client cũ không liệt kê được khi lưu chỉnh sửa.
- Làm mới mô tả và schema MCP sau Test, phục hồi kết nối MCP Codex đã lỗi ở lượt idle tiếp theo và đóng quyền riêng mục MCP bị hỏng.
