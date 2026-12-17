# Phát hành web client

Browser client có cho mọi tài khoản. Bản MVP gồm giao diện trò chuyện dùng chung, đăng nhập email, kết nối host, tệp, các thao tác agent được hỗ trợ và xem trình duyệt từ xa. Người dùng đã hoãn ma trận kiểm tra nhiều trình duyệt ngày 2026-09-21. CI vẫn bắt buộc trước khi merge. Các thay đổi mã nguồn này không tự triển khai hoặc tạo pull request.

## Giao diện ứng dụng dùng chung

Trình duyệt dùng các thành phần hiện có `AccountLogin`, `PageRail`, `ServerRail`, `Sidebar`, `Conversation`, `AgentSettingsPanel` và `FirstAgentSetup`. Sau đăng nhập, nó kết nối host đầu tiên sẵn có và chọn một agent cùng nhóm. Không có web dashboard, màn hình chào mừng, thanh công cụ trò chuyện riêng hoặc biểu mẫu lời mời luôn hiển thị. Lời mời dùng hộp thoại **Add remote server** hiện có.

Cuộc trò chuyện nhận `ConversationRuntime` rõ ràng. Desktop vẫn gọi qua preload; web adapter dùng kết nối host đã xác thực. Bản nháp trình duyệt chỉ ở trong bộ nhớ. Thao tác chỉ có trên native bị ẩn. Truyền hình trình duyệt từ xa dùng panel trình duyệt chung của desktop qua runtime riêng. Trên điện thoại (con trỏ cảm ứng và màn hình hẹp hoặc chiều cao ngang), client trước tiên hiển thị `WebPhoneAppScreen` với liên kết đến ứng dụng điện thoại trên App Store và Google Play. Liên kết hoặc thông tin quay lại trong địa chỉ (lời mời, plugin, thanh toán, đăng nhập) bỏ qua màn hình này vì client xóa liên kết khỏi địa chỉ khi đọc. Sau **Continue in browser**, được trình duyệt ghi nhớ, màn hình nhỏ chuyển giữa pane trò chuyện và workspace hiện có. Bố cục điện thoại này được giữ, không mở rộng. Bố cục desktop giữ nguyên. Quyền sở hữu trình duyệt và phục hồi stream vẫn cần các bước kiểm tra phát hành dưới đây.

## Phạm vi xem xét

Xem xét và phát hành theo thứ tự. PR 1–4 tạo bản đầu tiên dùng được.

| PR | Phạm vi | Phần chính |
| --- | --- | --- |
| 1 | Browser entry, khung giao diện chung, ranh giới runtime có kiểu, preview | `apps/auth-api/src/routes/app*`, renderer `web-client`, shared sidebar, approval và preview component |
| 2 | Mã email, phiên cookie, account endpoint giới hạn, CSRF và thu hồi | `apps/auth-api/src/server/browser-api.ts`, browser API route, remote session binding |
| 3 | Cookie mode của danh mục, xác minh host, lời mời, kết nối và trạng thái thiết lập | `packages/team-client/src/remote-directory.ts`, renderer `web-runtime.ts`, Web Lock |
| 4 | Lịch sử, cập nhật trực tiếp, văn bản, dừng, câu hỏi, chấp thuận và phục hồi bản nháp | `web-client-context.tsx`, `WebWorkspace.tsx` |
| 5 | Tệp, hủy, preview chung, tìm kiếm, ghim/ẩn và thao tác ngược | Shared file sender, web runtime, shared file panel, search component |
| 6 | Tạo agent, cài đặt tên/mô tả/mô hình và điều khiển thông báo | `WebAgentSettings.tsx`, quyền host API hiện có |
| 7 | Điều hướng màn hình nhỏ của khung chung và tích hợp browser panel | Web stylesheet, shared `BrowserLiveView`, team-client browser-view adapter và stream codec |

Trình duyệt ghép các điều khiển SolidJS hiện có; nó không cài preload API giả trong production. Điều khiển trò chuyện dùng chung đã nhận dữ liệu có kiểu và callback thao tác. Desktop tiếp tục dùng preload; desktop preview dùng mock hiện có. Web preview riêng triển khai browser runtime với cùng dữ liệu mock.

## Hành vi và giới hạn

- `/api/browser/*` chỉ cung cấp bắt đầu/xác minh email, đọc/đăng xuất phiên, ghi nhận nguồn thanh toán (`checkout-attribution`), danh sách host, gỡ host sở hữu, đọc logo host, bắt đầu/ticket/kết thúc phiên, xem trước/chấp nhận/gửi email lời mời, quản trị thành viên và lời mời host, tên hiển thị, avatar, danh sách/thu hồi phiên (`v1/me/profile`, `v1/me/avatar`, `v1/me/sessions`), thanh toán (`v1/me/billing`, `v1/me/billing/portal`, `v1/me/billing/storage`), máy chủ được lưu trữ (danh sách và tạo `v2/hosting/servers` với `{name, plan, interval, currency}`, `v2/hosting/plans`, xóa `v2/hosting/servers/:id`, và `/wake`, `/restart`, `/status`, `/lifecycle`, `/checkout`), cùng danh sách/xóa site được lưu trữ của tài khoản (`v1/sites`). Web client không còn gọi site qua route đó; site nằm trong **Server settings > Sites** qua `hosted-sites-v1` của host. Đây không phải proxy tổng quát cho tài khoản hoặc host. Mọi lệnh ghi cần cùng origin và `X-OpenBot-Browser: 1`; chúng gửi JSON, trừ tải avatar gửi byte ảnh. Xóa site còn cần `Idempotency-Key`. Logo host chỉ được cấp cho thành viên host đó với `logoKey` hiện tại.
- Page rail giống desktop: Agents, các trang đã ghim, More, Marketplace, Settings và Help. More liệt kê Routines, Tasks (khi host hỗ trợ), Schedule và Usage; mỗi hàng có nút ghim lên rail. Usage mặc định được ghim. Trình duyệt này lưu ghim (`openbot:rail-pins`). Settings mở trang có tab Profile như desktop (gồm Sign out), Preferences (ngôn ngữ và âm thanh hoàn tất) và nút Billing dưới các tab. Menu máy chủ mở Server settings của host đang kết nối. Trình duyệt lưu hai lựa chọn này kể cả trước đăng nhập (`web-language-preference.ts`, `completion-sound.ts`). Phiên trình duyệt được liệt kê là Desktop; nó có thể ngắt phiên tài khoản khác như desktop. Providers & permissions và cập nhật ứng dụng chỉ có trên desktop.
- Thông tin đăng nhập chỉ nằm trong cookie. Trình duyệt nhận connection ticket ngắn cho Signal handshake hiện có. Tạo phiên, cấp ticket và kết thúc đều ràng buộc với credential của nó.
- Website production nhận liên kết lời mời cho `https://api.openbot.run`; yêu cầu vẫn gửi đến origin của website. Dịch vụ khác bị từ chối. Host fingerprint được kiểm tra trước khi dùng.
- Một tab có thể kết nối đến một host bằng một tài khoản. Tài khoản và host khác có lock riêng. Tab thứ hai nhận thông báo rõ ràng thay vì thay peer của tab đầu.
- Như mobile, server rail hiển thị trạng thái thật của mọi host. Host chưa có tab nào mở nhận status connection (kết nối và đọc tương thích, không nhận sự kiện) trong một tab đang giữ lock của host đó. Các tab khác biết trạng thái qua `BroadcastChannel`. Tab mở host yêu cầu qua channel; status connection kết thúc phiên rồi bỏ lock, và tab đó chờ 30 giây trước khi xin lock lại. Chỉ tab giữ lock của host đang mở mới báo trạng thái host đó. Tab bị ẩn vẫn thử lại, khác mobile, vì nó giữ lock và không tab nào thay được. Mỗi status connection dùng một Signal socket và host xem người dùng đang hiện diện.
- Thứ tự rail được lưu trong trình duyệt theo tài khoản. Menu máy chủ có Mute, Notification settings, Usage và Settings. Mute và mức thông báo được lưu theo tài khoản và host (`web-notification-preferences.ts`). Chúng điều khiển thông báo trình duyệt và âm thanh hoàn tất với cùng quy tắc như desktop (`@openbot/team-client/agent-notifications`). Thông báo chỉ hiện khi có tab đang mở và không tab ứng dụng nào đang có focus; các tab chia sẻ tab có focus qua local storage vì tab đại diện cho host thường chạy nền. Trình duyệt xin quyền khi người dùng gửi prompt đầu tiên hoặc bật thông báo trong menu. Âm thanh cũng dừng khi người dùng tắt ở **Account settings > Preferences**. Status connection đọc sự kiện prompt, chấp thuận, lượt hoàn tất và danh sách agent của host để mọi host đang kết nối đều có thể báo. Mỗi click hoặc nhấn phím khởi động lại audio context vì Safari chỉ phát âm thanh sau thao tác người dùng và iOS có thể ngắt.

- Kiểm tra capability ẩn browser view và điều khiển tạo agent hoặc chọn mô hình khi không sẵn có. Host không có phân trang dùng endpoint cuộc trò chuyện đầy đủ. Media và EML không hỗ trợ bị từ chối trước khi truyền. Quyền của host vẫn quyết định cuối cùng cho mọi thao tác.
- Tạo và sửa agent cùng nhóm theo quyền thành viên hiện có của host. Quản trị host, cài nhà cung cấp và đăng nhập nhà cung cấp chỉ dành cho chủ sở hữu hoặc quản trị viên nếu host có route tương ứng; thành viên không thấy. Xóa agent dùng xác nhận chung và bị ẩn với thành viên; host cũng thực thi giới hạn vai trò.
- Marketplace đọc catalog công khai ở origin của chính nó. Chủ sở hữu hoặc quản trị viên cài skill, plugin app và agent mới trên host đã kết nối, rồi thêm ví dụ Try skill và prompt plugin vào bản nháp agent. Agent do host thêm từ listing có **Update** khi host phục vụ `agent-update-v1`. Gửi listing và chọn package chỉ có trên desktop. Chủ sở hữu hoặc quản trị viên công bố, cập nhật hoặc hủy công bố share link của agent từ tiêu đề cuộc trò chuyện khi host phục vụ `agent-publish-v1`; host dùng tài khoản của nó để công bố. Plugin app cần đăng nhập trong trình duyệt được cài trên máy host như thao tác quản trị từ xa bằng desktop.
- Join, marketplace, shared agent, server settings, tìm kiếm toàn cục và tạo kênh dùng view chung trong `src/renderer/src/WorkspaceOverlayViews.tsx` như desktop. Overlay đang mở tạm dừng browser view như desktop; toast thì không.
- `/app` nhận ba loại liên kết: `?agent=<id>` từ trang agent chia sẻ, bốn trường lời mời từ trang `/join` và `?plugin=<slug>` từ trang plugin. Client xóa các trường sau khi đọc để bí mật lời mời không ở lại thanh địa chỉ hoặc lịch sử. Liên kết mở preview, hộp thoại join hoặc listing; nó không tự cài hoặc tham gia khi chưa nhấn.
- Billing mở hộp thoại có cùng nội dung như **Desktop Settings > Billing**: gói của từng máy chủ mà tài khoản trả phí. Thao tác mở Stripe Customer Portal trong cùng tab và chỉ ở URL `billing.stripe.com`. Stripe trở lại `/app?billing=portal`. Client xóa trường và mở hộp thoại. Webhook có thể đến sau lượt quay về nên hộp thoại tải lại khi focus.
- Trang Settings của ứng dụng (quyền, cập nhật), xem xét quyền và công bố site được lưu trữ chỉ có trên desktop. Công bố gửi thư mục máy này qua bộ chọn thư mục và đọc tệp cục bộ trong main process. Trình duyệt có thể liệt kê và mở site của host đã kết nối trong **Server settings > Sites**. Chủ sở hữu hoặc quản trị viên có thể xóa tại đó.
- Tải lên và tải xuống giữ giới hạn 10 MB của shared client. Số tệp đính kèm tin nhắn dùng giới hạn hợp đồng chung. Hủy truyền gửi file-cancel frame hiện có. Nếu host đã xác nhận tệp đính kèm, hủy sẽ gỡ bản nháp đó sau phản hồi.
- Preview tệp đính kèm dùng byte đã tải và shared preview panel. Đường dẫn tệp của host và host preview URL không được dùng làm liên kết tệp trong trình duyệt. Blob URL được thu hồi khi đóng preview, đổi host hoặc unmount workspace. Liên kết tệp shared hoặc workspace đọc qua route `/v1/shared-files` hoặc `/v1/workspace-files` của host và mở cùng panel. **Open** trên thẻ tệp mở panel; **Download** lưu tệp.
- Media trong tin nhắn (`web-attachment-media.ts`): thẻ ảnh không quá 2 MB tải tệp khi trò chuyện hiển thị thẻ rồi hiện thumbnail. Thẻ MP3 hoặc MOV không quá 10 MB có nút phát; click tải cả tệp rồi trình phát bắt đầu. Tệp lớn hơn chỉ có Download. Chỉ PNG, JPEG, GIF, WebP, AVIF, MP3 và MOV nhận object URL, với type lấy từ danh sách đó, không lấy từ file type do host cung cấp: object URL có app origin nên HTML, SVG và XHTML không bao giờ nhận URL đó. Tối đa hai tệp tải cùng lúc. URL dùng chung cache 64 MB; URL ít dùng gần đây nhất bị thu hồi trước. Đổi host hoặc unmount sẽ thu hồi hết. Thumbnail ảnh mở preview panel, không mở image viewer.
- Câu trả lời trực quan và tệp HTML: trình duyệt không có page URL, nên `web-attachments.ts` tải tệp HTML (không quá 8 MB, có HTML type trên attachment và tệp) rồi frame hiển thị bằng `srcdoc`, với sandbox `allow-scripts allow-forms` như desktop và không bao giờ có `allow-same-origin`. Trang có opaque origin, không đọc được storage hoặc host key của web client. Tối đa bốn trang tải cùng lúc trên một kết nối host vì web client nhận tối đa 10 file transfer mở từ host. Tám trang gần nhất ở trong bộ nhớ. Frame kế thừa CSP của `/app`, nên `script-src` hoặc `default-src` ở đó sẽ chặn mọi trang. Khác desktop: URL tương đối trong trang trỏ đến `/app` origin, còn trình duyệt chặn tải `http:` và private-network từ trang.
- Agent và kênh đã ghim cùng các mục đã thu gọn được lưu trong local storage theo tài khoản và host, dùng cùng module lưu trữ như desktop. Chỉ ID được lưu. Ghim không xóa cuộc trò chuyện. Đổi thông báo dùng cài đặt hiện có của host, gồm mute và unmute. Truy vấn tìm kiếm không lưu. Thanh công cụ hide/show riêng đã bị gỡ.
- Hàng đợi của agent đã chọn đến từ queue route của host. Client đọc lại khi host gửi `queue-invalidated`. Steer, cancel, reorder và edit dùng cùng Team API route như desktop client kết nối remote host; edit giữ tin nhắn khi host có `queue-edit-v1`. Một lượt edit đang mở vẫn trong local storage sau reload hoặc đổi host để người dùng có thể thả hold trên host đó. Đăng xuất hủy hold và xóa edit. Nếu host không xác nhận, edit vẫn dành cho cùng tài khoản. Tài khoản khác hoặc phiên bị thu hồi sẽ xóa nó.
- Kết nối lại đọc trạng thái có thẩm quyền, không gửi lại tin nhắn. Tin nhắn đã gửi hiện trong trò chuyện dưới trạng thái đang chờ, ô soạn vẫn dùng được. Lần gửi lỗi vẫn trong trò chuyện với lý do và **Edit**, **Dismiss**; chỉ có **Retry** khi host có `message-client-id-v1`, trả biên nhận đầu tiên cho `clientMessageId` lặp lại. Yêu cầu tạo agent mới có kết quả không rõ cần đóng biểu mẫu và làm mới trước khi thử lại.

- Truyền browser view dùng stream và input protocol hiện có của host. Panel chung chỉ hiện khi host quảng bá browser control và browser view. Tab, back, forward, reload và thanh địa chỉ dùng cùng Team API route như desktop client của remote host. Picture in Picture chỉ có trên desktop. Live view mở rộng là thẻ có hình dáng của host frame.
- Copy và paste trong live view dùng clipboard của thành viên, không phải của host, khi host quảng bá `browser-view-clipboard`. Client gửi văn bản dán như một input `paste`; host phát sự kiện `paste` trên phần tử có focus và, nếu trang không hủy, chèn văn bản bằng CDP `Input.insertText`. Copy bắt đầu ở lần nhấn phím bằng `ClipboardItem` chờ phản hồi của host, là một tin nhắn văn bản trên view socket. Host trả lời mọi `copy`. Cut là copy rồi gửi input `cut` sau khi văn bản vào clipboard; host chỉ xóa cùng vùng chọn. Host xử lý từng input của view theo thứ tự. Host không bao giờ đọc hoặc ghi clipboard của chính nó. Trường mật khẩu không cho văn bản. Host theo focus qua shadow root mở và frame: nó đi vào frame cùng origin với trang, hoặc tìm frame khác origin qua CDP (`DOM.describeNode` trên phần tử frame đang có focus cho frame ID; frame ở process khác có target riêng). Input `email` hoặc `number` không có vùng chọn để đọc, nên copy không lấy được văn bản; paste vẫn hoạt động.
- Không gồm remote desktop đầy đủ, push notification hoặc hoạt động offline. Xem [Remote desktop](#remote-desktop) để biết lý do.
- Các phần chỉ có trên desktop: trang Settings ứng dụng (quyền, cập nhật), xem xét quyền, công bố hosted site, công bố marketplace, Picture in Picture, các mục Memories, Routines và Files trong cài đặt agent, panel Files của cuộc trò chuyện và hiện tệp trong hệ thống. Trình duyệt hiển thị tệp host trong **Server settings > Storage**.

## Remote desktop

Moonlight Web viewer đã chạy dưới dạng mã trình duyệt: nó dùng WebRTC, WebCodecs và TURN server của host. Chỉ cách tải và signaling socket phụ thuộc Electron. Trên desktop, `RemoteViewerProxy` phục vụ viewer từ origin cục bộ và gửi yêu cầu HTTP cùng signaling socket qua kết nối host.

Trình duyệt không có proxy này. Viewer là mã từ host nên không được chạy trong origin của web app: ở đó nó có thể dùng cookie tài khoản và đọc trang web app. Opaque sandboxed iframe chưa đủ. Viewer đọc `location` để tìm phiên và signaling path, tải khoảng 100 ES module tương đối và mở module Worker từ `import.meta.url`. Service Worker không thể điều khiển opaque iframe. Để phục vụ viewer ở đó, client sẽ phải viết lại và bundle mã của host.

Một thiết kế khả thi dùng viewer origin riêng, ví dụ `viewer.openbot.run`, trên cùng Worker. Origin đó chỉ phục vụ bootstrap page đáng tin cậy và Service Worker. Service Worker gửi yêu cầu viewer đến web app. Web app chuyển chúng qua kết nối host, giới hạn một phiên remote screen. Ngày 2026-09-23, người dùng quyết định không thêm origin này cho MVP.

## Kiểm tra cục bộ

Chạy `bun install --frozen-lockfile` trong worktree mới. Khởi động API bằng `bun run dev:api`. Supervisor chọn và in cổng. Với kiểm tra email tổng hợp cục bộ, `AUTH_EXPOSE_DEVELOPMENT_CODE=true` trả mã phát triển; không bật trong production hoặc in mã và cookie vào nhật ký. Giữ các thuộc tính bảo mật cookie trong development. Trình duyệt từ chối secure loopback cookie cần origin HTTPS cục bộ.

Dùng `bun run storybook --no-open` cho **Web/Workspace/Connected**. Nó dùng cùng desktop mock cho tin nhắn, mô hình, cài đặt và sự kiện. Preview tệp dùng fixture văn bản tổng hợp nhỏ; truyền tệp và stream trình duyệt vẫn cần kiểm tra với host thật. `/app-preview` và story desktop hiện có là bề mặt so sánh. Không commit ảnh chụp.

Chỉ lint tệp đã đổi. CI chịu trách nhiệm typecheck rộng, build, UI check và toàn bộ test suite. Thay đổi team-client dùng chung cũng ảnh hưởng mobile; kiểm tra xác thực bearer và peer connection của nó. Import stream trong main process dùng compatibility re-export. Signal và database schema không đổi.

## Điều kiện phát hành

Kiểm tra API cục bộ bao gồm bắt đầu/xác minh email, khôi phục phiên cookie, danh sách host, từ chối đăng xuất cross-origin, đăng xuất và từ chối cookie đã thu hồi. Kiểm tra browser preview bao gồm render shell, gửi/trả lời văn bản, cài đặt và preview tệp.

Host `bun run dev --isolated` cũng được kiểm tra với in-app browser. Đăng nhập email, tìm host, kết nối WebRTC, tải agent và lịch sử, tin nhắn trực tiếp cùng phản hồi nhà cung cấp, và chuyển tệp JSON vào shared preview panel đều qua. Tin nhắn đã gửi cũng hiện trong desktop app. Đây là kiểm tra cục bộ tập trung, chưa phải toàn bộ điều kiện phát hành. Khi dịch vụ tài khoản cục bộ trả mã phát triển, biểu mẫu web hiển thị mã như biểu mẫu desktop. Production không được bật `AUTH_EXPOSE_DEVELOPMENT_CODE`.

Trước khi bật cờ đã triển khai:

- Hoàn tất CI và so ảnh desktop với trình duyệt cho từng phạm vi xem xét UI.
- Kiểm tra đăng nhập email sau khi khởi động lại trình duyệt, đăng xuất và thu hồi giữa các tab, cùng lock một tab cho một host. Người dùng đã hoãn ma trận Chrome, Edge, Firefox và Safari.
- Kiểm tra lời mời hết hạn, thu hồi, đã dùng và sai tài khoản; hướng dẫn khi không có host; host offline hoặc không tương thích; host key không khớp; đổi host và kết nối lại.
- Kiểm tra phân trang lịch sử, đầu ra trực tiếp, gửi đang chờ hoặc lỗi, stop, chấp thuận, prompt đã trả lời/hết hạn và dọn subscription với host.
- Kiểm tra byte tệp, preview, giới hạn, hủy khi đang truyền, tải xuống bị ngắt, quyền tạo/cài đặt, capability gate cho host cũ và quyền sở hữu/bỏ takeover.
- Xác nhận tắt cờ sẽ từ chối đăng nhập, phiên và ticket mới nhưng vẫn cho đăng xuất.

Tác vụ triển khai này không ghi nhận chấp thuận phát hành nhiều trình duyệt hoặc host thật.

### Kiểm tra web cục bộ — 2026-09-21

In-app browser đã truy cập host phát triển cô lập tại `http://localhost:3101/app`. Tài khoản tổng hợp dùng loopback origin khác tab trình duyệt mà người dùng đã đăng nhập. Các kiểm tra sau qua trên host đang chạy:

- Nền và biểu mẫu đăng nhập dễ đọc; từ chối mã sai; dán lại toàn bộ mã thành công; khôi phục phiên và kết nối lại host sau reload.
- Nhập văn bản, gửi và nhận câu trả lời trực tiếp; chọn câu hỏi của agent và nhận câu trả lời hoàn tất; dừng lượt chạy.
- Giữ bản nháp khi đổi agent; tìm kiếm cuộc trò chuyện và chuyển đến kết quả tiếp theo.
- Preview JSON; tải lên tệp văn bản thật, đính kèm tin nhắn và preview đúng nội dung.
- Hủy tải lên tệp văn bản 8,1 MB, không còn tệp đính kèm trong ô soạn.
- Đăng xuất xóa phiên ở cả hai tab tài khoản tổng hợp mà không đổi phiên tài khoản riêng của người dùng.

Lượt kiểm tra tìm và sửa lỗi dán toàn bộ mã bắt đầu ở ô OTP đang chọn, prompt hết hạn vẫn còn active và host lock còn sau khi kết nối lỗi. Hủy tải lên giờ được thử trước khi kết nối lại hoặc ngắt kết nối. Test OTP, workspace và runtime tập trung bao phủ các sửa đổi này. Xử lý phím khi shared editor bị vô hiệu hóa đã được kiểm tra ở lượt regression trước.

Đã gọi tải xuống nhưng công cụ trình duyệt không báo sự kiện tải; chưa xác minh byte tệp lưu. Quyết định chấp thuận, đổi giữa hai host, phục hồi kết nối bị ngắt, tương thích host cũ, trường hợp lời mời đặc biệt và ma trận bốn trình duyệt vẫn còn mở. Điều hướng tìm kiếm qua trên lịch sử đã seed; tải kết quả chưa có trong bộ nhớ có test tập trung nhưng không có kiểm tra trực tiếp riêng trên lịch sử lớn. Các kiểm tra cục bộ này không cho phép phát hành hoặc merge.

Lượt theo dõi kiểm tra phone shell chung ở 390 × 844 px. Chuyển chat/workspace, chọn agent, panel cài đặt và mute/unmute thông báo qua với host. Đã tìm và sửa việc account dock chồng điều hướng dưới. Liên kết lời mời sai bị từ chối trong hộp thoại chung. Agent thử nghiệm được tạo qua biểu mẫu chung, hiện ở sidebar và trả phản hồi đầu. Shared browser panel hiển thị frame trực tiếp của landing page cục bộ do host mở. Đã sửa ánh xạ con trỏ qua khoảng trống của màn hình dọc; click liên kết App trên trang host sau đó mở trang đăng nhập. Phím in được nhập văn bản vào biểu mẫu host mà không gửi. Yêu cầu takeover host hiện trong chat; chọn “I’m done” hoàn tất và tiếp tục agent. Chưa xác minh End/PageDown, tranh chấp quyền takeover và bỏ quyền khi ngắt kết nối. Capability mô hình khi tạo agent và hành vi phản hồi cũ có test tập trung. Cập nhật mã phát triển trực tiếp có thể để lỗi host lock đến khi reload; reload thông thường kết nối lại.

Các kiểm tra tập trung sau qua: workspace (13), tạo agent (3), đăng nhập web (4), ghép browser desktop (45), web runtime (12) và ánh xạ con trỏ live view (1). Biome cho tệp đổi và `git diff --check` qua. Test browser desktop phát cảnh báo jsdom canvas đã có. Typecheck rộng, build và toàn bộ test suite dành cho CI.

Nếu yêu cầu đính kèm đến host trước khi kết nối bị hủy, bản nháp không tham chiếu có thể còn trên host: protocol đã phát hành không hủy được HTTP request đã được commit. Hủy trước khi ngắt kết nối giảm khả năng đó nhưng không bảo đảm xóa bản nháp remote đã commit.

### Kiểm tra sau main — 2026-09-21

Sau cập nhật đến main `735bcb3f`, dev stack cô lập hiện có được kiểm tra lại. In-app browser dùng `http://localhost:3101/app` và tài khoản tổng hợp. Gửi/trả lời trực tiếp, giữ bản nháp trò chuyện, host lock của tab thứ hai, đăng xuất xóa cả hai tab thử nghiệm, đăng nhập email, khôi phục phiên và kết nối lại host sau reload đều qua. Tệp văn bản đã tải lên hiển thị đúng nội dung trong shared preview panel. Không có lỗi console trình duyệt. Development reload cho tab thử nghiệm thứ hai lấy host lock; rời tab và reload phục hồi kết nối đầu.

Desktop automation kiểm tra instance của cùng worktree. Shared shell, ô soạn và cài đặt General, Computer Use, Profile, Mobile Connect, Updates hiển thị. Có cảnh báo cleanup reactive và focus đã biết; không thấy runtime error. Không thử cài nhà cung cấp, đăng nhập, cập nhật hoặc ngắt kết nối tài khoản.

Theo dõi phát hiện hai khoảng trống: thao tác chấp thuận lỗi có thể tiếp tục bận và tệp tải xuống không có giới hạn kích thước trong trình duyệt. Shared approval card giờ báo lỗi và cho thử lại. Web runtime từ chối tải tệp trên 10 MB trước khi tạo Blob. Kiểm tra tập trung bao phủ hai trường hợp, gồm giới hạn tải chính xác và byte tệp nhỏ không đổi. Các test tập trung của account API, remote session service, workspace state, file sender và browser-view adapter cũng qua. Dev vẫn chạy; không đổi cờ công khai hoặc triển khai.

Lượt này chưa đóng điều kiện phát hành. Còn phải xác minh trực tiếp lỗi/thử lại chấp thuận, byte tệp đã lưu, đổi giữa hai host, tranh chấp browser ownership và bỏ quyền khi ngắt kết nối, host cũ và ma trận Chrome/Edge/Firefox/Safari. Cấu hình cục bộ hiện có một development host và in-app browser. CI phải chạy kiểm tra rộng.

### Theo dõi tải xuống và takeover — 2026-09-21

Trình duyệt lưu `web-transfer-smoke.txt` vào Downloads. 76 byte của tệp khớp chính xác fixture tải lên tổng hợp, kể cả kết thúc dòng. SHA-256: `622d4809e80e2a16dc269b4518aa3616c8e5bb59ee6f9080e79b2963238db572`. Điều này xác minh byte tệp lưu cho fixture đó, chưa xác minh truyền bị ngắt hoặc tệp lớn.

Yêu cầu browser takeover thật hiện trên web UI và desktop app cô lập tương ứng. Hủy từ web xóa yêu cầu ở cả hai client và tiếp tục agent, agent xác nhận đã hủy. Desktop trở lại ô soạn thông thường. Việc này chưa xác minh tranh chấp quyền nhập hoặc bỏ quyền khi ngắt kết nối. Test tập trung của host browser-view gateway qua cả bốn trường hợp: frame/tỷ lệ con trỏ, quyền, vô hiệu hóa phiên và dọn socket.

Lệnh shell vô hại dùng để tìm yêu cầu chấp thuận hoàn tất mà không hỏi chấp thuận; vì vậy nó không cung cấp bằng chứng quyết định chấp thuận trực tiếp hoặc lỗi/thử lại. Chưa bắt đầu kiểm tra Chrome vì Chrome không chạy; đã yêu cầu quyền khởi động. Các kiểm tra phát hành còn lại vẫn áp dụng, trừ byte tệp đã lưu của fixture được nêu.

### Sidebar dùng chung và đồng nhất Usage

Trình duyệt giờ đưa snapshot `sidebar-layout` và thao tác sửa đổi của host vào shared Sidebar hiện có. Điều này bật điều khiển kéo gốc, menu mục và nhóm mà không cần bản web riêng. Thay đổi bố cục vẫn ở host và theo capability gate; host cũ giữ bố cục mặc định chỉ đọc. Phản hồi muộn của host trước hoặc revision thấp hơn sau sự kiện mới không thay được bố cục hiện tại. Ghim và mục thu gọn dùng `createSidebarPreferences` của desktop, theo tài khoản và host.

Page rail hiển thị vòng Usage và trang Usage trong web client. Dữ liệu đến từ Team API host hiện có, với cùng kiểm tra hợp đồng, điều khiển làm mới và thành phần hình ảnh như desktop. Đổi host xóa Usage và từ chối cập nhật UI cũ. Web preview cũng dùng desktop mock cho Usage và sidebar layout.

Kiểm tra cục bộ bao phủ hiển thị/làm mới mức dùng nhà cung cấp, kéo để ghim/bỏ ghim, tạo mục và gán agent, lưu gán sau reload, thu/mở và xóa mục tạm mà không xóa agent. Đã thử kéo native giữa các mục nhưng browser harness không quan sát được việc di chuyển; cách kéo chung của desktop không đổi. People và cài đặt chỉ desktop nằm ngoài điều khiển web đã triển khai.

### Kênh

Trình duyệt dùng UI kênh của desktop: hàng và menu sidebar, `ChannelCreateDialog`, view `Conversation` chung với nguồn kênh của `createChannelConversation`, và cài đặt kênh với ký ức và routine. `createChannelsController` giữ logic kênh cho cả hai client. Mỗi client cấp `ChannelsEnvironment` và `ChannelsPort`: desktop dùng preload, trình duyệt dùng `createWebChannelsPort` qua kết nối host. Lệnh gọi Team API đến từ `teamChannelsApi` trong `packages/team-client`, có cùng method type như desktop IPC.

Kênh cần capability `channel-chats-v1` của host. Tùy chọn xóa hiện cho chủ sở hữu và quản trị viên; host cũng thực thi vai trò. Trang kênh đến trình duyệt mà không có host preview URL. Tệp được chọn bằng bộ chọn tệp trình duyệt, tải lên như bản nháp và tải xuống qua host. Trình duyệt không thể hiện tệp trong hệ thống hoặc tải nhiều tệp cùng lúc. Kênh đã chọn được lưu trong local storage theo tài khoản và host như desktop.

### Đồng nhất thao tác agent

Trình duyệt dùng context menu Sidebar chung và xác nhận xóa cho duplicate/delete. Nhân bản cần capability hiện có của host. Operation ID giữ ổn định khi kết quả phản hồi không chắc chắn để lần thử lại rõ ràng có thể dùng hợp đồng idempotency của host. Không tự động thử lại. Menu mục cũng có **Duplicate** cho mục tùy chỉnh khi host có `agent-duplication` và `sidebar-layout`. Nó gọi cùng thao tác nhân bản agent một lần cho mỗi agent trong mục, không thêm Team API route. Xóa làm mới trạng thái host và xóa bản nháp cục bộ cùng ghim của agent đã xóa. Các hàm activity và avatar state chung của desktop giờ dùng trạng thái cuộc trò chuyện web đã tải cùng prompt/chấp thuận đang chờ; cuộc trò chuyện chưa tải không tạo activity hoặc số chưa đọc giả.

Kiểm tra trực tiếp chỉ nhân bản agent Web Smoke tổng hợp, chọn bản sao duy nhất, hủy hộp thoại xóa đầu, rồi xóa bản sao tạm qua xác nhận chung. Bản gốc còn và được chọn lại. Không thấy browser runtime error. Không cần UI component, host protocol, database migration hoặc thay đổi mobile native mới.

### An toàn và lần dùng đầu của MVP — 2026-09-21

Tài khoản không có host giờ nhận chỉ dẫn thiết lập, liên kết tải desktop, làm mới và hộp thoại lời mời hiện có trong pane trò chuyện. Có thể thử lại khi danh mục lỗi. Lời mời dùng một lần đã nhận có thể thử lại kết nối host mà không tiêu thụ lời mời lần nữa, kể cả khi trình duyệt đã nối host khác.

Lần gửi đã xác nhận vẫn được xác nhận nếu đọc lịch sử sau đó lỗi. Lần gửi chưa rõ giữ bản nháp và yêu cầu người dùng xem lại rõ ràng; không tự gửi lại. Thu hồi xóa ngay trạng thái trò chuyện riêng tư kể cả khi yêu cầu danh mục đang chờ. Bản nháp controller bị xóa khi thu hồi hoặc đổi host, nhưng giữ qua kết nối lại tạm thời.

Phiên browser-view đóng trước khi peer bị hủy rõ ràng. Attachment draft ID đã hoàn tất được theo dõi theo host và bỏ trước khi đổi hoặc kết thúc quyền truy cập. Attachment đã gửi không bị xóa. Kết nối lại cùng host giữ bản nháp. Dọn dẹp được thử hết sức nếu host không sẵn có. Dọn dẹp rõ ràng bị lỗi được thử lại sau khi kết nối thành công đến cùng host. API đã phát hành không thể tìm lại bản tải lên mà host đã commit nhưng phản hồi chứa attachment ID bị mất; dọn host draft vẫn chịu trách nhiệm cho các tệp đó.

Kiểm tra tập trung qua: workspace 25 test, account UI 6, runtime 23 và Biome cho tệp đổi. Kiểm tra in-app browser trực tiếp bao phủ tài khoản mới không có host, làm mới, phản hồi lời mời sai, đăng xuất, đăng nhập development host và mở/đóng browser view hiện có. Không thấy console error trong lượt đó.

Remote desktop đầy đủ đã hoãn (xem [Remote desktop](#remote-desktop)). Xem trình duyệt từ xa và takeover dùng host API hiện có. Các khoảng trống kiểm tra trực tiếp trước đó vẫn được ghi ở trên; test tập trung không xác nhận đầy đủ việc đổi hai host hoặc tranh chấp chủ sở hữu. Kiểm tra rộng giao CI. Development vẫn chạy và cờ phát hành công khai chưa bật.

### Theo dõi xác minh PR — 2026-09-21

CI qua trên `50bfa658`, gồm Check, API, cả hai desktop shard, browser smoke, Storybook, Cloudflare preview, remote, hosted sites và Surfaces. NorbiAI hết 15 phút mà không có kết quả review. Hết hạn đó không phải phát hiện lỗi mã hoặc review thành công. PR vẫn mở và tác vụ này không được merge.

Kiểm tra ngắt kết nối trình duyệt trực tiếp tìm ra host session leak: stream đóng đột ngột vẫn chiếm một browser-view slot. Gateway giờ xóa phiên đã tách. Năm test tập trung qua; năm chu kỳ unload/reconnect trang liên tiếp đều mở lại browser view của host thật mà không hết giới hạn phiên.

Hai host cô lập kết nối cùng dịch vụ tài khoản và Signal cục bộ. Trình duyệt đổi giữa chúng, gửi tin nhắn đến host thứ hai, nhận câu trả lời và khôi phục đúng lịch sử khi quay lại từng host. Câu trả lời của host thứ hai không hiện trong cuộc trò chuyện host đầu. Văn bản chưa gửi bị xóa khi đổi host và không chuyển sang host khác. Không thấy console error. Host cục bộ phụ phải cho cùng Signal URL trong Electron CSP mà dịch vụ tài khoản chung trả về trong ticket.

Theo dõi chấp thuận phát hiện lượt bị ngắt xóa prompt nhưng giữ approval trong web state. Web controller giờ xóa approval theo agent, thread và turn đã hoàn tất như desktop. Workspace suite tập trung qua 26 test, gồm xóa approval bị ngắt trong khi approval của turn và agent khác vẫn còn.

Vẫn chưa xác minh trực tiếp lỗi/thử lại của approval: lệnh vô hại không tạo thẻ approval thủ công, kể cả sau khi tắt tự động chấp thuận cho agent thử nghiệm tạm. Agent đó được gỡ qua xác nhận chung. Test approval lỗi/thử lại tập trung trước đó vẫn là bằng chứng cho đường này. Tranh chấp takeover giữa các tài khoản riêng cũng chưa xác minh; lượt trực tiếp kiểm tra lock tab cùng tài khoản và phục hồi browser stream. Kiểm tra cờ phát hành và ma trận nhiều trình duyệt vẫn được hoãn.

---

# Web client delivery

The browser client is available to all accounts. The MVP includes shared chat UI,
email sign-in, host connection, files, supported agent actions, and remote browser viewing.
The user deferred the cross-browser matrix on 2026-09-21. CI remains required before merge.
No deployment or pull request is made by these source changes.

## Shared application UI

The browser uses the existing `AccountLogin`, `PageRail`, `ServerRail`, `Sidebar`,
`Conversation`, `AgentSettingsPanel`, and `FirstAgentSetup` components. After sign-in it
connects to the first available host and selects a teammate. There is no web dashboard,
welcome screen, separate conversation toolbar, or always-visible invitation form.
Invitations use the existing Add remote server dialog.

The conversation accepts an explicit `ConversationRuntime`. Desktop calls still use preload;
the web adapter uses the authenticated host connection. Browser drafts remain in memory.
Native-only actions are hidden. Remote browser transport uses the shared desktop browser
panel through an explicit runtime. On a phone (touch pointer, and a narrow screen or a landscape
height), the client first shows `WebPhoneAppScreen`, which links to the phone app in the App Store
and Google Play. A link or a return in the address (invitation, plugin, billing, sign-in) skips
that screen, because the client removes the link from the address when it reads it. After
"Continue in browser", which the browser keeps, small screens switch between the existing
conversation and workspace panes. That phone layout is kept, not extended. Desktop layout remains
unchanged. Browser ownership and stream recovery
still require the release checks below.

## Review scopes

Review and ship in this order. PRs 1–4 form the first usable release.

| PR | Scope | Main owners |
| --- | --- | --- |
| 1 | Browser entry, shared shell, typed runtime boundary, preview | `apps/auth-api/src/routes/app*`, renderer `web-client`, shared sidebar, approval and preview components |
| 2 | Email code, cookie sessions, closed account endpoints, CSRF and revocation | `apps/auth-api/src/server/browser-api.ts`, browser API route, remote session binding |
| 3 | Directory cookie mode, host trust, invitations, connection and setup states | `packages/team-client/src/remote-directory.ts`, renderer `web-runtime.ts`, Web Lock |
| 4 | History, live updates, text, stop, questions, approvals, draft recovery | `web-client-context.tsx`, `WebWorkspace.tsx` |
| 5 | Files, cancellation, shared previews, search, pin/hide and reverse actions | Shared file sender, web runtime, shared file panel, search component |
| 6 | Creation, name/description/model settings and notification controls | `WebAgentSettings.tsx`, existing host API permissions |
| 7 | Shared-shell small-screen navigation and browser-panel integration | Web stylesheet, shared `BrowserLiveView`, team-client browser-view adapter and stream codec |

The browser composes existing SolidJS controls; it does not install a fake preload API in
production. Shared conversation controls already receive typed data and action callbacks.
The desktop composition continues to use preload and the desktop preview uses its existing
mock. The separate web preview implements the browser runtime with that same mock data.

## Behavior and limits

- `/api/browser/*` exposes only email start/verify, session read/logout, checkout attribution
  (`checkout-attribution`), host list, owned host removal, host logo read,
  session start/ticket/end, invitation preview/accept and email, host member and invite
  administration, and the account's display name, avatar, and session list/revoke
  (`v1/me/profile`, `v1/me/avatar`, `v1/me/sessions`), and billing (`v1/me/billing`,
  `v1/me/billing/portal`, `v1/me/billing/storage`), and hosted servers (`v2/hosting/servers` list and create with
  `{name, plan, interval, currency}`, `v2/hosting/plans`, `v2/hosting/servers/:id` delete, and
  `v2/hosting/servers/:id/wake`, `/restart`, `/status`, `/lifecycle` and `/checkout`), and the
  account's hosted site list/delete
  (`v1/sites`), which the web client no longer calls: sites are in Server settings > Sites, through
  the host's `hosted-sites-v1`. It is not a general account or host proxy.
  Every write needs the same origin and `X-OpenBot-Browser: 1`; all send JSON except the avatar
  upload, which sends the image bytes. A site delete also needs an `Idempotency-Key`. A host logo is
  given to a member of that host, for its current `logoKey` only.
- The page rail is the same as on desktop: Agents, the pinned pages, More, Marketplace, Settings,
  and Help. More lists Routines and Tasks (when the host supports them), Schedule, and Usage, and
  each row has a pin that adds the page to the rail. Usage starts pinned. This browser keeps the
  pins (`openbot:rail-pins`). Settings opens a page with the desktop Profile tab
  (with Sign out), Preferences (the interface language and the completion sound), and a Billing
  button below the tabs. The server menu opens the Server settings page of the connected host.
  This browser keeps both preferences, also before sign-in (`web-language-preference.ts`,
  `completion-sound.ts`). A browser session is listed as Desktop, and it can disconnect any other
  session of the account, as the desktop app can. Providers & permissions and app updates stay
  desktop only.
- Sign-in credentials are cookie-only. The browser receives a short connection ticket for the
  existing Signal handshake. Session creation, ticket issue and end are bound to its credential.
- The production website accepts invitation links for `https://api.openbot.run`; the request still
  goes to its own origin. Other services are refused. Host fingerprints are checked before use.
- One tab can connect to a given host with an account. Other accounts and hosts have separate
  locks. A second tab gets an explicit message instead of replacing the first tab's peer.
- As on mobile, the server rail shows the real state of every host. Each host that no tab has open
  gets a status connection (connect and compatibility read, no events) in one tab, which holds that
  host's lock. The other tabs learn its state on a `BroadcastChannel`. A tab that opens the host
  asks for it on the channel: the status connection ends its session, then gives up the lock, and
  that tab waits 30 seconds before it asks for the lock again. Only a tab that holds the lock of the
  host it has open reports that host's state. A hidden tab keeps retrying, unlike mobile, because it
  holds the lock and no other tab can take its place. Each status connection uses one Signal socket,
  and the host shows the user as present.
- The rail order is kept in this browser, per account. The server menu has Mute, Notification
  settings, Usage and Settings. Mute and notification level are kept in this browser, per account
  and host (`web-notification-preferences.ts`). They control browser notifications and the
  completion sound, with the same rules as the desktop (`@openbot/team-client/agent-notifications`).
  A browser notification shows only while a tab is open and no tab of the app has focus; the tabs
  share the focused tab in local storage, because the tab that speaks for a host is often in the
  background. The browser asks for permission on the first prompt that the user sends, or when the
  user turns notifications on in the menu. The completion sound also stops when the user turns it
  off in Account settings > Preferences. Status connections read the prompt, approval and
  turn-completed events and the agent list of their host, so every connected host can notify. Each
  click or key press starts the audio context again, because Safari plays sound only after a user
  action and iOS can interrupt it.
- Capability checks hide unavailable browser-view and creation-model controls. Hosts without
  pagination use their full conversation endpoint. Unsupported media and EML uploads are refused
  before transfer. Host authorization remains the final decision for every action.
- Teammate creation and editing follow the host's existing member permissions. Host
  administration, provider installation, and provider sign-in are only for an owner or admin whose
  host serves the related route; a member does not see them. Agent deletion uses
  the shared confirmation and is hidden for members; the host also enforces the role restriction.
- The marketplace reads the public catalog on its own origin. An owner or admin installs skills,
  plugin apps, and new agents on the connected host, and adds Try skill examples and plugin prompts
  to an agent's draft. An agent that the host added from a listing gets Update when the host serves
  `agent-update-v1`. Marketplace submissions and package choice are desktop only. An owner or admin
  publishes, updates and unpublishes an agent's share link from the conversation header when the host
  serves `agent-publish-v1`; the host publishes with its own account. A plugin app
  that needs a browser sign-in is installed on the host computer, as for a desktop remote admin.
- Join, marketplace, shared agent, server settings, global search and channel creation use the
  shared views in `src/renderer/src/WorkspaceOverlayViews.tsx`, as desktop does. An open overlay
  suspends the browser view, as on desktop. A toast does not.
- `/app` accepts three links: `?agent=<id>` from a shared agent page, the four invitation fields from
  the `/join` page, and `?plugin=<slug>` from a plugin page. The client removes the fields after it
  reads them, so the invitation secret does not stay in the address bar or history. A link opens the
  preview, the join dialog or the listing; it never installs or joins without a press.
- Billing opens a dialog with the same content as desktop Settings > Billing: the plan of each
  server that the account pays for. Its actions open the Stripe Customer Portal in the same tab, only
  at a `billing.stripe.com` URL. Stripe returns to `/app?billing=portal`. The client removes the field
  and opens the dialog. The webhook can be later than the return, so the dialog loads again on focus.
- The application Settings page (permissions, app updates), permissions review, and hosted site
  publishing are desktop only. Publishing sends a folder of this computer through a folder picker
  and local file reads in the main process. The browser can list and open the sites of the
  connected host in Server settings > Sites. An owner or admin can delete them there.
- Uploads and downloads retain the shared client's 10 MB limit. Message attachment count uses the
  shared contract limit. Cancelling a transfer sends the existing file-cancel frame. If the host
  has already committed an attachment, cancellation removes that draft after the response.
- Attachment previews use downloaded bytes and the shared preview panel. Host filesystem paths
  and host preview URLs are not used as browser attachment links. Blob URLs are released when the
  preview closes, the host changes, or the workspace unmounts. A shared or workspace file link
  reads the file through the host's `/v1/shared-files` or `/v1/workspace-files` route and opens the
  same panel. "Open" on a file card opens the panel; "Download" saves the file.
- Inline media (`web-attachment-media.ts`): an image card of 2 MB or less downloads its file when
  the chat shows the card, and shows it as a thumbnail. An MP3 or MOV card of 10 MB or less gets a
  play button; the click downloads the whole file, then the player starts. Larger files keep only
  Download. Only PNG, JPEG, GIF, WebP, AVIF, MP3 and MOV get an object URL, typed from that list and
  not from the host's file type: an object URL has the app origin, so HTML, SVG and XHTML never get
  one. At most 2 files download at the same time. The URLs share a 64 MB cache, and the least
  recently used URL is revoked first. A host change or an unmount revokes all of them. An image
  thumbnail opens the preview panel, not the image viewer.
- Visual replies and HTML files: the browser has no page URL, so `web-attachments.ts` downloads
  the HTML file (8 MB or less, HTML type on the attachment and the file) and the frame shows it as
  `srcdoc`, with the same `allow-scripts allow-forms` sandbox as desktop and never
  `allow-same-origin`. The page has an opaque origin and cannot read the web client's storage or
  host keys. At most 4 pages download at the same time for each host connection, because the web
  client accepts at most 10 open file transfers from the host. The last 8 pages stay in memory. The
  frame inherits the `/app` CSP, so a `script-src` or `default-src` there would stop every page.
  Differences from desktop: a relative URL in the page resolves to the `/app` origin, and the
  browser blocks `http:` and private-network loads from the page.
- Pinned agents and channels and collapsed sections are kept in local storage for each account and
  host, with the same storage modules as desktop. Only ids are stored. Pins do not delete
  conversations. Notification changes use the host's existing settings and include
  mute and unmute. Search queries are not persisted. The separate hide/show toolbar was removed.
- The queue of the selected agent comes from the host's queue route. The client reads it again when
  the host sends `queue-invalidated`. Steer, cancel, reorder, and edit use the same Team API routes
  as a desktop client of a remote host, and edit holds the message when the host has `queue-edit-v1`.
  An open edit stays in local storage after a reload or a host change, so the user can release the
  hold on its host. Sign-out cancels the hold and removes the edit. When the host does not confirm, the
  edit stays for the same account. Another account and a revoked session remove it.
- Reconnect reads authoritative state. It never resends a message. A sent message shows in the
  chat as pending, and the composer stays free. A failed send stays in the chat with its reason and
  Edit and Dismiss; Retry is offered only when the host has `message-client-id-v1`, which answers a
  repeated `clientMessageId` with the first receipt. New-agent requests with an unknown result
  require closing the form and refreshing before another attempt.
- The browser-view transport uses the existing host stream and input protocol. The shared
  panel is available only when the host advertises browser control and browser view.
  Tabs, back, forward, reload, and the address bar use the same Team API routes as a desktop
  client of a remote host. Picture in Picture is desktop only. The expanded live view is a card
  with the shape of the host frame.
- Copy and paste in the live view use the member's clipboard, not the host's, when the host
  advertises `browser-view-clipboard`. The client sends pasted text as one `paste` input; the host
  fires a `paste` event on the focused element and, when the page does not cancel it, inserts the
  text with CDP `Input.insertText`. A copy starts in the key press with a `ClipboardItem` that waits
  for the host's answer, the one text message on the view socket. The host answers every `copy`.
  A cut is a copy, then a `cut` input once the text is on the clipboard; the host deletes only the
  same selection. The host runs one input of a view at a time, in order. The host never reads or
  writes its own clipboard. Password fields give no text. The host follows focus through open
  shadow roots and frames: it walks into a frame of the page's own origin, and it finds a frame of
  another origin through CDP (`DOM.describeNode` on the focused frame element gives its frame ID,
  and a frame in another process is a target of its own). An `email` or `number` input has no
  selection to read, so copy gets no text there; paste works.
- No full remote desktop, push notifications, or offline operation is included. See
  [Remote desktop](#remote-desktop) for the reason.
- These stay desktop only: the application Settings page (permissions, app updates),
  permissions review, hosted site publishing, marketplace publishing, Picture in Picture, the Memories, Routines and Files sections of agent settings, the
  conversation Files panel, and file reveal. The browser shows host files in Server settings >
  Storage.

## Remote desktop

The Moonlight Web viewer already runs as browser code: it uses WebRTC and WebCodecs, with the
host's TURN servers. Only its loading and its signaling socket depend on Electron. On desktop,
`RemoteViewerProxy` serves the viewer from a local origin and sends its HTTP requests and
signaling socket over the host connection.

The browser has no such proxy. The viewer is code from the host, so it must not run in the web
app origin: there it could use the account cookie and read the web app page. An opaque sandboxed
iframe is not sufficient. The viewer reads `location` to find its session and signaling path, it
loads about 100 relative ES modules, and it starts a module Worker from `import.meta.url`.
A Service Worker cannot control an opaque iframe. To serve the viewer there, the client would
have to rewrite and bundle the host's code.

A possible design uses a separate viewer origin, for example `viewer.openbot.run`, on the same
Worker. That origin serves only a trusted bootstrap page and a Service Worker. The Service Worker
sends viewer requests to the web app. The web app sends them over the host connection, limited
to one remote-screen session. On 2026-09-23 the user decided not to add this origin for the MVP.

## Local checks

Run `bun install --frozen-lockfile` in a fresh worktree. Start the API with
`bun run dev:api`. The supervisor chooses and prints the port.
For synthetic local email checks, `AUTH_EXPOSE_DEVELOPMENT_CODE=true` returns development codes;
do not enable it in production or print codes and cookies in logs. Keep the cookie's security
attributes in development. A browser that refuses secure loopback cookies needs a local HTTPS
origin.

Use `bun run storybook --no-open` for **Web/Workspace/Connected**. It uses the same desktop mock
for messages, models, settings and events. File previews use a small synthetic text fixture;
file transport and browser streaming still need real-host checks. The existing `/app-preview`
and desktop stories remain the comparison surfaces. Do not commit screenshot assets.

Lint changed files only. CI owns broad type checks, builds, UI checks and full suites. Shared
team-client changes also affect mobile; check its bearer authentication and peer connection.
Main-process stream imports use a compatibility re-export. Signal and database schemas are
unchanged.

## Release gate

Local API checks cover email start/verify, cookie session restore, host listing, cross-origin
logout refusal, logout, and revoked-cookie refusal. Browser preview checks cover shell rendering,
text send/reply, settings and file preview.

An isolated `bun run dev --isolated` host was also checked with the in-app browser. Email
sign-in, host discovery, the WebRTC connection, teammate/history loading, a live message and
provider reply, and a JSON file transfer into the shared preview panel passed. The sent message
also appeared in the desktop app. This is a focused local check, not the complete release gate.
When the local account service returns a development code, the web sign-in form displays it,
as the desktop form does. Production must not enable `AUTH_EXPOSE_DEVELOPMENT_CODE`.

Before enabling the deployed flag:

- Complete CI and compare desktop and browser screenshots for each UI review scope.
- Check email sign-in after browser restart, sign-out and revocation across tabs, and the
  single-host tab lock. The Chrome, Edge, Firefox and Safari matrix is deferred by the user.
- Check invitation expiry, revocation, prior use and wrong-account errors; no-host guidance;
  offline and incompatible hosts; host key mismatch; host switching; and reconnection.
- Check history pagination, live output, pending and failed sends, stop, approvals, answered/expired
  prompts and subscription cleanup against the host.
- Check file bytes, previews, limits, cancellation during transfer, interrupted downloads,
  creation/settings permissions, older-host capability gates and takeover ownership/release.
- Confirm that disabling the flag rejects new sign-ins, sessions and tickets while logout works.

No cross-browser or real-host release approval is recorded by this implementation task.

### Local web verification — 2026-09-21

The in-app browser reached the isolated development host at `http://localhost:3101/app`.
The synthetic account used a separate loopback origin from the user's signed-in browser tab.
The following checks passed against the running host:

- Login background and form readability; rejection of an incorrect code; successful full-code
  paste retry; session restore and host reconnection after page reload.
- Text entry, send and live reply; agent question selection and completed answer; stopping a turn.
- Draft retention across teammate selection; conversation search and next-result navigation.
- JSON preview; a real text-file upload, message attachment, and preview of its exact contents.
- Cancellation of an 8.1 MB text-file upload, with no resulting composer attachment.
- Logout cleared both synthetic-account tabs without changing the user's separate account session.

The run found and fixed full-code paste starting at the selected OTP slot, expired prompt state
remaining active, and host locks surviving failed connection setup. Upload cancellation is now
attempted before reconnect and disconnect. Focused OTP, workspace, and runtime tests cover these
changes. The shared editor's disabled-key handling was covered in the preceding regression run.

Download was invoked, but the browser tool did not report a download event; saved-file integrity
is not verified. Approval decisions, two-host switching, interrupted connection recovery, older
host interoperability, invitation edge cases, and the four-browser matrix remain open. Search
navigation passed against seeded history; loading an unloaded result has focused test coverage,
not a separate live large-history check. No public release or merge approval follows from
these local checks.

The follow-up run checked the shared phone shell at 390 × 844 pixels. Chat/workspace switching,
teammate selection, the settings panel, and notification mute/unmute passed against the host.
An account-dock overlap with bottom navigation was found and fixed. An invalid invitation
link was rejected in the shared dialog. A test teammate was created through the shared form,
appeared in the sidebar, and returned its initial response. The shared browser panel displayed
live frames of the local landing page opened by the host. Pointer mapping through portrait
letterboxing was fixed; clicking the host page's App link then opened its login page.
A printable key entered text in the host form without submitting it.
A host takeover request appeared in
chat, and selecting “I’m done” completed it and resumed the agent. End/PageDown behavior, competing
takeover ownership, and ownership release after disconnect remain unverified.
Agent creation model capability and stale-response behavior have focused
test coverage. Live development code
updates can leave a host-lock error until page reload; normal page reload reconnected.

The follow-up focused checks passed: workspace (13), agent creation (3), web login (4),
desktop browser composition (45), web runtime (12), and live-view pointer mapping (1).
Changed-file Biome and `git diff --check` passed. The desktop browser tests emit the existing
jsdom canvas warning. Broad type checks, builds, and the full suites remain for CI.

If an attachment request reached the host before connection teardown, an unreferenced draft may
remain there: the released protocol cannot cancel a committed HTTP request. Cancellation before
teardown reduces this race but does not guarantee removal of an already committed remote draft.

### Post-main verification — 2026-09-21

After updating to main `735bcb3f`, the existing isolated dev stack was checked again. The in-app
browser used `http://localhost:3101/app` and a synthetic account. Live message send/reply,
conversation draft retention, the second-tab host lock, sign-out clearing both test tabs,
email sign-in, session restore, and host reconnection after page reload passed. An existing
uploaded text attachment rendered its expected contents through the shared preview panel.
No browser console errors appeared in these checks. A development reload allowed the second
test tab to acquire the host lock; leaving that tab and reloading restored the first connection.

Desktop automation checked the matching worktree instance. The shared shell, composer input,
and General, Computer Use, Profile, Mobile Connect, and Updates settings rendered. Existing
reactive cleanup and focus warnings appeared; no runtime error was observed. No provider
installation, sign-in, update, or account disconnect action was attempted.

The follow-up review found two gaps: failed approval actions could remain busy, and downloaded
files had no browser size limit. The shared approval card now reports failure and permits retry.
The web runtime rejects downloads larger than 10 MB before creating the file Blob. Focused
checks cover these cases, including the exact download limit and unchanged small-file bytes.
The account API, remote session service, workspace state, file sender, and browser-view adapter
focused tests also passed. Dev remains running; no public flag or deployment was changed.

This run does not close the release gate. Live approval failure/retry, saved-download byte
integrity, two-host switching, competing browser ownership and release on disconnect, older
hosts, and the Chrome/Edge/Firefox/Safari matrix still need verification. The current local
setup supplies one development host and the in-app browser. CI must run the broad checks.

### Download and takeover follow-up — 2026-09-21

The browser saved `web-transfer-smoke.txt` to Downloads. Its 76 bytes exactly matched the
synthetic upload fixture, including line endings. SHA-256:
`622d4809e80e2a16dc269b4518aa3616c8e5bb59ee6f9080e79b2963238db572`.
This closes saved-file integrity for that fixture, not interrupted or large-file transfers.

A real browser takeover request appeared in both the web UI and the matching isolated desktop
app. Cancelling it from web cleared the request in both clients and resumed the agent, which
confirmed cancellation. Desktop returned to its normal composer. This does not establish competing input ownership or disconnect release.
The focused host browser-view gateway test passed all four cases: frames/pointer scaling,
authorization, session invalidation, and socket cleanup.

The harmless shell command used to seek an approval completed without asking for approval;
it therefore provides no live approval decision or failure/retry evidence. Chrome testing was
not started because Chrome was not running; launch permission was requested. The remaining
release checks above still apply, except saved-byte integrity for the named fixture.


### Shared sidebar and usage parity

The browser now passes the host's `sidebar-layout` snapshot and mutation action to the existing
shared Sidebar. This enables its native drag controls, section menus, and grouping without a
second web implementation. Layout changes remain on the host and follow its capability gate;
older hosts keep a read-only default layout. Late responses from a previous host, and lower
layout revisions after a newer event, cannot replace the current layout. Pins and collapsed
sections use the desktop's `createSidebarPreferences`, scoped to the account and host.

The page rail shows the usage rings and the Usage page in the web client. Usage comes from the existing host Team API, with the same contract validation, refresh
controls, and visual components as desktop. Switching hosts clears usage and rejects stale UI
updates. The web preview uses the desktop mock for usage and sidebar layout too.

Local checks covered provider usage display/refresh, drag-to-pin/unpin, creating a section and
assigning an agent, saved assignment after reload, collapse/expand, and deleting the temporary
section without deleting its agent. Native dragging between sections was attempted but no
move was observed through the browser harness; the shared desktop drag implementation is
unchanged. People and desktop-only settings remain outside the implemented web controls.

### Channels

The browser uses the desktop channel UI: the sidebar rows and menus, `ChannelCreateDialog`, the
shared `Conversation` view with the channel source of `createChannelConversation`, and channel
settings with memories and routines. `createChannelsController`
holds the channel logic for both clients. Each client gives it a `ChannelsEnvironment` and a
`ChannelsPort` runtime: the desktop uses preload, and the browser uses `createWebChannelsPort`
over the host connection. The Team API calls come from `teamChannelsApi` in
`packages/team-client`, which has the same method types as the desktop IPC calls.

Channels need the host's `channel-chats-v1` capability. Deletion is shown to owners and admins;
the host also enforces the role. Channel pages reach the browser without host preview URLs. Files
are chosen with the browser's file chooser, uploaded as drafts, and downloaded through the host.
The browser cannot reveal a file or download several files at once. The selected channel is kept in
local storage for each account and host, as on desktop.


### Agent action parity

The browser uses the shared Sidebar context menu and delete confirmation for duplicate/delete.
Duplication requires the existing host capability. Its operation ID remains stable when a response
is uncertain, so an explicit retry can use the host's existing idempotency contract. No automatic
retry is made. The section menu also offers Duplicate for a custom section when the host has the
`agent-duplication` and `sidebar-layout` capabilities. It calls the same agent duplicate once for each
agent of the section, with no new Team API route. Deletion refreshes host state and removes the deleted agent's local draft and pins.
The same desktop activity and avatar-state functions now consume loaded web conversation state
and pending prompts/approvals; unloaded conversations do not invent activity or unread counts.

A live check duplicated only the synthetic Web Smoke agent, selected its one new copy, cancelled
the first delete dialog, and then deleted that temporary copy through the shared confirmation.
The original remained and became selected again. No browser runtime errors were observed.
No new UI components, host protocol, database migration, or native mobile changes were needed.

### MVP safety and first use — 2026-09-21

Accounts without hosts now receive setup instructions, a desktop download link, refresh, and
the existing invitation dialog inside the conversation pane. Directory failures can be retried.
Accepted single-use invitations can retry host connection without consuming the invitation again,
including when the browser was already connected to another host.

A confirmed send stays confirmed if the following history read fails. An uncertain send keeps
the draft and requires explicit user review; it is never sent again automatically. Revocation
clears private conversation state immediately, even while the directory request is pending.
Controller drafts clear on revocation or host switching, but remain through temporary reconnects.

Browser-view sessions close before explicit peer teardown. Completed attachment draft IDs are
tracked per host and discarded before switching or ending access. Sent attachments are not
deleted. Same-host reconnects preserve drafts. Cleanup is best effort if the host is unavailable. Failed explicit cleanup is retried after a successful connection to that same host.
The released API cannot recover an upload whose host commit succeeded but whose response,
including the attachment ID, was lost; host draft cleanup remains responsible for those files.

Focused checks passed: workspace 25 tests, account UI 6 tests, runtime 23 tests, and changed-file
Biome checks. The live in-app browser check covered a new account with no hosts, refresh, invalid
invitation feedback, logout, sign-in to the development host, and opening/closing the existing
remote browser view. No browser console errors were observed in that run.

Full remote desktop is deferred (see [Remote desktop](#remote-desktop)). Remote browser viewing and takeover use the existing host API.
The earlier live-test gaps remain documented above; focused tests do not establish full live
two-host or competing-owner coverage. Broad checks remain assigned to CI. Development remains
running, and the public release flag has not been enabled.

### PR verification follow-up — 2026-09-21

CI passed on `50bfa658`, including Check, API, both desktop shards, browser smoke,
Storybook, Cloudflare preview, remote, hosted sites, and Surfaces. NorbiAI reached its
15-minute timeout without a review result. That timeout is not a code finding or a
successful review. The PR remains open and must not be merged by this task.

The live browser disconnect check found a host session leak: an abruptly closed stream
still occupied a browser-view slot. The gateway now removes the detached session. Its
five focused tests pass, and five consecutive page unload/reconnect cycles each reopened
the real host browser view without exhausting the session limit.

Two isolated hosts were connected to the same local account and Signal services. The
browser switched between them, sent a message to the second host, received its reply,
and restored the correct history on each return. The second host's reply did not appear
in the first host's conversation. Unsent text cleared on host switching and did not cross
between hosts. No browser console errors appeared. A secondary local host must allow the
same Signal URL in its Electron CSP that the shared account service returns in tickets.

The approval follow-up found that interrupted turns removed prompts but left approvals
in web state. The web controller now removes approvals for the completed agent, thread,
and turn, as desktop does. The focused workspace suite passes 26 tests, including removal
of an interrupted approval while other turns' and agents' approvals remain.

Live approval failure/retry is still unverified: harmless commands produced no manual
approval card, including after automatic approval was disabled for the temporary test
agent. That agent was removed through the shared confirmation. Earlier focused approval
failure/retry tests remain the evidence for that path. Separate-account competing takeover
ownership is also unverified; the live run checked same-account tab locking and browser
stream recovery. Release-switch checks and the cross-browser matrix remain deferred.
