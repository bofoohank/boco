### Added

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

### Changed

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

### Fixed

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
