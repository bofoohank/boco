# Ứng dụng OpenBot cho Slack

Các dự án Slack CLI cho một ứng dụng OpenBot trên Slack. Workspace cài ứng dụng qua `POST /v2/slack/authorize` và được liên kết với máy chủ OpenBot đã kết nối nó. Mọi người nhắc @OpenBot hoặc gửi tin nhắn trực tiếp. Agent Slack Orchestrator trên máy chủ đó hỏi agent phù hợp rồi trả lời. Không có mã chạy ở đây; mỗi thư mục chỉ chứa manifest.

| Thư mục | Ứng dụng | App ID | Home team | Redirect URL |
| --- | --- | --- | --- | --- |
| `production` | `OpenBot` | `A0C5H5C95NH` | `openbotdev` (`T0C5B1XG542`) | `https://api.openbot.run/v2/slack/callback` |
| `development` | `OpenBot (dev)` | `A0C5G5XGS83` | `openbotdev` (`T0C5B1XG542`) | Test Worker (`bun run deploy:test`) |

`.slack/apps.json` liên kết từng thư mục với ứng dụng. Chạy Slack CLI từ trong thư mục đó.

Ứng dụng production gửi sự kiện và lần nhấn nút đến `https://hooks.openbot.run/v1/slack/events`, nơi chuyển tiếp đến mọi Signal home. Ứng dụng development gửi đến `https://signal.openbot.run/v1/slack/events`. Khi làm việc cục bộ, `bun run dev:slack` in địa chỉ tunnel; đặt địa chỉ đó làm request URL của ứng dụng development trong lúc kiểm tra.

## Áp dụng manifest

Manifest chỉ dùng các bot scope thông thường nên Slack không cần duyệt. Signal phải phục vụ `/v1/slack/events` trước vì Slack kiểm tra request URL.

```sh
cd apps/slack-app/production
slack manifest validate --app A0C5H5C95NH
slack manifest sync --app A0C5H5C95NH
```

Làm tương tự trong `development` với `--app A0C5G5XGS83`. Giữ bot scope giống `SLACK_BOT_SCOPES` trong `packages/contracts/src/slack-app.ts`.

## Cài đặt thủ công

Manifest không đặt được các giá trị sau. Dùng `slack app settings --app <id>`:

- **Basic Information**: sao chép client ID, client secret và signing secret.
  - Worker dùng `SLACK_CLIENT_ID` và `SLACK_CLIENT_SECRET`.
  - Signal dùng `SLACK_SIGNING_SECRET` ở dạng `<app ID>:<signing secret>`, mỗi ứng dụng một mục.
  - Chỉ dùng giá trị của ứng dụng development cho test Worker và `bun run dev:slack`.
- **Basic Information**: đặt biểu tượng ứng dụng.
- **Manage Distribution**: bật phân phối để mọi workspace có thể cài ứng dụng. Xem `LAUNCH.md` để biết khi nào thực hiện.

Không cài ứng dụng vào home team từ trang cài đặt. Workspace cài qua OpenBot.

---

# OpenBot Slack app

Slack CLI projects for the one OpenBot Slack app. A workspace installs it through
`POST /v2/slack/authorize`, and the workspace is linked to the OpenBot server that connected it.
People mention @OpenBot or send it a direct message, and the Slack Orchestrator agent on that server
asks the right agent and answers. No code runs here: each directory holds only the manifest.

| Directory | App | App ID | Home team | Redirect URL |
| --- | --- | --- | --- | --- |
| `production` | `OpenBot` | `A0C5H5C95NH` | `openbotdev` (`T0C5B1XG542`) | `https://api.openbot.run/v2/slack/callback` |
| `development` | `OpenBot (dev)` | `A0C5G5XGS83` | `openbotdev` (`T0C5B1XG542`) | Test Worker (`bun run deploy:test`) |

`.slack/apps.json` links each directory to its app. Run the Slack CLI from inside a directory.

The production app sends events and button presses to `https://hooks.openbot.run/v1/slack/events`,
which reaches every Signal home. The development app sends them to
`https://signal.openbot.run/v1/slack/events`. For local work, `bun run dev:slack` prints a tunnel address: set it as the development app's request URL while
you test.

## Apply a manifest

The manifest uses only normal bot scopes, so Slack does not need to approve anything. Signal must
serve `/v1/slack/events` first: Slack checks the request URL.

```sh
cd apps/slack-app/production
slack manifest validate --app A0C5H5C95NH
slack manifest sync --app A0C5H5C95NH
```

Do the same in `development` with `--app A0C5G5XGS83`. Keep the bot scopes the same as
`SLACK_BOT_SCOPES` in `packages/contracts/src/slack-app.ts`.

## Manual settings

The manifest cannot set these. Use `slack app settings --app <id>`:

- **Basic Information**: copy the client ID, the client secret and the signing secret.
  - The Worker gets `SLACK_CLIENT_ID` and `SLACK_CLIENT_SECRET`.
  - Signal gets `SLACK_SIGNING_SECRET` as `<app ID>:<signing secret>`, one entry for each app.
  - Use the development app's values for the test Worker and for `bun run dev:slack` only.
- **Basic Information**: set the app icon.
- **Manage Distribution**: turn on distribution. When it is on, any workspace can install the app.
  See `LAUNCH.md` for when to do this.

Do not install the app in its home team from the settings page. Workspaces install it through OpenBot.
