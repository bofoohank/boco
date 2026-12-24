# Kế hoạch cập nhật BO&CO từ OpenBot 0.92.0 lên 0.94.0

Ngày rà soát: 2026-12-22. Đây là kế hoạch, chưa gộp mã hoặc tăng phiên bản.

## Mốc so sánh

- BO&CO `dev`: `cc85f7a1f0`, phiên bản desktop riêng `0.1.0`.
- Cây mã OpenBot đã tích hợp: `v0.92.0` (`f157072416`).
- Đích rà soát: `v0.93.0` (`72a310bd10`) và `v0.94.0` (`f919452356`).
- Hai lịch sử Git có tổ tiên chung cũ ở `147a3a1831`, dù BO&CO đã gộp cây mã 0.92.0 bằng commit hai cha `0d6b5ddd8d`. Dùng cây `v0.92.0` làm mốc tích hợp tường minh; không dùng kết quả merge mặc định làm danh sách xung đột chính xác.
- Từ cây 0.92.0 đến 0.94.0, upstream đổi 2.941 đường dẫn. BO&CO đổi 4.337 đường dẫn so với cây 0.92.0; 1.151 đường dẫn trùng nhau. Bản mô phỏng `git merge-tree --write-tree --merge-base=v0.92.0 --name-only HEAD v0.94.0` báo 772 xung đột, trong đó 621 nằm ở `packages/i18n/src`. Các số này là phạm vi rà soát, không phải số lỗi sản phẩm.

## Phần riêng của BO&CO phải giữ

| Phần | Mã và điều kiện giữ |
| --- | --- |
| Nhận diện và dữ liệu | Giữ app ID, thư mục dữ liệu, `boco.db`, `boco://`, tên, biểu tượng, mặc định tiếng Việt và danh sách ngôn ngữ hiện có. Không đổi đường đọc dữ liệu cũ. |
| Desktop local | Giữ danh tính trên máy, chạy không cần Auth API hoặc Signal, không mở lại credit, ví, tài khoản OpenBot hoặc cập nhật tự động của OpenBot. |
| Web và mobile local | Giữ ghép nối LAN, phiên local đã lưu, `BOCO_LOCAL_ONLY`, địa chỉ và định danh mobile của BO&CO; không thay bằng luồng tài khoản hoặc WebRTC của OpenBot. |
| Plugin và Graphify | Giữ catalog và lệnh plugin local, kết quả Graphify trong chat, manifest và đường cài đặt của BO&CO. |
| Giao diện riêng | Giữ tab CMD độc lập, thư mục bổ sung của tác nhân, thanh tài nguyên và tỷ lệ tài nguyên BO&CO, bố cục Plugin, cùng các liên kết tệp local. |
| Giao thức | Giữ `MACHINE_PROCESS_RESOURCES_CAPABILITY`, route tùy chọn và các decoder đã phát hành khi thêm capability mới. |
| Phát hành | Giữ CI và đường artifact của BO&CO; không bật workflow triển khai OpenBot, OTA/push mobile OpenBot hoặc thay khóa, miền và chứng chỉ phát hành. |

## Nhóm thay đổi cần đưa vào

| Thứ tự | Nhóm | Giá trị từ OpenBot 0.93.0–0.94.0 | Điểm tích hợp và kiểm tra |
| --- | --- | --- | --- |
| 1 | Dữ liệu và giao thức | Lập chỉ mục tìm kiếm tin nhắn, lưu trữ ký ức, lịch chạy theo trang, thời hạn lịch chạy, giới hạn tác nhân trong kênh, sửa truy vấn lịch lớn. | Giữ nguyên migration đã phát hành; đồng bộ host route, capability, client và preview. Thử nâng dữ liệu cũ, tạo dữ liệu mới và host cũ trong cửa sổ hỗ trợ. |
| 2 | Agent và độ ổn định | Tác nhân mở chat cho tác nhân khác khi được cho phép; sửa Stop của Claude, lượt trả lời treo, OpenCode account/worker, Gemini/Hermes, giới hạn công cụ, khôi phục tab trình duyệt, đếm token của subagent. | Giữ phiên chat qua restart và đổi provider, plugin command và ngôn ngữ trả lời local. Kiểm tra quyền mở chat và trạng thái bận của tác nhân nhận. |
| 3 | Desktop, web, chat | Đọc văn bản được chọn, phím tắt, ACP notes, sửa Jump to unread, thẻ lịch chạy, chỉnh sửa ô Excel, Dashboard, font Dynamic Island và xem trước HTML. | Giữ tab CMD, panel tệp, thanh rail và chế độ web local. Excel cần kiểm tra quyền ghi, tệp đính kèm chỉ đọc và route joined server. |
| 4 | Tích hợp tùy chọn | Google Meet với bản ghi và thread, Outlook, Hindsight tự lưu trữ, nhiều OpenCode account, cài MCP từ liên kết, tính năng chủ động. | Chỉ bật từng tính năng sau khi có đường local và joined server tương ứng. Không dùng OAuth relay, credit hoặc endpoint riêng của OpenBot. |
| 5 | Mobile | Thử gửi lại tin bị chặn, tiếp tục upload, tệp chia sẻ trùng tên, thông báo lượt trả lời dừng; sau đó mới đến thẻ lịch chạy, Dashboard, Android Auto/assistant và email thử nghiệm. | Thử với host BO&CO qua LAN. Các phần native phải dùng bundle ID, package và scheme của BO&CO. Email và lịch theo trang cần host route và capability trong cùng thay đổi. |
| 6 | Cloud và CI | Các bản sửa phiên tài khoản, D1, máy chủ hosted và quy trình kiểm tra upstream. | Xử lý riêng khi BO&CO có hạ tầng tương ứng. Không áp dụng migration D1, cờ production, workflow deploy hoặc điều kiện lịch sử Git của upstream trực tiếp. |

## Thứ tự thực hiện

1. Tạo worktree/nhánh tích hợp từ `dev`; cài bằng `bun install --frozen-lockfile`. Ghi danh sách tệp khác nhau giữa BO&CO và `v0.92.0` để bảo vệ các thay đổi riêng.
2. Dùng `v0.92.0` làm base tường minh cho bản gộp thử 0.94.0. Giải quyết các tệp nền tảng trước: `package.json`, `bun.lock`, migration, `packages/contracts/src/team-protocol/current.ts`, IPC và i18n. Không khôi phục hàng loạt ngôn ngữ đã chủ ý bỏ của BO&CO.
3. Đưa từng nhóm trong bảng vào theo host → contract → desktop/web → mobile. Giữ route ở trạng thái ẩn trên host cũ và kiểm tra chiều ngược như Stop, khôi phục và xóa.
4. Chạy các E2E hẹp cho migration, Team API, ghép nối LAN, plugin, tab CMD, tác nhân, Excel, lịch chạy và mobile theo từng nhóm. Lint tệp đã đổi và chỉ kiểm tra kiểu của project liên quan, từng lệnh một.
5. Trước khi tăng phiên bản hoặc phát hành, chạy đầy đủ quy trình `release-upgrade-safety`: dữ liệu, giao thức 60 ngày, bí mật, D1, updater, trạng thái ngược và Signal. Chỉ đưa mã đã kiểm tra lên `main` sau khi rà diff và CI.

## Quyết định mặc định khi triển khai

- Giữ ba ngôn ngữ hiện có của BO&CO. Bahasa Indonesia từ 0.94.0 là một lựa chọn mở rộng riêng.
- Chỉ đưa vào phần có đường chạy hợp lệ trong BO&CO. Các tính năng phụ thuộc dịch vụ tài khoản, credit hoặc hạ tầng phát hành của OpenBot ở trạng thái tắt.
- Không đổi số phiên bản BO&CO thành 0.94.0. Số này là mốc upstream; phiên bản BO&CO theo quy trình phát hành riêng.

## Bằng chứng và giới hạn

Nguồn: `CHANGELOG.md` và `whats-new-releases.json` tại hai tag, diff cây Git từ `v0.92.0`, bản mô phỏng gộp mã và mã BO&CO tại `dev`. Đợt rà soát ban đầu chưa chạy ứng dụng, E2E, build, migration hoặc triển khai. Các đường chạy của Google Meet, Outlook, email mobile và dịch vụ cloud cần kiểm tra thực tế khi triển khai từng nhóm.

## Tiến độ tích hợp cục bộ

Nhánh `feature/upstream-openbot-0930` đang giữ các bản sửa độc lập, chưa commit hoặc push:

- Backend: Stop cho lượt Claude đã đóng, đóng phản hồi còn mở, chờ mô hình OpenCode đang tải, giữ prompt cache của endpoint tùy chỉnh.
- Desktop và web: sửa Đi tới tin chưa đọc trong chat và kênh.
- Mobile: nút Thử lại cho tin chờ, tiếp tục tải tệp sau thời gian ngắn chạy nền, giữ phần tải lên đã xong khi nối lại và giữ riêng tệp trùng tên tại bước nhận của ứng dụng.

E2E hẹp đã đạt cho Stop, phản hồi muộn, OpenCode giả lập, Jump to unread và upload chạy nền. E2E cache đạt với Pi 1.11.0; OpenCode 1.18.32 thật hết thời gian với endpoint thử nghiệm, nên đường đó chưa được xác nhận. Ca chia sẻ tệp trùng tên cần trình mô phỏng iOS và chưa chạy. Phần mở rộng iOS vẫn có thể ghi đè tệp trước bước nhận JavaScript; cần một thay đổi native và bản dựng mới. Chưa thử giao diện web ghép nối hoặc điện thoại trên thiết bị thật.

Đợt tiếp theo đã thêm quyền cho tác nhân mở chat mới cho tác nhân khác, thẻ lịch chạy gọn, lịch chạy phân trang trên Team API, đọc văn bản đã chọn bằng Supertonic 3 cục bộ, menu đặt ảnh nền, tải lại danh sách skill khi đổi chat và khôi phục tab trình duyệt bị treo. BO&CO vẫn giữ ba ngôn ngữ, ghép nối LAN và các capability riêng. Các E2E hẹp cho quyền tác nhân, lịch phân trang, thẻ lịch chạy, tab trình duyệt và ranh giới IPC đã đạt. Ứng dụng dev trong hồ sơ riêng đã hiển thị công tắc đọc văn bản bằng tiếng Việt và bật/tắt được. Chưa thử hai thiết bị LAN thật, thao tác chọn văn bản trong ứng dụng khác, điện thoại thật hoặc trình mô phỏng iOS.

`i18n:check` còn báo khóa `update.whatsNew.changelogFailed` không dùng, và `check:agent-context` còn báo hai tệp hướng dẫn quá giới hạn. Cả hai tình trạng có trên HEAD trước khi tích hợp. Chưa chạy typecheck mobile hoặc bộ kiểm tra toàn kho theo quy định kiểm tra hẹp. Mã vẫn chỉ ở nhánh cục bộ; chưa commit, push hoặc phát hành.

Đợt hoàn thiện tiếp theo đã xử lý mailbox vượt giới hạn chuỗi V8, đọc trước tệp SQLite khi kiểm tra, kết nối LAN cũ không đóng kết nối mới, GitHub MCP treo sau bước khởi tạo, ảnh chụp trình duyệt lúc ghi hình, đo HTML preview rộng hơn màn hình, kết quả tìm kiếm từ luồng phụ, câu hỏi bị bỏ qua, tên trường wait sai, kết quả workflow rỗng và các lỗi chỉ dẫn nhỏ. E2E mailbox đã lưu 579.208.914 ký tự, vượt giới hạn 536.870.888 của V8, rồi mở lại và xác nhận không mất tin. E2E GitHub MCP kiểm tra hai kiểu treo với hai lần thử mỗi kiểu. E2E Electron kiểm tra ảnh toàn trang và phần tử tại bốn cấu hình tỷ lệ, trước, trong và sau ghi hình. Storybook kiểm tra hành động mở chat chính, trường trả lời Other/Khác và workflow không có output; cửa sổ Dynamic Island thật đã đổi font.

Đã nâng thời hạn im lặng cho Devin tích hợp và tùy chỉnh lên 12 phút, đồng thời để cài đặt nén chat đã lưu của Claude quyết định giá trị thay vì biến môi trường cũ. E2E dùng CLI giả lập để kiểm tra giá trị cấu hình; chưa chờ đủ 12 phút trên dịch vụ Devin thật. Lỗi đính kèm ngoài các thư mục được phép hiện chỉ ra rằng người dùng có thể thêm thư mục tại cài đặt tác nhân.

Các bản vá tiếp theo đã khôi phục hàng đợi sau khi dừng lượt rồi đổi mô hình, tạo phiên mới khi provider từ chối kết quả công cụ trùng, và với Gemini khi ảnh vượt 24 MB; giữ lịch sử chat và tránh chạy lại công cụ đã làm. Đường chọn mô hình mặc định giờ ưu tiên mô hình đang hiển thị. Hermes nhận đúng giới hạn gọi công cụ 30 giây và nhận diện giới hạn tháng Google AI Ultra. Mobile hiện lý do dừng ngay dưới câu trả lời, còn snapshot cho đồng hồ/widget bỏ dấu Markdown. Dashboard gom lựa chọn theo khối và hiện lý do khi yêu cầu quá dài; panel xem tệp không còn hiệu ứng mờ khi đã mở. E2E hẹp của các đường agent, Dashboard và UI đạt. Chưa thử provider thật, điện thoại/đồng hồ thật hoặc đo tốc độ cuộn của tệp HTML.

Hai bản sửa WebRTC/ICE và timeout tải Transfer từ OpenBot không có đường chạy tương ứng trong BO&CO local: BO&CO LAN dùng WebSocket, desktop nhập Transfer trực tiếp từ tệp, còn upload LAN chỉ cho tệp đính kèm. Không mở đường truyền mới chỉ để áp dụng bản vá. Chưa thử LAN trên hai thiết bị, đăng nhập passkey thật, hoặc điện thoại thật. Các tính năng cloud/tài khoản và các bản vá local khác trong bảng trên vẫn cần đánh giá theo từng đường chạy trước khi tích hợp.

Đợt kiểm tra hiện tại xác nhận lại lỗi đăng nhập tài khoản provider bị mất trong lúc đọc mức sử dụng, thử lại mức sử dụng Gemini khi mạng hoặc máy khôi phục, và đếm token của Codex subagent cùng Claude helper sau khi tiếp tục phiên. Các E2E giả lập tương ứng đạt; chưa thử tài khoản provider thật. Ảnh chụp trình duyệt nay liệt kê hộp thoại đang hiển thị dù trang gắn `aria-hidden`; E2E Electron đạt mười tình huống, gồm thao tác vào ô nhập và kiểm tra không lộ mật khẩu. Mobile đã sửa chat trắng khi mở trả lời chưa đọc, câu trả lời cũ lặp trên thẻ câu hỏi thứ hai, và trạng thái Responding cũ của kênh; mới kiểm tra mô hình trực tiếp, chưa có E2E ứng dụng hoặc thiết bị thật. Bản vá MCP cho tác vụ do máy chủ khác gửi hiện phân biệt công cụ BO&CO bị tắt với tham số sai; E2E nhận và chuyển việc đạt.

Các phép kiểm tra hẹp của đợt này gồm E2E mailbox, SQLite, GitHub MCP, trình duyệt, câu hỏi, agent, Dashboard, quyền nhận việc MCP, Storybook và LAN giả lập; kiểm tra kiểu Node, renderer, contracts và team-client, Biome cho tệp đổi, cùng `git diff --check` đều đạt. Không chạy typecheck mobile, bộ kiểm tra toàn kho, bản dựng phát hành hoặc kiểm tra hai thiết bị theo quy định kiểm tra hẹp và giới hạn thiết bị. Nhánh cục bộ vẫn ở HEAD `cc85f7a1f0`, không có commit hoặc push mới. Các mục còn cần rà soát gồm chỉ dẫn scope Google, lời nói từ thẻ câu hỏi, cache tác vụ và thẻ skill trên mobile, trả lời trong thread, hạn mã provider, hiển thị ảnh và một số bản vá native; không coi việc tích hợp 0.94.0 là hoàn tất cho tới khi kiểm tra từng đường chạy phù hợp.

Đợt tiếp theo đã đưa thẻ câu hỏi đang chờ vào GPT live voice, chỉ đọc một lần và kiểm tra lại thẻ trước khi phát; E2E giọng nói giả lập đạt. Luồng từ chối scope của ứng dụng Google chung không chạy trong BO&CO local vì `mcpGoogleSignIn` bằng `null` khi `BOCO_LOCAL_ONLY`; không thêm đường cloud này. Hành động trả lời trong thread đã có sẵn trong mã BO&CO nên không sao chép lại. Màn hình mã provider mobile nay bỏ mã khi host không còn chờ, hiện Thử lại, và không để màn hình cũ hủy lượt đăng nhập mới. Trình xem ảnh chỉ tắt giảm độ phân giải khi đang zoom; đã xác nhận `allowDownscaling` trong Expo Image 58. Biểu đồ `donut` và `doughnut` nay đọc như `pie` trên desktop, web và mobile; thẻ Dashboard lưu kiểu `pie` để client cũ đọc được. Trình xem biểu đồ mobile đã được tạo lại từ mã BO&CO. Parser biểu đồ, 34 kiểm tra trình xem mobile, typecheck Node, renderer và contracts, cùng Biome các tệp đổi đều đạt.

Đã đưa phần cache tác vụ mobile của bản vá upstream vào đường LAN: chỉ đọc lại các danh sách cần thiết, giữ sự kiện tác vụ mới hơn phản hồi cũ, và đọc lại liên kết nhánh khi có tác vụ mới. Không đưa phần ICE, Signal hoặc WebRTC vì BO&CO local dùng WebSocket. Chưa chạy ứng dụng mobile trên thiết bị, typecheck mobile hoặc E2E cho màn hình mã provider, ảnh zoom và cache tác vụ; các đường này mới qua Biome và rà mã. Bản E2E biểu đồ đầy đủ cần dữ liệu seed trong app; chế độ parser và trình xem mobile đã đạt. Các mục còn mở gồm thẻ lưu skill, Health card, bản vá native tệp chia sẻ trùng tên và xác nhận LAN trên hai thiết bị.

Đợt mới đã thêm thẻ lưu hoặc cập nhật skill vào chat mobile qua route lưu skill hiện có, có điều kiện theo host capability và trạng thái chat. Thẻ Apple Health dự phòng giờ hiện trạng thái tải và không cho nhập văn bản thay dữ liệu Health khi tin nhắn chứa yêu cầu chưa đến. Share extension iOS lưu từng tệp vào thư mục UUID riêng; ứng dụng xóa thư mục bản sao sau khi chuyển tệp và vẫn xử lý bản sao của runtime cũ. `swiftc -frontend -parse` và Biome tệp đổi đạt, `team-client` typecheck đạt. Chưa có runtime native BO&CO mới hoặc simulator đang chạy, nên chưa xác nhận hai thẻ và share extension trên điện thoại. Vì `ShareInput.swift` là đầu vào native, sửa này cần bản native mới; BO&CO local không dùng OTA OpenBot.

Pi nay được nhắc rằng công cụ MCP đã tải ở lượt trước vẫn có thể gọi theo tên khi một lần tìm mới không thấy công cụ mới. Biome và typecheck Node đạt. E2E hai lượt chưa chạy được vì Pi CLI không có trong workspace (`resolvePiCli` báo chưa cài); không tự cài công cụ vào hồ sơ ngoài repository.

Lỗi dùng máy tính được chia sẻ nay phân biệt lượt chat có nhiều người gửi hoặc nguồn tự động với máy tính không thể kết nối. E2E chạy shell thật và Computer Use đạt, gồm trường hợp người gửi không xác định và lượt chat trộn. Câu chữ giữ tên BO&CO và không thay đổi quy tắc cấp quyền.

Kết quả công cụ tạo hoặc sửa routine webhook cho tác nhân khác nay nêu rõ tác nhân sở hữu nhận khóa ký. E2E lần đầu dừng ở kiểm tra form receipt vì hai sự kiện có cùng thời điểm bị sắp thứ tự khác nhau. Bài kiểm tra nay ghép receipt theo delivery ID; E2E đạt và xác nhận chủ sở hữu nhận khóa, tác nhân gọi không nhận khóa. Biome và typecheck Node đạt.

Mô tả `read_workflow` nay nêu rõ danh sách `triggers` chỉ có manual, schedule và webhook; các nguồn GitHub, Discord, Telegram và Slack nằm trong trường của node. E2E công cụ workflow đạt 84 kiểm tra. Không thay đổi định dạng workflow hoặc quyền chạy.

Tác vụ có yêu cầu tiếp theo đang chờ nay vẫn báo câu trả lời của lượt đã hoàn thành, đồng thời cho biết tác vụ còn chạy cho tới khi xong yêu cầu tiếp theo. E2E kiểm tra hai câu trả lời theo thứ tự và xác nhận lượt bị trả về hàng đợi không báo sớm. Biome và typecheck Node đạt. Kiểm tra native iOS còn chờ công cụ CocoaPods; đã ngắt trước khi cài công cụ ngoài repository.

Công cụ tạo hoặc sửa tác nhân nay nêu rõ mười màu avatar hợp lệ và lựa chọn tự động khi từ chối màu khác. E2E kiểm tra không đổi dữ liệu khi từ chối, và chấp nhận cả màu hợp lệ lẫn `null`. Biome và typecheck Node đạt.

Tiện ích trình duyệt nay đọc ảnh xem trước của video hoặc GIF trong bài X khi URL ảnh thuộc `pbs.twimg.com`. Đã thêm ca video và GIF vào E2E trình duyệt, Biome và typecheck riêng cho tiện ích và contracts đạt. Chưa chạy E2E vì script yêu cầu một tác nhân đã đăng nhập và Auth API test stack; BO&CO local không có hai đầu vào đó trong phiên này.

Đợt tích hợp 0.93.0 tiếp theo giữ sáu nhóm người dùng loại bỏ ngoài phạm vi: Bahasa Indonesia, Codex dài trên Linux, Transfer lên joined server, WebRTC/ICE, dịch vụ OpenBot và cập nhật ứng dụng. Nhiều tài khoản OpenCode Go đã có đường host, desktop và mobile; E2E giả lập đạt cho khóa sai, hạn mức, tách khóa và pool. Hindsight tự lưu trữ đã có tùy chọn trên desktop, web và mobile, capability riêng, khóa chỉ ở host, bank tùy chọn và kiểm tra Team API. Ba ca Hindsight trong E2E đạt; toàn script còn ba ca thất bại ở thống kê tài nguyên BO&CO, token Google live voice và quyền máy tính chia sẻ, không thuộc Hindsight. Catalog mới đã đủ en/vi/zh; `i18n:check` còn lỗi khóa `update.whatsNew.changelogFailed` không dùng từ trước đợt này. Chưa chạy mobile trên thiết bị.

Chỉnh sửa ô Excel đã nối vào panel tệp desktop và web, qua host route và capability riêng. E2E tệp đạt 16/16, năm ca Team API Excel đạt. Toàn bộ Team API E2E còn ba ca thất bại không thuộc Excel: tài nguyên máy, token Google live voice và điều kiện gửi lệnh dùng máy tính. Typecheck Node, renderer và contracts đạt; chưa chạy thử UI trên ứng dụng thật.

Lưu trữ ký ức đã có migration BO&CO 83 nối tiếp schema 82, không chép các migration 83–84 khác của upstream. Schema parity đạt, 81 ca migration và 161 ca nâng cấp schema đã phát hành đạt. E2E tác nhân xác nhận lưu trữ theo mức dùng, tìm và khôi phục, giữ lựa chọn, xóa và khởi động lại. Hai ca Team API mới đạt; E2E Transfer cục bộ đạt 94 kiểm tra và giữ ký ức đã lưu trữ. Desktop, web và mobile có đường xem và thao tác với capability; chưa kiểm tra điện thoại thật.

Thời điểm kết thúc routine đã có migration BO&CO 84, host, Team API, desktop, web và mobile. E2E routine đạt 15/15 bước, migration 56/56, schema parity 4/4, nâng cấp schema đã phát hành 161/161; bốn ca Team API mới đạt. E2E Transfer cục bộ đạt lại 94 kiểm tra sau thay đổi. Typecheck contracts, Node và renderer cùng Biome các tệp chính đạt. Chưa kiểm tra mobile trên thiết bị thật. Toàn Team API E2E vẫn có ba ca cũ thất bại không thuộc thời điểm kết thúc.

Ghi chú của tác nhân ACP đã có công tắc riêng trên desktop, web và mobile, tắt theo mặc định. E2E chạy lượt ACP giả lập xác nhận hai ghi chú chỉ hiện khi bật và câu trả lời vẫn hiện một lần. Typecheck Node, renderer, contracts và Biome tệp đổi đạt. Catalog đủ 20.051 khóa en/vi/zh; `i18n:check` chỉ còn khóa thừa `update.whatsNew.changelogFailed` từ trước đợt này.

Biểu đồ đã nhận thêm waterfall, box plot, band, cột và đường hỗn hợp, dự báo, mục tiêu và chọn khoảng trong chat và Dashboard. Tài liệu biểu đồ cho mobile được tạo lại từ mã mới. E2E đọc biểu đồ trên mobile đạt 68/68 sau khi tách giả định dấu phân cách số của trình duyệt; E2E parse chart đạt sáu nhóm ở chế độ parse-only. Typecheck charts, Node, renderer và contracts đạt. Lệnh tạo chart trong hướng dẫn tác nhân đã nêu các dạng mới. Nút làm mới từng thẻ Dashboard và bảng dữ liệu phân trang là phần riêng của 0.93.0, chưa hoàn tất ở đây.

| Nhóm 0.93.0 còn lại | Tình trạng BO&CO local | Bằng chứng và việc cần làm |
| --- | --- | --- |
| Google Meet | Chưa đưa sang | Luồng cuộc gọi gồm browser host, transcript, âm thanh, Team API và client trong `75ffe8798d` và `dfee21c32d`. Cần tích hợp trọn đường chạy và kiểm tra cuộc gọi thật. |
| Outlook Mail và Calendar | Đang tích hợp | Microsoft Graph MCP, OAuth, quyền truy cập của tác nhân và thẻ phê duyệt gửi đã có. E2E giả lập đạt 16 kiểm tra. BO&CO dùng `BOCO_MICROSOFT_CLIENT_ID`, không dùng Client ID upstream; đăng nhập thật chờ ID của BO&CO. |
| Proactivity 0.93.0 | Đang tích hợp | Migration 85, kiểm tra theo tác nhân, xác minh phản hồi và giới hạn chi phí đã qua E2E; schema parity và nâng cấp schema phát hành đạt. Còn kiểm tra giao diện và mobile. |
| Liên kết cài MCP | Đã tích hợp | BO&CO tạo `boco://mcp/install`; vẫn đọc liên kết OpenBot cũ được dán vào ứng dụng. Desktop, web và mobile có bước xem trước và kiểm tra quyền. Bộ phân tích từ chối lệnh, SSE và thông tin bí mật. |
| Dashboard Refresh và bảng dữ liệu | Đã tích hợp | Hợp đồng và host route từ `554d27cba9` cùng UI của `020045e05d` đã qua Team API E2E và Storybook E2E. Chưa kiểm tra mobile trên thiết bị thật. |

Đợt hiện tại đã hoàn tất nhóm Dashboard Refresh sau khi đưa cùng lúc hợp đồng, host route, IPC, desktop, web và mobile. Team API E2E xác nhận ca refresh mới đạt; toàn script vẫn có đúng ba ca cũ thất bại ở tài nguyên máy BO&CO, token Google live voice và điều kiện lệnh máy tính chia sẻ. E2E giao diện Storybook cho thẻ số, sparkline, nút Refresh, trạng thái và bảng dữ liệu đạt trên sáu độ rộng, hai giao diện màu, chuột, bàn phím và chạm. Typecheck Node, renderer, contracts, IPC coverage và Team Protocol 10 đạt. Chưa kiểm tra mobile trên thiết bị thật.

Liên kết MCP đã đổi liên kết chia sẻ sang `boco://mcp/install`, giữ khả năng đọc liên kết `openbot://` và `https://openbot.run/mcp/install` khi người dùng đưa chúng vào BO&CO. BO&CO không tạo liên kết dẫn đến dịch vụ OpenBot. E2E phân tích đạt 44 ca; E2E trong ứng dụng dev đạt 46 ca, xác nhận biểu mẫu nhận tên và URL, không tự lưu trước khi chọn Save, Hủy đóng biểu mẫu và liên kết yêu cầu chạy lệnh bị từ chối. Desktop, web và mobile có đường mở và chọn máy chủ; web và mobile chưa được thử trên thiết bị thật. Kiểm tra kiểu Node, renderer, contracts và IPC coverage đạt. Catalog en/vi/zh đủ khóa; `i18n:check` vẫn chỉ báo khóa thừa cũ.
