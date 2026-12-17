# Khắc phục sự cố BO&CO

## BO&CO yêu cầu thiết lập agent CLI

Mở Terminal và kiểm tra CLI:

```bash
codex --version
```

Nếu chưa có lệnh, cài Codex bằng trình cài chính thức:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

Sau đó chạy `codex login`, đăng nhập ChatGPT, thoát BO&CO hoàn toàn rồi mở lại. Để dùng tín dụng OpenAI API thay gói ChatGPT, chọn **Add key** ở **API key** trong **Settings > Providers > ChatGPT**, hoặc chạy `printenv OPENAI_API_KEY | codex login --with-api-key`.

Bạn cũng có thể dùng Claude. Kiểm tra và cài Claude CLI:

```bash
claude --version
curl -fsSL https://claude.ai/install.sh | bash
claude auth login
```

Nếu Codex ở vị trí không chuẩn, mở BO&CO với `OPENBOT_CODEX_PATH` trỏ đến đường dẫn tuyệt đối của tệp thực thi Codex. Với Claude, đặt `OPENBOT_CLAUDE_PATH` tương tự.

## Linux AppImage thoát ngay

Trên Ubuntu 23.10 trở lên và Debian 13, AppArmor hạn chế user namespace không đặc quyền. Electron sandbox dùng chúng, nên BO&CO thoát khi khởi động và ghi thông báo về SUID sandbox hoặc user namespace vào terminal.

Cài AppArmor profile đi cùng BO&CO rồi tải lại AppArmor:

```bash
sudo install -m 0644 build/linux/boco.apparmor /etc/apparmor.d/boco
sudo systemctl reload apparmor
```

Tệp này cũng nằm trong AppImage tại `resources/linux/boco.apparmor`. Profile áp dụng cho các vị trí AppImage thường dùng; nếu bạn để nơi khác, sửa đường dẫn trong profile trước khi cài.

Không khởi động BO&CO bằng `--no-sandbox`. Đây không phải cách khắc phục được hỗ trợ. Sandbox là ranh giới giữa web renderer và phần còn lại của máy; ở phía bên kia, BO&CO cho agent toàn quyền truy cập cục bộ.

## Linux AppImage báo không tìm thấy fusermount

AppImage tự mount bằng FUSE. Nó không cần libfuse2 nhưng cần chương trình `fusermount3`. Cài package `fuse3` (`sudo pacman -S fuse3` trên Arch Linux và Omarchy, `sudo apt install fuse3` trên Ubuntu và Debian), rồi chạy lại AppImage. Khi không có FUSE, ví dụ trong container, chạy với `--appimage-extract-and-run`.

## Thiếu remote desktop trên Linux

Remote desktop trên Linux cần AppImage x64 và phiên X11. Sunshine chụp màn hình X11 và gửi chuột, bàn phím qua XTest extension. Dưới Wayland hoặc khi không có `DISPLAY`, nó báo cần phiên X11. Đăng nhập phiên Xorg hoặc chạy BO&CO dưới `xvfb-run` trên máy chủ. AppImage arm64 không có runtime này.

## Lời nhắc giọng nói lỗi trên Linux cũ

Voice runtime của AppImage x64 cần glibc 2.32 trở lên, ví dụ Ubuntu 22.04 hoặc Debian 12. Trên Ubuntu 20.04 hoặc Debian 11, mô hình đọc chính tả tải về nhưng runtime không nạp; lời nhắc giọng nói báo lỗi. Dùng bản phân phối mới hơn. AppImage arm64 cần glibc 2.17 trở lên.

## BO&CO chậm hoặc dừng do GPU trên Linux

Trên Linux, BO&CO dùng GPU đến khi GPU lỗi trên máy. Nếu tiến trình GPU sập hoặc lần khởi động dừng trong 30 giây đầu, BO&CO ghi `gpu-crash.json` hoặc `gpu-start.json` vào `~/.config/BO&CO`. Khi có một trong các tệp này, BO&CO render bằng CPU. Lần khởi động dừng mà không sập, ví dụ bị kill hoặc mất điện, được thử GPU thêm một lần; dừng lần thứ hai liên tiếp sẽ tắt GPU. Bản cập nhật có Chromium mới thử GPU lại. BO&CO bỏ qua các tệp do OpenBot 0.75.0 trở xuống ghi vì các bản đó có thể ghi nhầm sau khởi động lại hoặc GPU reset. Tiến trình GPU khởi động lại sau khi mất GPU context, ví dụ sau sleep, không tính. Nó dừng khi BO&CO thoát hoặc máy tắt/khởi động lại cũng không tính. Máy chủ (`OPENBOT_SERVER=1` hoặc máy chủ được lưu trữ) luôn render bằng CPU và trình duyệt chạy WebGL trên CPU (SwiftShader) cho trang như Figma. Tiến trình GPU của máy chủ bắt đầu ngay bằng SwiftShader, không thử GPU vì màn hình ảo không có GPU. Nếu tiến trình GPU dừng 10 lần trong một phút, không tính lần mất context, máy chủ thoát rồi dịch vụ chạy lại. Tiến trình GPU sập trên máy chủ ghi `gpu-crash.json` và tắt WebGL ở lần khởi động sau. Chromium cũng render bằng CPU khi nó chặn GPU driver, ví dụ trong remote desktop.

Khi BO&CO render bằng CPU, hộp thoại và panel không làm mờ nền, avatar agent không chuyển động, đổi theme không có hiệu ứng quét và mép trên/dưới cuộc trò chuyện không mờ dần. Các hiệu ứng này dùng nhiều thời gian CPU nhất. Trình duyệt agent vẫn dùng WebGL trên CPU (SwiftShader), nên trang như CapCut và Figma vẫn mở.

Trong phiên Wayland, lần khởi động render bằng CPU sẽ mở BO&CO lại trên XWayland: Chromium có thể để cửa sổ trống trên Wayland và KDE chỉ hiển thị mục taskbar 1x1. Nhật ký ghi "Software rendering is on, so OpenBot uses XWayland". Không có XWayland (`DISPLAY` không đặt), BO&CO ở Wayland. Để giữ Wayland, mở bằng `--ozone-platform=wayland`. Dynamic Island và agent dock nằm trên ứng dụng khác vẫn có thể chuyển BO&CO sang XWayland (xem dưới).

- Để thử GPU lại, ví dụ sau cập nhật driver, xóa tệp mà nhật ký nêu.
- Để luôn dùng GPU, mở BO&CO với `OPENBOT_DISABLE_GPU=0`. Máy chủ bỏ qua giá trị này.
- Nếu BO&CO dừng mỗi lần mở, dùng `OPENBOT_DISABLE_GPU=1` để luôn render bằng CPU. Giá trị này cũng tắt WebGL.

## BO&CO dừng sau khi GPU driver reset trên Windows

Trên Windows, GPU driver reset (ví dụ LiveKernelEvent 141 trong Reliability Monitor) dừng tiến trình GPU của BO&CO. BO&CO chạy lại nó; agent và routine tiếp tục. Cửa sổ có thể trống hoặc nhấp nháy thoáng qua. Bản cũ đóng toàn bộ BO&CO sau vài lần dừng (nhật ký có "GPU process isn't usable. Goodbye.").

Khi tiến trình GPU dừng 6 lần trong 30 phút hoặc 10 lần trong 60 giây, BO&CO hiện "OpenBot restarts when the agents are idle". Khi không có việc đang chạy, nó khởi động lại và render bằng CPU đến lần mở sau. BO&CO không lưu tệp cho trường hợp này; lần mở sau lại dùng GPU. Chọn **Restart now** để khởi động ngay hoặc **Cancel restart** để ở lại GPU. Nếu tiến trình GPU vẫn dừng 10 lần trong 60 giây, BO&CO khởi động lại bằng CPU ngay. Nếu nó còn dừng 10 lần trong 60 giây trên CPU, BO&CO thoát. Lần tiến trình GPU dừng khi BO&CO thoát hoặc Windows tắt không tính.

## Vệt đen trên Dynamic Island hoặc agent dock ở Windows

Trên một số máy Windows, GPU vẽ cửa sổ trong suốt của Dynamic Island và agent dock ở chế độ "Above other apps" với pixel đen hoặc cũ khi chúng lớn lên hay nhỏ đi (electron/electron#40515). Để render bằng CPU, tắt **Use the graphics card** trong **Settings > App behavior** và chọn **Restart BO&CO**. BO&CO khởi động lại khi agent rảnh. Animation trên CPU kém mượt hơn và trình duyệt agent chạy WebGL trên CPU. Lựa chọn được lưu trong `openbot-app-behavior-preference-v1.json` ở thư mục dữ liệu người dùng. Máy chủ bỏ qua nó.

## BO&CO không mở trên Linux khi màn hình tắt

Trên Wayland, Chromium chờ màn hình bật mới mở cửa sổ. Khi BO&CO khởi động mà phiên Wayland không có màn hình, ví dụ sau cập nhật tự động, nó chạy lại trên XWayland. Nhật ký ghi "The Wayland session had no monitor". Cửa sổ xuất hiện qua XWayland khi màn hình bật; lần mở sau lại dùng Wayland.

- Nếu phiên không có XWayland (`DISPLAY` không đặt), BO&CO sẽ mở khi màn hình bật.
- Để luôn dùng XWayland, mở BO&CO bằng `--ozone-platform=x11`.

## Dynamic Island hoặc agent dock trên Wayland

Trên Wayland, Dynamic Island và agent dock ở chế độ "Above other apps" chỉ hiện qua XWayland. Settings hiện **Restart needed** với nút Restart. Sau khi chọn, BO&CO chạy trên XWayland ở mỗi lần mở trong lúc island bật hoặc dock ở chế độ đó. Điều này vẫn đúng khi launcher mở BO&CO với `--ozone-platform=wayland`, nhưng chỉ sau khi bạn chọn Restart. Để giữ Wayland, tắt island và đặt dock thành "In the OpenBot window". Không có XWayland (`DISPLAY` không đặt), BO&CO ở Wayland và Settings không có nút Restart.

Trên Hyprland, BO&CO ghim island và dock để chúng hiện trên mọi workspace, đồng thời tắt blur và shadow cho chúng. Khi Hyprland từ chối, nhật ký ghi "Hyprland refused"; window rule có thể làm tương tự.

## Computer Use không sẵn có

Computer Use cần binary `cua-driver`. Bản phát hành đã cài có sẵn nó; panel báo thiếu driver nghĩa là bản development hoặc tệp đã bị gỡ. Trên macOS, tính năng cũng cần quyền Screen Recording và Accessibility. Windows và Linux không hỏi quyền; driver có phản hồi là đã sẵn sàng. BO&CO tự khởi động driver, không bỏ qua lời nhắc macOS.

Nếu bản đã cài báo thiếu driver, cài lại gói BO&CO đầy đủ rồi mở lại. Giữ thư mục dữ liệu BO&CO. Cài driver riêng không sửa được bản phát hành đã cài vì ứng dụng chỉ dùng driver đi kèm.

Trong bản phát triển, chạy `bun run prepare:cua-driver`, rồi chọn **Try again** trong panel. Lệnh ghi cùng bản build cố định như bản phát hành. `bun run cua-driver:doctor` cho biết BO&CO sẽ dùng binary nào; `OPENBOT_CUA_DRIVER_PATH` chọn binary khác. Bản đã cài bỏ qua biến này và chỉ chạy driver đi kèm bản phát hành.

Trên Linux, driver đọc desktop qua AT-SPI nên cần session bus của desktop cần điều khiển. Daemon chạy từ container, `runuser` hoặc root nhắm phiên người dùng khác sẽ thấy accessibility tree trống; `get_window_state` trả `degraded`. X11 là phiên Linux được hỗ trợ đầy đủ. Trên Wayland, BO&CO khởi động driver với `CUA_DRIVER_RS_ENABLE_WAYLAND=1`; bạn có thể đặt biến thành `0` nếu compositor hoạt động tốt hơn qua XWayland. Tọa độ cửa sổ dưới GNOME cũng cần shell extension `winrects@cua` của driver; trình cài làm mới nhưng không bật giúp bạn.

Nếu panel báo cần quyền, mở **System Settings → Privacy & Security**, cấp cả **Screen & System Audio Recording** và **Accessibility**, rồi chọn **Check again**. Bản development xin quyền dưới tên **Electron**, không phải BO&CO, vì binary development là tiến trình chịu trách nhiệm. Vì vậy quyền development không chuyển sang bản đã cài; mỗi bản build cần cấp một lần.

## Computer Use chậm

Một bước Computer Use có hai phần: driver thực hiện thao tác, rồi mô hình đọc kết quả và chọn thao tác tiếp. Khi driver làm việc, dòng hoạt động trong chat hiện **Using an app on this computer…**; khi mô hình làm việc, nó hiện **Deciding the next step in the app…**. Nếu agent tự viết ghi chú tiến độ, dòng đó hiện ghi chú. Khi dòng không đổi trong năm giây, thời gian từ lần đổi gần nhất hiện cạnh văn bản.

Một lệnh driver thường mất vài giây hoặc ít hơn. Để xem thời gian từng lệnh, mở BO&CO từ terminal. Mỗi lệnh mất từ năm giây hiện trong đầu ra là `Computer Use driver answered`, cùng tên công cụ và số mili giây. Lệnh không có phản hồi trước khi agent đóng kết nối hiện `Computer Use driver did not answer`. Đặt `OPENBOT_LOG_LEVEL=debug` để hiện mọi lệnh. Nhật ký không chứa văn bản agent đã nhập.

Phần lớn thời gian của bước chậm thuộc mô hình. Thời gian tùy mô hình và mức suy luận trong cài đặt agent; mức cao có thể dùng hàng chục giây trước mỗi thao tác. Với tác vụ GUI cơ học, chọn mức thấp hơn hoặc mô hình nhanh hơn. Nêu ứng dụng và thao tác trong yêu cầu, ví dụ "In Safari, open https://example.com", để agent không phải tìm mục tiêu trước.

Bước cũng chậm dần khi cuộc trò chuyện dài. Mô hình đọc toàn bộ cuộc trò chuyện trước mỗi thao tác; mỗi lần đọc cửa sổ ở lại trong đó. Khi đầy cửa sổ ngữ cảnh, nhà cung cấp rút gọn: nó viết tóm tắt, có thể mất nhiều phút, còn chat không hiện thao tác trong thời gian đó. Cuộc trò chuyện mới cho tác vụ GUI mới không tốn thời gian này, và agent vẫn giữ workspace. Với OpenCode, BO&CO thêm bản JSON của mỗi kết quả driver vào văn bản kết quả vì OpenCode chỉ cho mô hình thấy văn bản. Bản sao bỏ danh sách phần tử vì tree trong văn bản đã ghi chỉ số của từng phần tử.

## Cuộc trò chuyện mất sau cập nhật

Không làm theo bước reset bên dưới. Tin nhắn được lưu trong một tệp SQLite; không có bản sao được tạo trước nâng cấp. Chuyển thư mục sẽ đặt bản duy nhất ngoài tầm truy cập.

Trước tiên thoát BO&CO rồi mở lại. Khi mở, BO&CO đưa cuộc trò chuyện về agent tương ứng nếu agent và chat mất liên kết, nên khởi động lại tự khôi phục phần lớn trường hợp.

Nếu vẫn thiếu, thoát BO&CO rồi đọc tệp trực tiếp. Lệnh sau báo các cuộc trò chuyện chưa agent nào nhận và số tin nhắn chờ trong từng cuộc:

```sh
sqlite3 "$HOME/Library/Application Support/BO&CO/openbot.db" \
  "SELECT t.thread_id, t.agent_id, (SELECT count(*) FROM projection_thread_messages m
     WHERE m.thread_id = t.thread_id) AS messages
   FROM projection_threads t
   LEFT JOIN projection_agents a ON a.agent_id = t.agent_id
   WHERE a.agent_id IS NULL;"
```

Mọi hàng kết quả đều cho biết tin nhắn vẫn trên đĩa và có thể khôi phục. Báo đầu ra cùng chi tiết bên dưới và giữ thư mục nguyên vị trí đến khi xử lý.

## Facebook báo "App inactive" khi kết nối Meta Ads

Facebook không thể cấp tài khoản bạn quyền qua ứng dụng đăng nhập đó. Đổi mật khẩu hoặc cài lại BO&CO không đổi trạng thái ứng dụng. Xem [Meta Ads issue](https://github.com/openbot-hub/openbot/issues/13492) để biết cập nhật.

Nếu tổ chức có Meta app riêng đã được chấp thuận, hãy nhờ quản trị viên kiểm tra [ứng dụng đăng nhập và callback address](architecture/integrations.md#add-an-application). Không đăng liên kết đăng nhập, mã hoặc access token trong issue.

## Dùng trang đã đăng nhập trong Chrome

1. Trong BO&CO Chrome extension, mở **Settings** và bật **Share browser tabs**. Agent có thể thấy tiêu đề và địa chỉ tab đang mở, không có query parameter.
2. Yêu cầu agent dùng tab đang mở. Kiểm tra trang và agent trước khi chọn **Allow once**. Chọn **Deny** nếu không nhận ra yêu cầu.
3. Để ngừng chia sẻ, tắt **Share browser tabs**. Để gỡ quyền site đã cấp trước, mở **Shared tabs** và xóa site.

## BO&CO lại hiện thiết lập hoặc thiếu agent

1. Kiểm tra bạn đang dùng cùng tài khoản máy tính và cùng máy chủ BO&CO như trước. Nếu dùng joined server, chọn máy chủ đó trong danh sách.
2. Nếu agent vẫn thiếu, thoát BO&CO. Giữ nguyên dữ liệu ứng dụng và thư mục workspace. Không reset ứng dụng hoặc thay `openbot.db`. Chỉ thư mục workspace không thể khôi phục agent, chat và routine.
3. Trong `logs/main/main.log`, tìm `Loaded the local profile.` của lần mở bị ảnh hưởng. So với lần trước nếu có. `databaseAtStartup` cho biết tệp cơ sở dữ liệu có mặt, trống hay thiếu trước khi BO&CO mở. `unknown` nghĩa là kiểm tra lỗi. `setupCompleted` chỉ nói về lựa chọn thiết lập. `false` không có nghĩa cơ sở dữ liệu trống.
4. Báo phiên bản ứng dụng, thời gian khởi động lại và các giá trị trong dòng nhật ký. Bản cũ có thể không có dòng này. Không đưa cơ sở dữ liệu, đường dẫn riêng, nhật ký đầy đủ hoặc văn bản chat vào báo cáo.

## BO&CO không mở và nêu hồ sơ agent đã lưu

Thông báo là `Stored agent profile <id> has an unreadable "<field>" value`. Dữ liệu vẫn nguyên: BO&CO dừng trước khi ghi để giữ nguyên hồ sơ.

Không làm theo bước reset bên dưới và không chuyển thư mục. Cài phiên bản hiện tại trước: BO&CO giờ sửa trường hồ sơ lưu không đọc được và giữ agent, chat, workspace; bản trước sửa đổi này từ chối khởi động trên cùng hồ sơ.

Nếu bản hiện tại vẫn dừng, thoát BO&CO và đọc hồ sơ được nêu. Trên macOS:

```sh
sqlite3 "$HOME/Library/Application Support/BO&CO/openbot.db" \
  "SELECT agent_json FROM projection_agents WHERE agent_id = '<id>';"
```

Trên Windows, cùng tệp ở `%APPDATA%\BO&CO\openbot.db`. Báo trường được nêu cùng chi tiết bên dưới. Đầu ra có đường dẫn tệp của bạn, nên xem lại trước khi công bố.

## BO&CO nhiều lần không mở

Khi một phiên bản dừng trước khi mở nhiều lần liên tiếp, lần sau hiện cửa sổ phục hồi. Dữ liệu cục bộ không bị reset hoặc ghi đè. Cửa sổ cho thử lại, xuất chẩn đoán, mở thư mục dữ liệu hoặc tải phiên bản.

Cửa sổ chỉ đề nghị phiên bản trước nếu bản đó có thể mở dữ liệu. Mỗi phiên bản giữ danh sách thay đổi cơ sở dữ liệu mà nó biết; bản cũ không mở được dữ liệu đã đổi bởi bản mới. BO&CO đọc thay đổi mới nhất trong dữ liệu mà không ghi, rồi so với phiên bản mở thành công gần nhất. Nếu bản đó không mở được hoặc BO&CO không chắc, cửa sổ đề nghị bản mới nhất. Bản cũ sẽ chỉ dừng lại với thông báo dưới đây.

Khi SQLite báo tệp cơ sở dữ liệu hỏng, BO&CO nói "The OpenBot data on this computer is damaged" và không đề nghị phiên bản: bản khác cũng không mở được tệp hỏng. BO&CO không chuyển, sửa hoặc xóa tệp. Không xóa thư mục dữ liệu. Thoát BO&CO, tạo bản sao cả thư mục, rồi xuất chẩn đoán và gửi tệp cùng báo cáo.

## Phần mềm bảo mật dừng BO&CO trên Windows

Nếu phần mềm bảo mật dừng cửa sổ BO&CO lúc mở, BO&CO báo "Security software on this computer probably stopped the OpenBot window." Bản cũ hiện `ERR_FAILED (-2) loading 'openbot-app://app/index.html'`. Bản mới có thể bị chặn dù bản trước hoạt động vì phần mềm bảo mật chưa biết `OpenBot.exe` mới. Điều này cũng có thể xảy ra sau khi phần mềm bảo mật cập nhật. Dữ liệu cục bộ không bị reset hoặc ghi đè.

1. Để tìm thư mục BO&CO, nhấn chuột phải vào shortcut và chọn **Open file location**.
2. Trong phần mềm bảo mật, thêm `OpenBot.exe` từ thư mục đó như ứng dụng đáng tin cậy. Trong Kaspersky, mở **Exclusions and actions on object detection** trong cài đặt bảo mật, rồi **Specify trusted applications**. Thêm `OpenBot.exe`, chọn **Do not monitor application activity** và **Do not monitor child application activity** (áp dụng đệ quy).
3. Mở lại BO&CO.

Không mở BO&CO bằng `--no-sandbox`; đây không phải cách khắc phục được hỗ trợ.

## BO&CO báo phiên bản mới hơn đã lưu dữ liệu

Một bản BO&CO cũ chạy sau khi bản mới đã mở dữ liệu, ví dụ từ shortcut cũ hoặc bản cài thứ hai. Bản cũ không đọc được dữ liệu đã cập nhật, nên dừng trước khi ghi. Dữ liệu vẫn nguyên.

Không làm theo bước reset bên dưới và không chuyển thư mục. Nếu bật cập nhật trong ứng dụng và tải tự động, BO&CO cài bản mới nhất rồi mở lại. Nếu không bật hoặc cập nhật lỗi, cài bản mới nhất từ [openbot.run/download](https://openbot.run/download).

Khi bản mới nhất chính là bản đã không mở nhiều lần, BO&CO không cài lại. Nó báo bản BO&CO mới nhất không mở và giữ dữ liệu nguyên. Cài bản mới hơn bản mà nó nêu khi có trên [trang releases](https://github.com/openbot-hub/openbot/releases), rồi báo lỗi cùng chi tiết bên dưới.

Sau đó gỡ bản cũ. Trên Windows, tìm bản BO&CO thứ hai trong **Settings → Apps** và ghim lại bản mới nếu shortcut trên taskbar hoặc desktop mở bản cũ. Bản cũ hiện `OpenBot database version <n> is newer than this application supports (<m>).` Làm theo cùng các bước.

## Routine không chạy khi máy ngủ

Routine chỉ chạy khi máy thức và BO&CO đang mở.

- Sau khi máy ngủ, mỗi routine quá hạn chạy một lần khi mạng trở lại. BO&CO không chạy lại từng lần đã bỏ lỡ.
- Sau khi BO&CO đóng, cài đặt routine "If OpenBot was closed at the scheduled time" quyết định: bỏ qua hoặc chạy một lần khi BO&CO mở lại.

Trên macOS và Windows, bật **Settings → App behavior → Keep this computer awake**. Khi cắm điện, máy không ngủ lúc rảnh. Màn hình vẫn có thể tắt. Gập nắp laptop hoặc tự chọn Sleep vẫn cho máy ngủ, trừ chế độ dùng màn hình ngoài của macOS. Khi dùng pin, máy ngủ như thường trừ khi bật thêm **Also on battery**.

`pmset -g assertions` có thể hiện mục BO&CO tên `WebRTC has active PeerConnections`. Nó chỉ có khi thiết bị khác đang kết nối, nên máy có thể ngủ sau khi thiết bị đó ngắt. Khi bật cài đặt, mục có tên `Electron`.

Để xem thời điểm Mac ngủ, chạy `pmset -g log | grep -E " Sleep | Wake "`. `logs/main/main.log` (xem [Report a problem](#report-a-problem)) có dòng `Keeping this computer awake.` khi BO&CO bắt đầu giữ máy thức. Với routine cần chạy khi không máy nào của bạn bật, dùng [máy chủ được lưu trữ](hosted-servers.md) hoặc [máy chủ tự lưu trữ](self-hosted-server.md).

## Firewall hoặc proxy của công ty chặn BO&CO

Đăng nhập hiện "A firewall or proxy on this network blocked OpenBot from reaching `<host>`" khi bộ lọc mạng như Fortinet trả lời thay dịch vụ BO&CO. Việc này xảy ra khi bộ lọc hiện trang chặn hoặc kiểm tra TLS bằng root certificate mà máy không tin cậy.

BO&CO tin root certificate trong kho hệ điều hành như trình duyệt. Nếu công ty cài certificate kiểm tra trên máy, BO&CO chấp nhận nó. Agent CLI mà BO&CO khởi động, như Codex và Claude, kiểm tra certificate theo quy tắc riêng. Không tắt kiểm tra certificate để vượt chặn.

Nhờ quản trị mạng cho phép các host sau qua HTTPS (TCP 443) và WebSocket:

| Host | Công dụng |
| --- | --- |
| `api.openbot.run` | Tài khoản, đăng nhập, nhóm và máy chủ được lưu trữ |
| `signal.openbot.run` | Thiết lập kết nối cho nhóm và máy chủ từ xa |
| `openbot.run` | Website công khai và ảnh trong email mời |
| `*.openbot.run` | Máy chủ, site được lưu trữ và `analytics.openbot.run` |
| `github.com`, `*.githubusercontent.com` | Cập nhật ứng dụng |

Nhóm và máy chủ từ xa cũng gửi WebRTC đến thiết bị kia hoặc TURN relay mà Signal nêu, trên các cổng UDP/TCP được nêu. Bộ lọc chặn WebRTC làm kết nối chậm hoặc dừng. Cuộc trò chuyện ở lại trên máy; [chính sách riêng tư](../PRIVACY.md) liệt kê dữ liệu mỗi host nhận.

Nếu bộ lọc xếp `openbot.run` vào nhóm bị chặn, quản trị viên có thể yêu cầu nhà cung cấp xem lại. Với Fortinet, dùng FortiGuard web filter lookup.

## Máy chủ kết nối chậm qua VPN hoặc ứng dụng proxy

Ứng dụng proxy như Clash, Mihomo, Shadowrocket hoặc Surge có thể gửi lưu lượng BO&CO qua proxy từ xa. Nhiều proxy không mang UDP. Khi đó kết nối đến joined server dùng đường chậm hơn, dễ lỗi hơn và phải kết nối lại thường hơn khi mở ứng dụng.

Gửi lưu lượng BO&CO trực tiếp, không qua proxy. Thêm quy tắc này lên trên các quy tắc khác của ứng dụng proxy:

```text
DOMAIN-SUFFIX,openbot.run,DIRECT
```

Nếu ứng dụng dùng fake-IP DNS, thêm `+.openbot.run` vào bộ lọc fake-IP (`fake-ip-filter` trong Clash hoặc Mihomo). Kết nối sau đó dùng địa chỉ thật của host BO&CO.

Quy tắc bao phủ đăng nhập, Signal và TURN relay. Nó không bao phủ đường trực tiếp đến máy chủ vì đường đó dùng địa chỉ, không phải tên. Khi đường trực tiếp lỗi, BO&CO dùng TURN relay.

## Reset BO&CO

Thoát BO&CO trước khi chuyển dữ liệu. Để reset trạng thái ứng dụng và hồ sơ trình duyệt dùng chung nhưng giữ workspace agent, chuyển thư mục này đến nơi an toàn:

```text
~/Library/Application Support/BO&CO
```

Để reset cả workspace agent, tệp chuyển có quản lý và tệp tải xuống, chuyển thêm thư mục này:

```text
~/BoCo
```

BO&CO tạo thư mục mới khi mở lần sau. Xem lại và sao lưu nội dung trước. Không xóa `~/.codex` hoặc `~/.claude` trừ khi bạn muốn tự quản lý đăng nhập và lịch sử CLI.

## Gỡ cài đặt

Thoát BO&CO. Trên macOS xóa `BO&CO.app` khỏi Applications; trên Windows dùng trình gỡ của trình cài; trên Linux xóa AppImage, `~/.local/share/applications/boco.desktop`, `~/.local/share/icons/hicolor/256x256/apps/boco.png` và `/etc/apparmor.d/boco` nếu đã cài profile. Nếu cũng muốn xóa dữ liệu BO&CO cục bộ, làm theo bước reset. Agent CLI và dữ liệu của chúng độc lập, không bị gỡ cùng BO&CO.

## Báo sự cố

Dùng [biểu mẫu báo lỗi](https://github.com/bofoohank/boco/issues/new?template=bug_report.yml) cho lỗi tái hiện được. Biểu mẫu hỏi nền tảng, phiên bản BO&CO (**Settings → Updates** trên desktop), hệ điều hành và phần cứng, nhà cung cấp và phiên bản CLI, các bước, kết quả mong đợi và thực tế. Khi hàng nhà cung cấp báo lỗi, chọn **Copy diagnostics** trong menu và dán kết quả vào biểu mẫu.

Với lỗi trên ứng dụng iPhone hoặc Android, dùng [biểu mẫu lỗi mobile](https://github.com/bofoohank/boco/issues/new?template=mobile_bug_report.yml). Biểu mẫu hỏi dòng phiên bản đầy đủ trong **Settings → About**. **Settings → Support → Save log file** tạo tệp nhật ký để đính kèm. Hãy đính kèm khi lỗi kết nối hoặc mạng; báo cáo loại này có thể bị đóng nếu thiếu nhật ký.

Không bao giờ công bố token, `~/.codex`, `~/.claude`, cuộc trò chuyện, tệp riêng tư, dữ liệu Electron hoặc chẩn đoán đầy đủ chưa xem lại.

Khi ứng dụng desktop tự đóng, xem thư mục `logs` trong dữ liệu người dùng (`%APPDATA%\BO&CO\logs` trên Windows, `~/Library/Application Support/BO&CO/logs` trên macOS, `~/.config/BO&CO/logs` trên Linux):

- `main/main.log` có dòng `Quitting: <reason>.` khi BO&CO tự thoát hoặc được đóng.
- `trace.ndjson` có dòng `exit` với cùng lý do và dòng `crash` cho từng renderer hoặc helper process bị dừng.

Khi BO&CO hoặc máy chủ liên tục đứng, `stall-profiles.ndjson` trong cùng thư mục có một dòng cho phút mà main process dừng từ hai giây, hai lần liên tiếp. Dòng nêu hàm BO&CO dùng thời gian (`top`) và nơi gọi (`stack`). Nó không chứa đường dẫn hoặc dữ liệu của bạn, nên có thể đính kèm báo cáo.

Khi máy chủ dùng hết bộ nhớ, `main-stall-stacks.ndjson` trong cùng thư mục có một dòng về stack của main process lúc bị dừng hoặc dùng nhiều bộ nhớ. Frame đầu của mỗi stack nêu hàm BO&CO chạy. Nó cũng không chứa đường dẫn hoặc dữ liệu của bạn.

Dump trong thư mục `Crashpad` cạnh `logs` nghĩa là tiến trình đã sập. Báo rằng dump tồn tại, nhưng không đính kèm công khai vì nó có thể chứa bí mật. Nếu không tệp nào có lý do và không có dump, một thứ ngoài BO&CO đã dừng nó.

---

# Troubleshooting BO&CO

## BO&CO says agent CLI setup is required

Open Terminal and verify the CLI:

```bash
codex --version
```

If the command is missing, install Codex using the official installer:

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
```

Then run `codex login`, sign in with ChatGPT, fully quit BO&CO, and open it again. To use OpenAI
API credits instead of a ChatGPT plan, select Add key under API key in Settings > Providers > ChatGPT,
or run `printenv OPENAI_API_KEY | codex login --with-api-key`.

You can use Claude instead. Verify and install Claude CLI:

```bash
claude --version
curl -fsSL https://claude.ai/install.sh | bash
claude auth login
```

If Codex is installed in a non-standard location, launch BO&CO with `OPENBOT_CODEX_PATH` set to the
absolute Codex executable path.

For a non-standard Claude location, set `OPENBOT_CLAUDE_PATH` to the absolute Claude executable path.

## The Linux AppImage exits immediately

On Ubuntu 23.10 or newer and on Debian 13, unprivileged user namespaces are restricted by AppArmor.
The Electron sandbox is built on one, so BO&CO exits during launch and writes a message about the
SUID sandbox or a user namespace to the terminal.

Install the AppArmor profile that ships with BO&CO, then reload AppArmor:

```bash
sudo install -m 0644 build/linux/boco.apparmor /etc/apparmor.d/boco
sudo systemctl reload apparmor
```

The same file is inside the AppImage at `resources/linux/boco.apparmor`. The profile attaches to
the usual places to keep an AppImage; if yours is somewhere else, edit the path in the profile before
you install it.

Do not start BO&CO with `--no-sandbox`. It is not a supported workaround. The sandbox is the
boundary between a web renderer and the rest of your computer, and BO&CO gives its agents full
local access on the other side of it.

## The Linux AppImage says that no fusermount binary was found

The AppImage mounts itself with FUSE. It does not need libfuse2, but it needs the `fusermount3`
program. Install the `fuse3` package (`sudo pacman -S fuse3` on Arch Linux and Omarchy,
`sudo apt install fuse3` on Ubuntu and Debian), then start the AppImage again. With no FUSE, such
as in a container, start it with `--appimage-extract-and-run`.

## Remote desktop is missing on Linux

Remote desktop on Linux needs the x64 AppImage and an X11 session. Sunshine captures the X11 screen
and sends mouse and keyboard input through the XTest extension. Under Wayland, or with no `DISPLAY`,
remote desktop reports that it needs an X11 session. Log in with an Xorg session, or start BO&CO
under `xvfb-run` on a server. The arm64 AppImage does not include the runtime.

## Voice prompts fail on an older Linux

The voice runtime of the x64 AppImage needs glibc 2.32 or later, such as Ubuntu 22.04 or Debian 12.
On Ubuntu 20.04 or Debian 11, the dictation model downloads, but the runtime does not load, and
voice prompts show an error. Use a newer distribution. The arm64 AppImage needs glibc 2.17 or later.

## BO&CO is slow or stops because of the GPU on Linux

On Linux, BO&CO uses the GPU until the GPU fails on your computer. If the GPU process crashes, or a
start stops in its first 30 seconds, BO&CO writes `gpu-crash.json` or `gpu-start.json` in
`~/.config/BO&CO`. While one of these files is there, BO&CO renders on the CPU. A start that
stops with no crash, for example a kill or a power loss, gets one more try with the GPU; a second
stop in a row turns it off. An update with a new Chromium version tries the GPU again. BO&CO
ignores these files when OpenBot 0.75.0 or earlier wrote them: those versions could write them by
mistake after a reboot or a GPU reset. A GPU process restart after a lost GPU context, for example
after suspend, does not count. A GPU process that stops while BO&CO quits or the computer shuts down
or restarts does not count either. A server (`OPENBOT_SERVER=1` or a hosted server) always renders on the
CPU, and its browser runs WebGL on the CPU (SwiftShader) for sites such as the Figma editor. Its GPU
process starts on SwiftShader at once and does not try a GPU first: a virtual display has none. If the
GPU process stops 10 times in a minute, not counting lost GPU contexts, a server quits, and its
service starts it again. A GPU
process crash on a server writes `gpu-crash.json` and turns off WebGL at the next start. Chromium
also renders on the CPU when it blocks the GPU driver, for example in a remote desktop.

When BO&CO renders on the CPU, dialogs and panels do not blur what is behind them, agent
avatars do not move, a theme change does not show its sweep, and the chat does not fade its top and
bottom edges. These effects used the most CPU time.
The agents' browser keeps WebGL on the CPU (SwiftShader), so sites such as CapCut and the Figma editor
still open.

On a Wayland session, a start that renders on the CPU opens BO&CO again on XWayland: on Wayland,
Chromium can leave the window empty, and KDE then shows only a 1x1 taskbar entry. The log then shows
"Software rendering is on, so OpenBot uses XWayland". Without XWayland (no `DISPLAY`), BO&CO stays
on Wayland. To stay on Wayland, start BO&CO with `--ozone-platform=wayland`. The Dynamic Island and the
agent dock above other apps can still move BO&CO to XWayland (see below).

- To try the GPU again, for example after a driver update, remove the file. The log names it.
- To always use the GPU, start BO&CO with `OPENBOT_DISABLE_GPU=0`. A server ignores this value.
- If BO&CO stops at each start, start it with `OPENBOT_DISABLE_GPU=1` to always render on the CPU.
  This value also turns off WebGL.

## BO&CO stops after a GPU driver reset on Windows

On Windows, a GPU driver reset (for example a LiveKernelEvent 141 in Reliability Monitor) stops the
BO&CO GPU process. BO&CO starts it again, and the agents and routines continue. The window can be
empty or flicker for a moment. Earlier versions closed all of BO&CO after a few of these stops
("GPU process isn't usable. Goodbye." in the log).

When the GPU process stops 6 times in 30 minutes, or 10 times in 60 seconds, BO&CO shows "BO&CO
restarts when the agents are idle". When no work runs, it restarts and renders on the CPU until the
next start. BO&CO saves no file for this: the next start uses the GPU again. Click "Restart now" to
restart at once, or "Cancel restart" to stay on the GPU. If the GPU process still stops 10 times in 60
seconds after that, BO&CO restarts on the CPU at once. If it also stops 10 times in 60 seconds on the
CPU, BO&CO quits. A GPU process that stops while BO&CO quits or Windows shuts down
does not count.

## Black spots on the Dynamic Island or the agent dock on Windows

On some Windows computers, the GPU draws the transparent windows of the Dynamic Island and the agent dock
"Above other apps" with black or old pixels while they grow or shrink (electron/electron#40515). To
render on the CPU, turn off "Use the graphics card" in Settings > App behavior and click "Restart
BO&CO". BO&CO restarts when the agents are idle. Animations are less smooth on the CPU, and the
browser of the agents runs WebGL on the CPU. The choice is saved in
`openbot-app-behavior-preference-v1.json` in the user data folder. A server ignores it.

## BO&CO does not start on Linux when the monitor is off

On Wayland, Chromium waits until a monitor is on before it opens a window. When BO&CO starts and
the Wayland session has no monitor, for example after an automatic update, BO&CO starts again on
XWayland. The log then shows "The Wayland session had no monitor". The window shows through XWayland
when a monitor comes on, and the next start uses Wayland again.

- If the session has no XWayland (no `DISPLAY`), BO&CO starts when a monitor is on.
- To always use XWayland, start BO&CO with `--ozone-platform=x11`.

## The Dynamic Island or the agent dock on Wayland

On Wayland, the Dynamic Island and the agent dock "Above other apps" show only through XWayland. Settings then
shows "Restart needed" with a Restart button. After Restart, BO&CO starts on XWayland at each start while the
island is on or the dock is "Above other apps". This is also true when the launcher starts BO&CO with
`--ozone-platform=wayland`, but only after you click Restart. To stay on Wayland, turn off the island and set the
dock to "In the OpenBot window". Without XWayland (no `DISPLAY`), BO&CO stays on Wayland and Settings has no
Restart button.

On Hyprland, BO&CO pins the island and the dock, so they show on each workspace, and turns off blur and shadow
for them. When Hyprland refuses this, the log shows "Hyprland refused", and a window rule can do the same.

## Computer Use is unavailable

Computer Use needs the `cua-driver` binary. An installed release carries it, so the panel reporting
a missing driver means a development build, or a file that was removed. On macOS it also needs the
Screen Recording and Accessibility permissions; Windows and Linux ask for no permission, so there a
driver that answers is ready. BO&CO starts the driver itself; it does not bypass the macOS prompts.

If an installed release reports that the driver is missing, reinstall a complete BO&CO package,
then start BO&CO again. Keep your BO&CO data folder. A separate driver installation cannot
repair an installed release, because the application uses only its bundled driver.

In a development checkout, run `bun run prepare:cua-driver`, then press **Try again** in the panel.
This command writes the same pinned build the release ships.
`bun run cua-driver:doctor` reports which binary BO&CO would use, and `OPENBOT_CUA_DRIVER_PATH`
selects a different one. The installed application ignores that variable: it runs only the driver it
was released with.

On Linux the driver reads the desktop through AT-SPI, so it needs the session bus of the desktop it
is to drive. A daemon started from a container, from `runuser`, or as root against another user's
session finds an empty accessibility tree, and `get_window_state` reports `degraded`. X11 is the
driver's fully supported Linux session. On Wayland BO&CO starts the driver with
`CUA_DRIVER_RS_ENABLE_WAYLAND=1`; set that variable yourself to `0` if your compositor works better
through XWayland. Window rectangles under GNOME also need the driver's own `winrects@cua` shell
extension, which its installer refreshes but does not enable for you.

If the panel reports that permissions are needed, open **System Settings → Privacy & Security** and
grant both **Screen & System Audio Recording** and **Accessibility**, then press **Check again**. A
development build asks for the grants as **Electron**, not as BO&CO, because the development binary
is the responsible process. For the same reason a development grant does not carry over to an
installed release, and each build must be granted once.

## Computer Use is slow

A Computer Use step has two parts: the driver does the action, and then the model reads the result
and chooses the next action. While the driver works, the activity line in the chat shows **Using an
app on this computer…**. While the model works, it shows **Deciding the next step in the app…**.
When the agent writes its own progress note, the line shows that note instead. When the line stays
the same for 5 seconds, the time since it changed shows next to the text.

A driver call usually takes a few seconds or less. To see the time of each call, start BO&CO from
a terminal. Each driver call that takes 5 seconds or more shows in its output as `Computer Use
driver answered`, with the tool name and the milliseconds. A call that gets no answer before the
agent closes the connection shows as `Computer Use driver did not answer`. Set
`OPENBOT_LOG_LEVEL=debug` to show every call. The log does not contain what the agent typed.

Most of the time in a slow step is the model. Its time depends on the model and on the reasoning
effort in the agent settings: a high effort can use tens of seconds before each action. For
mechanical GUI tasks, select a lower effort or a faster model. Name the application and the action
in your request, for example "In Safari, open https://example.com", so the agent does not look for
the target first.

A step also gets slower as the conversation gets longer. The model reads the full conversation
before each action, and each window read stays in it. When the conversation fills the model's
context, the provider compacts it: it writes a summary, which can take minutes, and the chat
shows no action in that time. A new conversation for a new GUI task does not have this cost, and the
agent keeps its workspace. With OpenCode, BO&CO adds a JSON copy of each driver result
to the result text, because OpenCode shows the model only the text. The copy leaves out the element
list, because the tree in the text already names each element by its index.

## A chat is missing after an update

Do not follow the reset steps below. Your messages are stored in one SQLite file, nothing copies it
before an upgrade, and moving that folder puts the only copy out of reach.

Quit BO&CO and start it again first. On launch BO&CO gives a chat back to the agent it belongs to
when an agent and its chat lose track of each other, so a restart recovers most cases on its own.

If the chat is still missing, quit BO&CO and read the file directly. This reports chats that no
agent currently claims, and the number of messages waiting in each:

```sh
sqlite3 "$HOME/Library/Application Support/BO&CO/openbot.db" \
  "SELECT t.thread_id, t.agent_id, (SELECT count(*) FROM projection_thread_messages m
     WHERE m.thread_id = t.thread_id) AS messages
   FROM projection_threads t
   LEFT JOIN projection_agents a ON a.agent_id = t.agent_id
   WHERE a.agent_id IS NULL;"
```

Any row means the messages are still on disk and are recoverable. Report the output with the details
below, and keep the folder where it is until then.

## Facebook shows "App inactive" when you connect Meta Ads

Facebook cannot give your account access through that sign-in app. A new password or a
reinstallation of BO&CO will not change the app status. Check the
[Meta Ads issue](https://github.com/openbot-hub/openbot/issues/13492) for updates.

If your organization has its own approved Meta app, ask its administrator to check the
[sign-in app and callback address](architecture/integrations.md#add-an-application).
Do not post a sign-in link, code or access token in the issue.

## Use a site where you already signed in to Chrome

1. In the BO&CO Chrome extension, open **Settings** and turn on **Share browser tabs**.
   Agents can see open tab titles and addresses without query parameters.
2. Ask the agent to use the open tab. Check the site and the agent before you select **Allow once**.
   Select **Deny** if you do not recognize the request.
3. To stop sharing, turn off **Share browser tabs**. To remove an earlier site approval, open
   **Shared tabs** and remove the site.

## BO&CO shows setup again or your agents are missing

1. Check that you opened the same computer account and the same BO&CO server as before.
   If you used a joined server, select that server in the server list.
2. If the agents are still missing, quit BO&CO. Keep the application data and workspace folders
   intact. Do not reset the app or replace `openbot.db`. The workspace folders alone cannot restore
   the agents, chats and routines.
3. In `logs/main/main.log`, find `Loaded the local profile.` for the affected start. Compare it
   with the previous start if available. `databaseAtStartup` tells you if the database file was
   present, empty or missing before BO&CO opened it. `unknown` means the check failed.
   `setupCompleted` refers only to the setup preferences. A value of `false` does not mean that
   the database is empty.
4. Report the app version, the time of the restart and the values from that log entry. Older versions
   can have no entry. Keep your database, private paths, full logs and chat text out of the report.

## BO&CO will not start and names a stored agent profile

The message reads `Stored agent profile <id> has an unreadable "<field>" value`. Your data is intact:
BO&CO stops before it writes anything, which is what keeps the profile as it is.

Do not follow the reset steps below, and do not move the folder. Install the current version first:
BO&CO now repairs a stored profile field it cannot read and keeps the agent, its chat and its
workspace, while a release from before that repair refuses to start over the same profile.

If the current version still stops, quit BO&CO and read the profile it names. On macOS:

```sh
sqlite3 "$HOME/Library/Application Support/BO&CO/openbot.db" \
  "SELECT agent_json FROM projection_agents WHERE agent_id = '<id>';"
```

On Windows, the same file is at `%APPDATA%\BO&CO\openbot.db`.

Report the field the message names, together with the details below. The output holds your own file
paths, so review it before you publish it.

## BO&CO did not open, several times in a row

When one version stops before it opens several times in a row, the next start shows a recovery
window. Your local data was not reset or overwritten. The window lets you try again, export the
diagnostics, open the data folder, or download a version.

The window offers the previous version only when that version can open your data. Each version
keeps a list of the database changes that it knows, and a version cannot open data that a newer
version changed. BO&CO reads the newest change in your data, without a write, and compares it with
the last version that opened. When that version cannot open the data, or when BO&CO is not sure,
the window offers the latest version instead. An older version would only stop again with the
message below.

When SQLite reports that the database file is damaged, BO&CO says "The BO&CO data on this
computer is damaged" and offers no version: another version cannot open a damaged file. BO&CO does
not move, repair or delete the file. Do not delete the data folder. Quit BO&CO, make a copy of the
whole folder, then export the diagnostics and send the file with your report.

## Security software stops BO&CO on Windows

When security software stops the BO&CO window as it starts, BO&CO says "Security software on
this computer probably stopped the BO&CO window." Older versions show
`ERR_FAILED (-2) loading 'openbot-app://app/index.html'`. A new version can be blocked although an
earlier version worked, because the security software does not know the new `OpenBot.exe` yet. The
same can occur after an update of the security software. Your local data was not reset or
overwritten.

1. To find the BO&CO folder, right-click the BO&CO shortcut and click **Open file location**.
2. In your security software, add `OpenBot.exe` from that folder as a trusted application. In
   Kaspersky, open **Exclusions and actions on object detection** in the security settings, then
   **Specify trusted applications**. Add `OpenBot.exe`, and select **Do not monitor application
   activity** and **Do not monitor child application activity** (apply recursively).
3. Start BO&CO again.

Do not start BO&CO with `--no-sandbox`. It is not a supported workaround.

## BO&CO says a newer version saved your data

An older BO&CO started after a newer one opened your data, for example from an old shortcut or a
second installation. An older BO&CO cannot read data that a newer one updated, so it stops before
it writes anything. Your data is intact.

Do not follow the reset steps below, and do not move the folder. When in-app updates and automatic
downloads are on, BO&CO installs the latest version and opens again. Otherwise, or when the
update fails, install the latest version from [openbot.run/download](https://openbot.run/download).

When the latest version is the one that did not open several times in a row, BO&CO does not install
it again. It says that the latest BO&CO did not open, and it keeps your data as it is. Install a
version newer than the one it names when one is available on the
[releases page](https://github.com/openbot-hub/openbot/releases), and report the problem with the
details below.

Then remove the older copy. On Windows, look for a second BO&CO in Settings → Apps, and pin the
new BO&CO again if a taskbar or desktop shortcut opens the old one. Older versions show the
message `OpenBot database version <n> is newer than this application supports (<m>).` The same
steps apply.

## Routines do not run while the computer sleeps

A routine runs only while the computer is awake and BO&CO is open.

- After a sleep, each overdue routine runs one time, when the network is back. BO&CO does not run
  each occurrence that it missed.
- After BO&CO was closed, the routine setting "If OpenBot was closed at the scheduled time"
  decides: skip the run, or run it one time when BO&CO opens.

On macOS and Windows, turn on Settings → App behavior → **Keep this computer awake**. While the computer
is connected to power, it then does not sleep when idle. The display can still turn off. A closed
laptop lid, or a sleep that you select, still sleeps the computer, unless macOS uses an external
display (closed-display mode). On battery power, the computer sleeps as usual, unless you also turn
on **Also on battery**.

`pmset -g assertions` can show an BO&CO entry named `WebRTC has active PeerConnections`. It
exists only while another device is connected to this computer, so the computer can sleep after that
device disconnects. With the setting on, the entry is named `Electron`.

To see when a Mac slept, run `pmset -g log | grep -E " Sleep | Wake "`. `logs/main/main.log` (see
[Report a problem](#report-a-problem)) has a `Keeping this computer awake.` line when BO&CO
starts to keep it awake. For routines that run when no computer of yours is on, use a
[hosted server](hosted-servers.md) or a [self-hosted server](self-hosted-server.md).

## A company firewall or proxy blocks BO&CO

Sign-in shows "A firewall or proxy on this network blocked OpenBot from reaching `<host>`" when a
network filter, such as Fortinet, answers in place of the BO&CO service. This occurs when the
filter shows a block page, or when it inspects TLS with a root certificate that the computer does
not trust.

BO&CO trusts the root certificates in the operating system store, as a browser does. If the
company installs its inspection certificate on the computer, BO&CO accepts it. Agent CLIs that
BO&CO starts, such as Codex and Claude, check certificates by their own rules. Do not turn off
certificate checks to work around a block.

Ask the network administrator to allow these hosts over HTTPS (TCP 443) and WebSocket:

| Host | Use |
| --- | --- |
| `api.openbot.run` | Accounts, sign-in, teams, and hosted servers |
| `signal.openbot.run` | Connection setup for teams and remote servers |
| `openbot.run` | Public site and images in invitation emails |
| `*.openbot.run` | Hosted servers and sites, and `analytics.openbot.run` |
| `github.com`, `*.githubusercontent.com` | App updates |

Teams and remote servers also send WebRTC traffic to the other device or to the TURN relay that
Signal names, on the UDP and TCP ports that it names. A filter that blocks WebRTC makes these
connections slow or stops them. Conversations stay on the computer; the [privacy policy](../PRIVACY.md) lists what each
host receives.

If the filter puts `openbot.run` in a blocked category, the administrator can ask the vendor to
review it. For Fortinet, use the FortiGuard web filter lookup.

## A server connects slowly through a VPN or proxy app

A proxy app, such as Clash, Mihomo, Shadowrocket, or Surge, can send BO&CO traffic through a
remote proxy. Many proxies do not carry UDP. Then the connection to a joined server uses a slower
path, it fails more frequently, and it must reconnect more often when you open the app again.

Send BO&CO traffic directly, not through the proxy. Add this rule above the other rules of the
proxy app:

```text
DOMAIN-SUFFIX,openbot.run,DIRECT
```

If the app uses fake-IP DNS, also add `+.openbot.run` to the fake-IP filter (`fake-ip-filter` in a
Clash or Mihomo configuration). Then the connection uses the real addresses of the BO&CO hosts.

This rule covers sign-in, Signal, and the TURN relays. It does not cover a direct path to the
server, because that path uses an address, not a name. When the direct path fails, BO&CO uses a
TURN relay.

## Reset BO&CO

Quit BO&CO before moving data. To reset application state and the shared browser profile while
keeping agent workspaces, move this folder somewhere safe:

```text
~/Library/Application Support/BO&CO
```

To also reset agent workspaces, managed transfers, and downloads, move this folder as well:

```text
~/BoCo
```

BO&CO creates fresh folders on the next launch. Review and back up their contents first. Do not
remove `~/.codex` or `~/.claude` unless you intentionally want to manage CLI login and history.

## Uninstall

Quit BO&CO. On macOS remove `BO&CO.app` from Applications; on Windows use the installer's
uninstaller; on Linux delete the AppImage, `~/.local/share/applications/boco.desktop`,
`~/.local/share/icons/hicolor/256x256/apps/boco.png`, and
`/etc/apparmor.d/boco` if you installed the profile. If
you also want to remove local BO&CO data, follow the reset steps above. Agent CLIs and their data
are independent and are not removed with BO&CO.

## Report a problem

Use the [bug report form](https://github.com/bofoohank/boco/issues/new?template=bug_report.yml)
for reproducible bugs. It asks for the platform, the BO&CO version (Settings → Updates on the
desktop), the operating system and hardware, the provider and its CLI version, the steps, and the
expected and actual results. When a provider row shows an error, select **Copy diagnostics** in its
menu and paste the result into the form.

For a problem in the iPhone or Android app, use the
[mobile app bug report form](https://github.com/bofoohank/boco/issues/new?template=mobile_bug_report.yml).
It asks for the full app version line from Settings → About. Settings → Support → **Save log file**
makes a log that you can attach. Attach it for a connection or network problem: we will most
probably close such a report without it.

Never publish tokens, `~/.codex`,
`~/.claude`, conversations, private files, Electron user data, or full unreviewed diagnostics.

When the desktop app closes by itself, look in the `logs` folder of its user data
(`%APPDATA%\BO&CO\logs` on Windows, `~/Library/Application Support/BO&CO/logs` on macOS,
`~/.config/BO&CO/logs` on Linux):

- `main/main.log` has a `Quitting: <reason>.` line when BO&CO quit by itself or was closed.
- `trace.ndjson` has an `exit` line with the same reason, and a `crash` line for each renderer or
  helper process that stopped.

When BO&CO or a server freezes again and again, `stall-profiles.ndjson` in the same folder has a line
for a minute in which the main process stopped for 2 seconds or more, twice in a row. The line names
the BO&CO functions that used the time (`top`) and their callers (`stack`). It holds no paths and
none of your data, so you can attach it to a report.

When a server uses all its memory, `main-stall-stacks.ndjson` in the same folder has a line with the
stacks of the main process while it stopped or while its memory was high. The first frame of each
stack names the BO&CO function that ran. It also holds no paths and none of your data.

A dump in the `Crashpad` folder next to `logs` means a process crashed. Tell us that a dump exists,
but do not attach it publicly: it can hold secrets. When neither file has a reason and there is no
dump, something outside BO&CO stopped it.
