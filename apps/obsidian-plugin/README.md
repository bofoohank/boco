# OpenBot cho Obsidian

Trò chuyện với một agent trong thanh bên phải của kho ghi chú. Bạn có thể gửi câu hỏi riêng hoặc kèm văn bản từ ghi chú Markdown hiện tại. Bạn không cần Obsidian Sync, plugin API cho kho ghi chú hoặc bản sao kho ghi chú trên máy chủ.

## Yêu cầu

- Obsidian 1.11.4 trở lên, có hỗ trợ WebRTC.
- Tài khoản OpenBot và máy chủ OpenBot có agent mà bạn được dùng. Dịch vụ lưu trữ và nhà cung cấp mô hình có thể tính phí.
- Kết nối mạng đến dịch vụ tài khoản và máy chủ.

## Cài từ Community plugins

1. Trong Obsidian, mở **Settings → Community plugins** và chọn **Browse**.
2. Tìm [OpenBot](https://community.obsidian.md/plugins/openbot).
3. Chọn **Install**, rồi chọn **Enable**.

Nếu không tìm thấy OpenBot trong danh mục, hãy dùng gói cài đặt bên dưới.

## Cài từ gói

1. Tải [openbot.zip](https://github.com/openbot-hub/openbot-obsidian/releases/latest/download/openbot.zip) hoặc [tự tạo gói](#build-and-test).
2. Giải nén thư mục `openbot` vào `.obsidian/plugins/` trong kho ghi chú. Nếu bạn đã đổi thư mục cấu hình của kho, hãy dùng thư mục đó thay cho `.obsidian`.
3. Kiểm tra `main.js`, `manifest.json` và `styles.css` nằm trực tiếp trong `plugins/openbot/`.
4. Khởi động lại Obsidian. Trong **Settings → Community plugins**, bật community plugins và bật **OpenBot**.

Để cập nhật thủ công, tắt OpenBot, thay ba tệp rồi bật lại.

## Kết nối

1. Chọn biểu tượng trò chuyện trên thanh công cụ hoặc chạy **OpenBot: Open chat** từ bảng lệnh.
2. Nhập địa chỉ email của tài khoản OpenBot.
3. Giữ **Account service URL** mặc định cho tài khoản OpenBot trên `openbot.run`. Địa chỉ này cũng hoạt động khi máy chủ chạy trên máy tính của bạn hoặc VPS. Nếu bạn chạy [dịch vụ tài khoản riêng](../../docs/self-hosting.md), hãy nhập origin HTTPS của dịch vụ, ví dụ `https://api.example.com`. Kiểm tra địa chỉ trước khi yêu cầu mã.
4. Chọn **Send sign-in code**. Nhập tám ký tự trong email.
5. Chọn máy chủ và agent. Bảng điều khiển tự chọn nếu chỉ có một lựa chọn.

Nếu danh sách trống, hãy đăng nhập OpenBot trên máy chủ. Mở **Server settings → Members** và bật **Publish this server**. Bạn cũng có thể chấp nhận lời mời vào máy chủ trong OpenBot. Sau đó chọn **Refresh servers** trong thanh bên. Nếu máy chủ ngoại tuyến, hãy khởi động OpenBot trên máy chủ và chọn **Retry**.

## Hỏi về ghi chú

- **Attach note** sao chép ghi chú Markdown đang mở, gồm cả nội dung mới sửa trong trình biên tập.
- **Attach selection** chỉ sao chép văn bản đã chọn. Bạn cũng có thể chọn văn bản và chạy **OpenBot: Ask about selected text**. Vùng chọn trống sẽ xóa tệp đính kèm trước đó.
- Mở tệp đính kèm để xem nội dung. **Remove** xóa tệp đó. Nếu bạn chuyển ghi chú, bản xem trước vẫn giữ văn bản đã đính kèm. Hãy đính kèm ghi chú mới để thay thế.
- Nhập câu hỏi và chọn **Send**. Trên máy tính, Enter gửi tin nhắn và Shift+Enter thêm dòng. Trên điện thoại, Enter thêm dòng. Nếu tin nhắn quá dài, hãy chọn đoạn ngắn hơn.

Tin nhắn đến cuộc trò chuyện chính của agent. Bạn có thể đọc tin nhắn gần đây, theo dõi câu trả lời trực tiếp và sao chép văn bản. Plugin không sửa ghi chú. Khi đổi agent hoặc máy chủ, bản nháp bị xóa.

## Quyền riêng tư và đăng xuất

Tin nhắn có thể chứa tên tệp và văn bản trích dẫn. Plugin che các bí mật nhận dạng được, nhưng bạn phải kiểm tra thông tin riêng tư trước khi gửi. Người có quyền xem cuộc trò chuyện và nhà cung cấp mô hình của agent có thể nhận văn bản đó.

Dịch vụ tài khoản tại `https://api.openbot.run`, hoặc dịch vụ bạn chọn, xử lý đăng nhập và vé kết nối. Signal thiết lập WebRTC. Relay TURN có thể chuyển lưu lượng đã mã hóa. Nếu WebRTC kết nối chậm và cả hai đầu hỗ trợ Team relay, plugin có thể dùng kết nối WebSocket đã mã hóa qua Signal. Chỉ **Copy** mới ghi tin nhắn vào clipboard. Plugin không đọc clipboard và không thu thập phân tích. Xem [Privacy](../../PRIVACY.md#obsidian-plugin) để biết cách dùng dữ liệu lưu cục bộ, hồ sơ tài khoản và dữ liệu máy chủ.

Chọn **Sign out** trước khi tắt hoặc gỡ plugin, hoặc khi đổi dịch vụ tài khoản. Đóng bảng điều khiển không đăng xuất. Đăng xuất xóa phiên khỏi kho bí mật của Obsidian và yêu cầu thu hồi phiên trên dịch vụ tài khoản. Tin nhắn đã gửi vẫn ở trong cuộc trò chuyện.

## Tạo gói và kiểm tra

Từ thư mục gốc của kho OpenBot, chạy:

```sh
bun install --frozen-lockfile
bun run typecheck:obsidian
bun run --cwd apps/obsidian-plugin build
```

Lệnh tạo gói ghi `apps/obsidian-plugin/dist/openbot.zip` và ba tệp phát hành vào `apps/obsidian-plugin/dist/openbot/`. [Plugin manifest](manifest.json) là nguồn của số phiên bản. Xem [Release the Obsidian plugin](../../docs/RELEASING.md#release-the-obsidian-plugin).

Lệnh tạo gói dùng hai tệp trong `adapters/`. Một tệp dùng cửa sổ Obsidian để đặt bộ hẹn giờ. Tệp kia dùng mẫu emoji Unicode 17 cho phản ứng với tin nhắn. Kho plugin sao chép các tệp này khi cập nhật nguồn dùng chung.

Để kiểm tra đầu cuối, dùng một agent thử nghiệm trên máy chủ phát triển đã công bố. Chạy `bun run dev` và dùng URL dịch vụ tài khoản cục bộ trong nhật ký. Dịch vụ phải trả về mã đăng nhập phát triển. Bài kiểm tra mở hồ sơ Obsidian riêng và kho ghi chú tạm, rồi gửi một tin nhắn đến agent đã chọn. Nhà cung cấp mô hình đã cấu hình có thể tính phí cho yêu cầu này.

```sh
bun run test:obsidian -- \
  --obsidian="/Applications/Obsidian.app/Contents/MacOS/Obsidian" \
  --auth-api="http://localhost:<port>" --server="<server name>" --agent="<agent name>" \
  --allow-mutations
```

Email mặc định là `openbot-dev-host@example.com`. Dùng `--email=<test address>` để đổi. Báo cáo nằm ở `.openbot-build/obsidian-plugin-e2e/report.json`.

## Giấy phép

[PolyForm Noncommercial License 1.0.0](../../LICENSE). Gói cũng gồm giấy phép của các phần phụ thuộc.

---

# OpenBot for Obsidian

Chat with an agent in the right sidebar of your vault. You can send a question by itself
or include text from the current Markdown note. You do not need Obsidian Sync, a vault
API plugin, or a copy of the vault on the server.

## Requirements

- Obsidian 1.11.4 or later with WebRTC support.
- An OpenBot account and an OpenBot server with an agent you can use. Hosting and model
  providers can charge for use.
- A network connection to the account service and the server.

## Install from Community plugins

1. In Obsidian, open **Settings → Community plugins** and select **Browse**.
2. Search for [OpenBot](https://community.obsidian.md/plugins/openbot).
3. Select **Install** and then **Enable**.

If you cannot find OpenBot in the directory, use the package below.

## Install from a package

1. Download [openbot.zip](https://github.com/openbot-hub/openbot-obsidian/releases/latest/download/openbot.zip)
   or [build it](#build-and-test).
2. Extract the `openbot` folder into `.obsidian/plugins/` in your vault. If you changed
   the vault configuration folder, use that folder in place of `.obsidian`.
3. Check that `main.js`, `manifest.json` and `styles.css` are directly in `plugins/openbot/`.
4. Restart Obsidian. In **Settings → Community plugins**, enable community plugins and
   turn on **OpenBot**.

For a manual update, disable OpenBot, replace the three files and enable it again.

## Connect

1. Select the chat icon in the ribbon or run **OpenBot: Open chat** from the command palette.
2. Enter the email address of your OpenBot account.
3. Keep the default **Account service URL** for an OpenBot account on `openbot.run`.
   This also works when your server runs on your own computer or VPS. If you run
   [your own account service](../../docs/self-hosting.md), enter its HTTPS origin,
   for example `https://api.example.com`. Check the address before you request a code.
4. Select **Send sign-in code**. Enter the eight characters from your email.
5. Choose the server and agent. The panel selects the only available option automatically.

If the list is empty, sign in to OpenBot on the host. Open **Server settings → Members**
and turn on **Publish this server**. You can also accept a server invitation in OpenBot.
Then select **Refresh servers** in the sidebar. If the server is offline, start OpenBot
on the host and select **Retry**.

## Ask about a note

- **Attach note** copies the open Markdown note, including changes in the editor.
- **Attach selection** copies only the selected text. You can also select text and run
  **OpenBot: Ask about selected text**. An empty selection clears a previous attachment.
- Open the attachment to review its contents. **Remove** clears it. If you change notes,
  the preview keeps the text you attached. Attach the new note to replace it.
- Enter a question and select **Send**. On desktop, Enter sends and Shift+Enter adds a line.
  On mobile, Enter adds a line. If the message is too long, select a shorter passage.

The message goes to the agent's main chat. You can read recent messages, follow a live reply
and copy text. The plugin does not change any note. Changing agents or servers clears the draft.

## Privacy and sign-out

A message can include the file name and quoted text. The plugin masks recognized secrets,
but you must check for private information before you send it. People with access to the
chat and the agent's model provider can receive that text.

The account service at `https://api.openbot.run` or the service you select handles sign-in and
connection tickets. Signal sets up WebRTC. A TURN relay can carry the encrypted traffic.
If WebRTC is slow to connect and both ends support the Team relay, the plugin can use
an encrypted WebSocket connection through Signal.
Only **Copy** writes a message to the clipboard. The plugin does not read the clipboard.
The plugin does not collect analytics. See [Privacy](../../PRIVACY.md#obsidian-plugin) for
local storage, account records and server data use.

Select **Sign out** before you disable or remove the plugin, or to change the account service.
Closing the panel keeps you signed in. Signing out clears the session from Obsidian secret
storage and requests revocation on the account service. Sent messages stay in the chat.

## Build and test

In the OpenBot repository root, run

```sh
bun install --frozen-lockfile
bun run typecheck:obsidian
bun run --cwd apps/obsidian-plugin build
```

The build writes `apps/obsidian-plugin/dist/openbot.zip` and the three release files in
`apps/obsidian-plugin/dist/openbot/`. The [plugin manifest](manifest.json) is the
source of the plugin version. See [Release the Obsidian plugin](../../docs/RELEASING.md#release-the-obsidian-plugin).

The build uses two files in `adapters/`. One uses the Obsidian window for timers.
The other uses the Unicode 17 emoji pattern for message reactions. The plugin
repository copies these files when it updates the shared sources.

For an end-to-end check, use a test agent on a published development server. Run
`bun run dev` and use the local account service URL from the log. The service must return
development sign-in codes. The test starts a separate Obsidian profile and a temporary vault.
It sends one message to the named agent. A configured provider can charge for this request.

```sh
bun run test:obsidian -- \
  --obsidian="/Applications/Obsidian.app/Contents/MacOS/Obsidian" \
  --auth-api="http://localhost:<port>" --server="<server name>" --agent="<agent name>" \
  --allow-mutations
```

The default email is `openbot-dev-host@example.com`. Use `--email=<test address>` to change it.
The report is in `.openbot-build/obsidian-plugin-e2e/report.json`.

## License

[PolyForm Noncommercial License 1.0.0](../../LICENSE). The bundle includes the licenses
of its dependencies.
