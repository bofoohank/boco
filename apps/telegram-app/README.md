# Bot OpenBot cho Telegram

Bot OpenBot trên Telegram là `@meetOpenBot` (bot ID `8630107594`). Ứng dụng OpenBot liên kết cuộc trò chuyện bằng liên kết `t.me` dùng một lần. Cuộc trò chuyện được liên kết với máy chủ OpenBot đã tạo liên kết. Mọi người nhắc bot trong nhóm, trả lời bot hoặc gửi tin nhắn trực tiếp. Agent Telegram Orchestrator trên máy chủ OpenBot đó hỏi agent phù hợp rồi trả lời. Không có mã chạy ở đây; tệp này ghi các cài đặt bot trong @BotFather.

Chỉ Signal (`remote/api`) giữ bot token. Telegram gửi mỗi update cho Signal, rồi Signal gọi Bot API cho các máy chủ. Account Worker (`apps/auth-api`) chỉ giữ bot ID và username. Máy chủ không giữ bí mật Telegram.

## Cài đặt BotFather

Tạo bot bằng `/newbot` trong [@BotFather](https://t.me/BotFather) và sao chép token một lần.

- **Privacy mode** (`/setprivacy`): tắt. Khi bật, Telegram không gửi lời nhắc `@meetOpenBot` thông thường đến bot không phải admin của nhóm, nên chỉ câu trả lời đến được bot. Khi tắt, Telegram gửi mọi tin nhắn trong nhóm đến bot. OpenBot chỉ trả lời lời nhắc, câu trả lời cho bot hoặc tin nhắn trong chuỗi trả lời mà agent đang xử lý. Nhóm phải xóa bot rồi thêm lại để cài đặt mới có hiệu lực. Bot có quyền admin nhận mọi tin nhắn trong cả hai trường hợp.
- **Allow groups**: để bật như mặc định.
- **Commands**: không đặt lệnh. `/start` chỉ là liên kết từ ứng dụng OpenBot; `stop` là một từ hoặc nút, không phải lệnh.
- **Profile photo** (`/setuserpic`): ảnh vuông từ 512×512 trở lên, có nền đặc. Telegram lưu ảnh thành JPEG nên nền trong suốt thành màu đen. Telegram hiển thị ảnh trong hình tròn; giữ logo ở giữa.
- **Name** (`/setname`): `OpenBot`.
- **About** (`/setabouttext`, tối đa 120 ký tự): giữ văn bản sản phẩm sau đây:

  ```
  Your OpenBot AI teammates in Telegram. Mention @meetOpenBot in a group or send a direct message to delegate work.
  ```

- **Description** (`/setdescription`, tối đa 512 ký tự): Telegram hiển thị văn bản này khi cuộc trò chuyện trống. Giữ nguyên văn bản sản phẩm sau đây:

  ```
  OpenBot brings your AI teammates into Telegram.

  Mention @meetOpenBot in a group, reply to it, or send it a direct message to delegate work, follow progress, and get results without leaving the chat.

  Your AI teammates run in your own OpenBot workspace, with distinct roles, instructions, and context. Use them for research, writing, planning, summaries, and daily work. When an action needs approval, OpenBot asks first.

  To start, connect Telegram in the OpenBot app: Marketplace → Apps → Telegram.
  ```

Không tự đặt webhook. Signal đặt nó khi khởi động.

## Bí mật

| Nơi lưu | Tên | Giá trị |
| --- | --- | --- |
| Worker | `TELEGRAM_BOT_ID` | Phần token trước `:`; không phải toàn bộ token. |
| Worker | `TELEGRAM_BOT_USERNAME` | Username không có `@`. |
| Worker | `SLACK_ROUTE_PRIVATE_JWK`, `SLACK_ROUTE_KEY_ID` | Khóa route Slack. Nó cũng ký Telegram route ticket. |
| Signal | `TELEGRAM_BOT_TOKENS` | Bot token dạng `<bot ID>:<secret>`. Ngăn cách bằng dấu phẩy nếu có nhiều bot. |
| Signal | `TELEGRAM_WEBHOOK_SECRET` | Giá trị ngẫu nhiên ít nhất 32 byte. Signal dùng nó để tạo webhook secret của từng bot. |
| Signal | `TELEGRAM_WEBHOOK_ORIGIN` | `https://signal.openbot.run`. Signal đặt webhook của từng bot thành `<origin>/v1/telegram/updates/<bot ID>`. |

Giá trị Worker nằm trong các tệp mã hóa `apps/auth-api/.env.production` và `.env.dev`; giá trị Signal nằm trong `remote/.env.production` đã mã hóa. `scripts/deploy-auth-api.ts` (`bun run api:deploy`) đặt giá trị Worker. Nếu thiếu, các route Telegram trả về 503 `telegram_not_configured`.

Production và development hiện dùng cùng một bot. Một bot chỉ có một webhook, nên kiểm tra cục bộ (xem [docs/messaging.md](../../docs/messaging.md#test-telegram-locally)) chuyển webhook khỏi production. Signal production đặt lại webhook khi khởi động.

Để kiểm tra webhook:

```sh
curl -s "https://api.telegram.org/bot<token>/getWebhookInfo"
```

## Giới hạn của Telegram

- Khi bật privacy mode, lời nhắc thông thường không đến bot nếu bot không phải admin của nhóm. Chỉ câu trả lời cho bot và lệnh đến được. Vì vậy privacy mode được tắt.
- Nhóm cơ bản không có reply thread. OpenBot giữ chuỗi trả lời trong bộ nhớ; sau khi khởi động lại, chuỗi cũ cần lời nhắc hoặc câu trả lời cho bot.
- Nhóm không có tin nhắn riêng tư. Khi người không phải người yêu cầu nhấn nút chấp thuận, bot trả lời trong cuộc trò chuyện.
- Bot có thể gửi và nhận tệp tối đa 20 MB.
- Telegram không gửi lại update. Update đến khi máy chủ ngoại tuyến sẽ mất.

---

# OpenBot Telegram bot

The one OpenBot Telegram bot, `@meetOpenBot` (bot ID `8630107594`). The OpenBot app links a chat
with a one-use `t.me` link, and the chat is linked to the OpenBot server that made the link. People
mention the bot in a group, reply to it, or send it a direct message, and the Telegram Orchestrator
agent on that OpenBot server asks the right agent and answers. No code runs here: this file lists the
settings of the bot in @BotFather.

Only Signal (`remote/api`) has the bot token. Telegram posts each update to Signal, and Signal makes
each Bot API call for the hosts. The account Worker (`apps/auth-api`) has only the bot ID and the
username. Hosts have no Telegram secret.

## BotFather settings

Make the bot with `/newbot` in [@BotFather](https://t.me/BotFather), and copy the token once.

- **Privacy mode** (`/setprivacy`): Disable. With privacy mode on, Telegram does not send a plain
  `@meetOpenBot` mention to a bot that is not an admin of the group, so only replies work there.
  With it off, Telegram sends the bot every message of the group. OpenBot answers only a mention, a
  reply to the bot, or a message of a reply chain that an agent answers. A group must remove the bot
  and add it again before the new setting applies. An admin bot gets every message in both cases.
- **Allow groups**: keep it on (the default).
- **Commands**: set none. `/start` is only the link from the OpenBot app, and `stop` is a word or a
  button, not a command.
- **Profile photo** (`/setuserpic`): a square image of 512×512 or more, with a solid background.
  Telegram stores it as JPEG, so a transparent background becomes black. Telegram shows it in a
  circle: keep the logo in the center.
- **Name** (`/setname`):

  ```
  OpenBot
  ```

- **About** (`/setabouttext`, at most 120 characters):

  ```
  Your OpenBot AI teammates in Telegram. Mention @meetOpenBot in a group or send a direct message to delegate work.
  ```

- **Description** (`/setdescription`, at most 512 characters). Telegram shows it in an empty chat:

  ```
  OpenBot brings your AI teammates into Telegram.

  Mention @meetOpenBot in a group, reply to it, or send it a direct message to delegate work, follow progress, and get results without leaving the chat.

  Your AI teammates run in your own OpenBot workspace, with distinct roles, instructions, and context. Use them for research, writing, planning, summaries, and daily work. When an action needs approval, OpenBot asks first.

  To start, connect Telegram in the OpenBot app: Marketplace → Apps → Telegram.
  ```

Do not set a webhook by hand. Signal sets it when it starts.

## Secrets

| Where | Name | Value |
| --- | --- | --- |
| Worker | `TELEGRAM_BOT_ID` | The part of the token before `:`. Never the token. |
| Worker | `TELEGRAM_BOT_USERNAME` | The username, without `@`. |
| Worker | `SLACK_ROUTE_PRIVATE_JWK`, `SLACK_ROUTE_KEY_ID` | The Slack route key. It signs the Telegram route tickets too. |
| Signal | `TELEGRAM_BOT_TOKENS` | The bot token, `<bot ID>:<secret>`. Comma-separated for more than one bot. |
| Signal | `TELEGRAM_WEBHOOK_SECRET` | A random value of at least 32 bytes. Signal derives the webhook secret of each bot from it. |
| Signal | `TELEGRAM_WEBHOOK_ORIGIN` | `https://signal.openbot.run`. Signal sets each bot's webhook to `<origin>/v1/telegram/updates/<bot ID>`. |

The Worker values are in the encrypted `apps/auth-api/.env.production` and `.env.dev`, and the Signal
values in the encrypted `remote/.env.production`. `scripts/deploy-auth-api.ts` (`bun run api:deploy`)
sets the Worker values. Without them, the Telegram routes answer 503 `telegram_not_configured`.

Production and development use the same bot now. A bot has one webhook, so a local test (see
[docs/messaging.md](../../docs/messaging.md#test-telegram-locally)) moves the webhook from
production. A production Signal sets it back when it starts.

To check the webhook:

```sh
curl -s "https://api.telegram.org/bot<token>/getWebhookInfo"
```

## Limits of Telegram

- With privacy mode on, a plain mention does not reach a bot that is not an admin of the group.
  Only replies to the bot and commands do. This is why privacy mode is off.
- A basic group has no reply threads. OpenBot keeps the reply chain in memory, so after a restart an
  older chain needs a mention or a reply to the bot.
- A group has no private message. When a person who is not the requester presses an approval button,
  the bot answers in the chat.
- A bot can send and receive files of at most 20 MB.
- Telegram does not send an update again. An update that comes while the host is offline is lost.
