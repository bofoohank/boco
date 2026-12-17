# Tự lưu trữ dịch vụ truy cập từ xa

Hướng dẫn này cho biết cách tự chạy dịch vụ tài khoản (Account API Worker), Signal và TURN để truy cập từ xa. Hãy dùng khi bạn không muốn `api.openbot.run` và `signal.openbot.run` xử lý tài khoản và việc thiết lập kết nối của mình.

Worker của BO&CO không cấp ticket cho Signal khác. Ticket cho phép truy cập máy chủ và được ký bằng khóa của chúng tôi, nên ticket cho Signal của bạn cũng sẽ mở Signal của chúng tôi. Vì vậy, Signal tự lưu trữ cần dịch vụ tài khoản tự lưu trữ với bộ khóa riêng. Xem [issue #1263](https://github.com/openbot-hub/openbot/issues/1263).

## Điều thay đổi

- Tài khoản trên dịch vụ của bạn tách biệt với tài khoản trên `openbot.run`. Mỗi người cần đăng nhập lại.
- Mỗi máy tính và điện thoại kết nối đến máy chủ phải dùng cùng dịch vụ.
- Trong [plugin Obsidian](../apps/obsidian-plugin/README.md), mở **Account service URL** trước khi đăng nhập. Nhập origin HTTPS của dịch vụ, ví dụ `https://api.example.com`. Dịch vụ cung cấp địa chỉ Signal.
- Lời mời là liên kết `openbot://join`. Sao chép liên kết từ ứng dụng và tự gửi. Ứng dụng không gửi email mời.
- Web client tại `openbot.run/app` không hoạt động với dịch vụ của bạn.
- Máy chủ lưu trữ bởi BO&CO, BO&CO GitHub App, Slack, bot Telegram của BO&CO và iPhone Live Activity relay sẽ tắt. Chúng cần các bí mật chỉ BO&CO nắm giữ.
- Các kết nối mạng khác trong [PRIVACY.md](../PRIVACY.md) không đổi.

## Bạn cần có

- Tài khoản Cloudflare có Workers, D1, R2 và một tên miền trên Cloudflare.
- Máy chủ Linux có Docker Engine, Docker Compose và địa chỉ IPv4 công khai cố định. Xem [yêu cầu của Signal production](../remote/README.md#production-requirements) để biết cổng và DNS.
- Tài khoản SMTP hỗ trợ TLS trên cổng 465. Đăng nhập gửi mã dùng một lần qua email.
- Bản sao kho của bản phát hành BO&CO bạn đang chạy và [Bun](https://bun.sh).

Trong các ví dụ, dịch vụ tài khoản là `api.example.com`, Signal là `signal.example.com`, TURN là `turn.example.com`. Hãy dùng tên của bạn.

## 1. Tạo khóa

Chạy lệnh sau từ thư mục gốc của kho. Lệnh in cặp khóa ticket:

```sh
bun -e 'const { generateKeyPairSync } = require("node:crypto"); const kid = "self-hosted-1"; const meta = { kid, alg: "ES256", use: "sig" }; const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" }); console.log(`REMOTE_TICKET_KEY_ID=${kid}`); console.log(`REMOTE_TICKET_PRIVATE_JWK=\x27${JSON.stringify({ ...privateKey.export({ format: "jwk" }), ...meta })}\x27`); console.log(`REMOTE_TICKET_PUBLIC_JWKS=\x27${JSON.stringify({ keys: [{ ...publicKey.export({ format: "jwk" }), ...meta }] })}\x27`);'
```

Tạo mỗi bí mật khác bằng `openssl rand -base64 48`:

| Bí mật | Nơi dùng |
| --- | --- |
| `REMOTE_AUTH_WEBHOOK_SECRET` | Worker và Signal. Dùng cùng một giá trị. |
| `SKILLS_ADMIN_TOKEN`, `SITE_REPORT_HASH_SECRET` | Worker |
| `REMOTE_SESSION_SECRET`, `TURN_SHARED_SECRET`, `REMOTE_METRICS_TOKEN` | Signal |

Giữ kín JWK riêng. Người có khóa này có thể mở mọi máy chủ dùng dịch vụ của bạn.

## 2. Triển khai dịch vụ tài khoản

1. Cài phần phụ thuộc và đăng nhập Cloudflare:

   ```sh
   bun install --frozen-lockfile
   cd apps/auth-api
   bunx wrangler login
   bunx wrangler d1 create openbot-auth
   bunx wrangler r2 bucket create openbot-avatars
   bunx wrangler r2 bucket create openbot-skills
   bunx wrangler r2 bucket create openbot-sites
   ```

2. Sửa cấp cao nhất của `apps/auth-api/wrangler.jsonc`. Không sửa phần `env`.
   - `routes`: thay tất cả mục bằng `{ "pattern": "api.example.com", "custom_domain": true }`.
   - `d1_databases`: đặt `database_id` thành ID mà `d1 create` in ra.
   - `r2_buckets`: đặt tên bucket nếu bạn dùng tên khác.
   - `vars`:
     - `EMAIL_SMTP_HOST`, `EMAIL_SMTP_PORT`, `EMAIL_SMTP_USERNAME`, `EMAIL_FROM`: tài khoản SMTP của bạn.
     - `EMAIL_SMTP_OVERFLOW_USERNAME`, `EMAIL_SMTP_OVERFLOW_2_USERNAME`, `EMAIL_SMTP_OVERFLOW_3_USERNAME`: để trống hoặc đặt hộp thư dự phòng khi tài khoản SMTP từ chối thư. Nếu host khác, thêm nó sau dấu phẩy trong `EMAIL_SMTP_HOST`.
     - `EMAIL_REPLY_TO`: hộp thư nhận phản hồi và thư từ biểu mẫu liên hệ; để trống để dùng `EMAIL_FROM`.
     - `EMAIL_LICENSE_FROM`: người gửi email giấy phép; để trống để dùng `EMAIL_FROM`.
     - `EMAIL_LICENSE_REPLY_TO`: địa chỉ nhận phản hồi email giấy phép; để trống để dùng địa chỉ người gửi.
     - `REMOTE_TICKET_KEY_ID`: ID khóa ở bước 1.
     - `REMOTE_SIGNAL_URL`: `wss://signal.example.com/v1/signal`.
     - `REMOTE_AUTH_WEBHOOK_URL`: `https://signal.example.com/internal/auth-events`.
     - `HOSTED_SERVERS_ENABLED`: `"false"`.

3. Đặt bí mật Worker trong `apps/auth-api/.env.self-hosted`. Git bỏ qua tên tệp này.

   ```sh
   EMAIL_SMTP_PASSWORD=...
   SKILLS_ADMIN_TOKEN=...
   SITE_REPORT_HASH_SECRET=...
   REMOTE_TICKET_PRIVATE_JWK='{"kty":"EC",...}'
   REMOTE_TICKET_PUBLIC_JWKS='{"keys":[...]}'
   REMOTE_AUTH_WEBHOOK_SECRET=...
   ```

4. Triển khai. Script đặt bí mật, áp dụng migration D1, tạo bản build và triển khai Worker:

   ```sh
   bunx dotenvx run -f .env.self-hosted -- bun ../../scripts/deploy-auth-api.ts
   ```

5. Kiểm tra dịch vụ. Mỗi lệnh phải trả về `200`:

   ```sh
   curl -fsS https://api.example.com/health/live
   curl -fsS https://api.example.com/.well-known/jwks.json
   ```

## 3. Chạy Signal và TURN

1. Sao chép `remote/.env.example` thành `remote/.env.self-hosted` và đặt:
   - `SIGNAL_DOMAIN`, `TURN_DOMAIN`, `TURN_PUBLIC_IP`, `ACME_EMAIL`.
   - `CLOUDFLARE_DNS_API_TOKEN`: token có quyền sửa DNS của zone để cấp chứng chỉ.
   - `REMOTE_TICKET_JWKS_URL`: `https://api.example.com/.well-known/jwks.json`.
   - `REMOTE_CONTROL_PLANE_URL`: `https://api.example.com`.
   - Các bí mật Signal ở bước 1.
   - Để trống `SLACK_SIGNING_SECRET`, `GITHUB_WEBHOOK_SECRET`, `DISCORD_BOT_TOKEN`, `DISCORD_APPLICATION_ID` và các giá trị `TELEGRAM_*`.

   Nếu reverse proxy đã dùng cổng 443, xem thêm [ghi chú về reverse proxy](../remote/README.md#production-requirements).

2. Chạy dịch vụ và kiểm tra Signal:

   ```sh
   docker compose -f remote/compose.yaml --env-file remote/.env.self-hosted up -d --build
   curl -fsS https://signal.example.com/health/ready
   ```

## 4. Chạy ứng dụng

Làm trên mỗi máy chủ và máy client.

1. Nếu trước đây bạn đã đăng nhập `openbot.run`, hãy đăng xuất. Nếu không, ứng dụng sẽ gửi session token cũ đến dịch vụ của bạn.
2. Thoát ứng dụng rồi mở lại với hai biến sau. `OPENBOT_REMOTE_SIGNAL_URL` phải bằng `REMOTE_SIGNAL_URL` của Worker.

   macOS:

   ```sh
   OPENBOT_AUTH_API_URL=https://api.example.com \
   OPENBOT_REMOTE_SIGNAL_URL=wss://signal.example.com/v1/signal \
   /Applications/OpenBot.app/Contents/MacOS/OpenBot
   ```

   Linux:

   ```sh
   OPENBOT_AUTH_API_URL=https://api.example.com \
   OPENBOT_REMOTE_SIGNAL_URL=wss://signal.example.com/v1/signal \
   ./OpenBot-<version>-x86_64.AppImage
   ```

   Windows (PowerShell):

   ```powershell
   $env:OPENBOT_AUTH_API_URL = "https://api.example.com"
   $env:OPENBOT_REMOTE_SIGNAL_URL = "wss://signal.example.com/v1/signal"
   & "$env:LOCALAPPDATA\Programs\OpenBot\OpenBot.exe"
   ```

   Đây là thư mục cài đặt mặc định. Nếu bạn chọn thư mục khác khi cài, hãy dùng thư mục đó.

3. Đăng nhập bằng email. Mã đến từ tài khoản SMTP của bạn.
4. Để kết nối iPhone, quét mã QR kết nối từ ứng dụng trên máy tính. Điện thoại sau đó dùng dịch vụ của máy tính đó. Đăng nhập bằng email trên điện thoại luôn dùng `openbot.run`, nên không kết nối được dịch vụ tự lưu trữ.

Đặt các biến mỗi khi mở ứng dụng. Nếu không, ứng dụng dùng `openbot.run` và gửi session token của bạn đến đó. Để trở lại `openbot.run`, hãy đăng xuất trước.

Ứng dụng không khởi động và hiển thị lỗi nếu `OPENBOT_REMOTE_SIGNAL_URL` không phải URL `wss:`, có tên người dùng hoặc mật khẩu, hoặc được đặt khi không có `OPENBOT_AUTH_API_URL`.

## Cập nhật

Sau mỗi bản cập nhật BO&CO, lấy cùng bản phát hành, giữ các thay đổi trong `wrangler.jsonc` và triển khai lại Worker. Lệnh triển khai áp dụng migration D1 mới. Sau đó tạo lại Signal với cùng lệnh `docker compose`.

---

# Self-hosted remote access

This guide tells you how to run your own account service (the Account API Worker), Signal and TURN
for remote access. Use it when you do not want `api.openbot.run` and `signal.openbot.run` to carry
your account and connection set-up.

Our Worker does not issue a ticket for another Signal. A ticket gives access to a host, and our key
signs it, so a ticket for your Signal would also open our Signal. Thus a self-hosted Signal needs a
self-hosted account service with its own keys. See
[issue #1263](https://github.com/openbot-hub/openbot/issues/1263).

## What changes

- Accounts on your service are separate from accounts on `openbot.run`. Each person signs in again.
- Each desktop and phone that connects to a host must use the same service.
- In the [Obsidian plugin](../apps/obsidian-plugin/README.md), open **Account service URL**
  before sign-in. Enter the HTTPS origin of your account service, for example
  `https://api.example.com`. The service supplies the Signal address.
- Invitations are `openbot://join` links. Copy a link from the app and send it yourself. The app
  does not send an invitation by email.
- The browser client at `openbot.run/app` does not work with your service.
- Hosted servers, the BO&CO GitHub App, Slack, the BO&CO Telegram bot and the iPhone Live
  Activity relay stay off. Each needs secrets that only we have.
- The other network connections in [PRIVACY.md](../PRIVACY.md) do not change.

## What you need

- A Cloudflare account with Workers, D1 and R2, and a domain on Cloudflare.
- A Linux server with Docker Engine, Docker Compose and a static public IPv4 address. See the
  [Signal production requirements](../remote/README.md#production-requirements) for ports and DNS.
- An SMTP account that accepts TLS on port 465. Sign-in sends a one-time code by email.
- A clone of the BO&CO release that you run, and [Bun](https://bun.sh).

In the examples, the account service is `api.example.com`, Signal is `signal.example.com` and TURN is
`turn.example.com`. Use your own names.

## 1. Make the keys

Run this command from the repository root. It prints the ticket key pair:

```sh
bun -e 'const { generateKeyPairSync } = require("node:crypto"); const kid = "self-hosted-1"; const meta = { kid, alg: "ES256", use: "sig" }; const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" }); console.log(`REMOTE_TICKET_KEY_ID=${kid}`); console.log(`REMOTE_TICKET_PRIVATE_JWK=\x27${JSON.stringify({ ...privateKey.export({ format: "jwk" }), ...meta })}\x27`); console.log(`REMOTE_TICKET_PUBLIC_JWKS=\x27${JSON.stringify({ keys: [{ ...publicKey.export({ format: "jwk" }), ...meta }] })}\x27`);'
```

Make each other secret with `openssl rand -base64 48`:

| Secret | Where |
| --- | --- |
| `REMOTE_AUTH_WEBHOOK_SECRET` | Worker and Signal. Use the same value on both. |
| `SKILLS_ADMIN_TOKEN`, `SITE_REPORT_HASH_SECRET` | Worker |
| `REMOTE_SESSION_SECRET`, `TURN_SHARED_SECRET`, `REMOTE_METRICS_TOKEN` | Signal |

Keep the private JWK secret. With it, a person can open each host that uses your service.

## 2. Deploy the account service

1. Install the dependencies and sign in to Cloudflare:

   ```sh
   bun install --frozen-lockfile
   cd apps/auth-api
   bunx wrangler login
   bunx wrangler d1 create openbot-auth
   bunx wrangler r2 bucket create openbot-avatars
   bunx wrangler r2 bucket create openbot-skills
   bunx wrangler r2 bucket create openbot-sites
   ```

2. Edit the top level of `apps/auth-api/wrangler.jsonc`. Do not change the `env` section.
   - `routes`: replace all entries with `{ "pattern": "api.example.com", "custom_domain": true }`.
   - `d1_databases`: set `database_id` to the ID that `d1 create` printed.
   - `r2_buckets`: set the bucket names, if you used other names.
   - `vars`:
     - `EMAIL_SMTP_HOST`, `EMAIL_SMTP_PORT`, `EMAIL_SMTP_USERNAME`, `EMAIL_FROM`: your SMTP account.
     - `EMAIL_SMTP_OVERFLOW_USERNAME`, `EMAIL_SMTP_OVERFLOW_2_USERNAME`, `EMAIL_SMTP_OVERFLOW_3_USERNAME`:
       empty, or backup mailboxes that send when the SMTP account refuses a message. Put their host
       after a comma in `EMAIL_SMTP_HOST` when it is not the same host.
     - `EMAIL_REPLY_TO`: the inbox for replies and contact form messages, or empty to use `EMAIL_FROM`.
     - `EMAIL_LICENSE_FROM`: the sender of license emails, or empty to use `EMAIL_FROM`.
     - `EMAIL_LICENSE_REPLY_TO`: the address for replies to license emails, or empty to use their sender.
     - `REMOTE_TICKET_KEY_ID`: the key ID from step 1.
     - `REMOTE_SIGNAL_URL`: `wss://signal.example.com/v1/signal`.
     - `REMOTE_AUTH_WEBHOOK_URL`: `https://signal.example.com/internal/auth-events`.
     - `HOSTED_SERVERS_ENABLED`: `"false"`.

3. Put the Worker secrets in `apps/auth-api/.env.self-hosted`. Git ignores this file name.

   ```sh
   EMAIL_SMTP_PASSWORD=...
   SKILLS_ADMIN_TOKEN=...
   SITE_REPORT_HASH_SECRET=...
   REMOTE_TICKET_PRIVATE_JWK='{"kty":"EC",...}'
   REMOTE_TICKET_PUBLIC_JWKS='{"keys":[...]}'
   REMOTE_AUTH_WEBHOOK_SECRET=...
   ```

4. Deploy. The script puts the secrets, applies the D1 migrations, builds and deploys the Worker:

   ```sh
   bunx dotenvx run -f .env.self-hosted -- bun ../../scripts/deploy-auth-api.ts
   ```

5. Check the service. Each command must return `200`:

   ```sh
   curl -fsS https://api.example.com/health/live
   curl -fsS https://api.example.com/.well-known/jwks.json
   ```

## 3. Start Signal and TURN

1. Copy `remote/.env.example` to `remote/.env.self-hosted` and set these values:
   - `SIGNAL_DOMAIN`, `TURN_DOMAIN`, `TURN_PUBLIC_IP`, `ACME_EMAIL`.
   - `CLOUDFLARE_DNS_API_TOKEN`: a token with DNS edit access to your zone, for the certificates.
   - `REMOTE_TICKET_JWKS_URL`: `https://api.example.com/.well-known/jwks.json`.
   - `REMOTE_CONTROL_PLANE_URL`: `https://api.example.com`.
   - The Signal secrets from step 1.
   - Leave `SLACK_SIGNING_SECRET`, `GITHUB_WEBHOOK_SECRET`, `DISCORD_BOT_TOKEN`, `DISCORD_APPLICATION_ID` and the
     `TELEGRAM_*` values empty.

   If a reverse proxy already uses port 443, also set the values in
   [the reverse proxy notes](../remote/README.md#production-requirements).

2. Start the services and check Signal:

   ```sh
   docker compose -f remote/compose.yaml --env-file remote/.env.self-hosted up -d --build
   curl -fsS https://signal.example.com/health/ready
   ```

## 4. Start the app

Do these steps on each computer that hosts or connects.

1. If you signed in to `openbot.run` before, sign out in the app. Otherwise the app sends the old
   session token to your service.
2. Quit the app. Then start it with the two variables. `OPENBOT_REMOTE_SIGNAL_URL` must be equal to
   the `REMOTE_SIGNAL_URL` of your Worker.

   macOS:

   ```sh
   OPENBOT_AUTH_API_URL=https://api.example.com \
   OPENBOT_REMOTE_SIGNAL_URL=wss://signal.example.com/v1/signal \
   /Applications/OpenBot.app/Contents/MacOS/OpenBot
   ```

   Linux:

   ```sh
   OPENBOT_AUTH_API_URL=https://api.example.com \
   OPENBOT_REMOTE_SIGNAL_URL=wss://signal.example.com/v1/signal \
   ./OpenBot-<version>-x86_64.AppImage
   ```

   Windows (PowerShell):

   ```powershell
   $env:OPENBOT_AUTH_API_URL = "https://api.example.com"
   $env:OPENBOT_REMOTE_SIGNAL_URL = "wss://signal.example.com/v1/signal"
   & "$env:LOCALAPPDATA\Programs\OpenBot\OpenBot.exe"
   ```

   This is the default install folder. If you chose a different folder in the installer, use it.

3. Sign in with an email address. The code comes from your SMTP account.
4. To connect an iPhone, scan the connection QR code from the desktop app. The phone then uses the
   service of that desktop. Email sign-in on the phone always uses `openbot.run`, so it cannot
   connect to a self-hosted service.

Set the variables each time that you start the app. Without them, the app uses `openbot.run` and
sends your session token there. To go back to `openbot.run`, sign out first.

The app does not start, and shows an error, if `OPENBOT_REMOTE_SIGNAL_URL` is not a `wss:` URL, has
a user name or password, or is set without `OPENBOT_AUTH_API_URL`.

## Updates

After each BO&CO update, pull the same release, keep your `wrangler.jsonc` changes and deploy the
Worker again. The deploy applies the new D1 migrations. Then rebuild Signal with the same
`docker compose` command.
