# Máy chủ tự lưu trữ

> BO&CO chưa phát hành gói máy chủ Linux riêng. Trình cài bên dưới cài OpenBot và dùng dịch vụ tài khoản OpenBot; không cài nó lên máy đang chạy một máy chủ OpenBot mà bạn muốn giữ riêng.

Máy chủ tự lưu trữ là bản OpenBot Linux trên máy không có màn hình của bạn: VPS, máy chủ tại nhà hoặc máy ảo trên đám mây. Đây là Remote host thông thường của tài khoản bạn. Bạn dùng nó từ ứng dụng máy tính, iPhone hoặc `openbot.run/app` như [máy chủ được lưu trữ](hosted-servers.md). Bạn cài và điều khiển nó từ terminal.

Để chạy trong container, xem [Docker](docker.md).

## Cài đặt

Trên Ubuntu 24.04 hoặc 26.04 (x86_64 hoặc arm64) có systemd:

```sh
curl -fsSL https://raw.githubusercontent.com/openbot-hub/openbot/main/scripts/install-server.sh | sudo bash
sudo openbot login
```

`openbot login` hỏi email và mã OpenBot gửi đến đó. Sau khi đăng nhập, máy chủ hiện trong danh sách máy chủ của tài khoản. Tên mặc định là "OpenBot"; đặt tên khác bằng `sudo openbot login --name <name>` hoặc `sudo openbot name <name>`. Tên dài từ 6 đến 32 ký tự. Sau đó kết nối nhà cung cấp từ ứng dụng như trên máy chủ được lưu trữ (xem [Providers](hosted-servers.md#providers)).

### Cài từ ứng dụng

Trong ứng dụng máy tính, chọn **Add server**, rồi **Other options**, rồi **New server on another computer**. Ứng dụng hiển thị một lệnh có claim dùng một lần cho tài khoản bạn:

```sh
{ echo OPENBOT_CLAIM=<claim>; curl -fsSL https://raw.githubusercontent.com/openbot-hub/openbot/main/scripts/install-server.sh; } | sudo bash -s
```

Chạy lệnh trên máy chủ, hoặc dùng **Copy for an AI agent** để giao lệnh cho agent ở đó. Lệnh không hỏi gì. Nó cài OpenBot, đăng nhập máy chủ bằng claim (`openbot login --claim`), chờ máy chủ trực tuyến và kết thúc với "OpenBot is connected to your account." cùng mã thoát 0. Ứng dụng thấy máy chủ mới trong danh sách và hiển thị **Open server**.

- Dịch vụ tài khoản tạo claim cho người dùng đã đăng nhập qua `POST /v2/server-claims` (tối đa 20 claim trong 15 phút). Claim dùng một lần và có hiệu lực 15 phút. Dịch vụ chỉ giữ hash của nó.
- Claim đi vào script cài đặt qua standard input trên một dòng trước script. Nó không phải đối số hoặc biến sudo vì sudo ghi cả hai vào nhật ký (`COMMAND=` và `ENV=` trong `/var/log/auth.log` và journal), còn `ps` cho mọi người thấy đối số. Lệnh bạn dán vẫn trong lịch sử shell. Hãy tạo lệnh mới khi claim hết hạn hoặc người khác đã thấy nó.
- Lệnh cài từ chối claim trên máy chủ đã đăng nhập. Trước tiên chạy `sudo openbot logout`.

### Cài từ cuộc trò chuyện

Agent có thể cài máy chủ qua SSH. Viết yêu cầu trong cuộc trò chuyện, ví dụ "Install OpenBot on root@203.0.113.7 and name it Office server", hoặc chọn **Set up with an agent** trong hộp thoại cài đặt: nó đặt yêu cầu ngắn vào ô soạn của cuộc trò chuyện đang mở.

Agent gọi công cụ OpenBot `create_server_install_command` với tên máy chủ. Chủ sở hữu máy chủ của agent chấp thuận từng lệnh. Công cụ sau đó tạo claim như hộp thoại và chỉ đưa lệnh có `--name` cho agent. Agent chạy lệnh với quyền root qua SSH.

Cuộc trò chuyện hiển thị thẻ có tên. Thẻ chờ máy chủ mới cùng tên, rồi hiện **Open server** khi máy chủ trực tuyến. Thẻ chỉ giữ tên và thời gian hết hạn. Claim không có trong cuộc trò chuyện; nhật ký OpenBot che nó. Lịch sử công cụ riêng của agent giữ lệnh; claim trong lệnh hết hiệu lực sau một lần dùng hoặc 15 phút.

### Hermes Agent

OpenBot dùng Hermes Agent của người dùng dịch vụ như dùng Hermes riêng của người dùng trên máy tính (xem [Hermes](architecture/providers.md#hermes)). Mở cài đặt nhà cung cấp của máy chủ và chọn **Download** ở hàng Hermes. OpenBot chạy trình cài Hermes chính thức dưới người dùng dịch vụ, rồi hàng hiện **Connect**. Để cài Hermes từ terminal, chạy trình cài dưới người dùng đó, rồi khởi động lại OpenBot:

```sh
sudo -u openbot -i bash -c 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash -s -- --non-interactive'
sudo openbot restart
```

Trong Docker, người dùng dịch vụ là người dùng của image và thư mục home là data volume:

```sh
docker exec openbot bash -c 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash -s -- --non-interactive'
docker restart openbot
```

Hermes giữ cài đặt, phiên đăng nhập và ký ức trong `~/.hermes` của người dùng đó. Sau đó chọn **Connect** ở hàng Hermes trong cài đặt nhà cung cấp máy chủ: nó hiện mã Nous Portal. Hoặc chạy `hermes setup` hay `hermes model` dưới người dùng đó. OpenBot nhận thay đổi của `config.yaml`, `.env` hoặc `auth.json` mà không cần khởi động lại. Nó không dùng Hermes do người dùng khác cài.

Trình cài Hermes cần `git`, `curl` và tải Node.js, vốn cần `libatomic1`. Người dùng dịch vụ không có sudo nên các package của máy chủ đã gồm chúng. `bun run test:hermes-server` kiểm tra thiết lập này trong Docker.

### Đăng nhập bằng server claim

Người vận hành thiết lập máy chủ cho người khác có thể đăng nhập mà không cần mã. Người vận hành tạo claim dùng một lần cho email của chủ sở hữu; máy chủ dùng claim đó. Chủ sở hữu không cần làm gì: khi họ đăng nhập OpenBot bằng email đó, máy chủ có trong danh sách của họ.

Người vận hành tạo claim trên máy riêng sau khi đăng nhập Cloudflare Access với MFA (`cloudflared access login https://api.openbot.run/v2/admin/`), rồi chỉ gửi claim đến máy chủ qua SSH. Access token không đi đến máy chủ. Trong bash:

```bash
access=$(cloudflared access token -app=https://api.openbot.run/v2/admin/) && [ -n "$access" ] &&
printf '{"email":"%s"}' owner@example.com |
  curl --fail -sS -X POST https://api.openbot.run/v2/admin/server-claims \
    -H @server-claims.header -H @<(printf 'cf-access-token: %s\n' "$access") \
    -H 'content-type: application/json' --data-binary @- |
  sed -n 's/.*"claim":"\([A-Za-z0-9_-]*\)".*/\1/p' |
  ssh root@<server> 'openbot login --claim --name <name>'
```

`server-claims.header` chứa một dòng `Authorization: Bearer <token>`, nên token không có trong đối số tiến trình. `openbot login --claim` đọc claim từ standard input hoặc hỏi trong terminal mà không hiển thị ký tự, vì cùng lý do.

- `POST /v2/admin/server-claims` cần `SERVER_CLAIMS_ADMIN_TOKEN` của dịch vụ tài khoản. Nó tạo tài khoản cho email nếu chưa có và trả `{"claim", "expiresAt"}`.
- Khi dịch vụ tài khoản bảo vệ admin route bằng Cloudflare Access, yêu cầu cũng cần dòng `cf-access-token: <token>`. Người vận hành nhận token trên máy riêng sau khi đăng nhập MFA: `cloudflared access login https://api.openbot.run/v2/admin/`, rồi `cloudflared access token -app=https://api.openbot.run/v2/admin/`. Token hết hạn sau 24 giờ; không lưu nó trong `server-claims.header`. Không có token, Access chuyển yêu cầu đến trang đăng nhập (302). [Account service setup](../apps/auth-api/README.md) giải thích cách Access bảo vệ admin route.
- Claim chỉ dùng một lần trong 15 phút. Dịch vụ tài khoản chỉ giữ hash.
- Máy chủ gửi claim đến `POST /v2/server-claims/redeem` và nhận phiên của chủ sở hữu. Sau đó họ là chủ sở hữu duy nhất của máy chủ. Người vận hành không cần email hoặc mật khẩu của họ.
- Claim đã dùng hoặc hết hạn trả `server_claim_invalid`. Nếu máy chủ không nhận được phản hồi, hãy tạo claim mới.

Người có admin token có thể nhận phiên cho bất kỳ email nào, kể cả tài khoản hiện có. Chỉ giữ token trên máy của người vận hành: nó nằm trong `apps/auth-api/.env.production` đã mã hóa. Với Leaseweb VPS, `leaseweb-pool.ts custom` tạo claim và làm các bước khác (xem [Leaseweb VPS](hosted-servers.md#leaseweb-vps)). Chủ sở hữu thấy mỗi phiên máy chủ được claim trong danh sách phiên tài khoản và có thể thu hồi tại đó.

Tùy chọn cài đặt đặt sau `sudo bash -s --`:

| Tùy chọn | Mặc định | Công dụng |
| --- | --- | --- |
| `--user <name>` | người dùng đã cài, nếu chưa có thì `openbot` | Người dùng chạy OpenBot và agent. Trình cài tạo người dùng nếu chưa có, với home ở `/var/lib/<name>`. |
| `--auth-api-url <origin>` | giá trị đã cài, nếu chưa có thì URL trong build | Máy chủ tài khoản khác, ví dụ Worker `test` hoặc [dịch vụ tài khoản tự lưu trữ](self-hosting.md). |
| `--display-size <W>x<H>` | giá trị đã cài, nếu chưa có thì `1280x800` | Kích thước màn hình ảo mà Computer Use đọc (xem [Display size](#display-size)). |
| `--name <name>` | `OpenBot` | Tên máy chủ khi dùng claim từ ứng dụng (xem [Install from the app](#install-from-the-app)). |

Chạy lại lệnh cài để cài lại hoặc nâng cấp. Dữ liệu ở nguyên trong home của người dùng dịch vụ. Cài lại giữ người dùng và máy chủ tài khoản vì phiên đăng nhập thuộc về chúng, và từ chối `--user` khác. Cài lại không có `--display-size` sẽ giữ kích thước màn hình. Trình cài từ chối bản phát hành cũ hơn bản đã cài vì OpenBot cũ không mở được cơ sở dữ liệu đã được bản mới migration. Nó cũng từ chối máy đang là máy chủ được lưu trữ.

## Lệnh

| Lệnh | Công dụng |
| --- | --- |
| `openbot status` | Hiển thị phiên bản, tài khoản, trạng thái máy chủ, bộ nhớ và bản cập nhật đã chuẩn bị. |
| `openbot login [<email>] [--name <name>]` | Đăng nhập bằng mã email. |
| `openbot login --claim [--name <name>]` | Đăng nhập bằng claim dùng một lần của người vận hành (xem [Sign in with a server claim](#sign-in-with-a-server-claim)). |
| `openbot mobile-connect` | Hiển thị mã QR Mobile Connect cho điện thoại (xem [Phone app](#phone-app)). |
| `openbot logout` | Đăng xuất. Máy chủ không dùng được đến lần đăng nhập sau. |
| `openbot name <name>` | Đổi tên máy chủ. |
| `openbot logs [-f]` | Hiển thị journal của `openbot.service`. |
| `sudo openbot start\|stop\|restart` | Điều khiển `openbot.service`. |
| `sudo openbot update` | Tải, kiểm tra và cài bản phát hành mới nhất ngay. |
| `sudo openbot uninstall` | Đăng xuất và gỡ OpenBot. Dữ liệu vẫn còn (xem [Remove](#remove)). |
| `openbot version` | Hiển thị phiên bản đã cài. |

Chủ sở hữu hoặc quản trị viên cũng có thể khởi động lại máy chủ từ ứng dụng: chọn **Restart server** trong menu máy chủ hoặc trong Server settings trên điện thoại. OpenBot đóng rồi `openbot.service` chạy lại sau khoảng 10 giây. Trong Docker, container phải có restart policy như `--restart unless-stopped`; nếu không, nó sẽ ở trạng thái dừng. Khi máy chủ không trả lời, dùng `sudo openbot restart`.

Nếu OpenBot liên tục khởi động lỗi, dịch vụ dừng và systemd không chạy lại (xem [Start loop](hosted-servers.md#start-loop)). `openbot status` thông báo trạng thái đó. Đọc lý do bằng `openbot logs`. Cài bản mới hơn bằng `sudo openbot update` hoặc thử lại bằng `sudo openbot restart`. Timer cập nhật cũng chạy lại dịch vụ khoảng mỗi giờ, với bản mới hơn nếu đã chuẩn bị.

Chạy lệnh tài khoản bằng `sudo` hoặc dưới người dùng dịch vụ. Người dùng khác không mở được control socket.

## Bộ nhớ

Máy chủ tự lưu trữ dùng bộ bảo vệ bộ nhớ của máy chủ được lưu trữ (xem [Memory](hosted-servers.md#memory)). Khi bộ nhớ trống ít, lượt mới chờ trong hàng đợi rồi chạy khi có bộ nhớ. Tin nhắn của người dùng bắt đầu trước. Trình duyệt không mở tab mới và bỏ tải trang rảnh sớm hơn. Mặc định số lượt chạy đồng thời cố định: 2 với tối đa 5 GiB, 8 với tối đa 10 GiB và 16 khi nhiều hơn. Chủ sở hữu hoặc quản trị viên có thể chọn số khác từ 1 đến 128 hoặc Unlimited trong **Server Settings > Agent defaults > Threads at the same time**. Khi bộ nhớ thấp, lượt mới vẫn phải chờ. Máy chủ mặc định có tối đa 100 agent. Chủ sở hữu hoặc quản trị viên có thể chọn 1 đến 500 trong **Server Settings > Agent defaults > Agents on this server**. Khi máy chủ có hơn 100 agent, ứng dụng OpenBot phiên bản cũ không kết nối được đến khi cập nhật.

Trần bộ nhớ là giá trị nhỏ hơn giữa bộ nhớ máy và giới hạn của `openbot.service` (`MemoryMax=90%`). Để cấp ít bộ nhớ hơn, hạ giới hạn bằng `sudo systemctl edit openbot.service`, ví dụ `MemoryMax=2G`, rồi khởi động lại dịch vụ. Giới hạn lượt chạy và mức bộ nhớ thấp sau đó dùng trần mới. `openbot status` hiển thị trần, bộ nhớ trống, mức (`ok`, `low` hoặc `critical`) và giới hạn lượt chạy:

```text
Memory: 1228 MiB free of 3481 MiB (ok)
Turns at the same time: at most 2
```

Bộ bảo vệ đọc cgroup v2. Trên hệ thống có cgroup v1, nó dùng bộ nhớ máy và ghi một cảnh báo.

Tiến trình agent chạy với nice 10 và OOM value 500, kể cả job agent tách ra. Ở mức `critical`, OpenBot dừng tiến trình agent còn sót trước. Chương trình Node của agent thấy giới hạn CPU của unit trong `os.cpus()`. Với cgroup v2, tiến trình agent còn chạy trong child cgroup riêng của unit, có phần CPU và đĩa thấp hơn và giới hạn bộ nhớ nhỏ hơn unit. Vì vậy job agent làm đầy máy chủ không dừng OpenBot. Xem [agent processes](hosted-servers.md#memory).

`openbot.service` yêu cầu `systemd-oomd` dừng và khởi động lại OpenBot khi máy hết bộ nhớ và swap. Trình cài không thêm `systemd-oomd` hoặc đổi cài đặt, nên việc này chỉ hoạt động nếu máy đã chạy nó, như Ubuntu desktop.

## Kích thước màn hình

Máy chủ tự lưu trữ cho agent màn hình ảo (Xvfb); Computer Use đọc màn hình đó. Mặc định là 1280x800. Container [Docker](docker.md#environment) dùng cùng cài đặt và mặc định. Máy chủ được lưu trữ cho agent boat desktop, cài đặt này không đổi desktop đó.

Kích thước màn hình không đổi trình duyệt OpenBot (`openbot_browser`). Trang có kích thước riêng, 1200x800 khi không có panel hiển thị và thao tác click đi vào phần tử trang.

Để dùng kích thước khác, đặt `--display-size 1920x1080` khi cài hoặc ghi dòng sau vào `/opt/OpenBot/hosted/openbot.env` rồi chạy `sudo openbot restart`:

```text
OPENBOT_DISPLAY_SIZE=1920x1080
```

Giá trị là `WIDTHxHEIGHT` dạng số từ 640x480 đến 2576x2576. Trình cài từ chối giá trị không hợp lệ. Khi khởi động, giá trị sai ghi cảnh báo sau trong `openbot logs`, và máy chủ dùng 1280x800:

```text
OPENBOT_DISPLAY_SIZE is not WIDTHxHEIGHT from 640x480 to 2576x2576. The display is 1280x800.
```

### Chọn kích thước

Giữ 1280x800 trừ khi ứng dụng mà agent dùng cần thêm chỗ. Ở 1280x800, Computer Use click chính xác hơn và ảnh chụp tốn ít token hơn. Chỉ dùng 1920x1080 với mô hình đọc ảnh 1920x1080 ở kích thước đầy đủ (xem [Screenshots and clicks](#screenshots-and-clicks)).

Một bài kiểm tra click so sánh hai kích thước. Mô hình click nút 26x17 px trong cửa sổ `xmessage` gần đầy màn hình, một lần từ ảnh toàn màn hình và một lần từ ảnh cửa sổ. Các mô hình là OpenCode miễn phí có đầu vào ảnh (OpenCode 1.18.30, Docker image 0.42.0, arm64):

| Mô hình | 1920x1080, toàn màn hình | 1920x1080, cửa sổ | 1280x800, toàn màn hình | 1280x800, cửa sổ |
| --- | --- | --- | --- | --- |
| MiMo v2.6 Flash | Trúng | Trượt | Trúng | Trúng |
| DeepSeek v4.1 Flash | Trượt | Trượt | Trúng | Trúng |
| GLM 5.3 Flash | Trúng | Trượt | Trúng | Chưa kiểm tra (429) |
| LongCat 2.5 Preview | Trượt | Trượt | Trúng | Trúng |
| Muse Spark 1.3 | Trượt | Trượt | Trượt | Trúng |
| Nemotron 3.5 Super VL | Trượt | Trượt | Trúng | Trúng |
| Space Bunny | Trúng | Trúng | Trúng | Trúng |
| **Số lần trúng** | **3/7** | **1/7** | **6/7** | **6/6** |

Claude và Codex không có trong bài kiểm tra.

Trên Claude, ảnh tốn `⌈width / 28⌉ × ⌈height / 28⌉` visual token. Ảnh toàn màn hình 1920x1080 tốn khoảng gấp đôi ảnh 1280x800:

| Kích thước | Visual token cho một ảnh toàn màn hình |
| --- | --- |
| 1280x720 | 1196 |
| 1280x800 | 1334 |
| 1366x768 | 1372 |
| 1920x1080 | 2691 |
| 2560x1440 | 4784 |

### Ảnh chụp và click

Driver Computer Use (`cua-driver`, `cua-driver-rs-v0.73.7`) có hai loại ảnh chụp trên Linux:

- **Một cửa sổ** (`get_window_state`). Driver giảm ảnh xuống tối đa 1,15 megapixel và cạnh dài tối đa 1568 px, rồi đổi tọa độ click x, y về pixel màn hình. Cửa sổ 1260x780 đến mô hình ở kích thước đầy đủ. Cửa sổ 1900x1060 đến mô hình ở 1435x801. Khi đó nút nhỏ khó click hơn; một số mô hình gửi tọa độ màn hình nên click nằm ngoài nút. Cửa sổ vượt rìa màn hình không cho ảnh chụp.
- **Toàn màn hình** (`get_desktop_state`). Driver gửi ảnh ở kích thước đầy đủ và dùng tọa độ click x, y dưới dạng pixel màn hình. Click chỉ đúng khi mô hình đọc ảnh ở kích thước đầy đủ.

Mô hình đọc ảnh toàn màn hình 1920x1080 như sau:

| Nhà cung cấp | Ảnh |
| --- | --- |
| Claude 4.7 trở lên và mọi Claude 5 | Kích thước đầy đủ, cạnh dài tối đa 2576 px và 4784 visual token ([Vision](https://platform.claude.com/docs/en/build-with-claude/vision#resolution-and-token-cost)) |
| Codex | Kích thước đầy đủ: giới hạn 2048 px và 2.500 tile 32x32 px; 1920x1080 là 2.040 tile |
| Grok, Gemini, OpenCode, Cursor, Cline, Pi | Chưa biết |

Không mô hình Claude hoặc Codex nào giảm kích thước ảnh 1280x800.

## Ứng dụng điện thoại

Trong ứng dụng điện thoại, chọn **Continue with email** và dùng email của tài khoản máy chủ. Điện thoại sau đó hiển thị mọi máy chủ của tài khoản. Để đăng nhập bằng mã Mobile Connect: máy chủ không có màn hình để hiển thị mã, nên `openbot mobile-connect` cho mã trong terminal:

1. Đăng nhập máy chủ bằng `openbot login`.
2. Chạy `openbot mobile-connect`. Trong container, chạy `docker exec -it <container> openbot mobile-connect`.
3. Trong ứng dụng điện thoại, chọn **Scan QR code** và quét mã trong terminal.

Mã đăng nhập điện thoại vào tài khoản của máy chủ. Nó chỉ dùng cho một lần đăng nhập và hết hạn sau hai phút. Điện thoại hiển thị mọi máy chủ của tài khoản và mở máy chủ này trước. Điện thoại kết nối qua máy chủ tài khoản và Signal như ứng dụng máy tính. Máy chủ không công bố cổng.

Nếu điện thoại đã kết nối cùng tài khoản từ ứng dụng máy tính, máy chủ đã có trong danh sách của nó. Gỡ điện thoại khỏi tài khoản trong ứng dụng máy tính tại **Settings > Mobile Connect**.

## Gỡ bỏ

`sudo openbot uninstall` đăng xuất, rồi gỡ dịch vụ, unit, AppArmor profile, lệnh `openbot` và tệp máy chủ trong `/opt/OpenBot`. Nó giữ home của người dùng dịch vụ và keyring ở `/srv/openbot-hosted`. Keyring có khóa của dữ liệu mã hóa trong home đó; hãy giữ hoặc xóa cả hai cùng nhau. `/srv/openbot-keyring` có bản sao keyring chỉ root đọc được: máy chủ khôi phục nó khi agent làm hỏng keyring (xem [Keyring guard](hosted-servers.md#keyring-guard)). Cài với cùng `--user` sẽ dùng lại chúng. Trước khi đưa dữ liệu máy chủ khác lên máy này, xóa `/srv/openbot-keyring`. Để xóa cả dữ liệu:

```sh
sudo userdel --remove openbot && sudo rm -rf /srv/openbot-hosted /srv/openbot-keyring
```

Máy chủ vẫn ở danh sách tài khoản nhưng ngoại tuyến. Hãy gỡ nó tại đó.

## Cách hoạt động

`install-server.sh` chỉ tải bản phát hành. Nó đọc `latest-linux.yml` (`latest-linux-arm64.yml` trên arm64) của GitHub release mới nhất, kiểm tra SHA-512 của AppImage, giải nén và chạy `resources/hosting/openbot-server-setup` từ bản đó. Vì vậy bước cài luôn khớp bản build đang cài. Bản phát hành trước tính năng này không có tệp setup và trình cài dừng với thông báo.

`openbot-server-setup` dùng bước cài của máy chủ được lưu trữ (`openbot-hosted-update`): cài package trong `packages.txt` và `optional-packages.txt`, sao chép bản phát hành vào `/opt/OpenBot/app`, rồi cài script, AppArmor profile và unit. Nó ghi `self` vào `/opt/OpenBot/hosted/mode` và liên kết `/usr/local/bin/openbot`.

apt không bao giờ gỡ package của máy vì OpenBot (`--no-remove`). Nếu package trong `packages.txt` cần gỡ package khác, trình cài dừng. Package trong `optional-packages.txt` bị bỏ qua nếu lệnh cùng tên đã có hoặc nếu nó cần gỡ package khác. Ví dụ trên Raspberry Pi OS, `pcmanfm-pi` cung cấp lệnh `pcmanfm`, còn package `pcmanfm` sẽ gỡ desktop của Pi.

AppArmor profile (`/etc/apparmor.d/openbot-hosted`) cần AppArmor 4 (`abi <abi/4.0>` và quy tắc `userns`). Khi không có `/etc/apparmor.d/abi/4.0` và `apparmor_parser` không đọc được profile, ví dụ Debian 12 với AppArmor 3.0, trình cài không ghi profile và xóa bản cũ. Các hệ này mặc định không hạn chế user namespace nên OpenBot không cần profile.

Khi profile `bwrap-userns-restrict` của Ubuntu được tải (mặc định trên Ubuntu 26.04), trình cài và mỗi lần OpenBot khởi động thêm một quy tắc vào `/etc/apparmor.d/local/bwrap-userns-restrict`: `priority=1 allow pix /** -> &bwrap,`. Profile Ubuntu của `/usr/bin/bwrap` bỏ mọi capability của chương trình mà `bwrap` chạy; Claude sandbox ("Workspace only") cần `CAP_SYS_ADMIN` ở đó. Với quy tắc này, các chương trình giữ profile của `bwrap` cho mọi người dùng máy. `sudo openbot uninstall` xóa quy tắc.

Với `mode` là `self`, `openbot-hosted-server` không chờ claim hoặc boat desktop. Nó chạy phiên D-Bus với keyring đã mở khóa như trên máy chủ được lưu trữ và chạy OpenBot dưới Xvfb với `OPENBOT_SERVER=1`. Main (`src/main/server-mode.ts`) mở control socket `/run/openbot/control.sock` và công bố host sau mỗi lần đăng nhập. [Watchdog](hosted-servers.md#watchdog) cũng chạy: nếu main không cập nhật heartbeat trong 10 phút, watchdog dừng OpenBot và systemd chạy lại.

Máy chủ có hai màn hình Xvfb trong hai lệnh `xvfb-run` lồng nhau dùng chung authority file. Màn hình ngoài là màn hình agent ở [kích thước đã đặt](#display-size), được script đặt tên trong `OPENBOT_AGENT_DISPLAY`. Màn hình trong hiển thị cửa sổ OpenBot ở 1280x800. Main đưa màn hình agent cho Computer Use, remote desktop và tiến trình agent, nên ảnh chụp và remote desktop không hiển thị cửa sổ OpenBot. Màn hình agent có trình quản lý cửa sổ Openbox và nền tối với logo OpenBot: cửa sổ có thanh tiêu đề; nhấn chuột phải trên nền mở menu có terminal và trình quản lý tệp. Xem [Computer Use and remote desktop](architecture/computer-use.md#agent-display-on-a-server).

Cập nhật hoạt động như trên máy chủ được lưu trữ (xem [Updates](hosted-servers.md#updates)): timer chuẩn bị bản mới; nó cài ở lần boot tiếp theo hoặc khi chủ sở hữu, quản trị viên hay thành viên có quyền cài trong **Server Settings > Updates**. Khi chủ sở hữu bật tự động cập nhật (mặc định tắt), máy chủ cũng cài khi rảnh. Máy chủ được lưu trữ luôn làm vậy và còn chờ đến khi không client nào đang dùng. `sudo openbot update` chuẩn bị, dừng dịch vụ, áp dụng rồi khởi động lại. Nếu bước nào lỗi hoặc tín hiệu dừng nó, lệnh hoàn tất bản sao dở dang, khởi động dịch vụ và thoát với lỗi.

## Control socket

Lệnh `openbot` nói chuyện với main qua HTTP trên Unix socket, dùng form body và phản hồi văn bản `key=value`, nên chỉ cần `curl`. Các route là `GET /v1/status`, `POST /v1/login/start`, `POST /v1/login/verify`, `POST /v1/login/claim`, `POST /v1/name`, `POST /v1/mobile-connect` và `POST /v1/logout`.

Mô hình đe dọa:

- systemd tạo `/run/openbot` cho người dùng dịch vụ với mode 0700; main tạo socket mode 0600. Main từ chối lắng nghe nếu thư mục thuộc người dùng khác hoặc người khác có thể vào. Nó không xóa tệp tại đường dẫn socket nếu tệp đó không phải socket.
- Chỉ người dùng dịch vụ và root kết nối được. Agent chạy dưới người dùng dịch vụ và đã có toàn quyền với tệp, keyring và cơ sở dữ liệu OpenBot, nên socket không cấp thêm quyền mới.
- Khi root chạy `openbot` trên host systemd, lệnh kiểm tra chương trình giữ socket trước khi gửi yêu cầu. Nó tạo hard link của socket trong thư mục mới chỉ root truy cập trong `/run`, để tệp không đổi giữa yêu cầu. Sau đó nó tìm tiến trình giữ socket bằng `ss -xlHe src <path>` và `/proc/*/fd`, không đọc tên tiến trình. Tiến trình giữ lâu nhất phải chạy `/opt/OpenBot/app/openbot`, thuộc cgroup `openbot.service`; không tiến trình nào khác của binary đó trong cgroup được khởi động trước nó. Mỗi tiến trình giữ khác phải là tiến trình con chạy cùng binary: ứng dụng giữ trạng thái đó trong thời gian ngắn khi khởi động tiến trình. Nếu sai, lệnh dừng với "A program that is not OpenBot holds the control socket". `sudo openbot restart` chạy lại mọi tiến trình dịch vụ. Kiểm tra cần `ss` từ `iproute2`, nằm trong danh sách package.
- Kiểm tra cũng cần chức năng kernel `unix_diag`. Nếu thiếu (ví dụ kernel Raspberry Pi OS), `ss` đọc `/proc/net/unix`, nơi không cho biết tệp của socket. Khi đó root không kiểm tra được chương trình; lệnh dừng với mã 3 và đưa cùng lệnh cho người dùng dịch vụ (`sudo -u <service user> -H openbot <command>`). Script cài sau đó gửi claim và yêu cầu trạng thái dưới người dùng dịch vụ. `sudo openbot uninstall` không thể đăng xuất trước, nên nhắc người dùng gỡ máy chủ trong ứng dụng.
- Trong container, root không thực hiện kiểm tra này: hệ thống tệp gốc có thể chỉ đọc và root không có `CAP_SYS_PTRACE` để đọc tệp tiến trình ứng dụng trong `/proc`. Các lệnh được tài liệu mô tả chạy dưới người dùng `openbot`.
- Socket không phải systemd socket unit. Electron 45 không đặt close-on-exec cho socket nhận từ systemd, nên mọi tiến trình ứng dụng khởi động đều nhận bản sao socket. Fuse `runAsNode` tắt, nên không Node helper nào cấp được cho ứng dụng bản close-on-exec.
- Lệnh chỉ tính toán trên giá trị dài từ 1 đến 18 chữ số. Nó thay ký tự điều khiển trong văn bản phản hồi bằng `?`, và từ chối mã Mobile Connect có ký tự điều khiển khác màu của trình hiển thị QR.
- Giới hạn: nếu `kernel.yama.ptrace_scope` bằng 0, tiến trình có thể trace tiến trình khác của cùng người dùng, kể cả ứng dụng. Kiểm tra không bao phủ trường hợp này.
- Socket chỉ trả lời danh sách yêu cầu đóng. Nó không gửi session token, mã đăng nhập hoặc claim trở lại; giá trị không thể thêm dòng vào phản hồi. Body tối đa 4 KiB.
- Server mode chỉ khởi động trong bản Linux đã đóng gói có `OPENBOT_SERVER=1`; không bao giờ khởi động trên máy chủ được lưu trữ vốn đăng nhập bằng claim riêng.

## Chưa xác nhận

- Trình cài đầy đủ chỉ được chạy trên Ubuntu 24.04 trong bài kiểm tra. Trên Debian 12 và 13 chỉ kiểm tra bước package (`apt-get --dry-run`). Debian 12 đặt tên một số thư viện không có hậu tố `t64`; trình cài dùng các tên đó.
- Ubuntu 26.04: bản 0.48.1 được kiểm tra trên Ubuntu 26.04.1 arm64 trong Docker image với `BASE=ubuntu:26.04` và danh sách package không có `libminiupnpc17` (danh sách 0.48.1 làm build lỗi). Máy chủ chạy với Electron sandbox bật, `openbot status` trả lời và dừng với mã 0. Chưa kiểm tra cài bằng systemd hoặc chạy native x86_64.
- Remote desktop trên Ubuntu 26.04: bản build runtime kiểm tra bằng `ldd` rằng runtime x86_64 tìm được mọi thư viện (xem [Linux runtime](RELEASING.md#linux-runtime-recipe-16)). Trong Docker image x86_64 dưới giả lập, Sunshine và Moonlight Web khởi động. Chưa kiểm tra phiên remote desktop truyền hình trên Ubuntu 26.04.
- Chưa chạy trình cài đầy đủ trên máy Linux trước bản phát hành đầu tiên có tệp setup. Cần release build.
- [Kích thước màn hình](#display-size): kích thước, cảnh báo và khởi động với giá trị sai được kiểm tra trong Docker image. Chưa chạy cài với `--display-size`. Bài kiểm tra click chỉ chạy trên arm64 với một nút `xmessage` và một lần cho mỗi mô hình, kích thước và kiểu ảnh. Claude và Codex không có trong đó. Cửa sổ vượt rìa màn hình chỉ được kiểm tra với `xmessage`. Giới hạn ảnh cửa sổ lấy từ mã cua-driver (`platform-linux/src/tools/impl_.rs`, `get_window_state` và `get_desktop_state`); giới hạn Claude lấy từ tài liệu Claude. Giới hạn Codex lấy từ `codex-rs/utils/image` và chưa kiểm tra lại. Chưa biết Claude Code hoặc Codex có giảm ảnh trước khi gửi đến mô hình hay không.
- Hai màn hình được kiểm tra trong container Ubuntu 24.04 với chương trình thay OpenBot: OpenBot nhận 1280x800, màn hình agent nhận kích thước đã đặt và tiến trình không có authority file không mở được màn hình agent. Chưa kiểm tra Computer Use và remote desktop trên màn hình agent của máy chủ.

---

# Self-hosted servers

> BO&CO has not published its own Linux server package. The installer below installs OpenBot and uses OpenBot account services. Do not run it on a machine where an existing OpenBot server must remain separate.

A self-hosted server is the Linux OpenBot build on your own computer with no screen: a VPS, a home
server or a cloud VM. It is a normal Remote host of your account. You use it from the desktop app,
the iPhone app or `openbot.run/app`, as you use a [hosted server](hosted-servers.md). You install
and control it from a terminal.

To run it in a container, see [Docker](docker.md).

## Install

On Ubuntu 24.04 or 26.04 (x86_64 or arm64) with systemd:

```sh
curl -fsSL https://raw.githubusercontent.com/openbot-hub/openbot/main/scripts/install-server.sh | sudo bash
sudo openbot login
```

`openbot login` asks for your email and the code that OpenBot sends to it. After the sign-in, the
server shows in the server list of that account. Its name is "OpenBot"; give another one with
`sudo openbot login --name <name>` or `sudo openbot name <name>`. A name has 6 to 32 characters.
Then connect a provider from the app, as on a hosted server (see
[Providers](hosted-servers.md#providers)).

### Install from the app

In the desktop app, select Add server, then Other options, then New server on another computer.
The app shows one command with a one-time claim of your account:

```sh
{ echo OPENBOT_CLAIM=<claim>; curl -fsSL https://raw.githubusercontent.com/openbot-hub/openbot/main/scripts/install-server.sh; } | sudo bash -s
```

Run it on the server, or give it to an AI agent there with Copy for an AI agent. It asks no
questions. It installs OpenBot, signs the server in with the claim (`openbot login --claim`), waits
until the server is online, and ends with "OpenBot is connected to your account." and exit code 0.
The app sees the new server in the server list and shows Open server.

- The account service makes the claim for the signed-in user with `POST /v2/server-claims` (at most
  20 claims in 15 minutes). The claim works once, for 15 minutes. The service keeps only its hash.
- The claim goes to the install script on standard input, in a line before the script. It is not an
  argument or a sudo variable, because sudo logs both (`COMMAND=` and `ENV=` in `/var/log/auth.log`
  and the journal), and `ps` shows arguments to each user. A command that you paste stays in the
  history of your shell. Make a new command when it expired or when somebody else saw it.
- The install refuses a claim on a server that is signed in already. Run `sudo openbot logout` first.

### Install from a chat

An agent can install the server over SSH. Write the request in a chat, for example "Install
OpenBot on root@203.0.113.7 and name it Office server", or select Set up with an agent in the
install dialog: it puts a short request into the composer of the open chat.

The agent calls the OpenBot tool `create_server_install_command` with the server name. The owner
of the agent's server approves each command. The tool then makes a claim, as the dialog does, and
gives the command with `--name` only to the agent. The agent runs it as root over SSH.

The chat shows a card with the name. It waits for a new server with that name, then shows Open
server when the server is online. The card keeps only the name and the expiry time. The claim is
not in the chat, and OpenBot logs redact it. The agent's own tool history keeps the command; the
claim in it stops working after one use or 15 minutes.

### Hermes Agent

OpenBot uses the Hermes Agent of the service user, as it uses the user's own Hermes on a desktop
(see [Hermes](architecture/providers.md#hermes)). Open the server's provider settings and select
Download on the Hermes row. OpenBot runs the official Hermes installer as the service user, then the
row shows Connect. To install Hermes from a terminal instead, run the installer as that user, then
restart OpenBot:

```sh
sudo -u openbot -i bash -c 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash -s -- --non-interactive'
sudo openbot restart
```

In Docker, the service user is the image user, and its home folder is the data volume:

```sh
docker exec openbot bash -c 'curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash -s -- --non-interactive'
docker restart openbot
```

Hermes keeps its settings, sign-ins and memories in `~/.hermes` of that user. Then select Connect on
the Hermes row of the server's provider settings: it shows a Nous Portal code. Alternatively, run
`hermes setup` or `hermes model` as that user. OpenBot sees a change to `config.yaml`, `.env` or
`auth.json` with no restart. A Hermes that another user installed is not used.

The Hermes installer needs `git` and `curl`, and downloads Node.js, which needs `libatomic1`. The
service user has no sudo, so the server packages include them. `bun run test:hermes-server` checks this setup in Docker.

### Sign in with a server claim

An operator who sets up a server for somebody else can sign it in with no code. The operator makes a
one-time claim for the owner's email, and the server redeems it. The owner does nothing: when they
sign in to OpenBot with that email, the server is in their server list.

The operator makes the claim on their own computer, after a Cloudflare Access sign-in with MFA
(`cloudflared access login https://api.openbot.run/v2/admin/`), and sends only the claim to the
server over SSH. The Access token never goes to the server. In bash:

```bash
access=$(cloudflared access token -app=https://api.openbot.run/v2/admin/) && [ -n "$access" ] &&
printf '{"email":"%s"}' owner@example.com |
  curl --fail -sS -X POST https://api.openbot.run/v2/admin/server-claims \
    -H @server-claims.header -H @<(printf 'cf-access-token: %s\n' "$access") \
    -H 'content-type: application/json' --data-binary @- |
  sed -n 's/.*"claim":"\([A-Za-z0-9_-]*\)".*/\1/p' |
  ssh root@<server> 'openbot login --claim --name <name>'
```

`server-claims.header` holds one line, `Authorization: Bearer <token>`, so the token is in no process
argument. `openbot login --claim` reads the claim from standard input, or asks for it without an echo
in a terminal, for the same reason.

- `POST /v2/admin/server-claims` needs the `SERVER_CLAIMS_ADMIN_TOKEN` of the account service. It
  makes the account of the email when there is none, and answers `{"claim", "expiresAt"}`.
- When the account service has Cloudflare Access on its admin routes, the request also needs the
  line `cf-access-token: <token>`. An operator gets the token on their own computer, after a sign-in
  with MFA: `cloudflared access login https://api.openbot.run/v2/admin/`, then
  `cloudflared access token -app=https://api.openbot.run/v2/admin/`. It expires after 24 hours, so do
  not store it in `server-claims.header`. Without it Access sends the request to its sign-in page
  (302). The
  [account service setup](../apps/auth-api/README.md) tells how Access protects the admin routes.
- The claim works once, for 15 minutes. The account service keeps only its hash.
- The server sends it to `POST /v2/server-claims/redeem` and gets a session of the owner. The owner
  is then the only owner of the server. The operator does not need the owner's email or password.
- A claim that was used, or that expired, gives `server_claim_invalid`. If the server did not get the
  answer, make a new claim.

Anyone with the admin token can get a session for any email, also of an existing account. Keep the
token on the operator's computer only: it is in the encrypted `apps/auth-api/.env.production`. For a
Leaseweb VPS, `leaseweb-pool.ts custom` makes the claim and does all the other steps
(see [Leaseweb VPS](hosted-servers.md#leaseweb-vps)). The owner sees each claimed server session in their account
sessions, and can revoke it there.

Install options go after `sudo bash -s --`:

| Option | Default | Use |
| --- | --- | --- |
| `--user <name>` | the installed user, else `openbot` | The user that runs OpenBot and its agents. The install makes it when it does not exist, with its home folder in `/var/lib/<name>`. |
| `--auth-api-url <origin>` | the installed one, else the URL in the build | Another account server, for example the `test` Worker or a [self-hosted account service](self-hosting.md). |
| `--display-size <W>x<H>` | the installed one, else `1280x800` | The size of the virtual display that computer use reads (see [Display size](#display-size)). |
| `--name <name>` | `OpenBot` | The server name, with a claim from the app (see [Install from the app](#install-from-the-app)). |

Run the install again to reinstall or upgrade. The data stays in the home folder of the service
user. A reinstall keeps the user and the account server, because the sign-in belongs to them, and
refuses another `--user`. A reinstall without `--display-size` keeps the display size. The install refuses an older release than the installed one, because an older OpenBot cannot
open a database that a newer one migrated. It also refuses a computer that is a hosted server.

## Commands

| Command | Use |
| --- | --- |
| `openbot status` | Show the version, the account, the server state, the memory and a staged update. |
| `openbot login [<email>] [--name <name>]` | Sign in with an email code. |
| `openbot login --claim [--name <name>]` | Sign in with an operator's one-time claim (see [Sign in with a server claim](#sign-in-with-a-server-claim)). |
| `openbot mobile-connect` | Show a Mobile Connect QR code for the phone app (see [Phone app](#phone-app)). |
| `openbot logout` | Sign out. The server is not available until the next sign-in. |
| `openbot name <name>` | Change the server name. |
| `openbot logs [-f]` | Show the journal of `openbot.service`. |
| `sudo openbot start\|stop\|restart` | Control `openbot.service`. |
| `sudo openbot update` | Download, check and install the newest release now. |
| `sudo openbot uninstall` | Sign out and remove OpenBot. The data stays (see [Remove](#remove)). |
| `openbot version` | Show the installed version. |

An owner or admin can also restart the server from the app: select Restart server in the server
menu, or in Server settings on the phone. OpenBot closes, and `openbot.service` starts it again after
about 10 seconds. In Docker, the container must have a restart policy, such as `--restart
unless-stopped`; without one, the container stays stopped. When the server does not answer, use
`sudo openbot restart`.

When the start of OpenBot fails again and again, the service stops, and systemd does not start it again
(see [Start loop](hosted-servers.md#start-loop)). `openbot status` then says so. Read the reason with
`openbot logs`. Install a newer release with `sudo openbot update`, or try again with
`sudo openbot restart`. The update timer also starts the service again about each hour, with a
newer release when one is staged.

Run the account commands with `sudo` or as the service user. Other users cannot open the control
socket.

## Memory

A self-hosted server uses the memory guards of a hosted server (see
[Memory](hosted-servers.md#memory)). When free memory is low, new turns wait in the queue and start
again when memory is available. A message from a person starts first. The browser opens no new tab
and unloads idle pages sooner. By default, a fixed number of turns run at the same time: 2 up to
5 GiB of memory, 8 up to 10 GiB, and 16 above. An owner or admin can choose another number, 1 to 128, or
Unlimited, in Server Settings > Agent defaults > Threads at the same time. Low memory still holds a new turn.
A server has at most 100 agents by default. An owner or admin can choose 1 to 500 in Server Settings >
Agent defaults > Agents on this server. While a server has more than 100 agents, OpenBot apps of an
older version cannot connect to it until they update.

The memory ceiling is the smaller of the machine memory and the limit of `openbot.service`
(`MemoryMax=90%`). To give OpenBot less memory, lower the limit with
`sudo systemctl edit openbot.service`, for example `MemoryMax=2G`, and restart the service. The
turn limit and the low-memory levels then use the new ceiling. `openbot status` shows the ceiling,
the free memory, the level (`ok`, `low` or `critical`) and the turn limit:

```text
Memory: 1228 MiB free of 3481 MiB (ok)
Turns at the same time: at most 2
```

The guard reads cgroup v2. On a system with cgroup v1, it uses the machine memory and the log has
one warning.

Agent processes run at nice 10 with an OOM value of 500, also a job that an agent detaches. At the
`critical` level, OpenBot stops leftover agent processes first. Node programs of agents see the CPU
limit of the unit in `os.cpus()`. With cgroup v2, agent processes also run in their own child cgroup
of the unit, with a lower CPU and disk share and a memory limit below the one of the unit, so jobs
of agents that fill the server do not stop OpenBot. See [agent processes](hosted-servers.md#memory).

`openbot.service` asks `systemd-oomd` to stop and restart OpenBot when the machine runs out of
memory and swap. The install does not add `systemd-oomd` or change its settings, so this acts only
when the computer already runs it, as Ubuntu desktop does.

## Display size

A self-hosted server gives the agents a virtual display (Xvfb), and computer use reads that display.
The default size is 1280x800. A [Docker](docker.md#environment) container uses the same setting
and the same default. A hosted server gives the agents its boat desktop, and this setting does not
change that desktop.

The display size does not change the OpenBot browser (`openbot_browser`). Its pages have their own
size, 1200x800 when no panel shows them, and its clicks go to page elements.

To use another size, give it at the install with `--display-size 1920x1080`, or write this line in
`/opt/OpenBot/hosted/openbot.env` and run `sudo openbot restart`:

```text
OPENBOT_DISPLAY_SIZE=1920x1080
```

The value is `WIDTHxHEIGHT` in digits, from 640x480 to 2576x2576. The install refuses a value that is
not valid. At a start, a value that is not valid writes this warning in `openbot logs`, and the
server starts with 1280x800:

```text
OPENBOT_DISPLAY_SIZE is not WIDTHxHEIGHT from 640x480 to 2576x2576. The display is 1280x800.
```

### Which size to use

Keep 1280x800 unless the apps that agents use need more space. At 1280x800, computer use clicks
more accurately, and a screenshot costs fewer tokens. Use 1920x1080 only with a model that reads a
1920x1080 image at its full size (see [Screenshots and clicks](#screenshots-and-clicks)).

A click test compared the two sizes. A model clicked a 26x17 px button in an `xmessage` window that
almost filled the display, once from a full-display screenshot and once from a window screenshot.
The models were the free OpenCode models with image input (OpenCode 1.18.30, Docker image 0.42.0,
arm64):

| Model | 1920x1080, full display | 1920x1080, window | 1280x800, full display | 1280x800, window |
| --- | --- | --- | --- | --- |
| MiMo v2.6 Flash | Hit | Miss | Hit | Hit |
| DeepSeek v4.1 Flash | Miss | Miss | Hit | Hit |
| GLM 5.3 Flash | Hit | Miss | Hit | Not tested (429) |
| LongCat 2.5 Preview | Miss | Miss | Hit | Hit |
| Muse Spark 1.3 | Miss | Miss | Miss | Hit |
| Nemotron 3.5 Super VL | Miss | Miss | Hit | Hit |
| Space Bunny | Hit | Hit | Hit | Hit |
| **Hits** | **3 of 7** | **1 of 7** | **6 of 7** | **6 of 6** |

Claude and Codex models were not in the test.

An image costs `⌈width / 28⌉ × ⌈height / 28⌉` visual tokens on Claude. A full-display screenshot at
1920x1080 costs about 2 times the tokens of one at 1280x800:

| Display size | Visual tokens of one full-display screenshot |
| --- | --- |
| 1280x720 | 1196 |
| 1280x800 | 1334 |
| 1366x768 | 1372 |
| 1920x1080 | 2691 |
| 2560x1440 | 4784 |

### Screenshots and clicks

The computer use driver (cua-driver, `cua-driver-rs-v0.73.7`) has two screenshots on Linux:

- **One window** (`get_window_state`). The driver makes the image 1.15 megapixels or less, with a long
  edge of 1568 px or less, and changes the x and y of each click back to screen pixels. A 1260x780
  window gets to the model at its full size. A 1900x1060 window gets to the model at 1435x801. Then
  small controls are harder to hit, and some models send the x and y in screen pixels, so the click
  lands outside the control. A window that goes past the edge of the display gives no screenshot.
- **The full display** (`get_desktop_state`). The driver sends the image at its full size and uses
  the x and y of a click as screen pixels. The clicks land correctly only when the model reads the
  image at its full size.

What a model reads of a full-display screenshot at 1920x1080:

| Provider | Image |
| --- | --- |
| Claude 4.7 and later, all Claude 5 models | Full size, up to 2576 px on the long edge and 4784 visual tokens ([Vision](https://platform.claude.com/docs/en/build-with-claude/vision#resolution-and-token-cost)) |
| Codex | Full size: the limit is 2048 px and 2,500 tiles of 32x32 px, and 1920x1080 is 2,040 tiles |
| Grok, Gemini, OpenCode, Cursor, Cline, Pi | Not known |

A 1280x800 screenshot is not made smaller by any Claude or Codex model.

## Phone app

In the phone app, select **Continue with email** and use the email of the account of the server. The
phone then shows all servers of the account. To sign in with a Mobile Connect code instead: a server
has no screen for the code, so `openbot mobile-connect` shows it in the terminal:

1. Sign in the server with `openbot login`.
2. Run `openbot mobile-connect`. In a container, run `docker exec -it <container> openbot mobile-connect`.
3. In the phone app, select **Scan QR code** and scan the code in the terminal.

The code signs the phone in to the account of the server. It works for one sign-in and expires after
two minutes. The phone then shows all servers of the account, and it opens this server first. The
phone connects through the account server and Signal, as the desktop app does. The server publishes
no port.

If the phone app is already connected to the same account from the desktop app, the server is
already in its server list. Remove a phone from the account in the desktop app, in
**Settings > Mobile Connect**.

## Remove

`sudo openbot uninstall` signs out, then removes the service, the units, the AppArmor profile, the
`openbot` command and the server files in `/opt/OpenBot`. It keeps the home folder of the service user
and the keyring in `/srv/openbot-hosted`. The keyring has the key of the encrypted data in that home
folder, so keep or delete the two together. `/srv/openbot-keyring` has a copy of the keyring that only
root can read: the server restores it when an agent damages the keyring (see
[Keyring guard](hosted-servers.md#keyring-guard)). An install with the same `--user` uses them again.
Before you put the data of another server on this computer, delete `/srv/openbot-keyring`. To delete
the data too:

```sh
sudo userdel --remove openbot && sudo rm -rf /srv/openbot-hosted /srv/openbot-keyring
```

The server stays in the server list of the account, offline. Remove it there.

## How it works

`install-server.sh` only downloads the release. It reads `latest-linux.yml`
(`latest-linux-arm64.yml` on arm64) of the latest GitHub release, checks the SHA-512 of the
AppImage, unpacks it and runs `resources/hosting/openbot-server-setup` from that release. So the
install steps always match the build that they install. A release before this feature has no setup
file, and the install stops with a message.

`openbot-server-setup` uses the install steps of a hosted server (`openbot-hosted-update`): it
installs the packages in `packages.txt` and `optional-packages.txt`, copies the release to
`/opt/OpenBot/app`, and installs the scripts, the AppArmor profile and the units. It writes `self`
to `/opt/OpenBot/hosted/mode` and links `/usr/local/bin/openbot`.

apt never removes a package of the computer for OpenBot (`--no-remove`). When a package in
`packages.txt` needs a removal, the install stops. A package in `optional-packages.txt` is skipped
when a command with its name already exists, or when it needs a removal. For example, on Raspberry
Pi OS `pcmanfm-pi` gives the `pcmanfm` command, and the `pcmanfm` package would remove the desktop
of the Pi.

The AppArmor profile (`/etc/apparmor.d/openbot-hosted`) needs AppArmor 4 (`abi <abi/4.0>` and the
`userns` rule). When `/etc/apparmor.d/abi/4.0` does not exist and `apparmor_parser` cannot read the
profile, for example on Debian 12 with AppArmor 3.0, the install does not write the profile and
removes an old copy. These systems do not restrict user namespaces by default, so OpenBot does not need it.

When Ubuntu's `bwrap-userns-restrict` profile is loaded (the default on Ubuntu 26.04), the install
and each start of OpenBot add one rule to `/etc/apparmor.d/local/bwrap-userns-restrict`:
`priority=1 allow pix /** -> &bwrap,`. The Ubuntu profile of `/usr/bin/bwrap` removes all
capabilities from the programs that `bwrap` starts, and the Claude sandbox ("Workspace only") needs
`CAP_SYS_ADMIN` there. With the rule, those programs keep the profile of `bwrap`, for all users of
the computer. `sudo openbot uninstall` removes the rule.

With `mode` set to `self`, `openbot-hosted-server` does not wait for a claim or for a boat desktop.
It starts a D-Bus session with an unlocked keyring, as on a hosted server, and runs OpenBot under
Xvfb with `OPENBOT_SERVER=1`. Main (`src/main/server-mode.ts`) then opens the control socket
`/run/openbot/control.sock` and publishes the host after each sign-in. The
[watchdog](hosted-servers.md#watchdog) also runs: when main stops updating its heartbeat file for 10
minutes, the watchdog stops OpenBot and systemd starts it again.

The server has two Xvfb displays, one in each of two nested `xvfb-run` commands that share one
authority file. The outer one starts the agent display, at the [display size](#display-size), and
the script names it in `OPENBOT_AGENT_DISPLAY`. The inner one starts the display that OpenBot shows
its windows on, at 1280x800. Main gives that display to Computer Use, to remote desktop and to the agent
processes, so an agent's screenshot and remote desktop do not show the OpenBot window. The agent
display has a window manager (Openbox) and a dark background with the OpenBot logo: windows have
title bars, and a right-click on the empty screen opens a menu with a terminal and a file manager. See
[Computer Use and remote desktop](architecture/computer-use.md#agent-display-on-a-server).

Updates work as on a hosted server (see [Updates](hosted-servers.md#updates)): the timer stages a
new release, and it starts at the next boot, or when an owner, an admin or a permitted member
installs it in Server Settings > Updates. When an owner turns on the automatic update switch (it is
off by default), the server also installs it when it is idle. A hosted server always does this, and
also waits until no connected client uses it. `sudo openbot update` stages, stops the service, applies
and starts the service again. When a step fails or a signal stops it, the command completes an
interrupted copy, starts the service, and exits with an error.

## Control socket

The `openbot` command talks to main over HTTP on a Unix socket, with form bodies and `key=value`
text answers, so it needs only `curl`. The routes are `GET /v1/status`, `POST /v1/login/start`,
`POST /v1/login/verify`, `POST /v1/login/claim`, `POST /v1/name`, `POST /v1/mobile-connect` and
`POST /v1/logout`.

Threat model:

- systemd makes `/run/openbot` for the service user with mode 0700, and main makes the socket 0600.
  Main refuses to listen when the directory belongs to another user or other users can enter it. It
  never removes a file at the socket path that is not a socket.
- Only the service user and root can connect. Agents run as the service user and already have full
  access to its files, its keyring and the OpenBot database, so the socket gives them nothing new.
- When root runs `openbot` on a systemd host, the command checks the program that holds the socket
  before it sends a request. It hard links the socket into a new root-only folder in `/run`, so that
  the file cannot change during the request. Then it finds the processes that hold that socket with
  `ss -xlHe src <path>` and `/proc/*/fd`, and it does not read process names. The oldest holder must
  run `/opt/OpenBot/app/openbot`, be in the cgroup of `openbot.service`, and no other process of
  that binary in that cgroup can have started before it. Each other holder must be a child of it
  that runs the same binary: the app holds that state for a short time when it starts a process.
  Otherwise the command stops with "A program that is not OpenBot holds the control socket".
  `sudo openbot restart` starts all processes of the service again. The check needs `ss` from
  `iproute2`, which is in the package list.
- The check also needs the `unix_diag` kernel feature. Without it (for example, the Raspberry Pi
  OS kernel), `ss` reads `/proc/net/unix`, which does not show the file of the socket. Then root
  cannot check the program, so the command stops with exit code 3 and gives the same command for
  the service user (`sudo -u <service user> -H openbot <command>`). The install script then sends the claim
  and its status requests as the service user. `sudo openbot uninstall` cannot sign out first, so it
  tells the user to remove the server in the app.
- In a container, root does not get this check: the root file system can be read-only, and root
  has no `CAP_SYS_PTRACE` to read the files of the app process in `/proc`. The documented commands
  run as the user `openbot`.
- The socket is not a systemd socket unit. Electron 45 does not mark a socket that it gets from
  systemd as close-on-exec, so each process that the app starts would get a copy of it. The
  `runAsNode` fuse is off, so no Node helper can give the app a close-on-exec copy.
- The command does arithmetic only on values that are 1 to 18 digits. It replaces control characters
  in the text of an answer with `?`, and it refuses a Mobile Connect code with control characters
  other than the colors of the QR code renderer.
- Limit: when `kernel.yama.ptrace_scope` is 0, a process can trace the other processes of its user,
  also the app process. The check does not cover that case.
- The socket answers a closed list of requests. It never sends the session token, the sign-in
  code or the claim back, and a value cannot add a line to an answer. A body is at most 4 KiB.
- Server mode starts only in a packaged Linux build with `OPENBOT_SERVER=1`, and never on a hosted
  server, which signs in with its claim.

## Not confirmed

- The full install runs only on Ubuntu 24.04 in tests. On Debian 12 and Debian 13, only the package
  step is tested (`apt-get --dry-run`). Debian 12 names some libraries without the `t64` suffix, and
  the install uses those names.
- Ubuntu 26.04: release 0.48.1 was tested on Ubuntu 26.04.1 arm64 in the Docker image, with
  `BASE=ubuntu:26.04` and the package list without `libminiupnpc17` (the 0.48.1 list stops that
  build). The server started with the Electron sandbox on, `openbot status` answered, and it stopped
  with exit code 0. The install with systemd and a native x86_64 run were not tested.
- Remote desktop on Ubuntu 26.04: the runtime build checks with `ldd` that the x86_64 runtime finds
  all its libraries there (see [Linux runtime](RELEASING.md#linux-runtime-recipe-16)). In the x86_64
  Docker image under emulation, Sunshine and Moonlight Web started. A streamed remote desktop
  session on Ubuntu 26.04 was not tested.
- The full install was not run on a Linux computer before the first release that has the setup
  file. It needs a release build.
- [Display size](#display-size): the display sizes, the warning and the start with a value that is
  not valid were tested in the Docker image. An install with `--display-size` was not run. The click
  test ran only on arm64, with one `xmessage` button and one run for each model, size and screenshot.
  Claude and Codex were not in it. A window past the edge of the display was tested only with
  `xmessage`. The window screenshot limits come from the cua-driver source
  (`platform-linux/src/tools/impl_.rs`, `get_window_state` and `get_desktop_state`), and the Claude
  limits from the Claude docs. The Codex limit comes from `codex-rs/utils/image` and was not checked
  again. It is not known if Claude Code or Codex makes a screenshot smaller before it sends it to
  the model.
- The two displays were tested in an Ubuntu 24.04 container with a stand-in for OpenBot: OpenBot
  gets 1280x800, the agent display the display size, and a process without the authority file cannot
  open the agent display. Computer Use and remote desktop on the agent display were not tested on a
  server.
