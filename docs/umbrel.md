# Umbrel

> BO&CO chưa phát hành ứng dụng Umbrel riêng. Cửa hàng và ứng dụng bên dưới thuộc OpenBot; dùng tạm để kết nối trong giai đoạn chuẩn bị mã nguồn.

Ứng dụng Umbrel chạy [OpenBot image](docker.md) trên máy chủ gia đình [Umbrel](https://umbrel.com). Đây là [máy chủ tự lưu trữ](self-hosted-server.md) của tài khoản bạn. Bạn dùng nó từ ứng dụng máy tính, iPhone hoặc `openbot.run/app` như mọi máy chủ khác.

## Cài đặt

Ứng dụng có trong community app store của OpenBot: [openbot-hub/openbot-umbrel-store](https://github.com/openbot-hub/openbot-umbrel-store). Nó chưa có trong Umbrel App Store chính thức.

1. Trên Umbrel, mở **App Store**.
2. Mở menu **⋯** ở góc trên bên phải và chọn **Community App Stores**.
3. Dán `https://github.com/openbot-hub/openbot-umbrel-store` và chọn **Add**.
4. Mở cửa hàng **OpenBot** và cài **OpenBot**.

Umbrel giữ dữ liệu ứng dụng trong thư mục mang app id của nó, ở đây là `openbot-server`. Ứng dụng OpenBot từ cửa hàng khác có id khác và không nhận dữ liệu đó.

## Đăng nhập

1. Mở ứng dụng từ màn hình chính Umbrel.
2. Trang thiết lập hiển thị màn hình đăng nhập. Nhập email và chọn **Send sign-in code**.
3. Nhập mã OpenBot gửi qua email. Trang sẽ đăng nhập khi bạn nhập đủ mã.
4. Trang cho biết khi máy chủ trực tuyến. Sau đó mở OpenBot trên máy tính, điện thoại hoặc tại `openbot.run/app`, đăng nhập bằng cùng email và chọn máy chủ.
5. Kết nối nhà cung cấp từ ứng dụng, như trên [máy chủ được lưu trữ](hosted-servers.md#providers).

Máy chủ có tên mặc định là `OpenBot`. Để đổi tên, mở Server Settings trong ứng dụng.

Trang thiết lập chỉ hiển thị trạng thái và đăng nhập máy chủ. Để đăng xuất hoặc dùng tài khoản khác, mở terminal của ứng dụng trong Umbrel (**Settings › Advanced settings › Terminal**) và chạy `openbot logout`. Các lệnh khác trong [Commands](docker.md#commands), như `openbot mobile-connect` và `openbot login --claim`, cũng có ở đó.

## Trang thiết lập

`OPENBOT_SETUP_PAGE_PORT` khởi động trang trong container. Trang là một phần của OpenBot: `src/main/server-setup-page.ts` phục vụ entry `server-setup` của renderer build (`out/renderer/server-setup.html` và `assets/`). Entry ở `src/renderer/src/features/server-setup/` hiển thị màn hình `AccountLogin` dùng chung của ứng dụng. Trang chỉ chạy trong OpenBot image, nơi `/opt/OpenBot/hosted/mode` là `container`. Máy chủ tự lưu trữ chạy bằng systemd sẽ ghi cảnh báo và không khởi động trang.

Umbrel yêu cầu mật khẩu Umbrel trước khi gửi yêu cầu đến trang. Trên umbrelOS cũ, dịch vụ `app_proxy` của Compose làm việc này. umbrelOS 2.0 bỏ dịch vụ đó và dùng app gateway riêng. Trang lắng nghe trên mọi địa chỉ của container, nên ứng dụng khác trên mạng Docker của Umbrel có thể truy cập mà không cần mật khẩu. Vì vậy trang:

- chỉ có bốn yêu cầu: trạng thái, gửi mã, đăng nhập bằng mã và thử lại sau lỗi tài khoản. Trang không có đăng xuất, claim máy chủ, đổi tên hoặc mã Mobile Connect.
- từ chối đăng nhập và gửi mã khi máy chủ đã có phiên, kể cả phiên mà dịch vụ tài khoản chưa xác nhận. Ứng dụng khác không thể chuyển máy chủ sang tài khoản của họ hoặc xóa phiên.
- chỉ nhận mã cho lần đăng nhập hiện tại. Ứng dụng khác không thể hoàn tất lần đăng nhập cũ sau khi bạn yêu cầu mã mới.
- chỉ nhận yêu cầu có header `x-openbot-setup` của trang, ở dạng form và từ cùng origin khi trình duyệt cung cấp origin. Trang web khác không thể gửi yêu cầu qua trình duyệt của bạn.
- không hiển thị bí mật. Trang chỉ hiển thị email tài khoản và tên máy chủ.
- chỉ phục vụ trang và các tệp build trong `assets/`, với chính sách bảo mật nội dung của cửa sổ ứng dụng và không có nguồn bên ngoài.

Trước khi máy chủ đăng nhập, ứng dụng khác trên mạng đó có thể đăng nhập nó vào tài khoản của họ trước. Hãy đăng nhập ngay sau khi cài. Sau đó trang hiển thị email của tài khoản sở hữu máy chủ.

Trang dùng ngôn ngữ và bảng màu của trình duyệt.

## Cập nhật

Umbrel cài bản mới khi app store có bản đó. Bản ứng dụng mới ghim image mới bằng digest. OpenBot không tự cập nhật trong container và **Server settings › Updates** không có tùy chọn cập nhật. Không quay lại phiên bản cũ; xem [Upgrades](docker.md#upgrades).

## Tạo ứng dụng cho bản phát hành

```sh
bun scripts/umbrel-app.ts --version <x.y.z> [--id <app id>]
bun scripts/umbrel-app.ts --version <x.y.z> --official [--submission <pull request URL>]
```

Script ghi vào `.openbot-build/umbrel/<app id>`: manifest và tệp Compose có app id, phiên bản và digest của image index trên GHCR, thư mục `data` trống, hook `pre-start` và `seccomp.json`. Sao chép thư mục này vào app store với tên thư mục bằng app id. App id mặc định là `openbot`. Trong community app store, app id phải bắt đầu bằng id của cửa hàng. Bản phát hành phải có trang thiết lập; bản 0.71.0 và cũ hơn không có.

Community app store tạo ứng dụng `openbot-server` bằng script này. Workflow `update.yml` tìm bản phát hành mới mỗi sáu giờ, chạy script của bản đó với `--id openbot-server` và commit thư mục. Nó bỏ qua bản phát hành có template không chứa app id và không trở về bản cũ. Umbrel đề nghị cập nhật khi cửa hàng có bản mới. Để tạo ứng dụng ngay, chạy workflow trong tab Actions của cửa hàng.

| Tệp | Công dụng |
| --- | --- |
| `umbrel-app.yml` | Manifest. Umbrel mở ứng dụng trên cổng 4180. Biểu tượng là `openbot.run/icon-512x512.png`, trừ khi dùng `--official`. |
| `docker-compose.yml` | Container, với cùng tùy chọn như `docker/compose.yaml`. Umbrel gửi yêu cầu của ứng dụng đến trang thiết lập trên cổng 8080. |
| `data/.gitkeep` | Giữ thư mục nguồn của bind mount `/data` trong app store. Linter của Umbrel cần tệp này. |
| `hooks/pre-start` | Tạo thư mục dữ liệu và giao nó cho UID 1000, người dùng của image. |
| `seccomp.json` | Bản sao `docker/seccomp.json`. Container dừng nếu thiếu; xem [Security](docker.md#security). |

### Umbrel

> BO&CO has not published an Umbrel app. The store and app below belong to OpenBot and are a temporary option while BO&CO source is being prepared. App Store chính thức

`--official` tạo ứng dụng cho [getumbrel/umbrel-apps](https://github.com/getumbrel/umbrel-apps): id `openbot` và không có dòng `icon`, vì Umbrel giữ biểu tượng và ảnh giới thiệu của cửa hàng này trong kho khác. Umbrel thêm ảnh giới thiệu. `--submission` ghi URL của pull request gửi đến cửa hàng vào manifest. Linter của Umbrel chấp nhận gói khi có URL đó:

```sh
npm run lint:apps -- openbot --check-images
```

Ghi các lý do sau trong pull request theo yêu cầu của Umbrel:

- `security_opt`: Electron sandbox trong image tạo user namespace. Seccomp profile mặc định của Docker từ chối các lệnh gọi đó và container dừng. `seccomp.json` là profile mặc định có thêm một quy tắc: `clone` và `unshare` không giới hạn flag (xem [Security](docker.md#security)). `no-new-privileges` cũng được bật.
- `restart: unless-stopped`: OpenBot thoát với mã 0 khi chủ sở hữu khởi động lại máy chủ từ Server Settings. Với `on-failure`, ứng dụng sẽ tiếp tục dừng.

`bun run test:server-setup-page` chạy trang thiết lập với dịch vụ tài khoản giả trong Chrome và ghi `.openbot-build/server-setup-page-e2e/report.json`.

## Kiểm tra trên umbrelOS

Ứng dụng đã được kiểm tra trên umbrelOS 2.0.2 trong container (`ghcr.io/getumbrel/umbrelos`, arm64, Docker Desktop trên macOS), với trang thiết lập của nhánh này trên image 0.71.0:

- umbreld cài `openbot-server` từ community app store. Nó nhận `seccomp.json`; hook `pre-start` giao thư mục dữ liệu cho UID 1000 với mode 0700. Electron sandbox khởi động.
- Khi chưa đăng nhập Umbrel, cổng ứng dụng chuyển trình duyệt đến trang đăng nhập Umbrel. Sau đó trang thiết lập hiển thị màn hình đăng nhập OpenBot.
- Sau khi khởi động lại ứng dụng trong umbreld, dữ liệu và `openbot.db` vẫn còn.
- `openbot logout` chạy trong container của ứng dụng.
- Linter của Umbrel (`lint:apps`) không báo lỗi trên ứng dụng `--official` có submission URL.

## Chưa xác nhận

- Chưa cài ứng dụng trên Umbrel Home, Raspberry Pi hoặc máy x86_64. Chưa biết Umbrel review có chấp nhận `security_opt: seccomp=${APP_DATA_DIR}/seccomp.json` hay không. Không ứng dụng nào trong Umbrel store chính thức đặt seccomp profile.
- Chưa kiểm tra AppArmor. Kernel thử nghiệm không có AppArmor. Trên umbrelOS 2.0.1 (Docker 28.5.0) có AppArmor, người dùng báo container dừng khi khởi động với `Permission denied` từ kiểm tra user namespace (#14843, #21460, #28732). Chưa xác nhận nguyên nhân trên mọi thiết bị. [User namespace check](docker.md#user-namespace-check) có các lệnh tìm nguyên nhân.
- Chưa mở trang Terminal của Umbrel. `openbot logout` được chạy bằng `docker exec` trong container.
- Cửa hàng được thêm bằng API của umbreld, không phải từ trang App Store. Cửa hàng chưa có ứng dụng trước bản phát hành đầu tiên có trang thiết lập nên bài kiểm tra đã sao chép ứng dụng vào bản clone của cửa hàng.
- Chưa kiểm tra bản sao lưu dữ liệu ứng dụng của Umbrel. Bản sao lưu phải có toàn bộ `/data`; xem [Data](docker.md#data).

---

# Umbrel

The Umbrel app runs the [OpenBot image](docker.md) on an [Umbrel](https://umbrel.com) home server. It
is a [self-hosted server](self-hosted-server.md) of your account. You use it from the desktop app, the
iPhone app or `openbot.run/app`, as any other server.

## Install

The app is in the OpenBot community app store,
[openbot-hub/openbot-umbrel-store](https://github.com/openbot-hub/openbot-umbrel-store). It is not in
the official Umbrel App Store yet.

1. On your Umbrel, open the **App Store**.
2. Open the **⋯** menu at the top right and select **Community App Stores**.
3. Paste `https://github.com/openbot-hub/openbot-umbrel-store` and select **Add**.
4. Open the **OpenBot** store and install **OpenBot**.

Umbrel keeps the data of an app in a folder with the name of its app id, here `openbot-server`. An
OpenBot app from another store has another id and does not get that data.

## Sign in

1. Open the app from the Umbrel home screen.
2. The setup page shows the sign-in screen of the app. Enter your email and select
   **Send sign-in code**.
3. Enter the code that OpenBot sends to the email. The page signs in when the code is complete.
4. The page shows when the server is online. Then open OpenBot on your computer, on your phone or at
   `openbot.run/app`, sign in with the same email and select the server.
5. Connect a provider from the app, as on a [hosted server](hosted-servers.md#providers).

The server gets the name `OpenBot`. To change it, open Server Settings in the app.

The setup page can only show the status and sign the server in. To sign out, or to use another
account, open a terminal of the app in Umbrel (Settings › Advanced settings › Terminal) and run
`openbot logout`. The other commands of [Commands](docker.md#commands), such as
`openbot mobile-connect` and `openbot login --claim`, are also there.

## The setup page

`OPENBOT_SETUP_PAGE_PORT` starts the page in the container. The page is part of OpenBot:
`src/main/server-setup-page.ts` serves the `server-setup` entry of the renderer build
(`out/renderer/server-setup.html` and its `assets/`). The entry,
`src/renderer/src/features/server-setup/`, shows the shared `AccountLogin` screen of the app. It starts only in the OpenBot image, where `/opt/OpenBot/hosted/mode`
is `container`. A self-hosted server that systemd runs writes a warning and does not start it.

Umbrel asks for the Umbrel password before it sends a request to the page. The `app_proxy` service
of the Compose file does this on older umbrelOS. umbrelOS 2.0 removes that service and its own app
gateway does it. The page
listens on all addresses of the container, so other apps on the Docker network of Umbrel can reach it
without that password. For this reason the page:

- has only four requests: the status, send a code, sign in with the code, and retry after an account
  error. It has no sign-out, server claim, rename or Mobile Connect code.
- refuses a sign-in and a code when the server has a session, also a session that the account service
  has not confirmed yet. Another app cannot move the server to its own account or remove its session.
- accepts a code only for the current sign-in. Another app cannot complete an older sign-in of its own
  after you ask for a code.
- accepts a request only with its own `x-openbot-setup` header, as a form, and from its own origin
  when the browser tells the origin. A page of another site cannot send one from your browser.
- shows no secret. It shows the email of the account and the server name.
- serves only its page and the files of the build in `assets/`, with the content security policy of
  the app window and no outside source.

Until the server is signed in, another app on that network can sign it in to its own account first.
Sign in right after you install the app. The page then shows the email of the account that owns the
server.

The page uses the language and the color scheme of the browser.

## Updates

Umbrel installs a new version of the app when the app store has one. A new version of the app pins a
new image by its digest. OpenBot does not update itself in the container, and Server settings ›
Updates offers no update. Do not go back to an older version: see [Upgrades](docker.md#upgrades).

## Make the app for a release

```sh
bun scripts/umbrel-app.ts --version <x.y.z> [--id <app id>]
bun scripts/umbrel-app.ts --version <x.y.z> --official [--submission <pull request URL>]
```

The script writes `.openbot-build/umbrel/<app id>`: the manifest and the Compose file with the app id,
the version and the digest of the image index on GHCR, the empty `data` folder, the `pre-start` hook
and `seccomp.json`. Copy the folder to an app store, with the app id as its name. The app id is `openbot` by default. In a community
app store, the app id must start with the id of the store. The release must contain the setup page:
0.71.0 and older releases do not.

The community app store makes its app, `openbot-server`, with this script. Its workflow
`update.yml` looks for a new release each six hours, runs the script of that release with
`--id openbot-server` and commits the folder. It skips a release whose templates have no app id, and it
never goes to an older release. Umbrel offers the update when the store has it. To make the app now,
run the workflow from the Actions tab of the store.

| File | Use |
| --- | --- |
| `umbrel-app.yml` | The manifest. Umbrel opens the app on port 4180. The icon is `openbot.run/icon-512x512.png`, except with `--official`. |
| `docker-compose.yml` | The container, with the same options as `docker/compose.yaml`. Umbrel sends the requests of the app to the setup page on port 8080. |
| `data/.gitkeep` | Keeps the source folder of the `/data` bind mount in the app store. Umbrel's linter needs it. |
| `hooks/pre-start` | Makes the data folder and gives it to UID 1000, the user of the image. |
| `seccomp.json` | A copy of `docker/seccomp.json`. The container stops without it, see [Security](docker.md#security). |

### The official Umbrel App Store

`--official` writes the app for [getumbrel/umbrel-apps](https://github.com/getumbrel/umbrel-apps):
the id `openbot` and no `icon` line, because Umbrel keeps the icons and the gallery of that store in
another repository. Umbrel adds the gallery images. `--submission` writes the URL of the pull request
to that store in the manifest. Umbrel's linter accepts the package when it has that URL:

```sh
npm run lint:apps -- openbot --check-images
```

Write these reasons in the pull request, because Umbrel asks for them:

- `security_opt`: the Electron sandbox in the image makes user namespaces. The default seccomp profile
  of Docker refuses the calls for it, and the container stops. `seccomp.json` is the default profile
  with one more rule: `clone` and `unshare` without limits on their flags (see
  [Security](docker.md#security)). `no-new-privileges` is also set.
- `restart: unless-stopped`: OpenBot exits with code 0 when an owner restarts the server from Server
  Settings. With `on-failure`, the app then stays stopped.

`bun run test:server-setup-page` runs the setup page with a fake account service in Chrome and
writes `.openbot-build/server-setup-page-e2e/report.json`.

## Tests on umbrelOS

The app was tested on umbrelOS 2.0.2 in a container (`ghcr.io/getumbrel/umbrelos`, arm64, Docker
Desktop on macOS), with the setup page of this branch on the 0.71.0 image:

- umbreld installed `openbot-server` from the community app store. It accepted `seccomp.json`, and the
  `pre-start` hook gave the data folder to UID 1000 with mode 0700. The Electron sandbox started.
- Without an Umbrel sign-in, the app port sends the browser to the Umbrel sign-in. After it, the setup
  page shows the sign-in screen of OpenBot.
- After a restart of the app in umbreld, the data and `openbot.db` stay.
- `openbot logout` runs in the app container.
- Umbrel's linter (`lint:apps`) shows no errors on the `--official` app with a submission URL.

## Not confirmed

- The app was not installed on an Umbrel Home, a Raspberry Pi or an x86_64 computer. It is not known if
  Umbrel's review accepts `security_opt: seccomp=${APP_DATA_DIR}/seccomp.json`. No app in the official
  Umbrel store sets a seccomp profile.
- AppArmor was not checked. The kernel of the test has no AppArmor. On umbrelOS 2.0.1 (Docker 28.5.0)
  with AppArmor, users report that the container stops at its start with `Permission denied` from
  the user namespace check (#14843, #21460, #28732). The cause is not confirmed on all of these
  devices. [User namespace check](docker.md#user-namespace-check) shows the commands that find it.
- The Terminal page of Umbrel was not opened. `openbot logout` was run with `docker exec` in the app
  container.
- The store was added with the API of umbreld, not in the App Store page. The store has no app before
  the first release with the setup page, so the test copied the app into the clone of the store.
- Umbrel backups of the app data were not tested. A backup must have all of `/data`, see
  [Data](docker.md#data).
