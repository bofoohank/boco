# Ứng dụng OpenBot cho Discord

Đây là ứng dụng OpenBot trên Discord. Một Discord server cài ứng dụng qua `POST /v2/discord/authorize` và được liên kết với máy chủ OpenBot đã kết nối nó. Mọi người nhắc @OpenBot trong kênh. Agent Discord Orchestrator trên máy chủ OpenBot đó hỏi agent phù hợp rồi trả lời. Không có mã chạy ở đây; tệp này ghi các cài đặt trong Discord Developer Portal.

Chỉ Signal (`remote/api`) giữ bot token. Signal giữ kết nối Gateway của bot và thực hiện các lệnh gọi Discord cho máy chủ. Account Worker (`apps/auth-api`) giữ client secret để cài ứng dụng. Máy chủ không giữ bí mật Discord.

## Cài đặt trong Developer Portal

Tạo một ứng dụng production và một ứng dụng development tại <https://discord.com/developers/applications>.

- **General Information**: đặt tên `OpenBot` hoặc `OpenBot (dev)`, biểu tượng và mô tả. Không đặt **Interactions Endpoint URL** vì Signal nhận lần nhấn nút qua Gateway.
- **Installation**: chỉ chọn **Guild Install**. Đặt **Install Link** là **None**; server cài ứng dụng qua OpenBot.
- **OAuth2 → Redirects**: thêm `https://api.openbot.run/v2/discord/callback`, hoặc `/v2/discord/callback` của test Worker cho ứng dụng development.
- **Bot**:
  - Tắt **Public Bot** cho đến khi phát hành. Khi tắt, chỉ chủ ứng dụng mới thêm bot vào server được.
  - Tắt **Requires OAuth2 Code Grant**.
  - Bật **Message Content Intent**, để các privileged intent khác ở trạng thái tắt. Khi bật, OpenBot đọc tin nhắn mà người dùng trả lời và các tin nhắn trước đó trong cuộc trò chuyện. Signal yêu cầu intent này theo mặc định. Bot đã được xác minh hoặc có mặt trong ít nhất 100 server cần Discord chấp thuận intent này trước.
  - Chọn **Reset Token** và sao chép bot token một lần.

Quy trình cài đặt yêu cầu các quyền trong `DISCORD_BOT_PERMISSIONS` (`packages/contracts/src/discord-app.ts`): xem kênh, gửi tin nhắn và tin nhắn trong thread, nhúng liên kết, đính kèm tệp, đọc lịch sử tin nhắn và thêm phản ứng. Signal yêu cầu các intent trong `DISCORD_GATEWAY_INTENTS`: guilds, guild messages và direct messages. Nó thêm `DISCORD_MESSAGE_CONTENT_INTENT` trừ khi `DISCORD_MESSAGE_CONTENT` là `false`.

## Bí mật

| Nơi lưu | Tên | Giá trị |
| --- | --- | --- |
| Worker | `DISCORD_CLIENT_ID` | Application ID. |
| Worker | `DISCORD_CLIENT_SECRET` | **OAuth2 → Client Secret**. |
| Worker | `DISCORD_STATE_SECRET` | Giá trị ngẫu nhiên ít nhất 32 byte. Dùng để ký `state` khi cài. |
| Worker | `DISCORD_ROUTE_PRIVATE_JWK`, `DISCORD_ROUTE_KEY_ID` | Khóa ES256 ký route ticket. Đặt khóa công khai trong `REMOTE_TICKET_PUBLIC_JWKS`. |
| Signal | `DISCORD_BOT_TOKEN` | Bot token. |
| Signal | `DISCORD_APPLICATION_ID` | Application ID. |
| Signal | `DISCORD_MESSAGE_CONTENT` | Tùy chọn. `false` ngăn Signal yêu cầu Message Content intent. Đây không phải bí mật. |

`scripts/deploy-auth-api.ts` (`bun run --cwd apps/auth-api deploy`) đặt bí mật Worker khi chúng có trong môi trường. Nếu thiếu, các route Discord trả về 503 `discord_not_configured`. Nếu thiếu các giá trị Signal, Signal không giữ kết nối Gateway và các lệnh gọi Discord trả về 503 `unavailable`; Slack và truy cập từ xa vẫn hoạt động.

Một Signal giữ một bot token, nên một Signal chỉ phục vụ một ứng dụng Discord. Dùng Signal riêng cho ứng dụng development.

## Giới hạn của Discord

- Discord không có thread của các câu trả lời. Cuộc trò chuyện là chuỗi câu trả lời; OpenBot trả lời tin nhắn đầu tiên để mỗi câu trả lời cho bài đăng OpenBot xác định được cuộc trò chuyện.
- Chỉ tin nhắn nhắc OpenBot mới đến bot. Câu trả lời giữ lời nhắc khi **@ ON** vẫn bật, như mặc định.
- Nếu không có Message Content intent, Discord chỉ đưa cho OpenBot văn bản của tin nhắn nhắc bot. OpenBot không thấy tin nhắn mà người dùng trả lời hoặc các tin nhắn khác trong kênh. Nếu Discord từ chối intent, Signal ghi một dòng nhật ký và kết nối mà không dùng intent đó.
- Nếu server có danh sách role, OpenBot bỏ qua lời nhắc từ thành viên không có role nào trong danh sách.
- Tin nhắn trực tiếp đến OpenBot nhận một câu trả lời cố định. Tin nhắn trực tiếp không có server, nên Signal không tìm được máy chủ OpenBot để trả lời.
- Bài đăng của agent (`messaging_post`) có tối đa 10 embed và tổng văn bản embed tối đa 6.000 ký tự. Chỉ bài đăng mới có embed; bản sửa và câu trả lời trong cuộc trò chuyện chỉ có văn bản.
- Discord giới hạn tệp của bot ở 10 MB trừ khi server có boost level cao hơn. OpenBot gửi tối đa 10 MB cho mỗi tệp.
- Discord yêu cầu xác minh trước khi bot có mặt trong hơn 100 server.

---

# OpenBot Discord app

The one OpenBot Discord app. A Discord server installs it through `POST /v2/discord/authorize`, and
the server (a guild) is linked to the OpenBot server that connected it. People mention @OpenBot in a
channel, and the Discord Orchestrator agent on that OpenBot server asks the right agent and answers.
No code runs here: this file lists the settings of the app in the Discord Developer Portal.

Only Signal (`remote/api`) has the bot token. Signal keeps the bot's Gateway connection and makes
each Discord call for the hosts. The account Worker (`apps/auth-api`) has the client secret for the
install. Hosts have no Discord secret.

## Developer Portal settings

Make one application for production and one for development at
<https://discord.com/developers/applications>.

- **General Information**: set the name `OpenBot` (or `OpenBot (dev)`), the icon and the
  description. Do not set an **Interactions Endpoint URL**: Signal receives button presses through
  the Gateway.
- **Installation**: select **Guild Install** only. Set **Install Link** to **None**: servers install
  the app through OpenBot.
- **OAuth2 → Redirects**: add `https://api.openbot.run/v2/discord/callback`, or the test Worker's
  `/v2/discord/callback` for the development app.
- **Bot**:
  - Turn off **Public Bot** until the launch. When it is off, only the owner of the application can
    add the bot to a server.
  - Turn off **Requires OAuth2 Code Grant**.
  - Turn on **Message Content Intent**, and leave the other privileged intents off. With it,
    OpenBot reads the message that a person replies to and the earlier messages of a conversation.
    Signal asks for it by default. A bot that is verified, or in 100 or more servers, needs
    Discord's approval for the intent first.
  - Select **Reset Token** and copy the bot token once.

The install asks for the permissions in `DISCORD_BOT_PERMISSIONS`
(`packages/contracts/src/discord-app.ts`): view channels, send messages, send messages in threads,
manage threads, embed links, attach files, read message history and add reactions. Manage threads
lets an agent rename, lock, close, pin, tag and delete forum posts (`messaging_change_post`). Discord
does not add a new permission to an install that exists: a Discord admin gives it to the OpenBot
role in **Server Settings → Roles**, or installs the app again. Signal asks for the intents in
`DISCORD_GATEWAY_INTENTS`: guilds, guild messages and direct messages, and adds
`DISCORD_MESSAGE_CONTENT_INTENT` unless `DISCORD_MESSAGE_CONTENT` is `false`.

## Secrets

| Where | Name | Value |
| --- | --- | --- |
| Worker | `DISCORD_CLIENT_ID` | The application ID. |
| Worker | `DISCORD_CLIENT_SECRET` | **OAuth2 → Client Secret**. |
| Worker | `DISCORD_STATE_SECRET` | A random value of at least 32 bytes. It signs the install `state`. |
| Worker | `DISCORD_ROUTE_PRIVATE_JWK`, `DISCORD_ROUTE_KEY_ID` | An ES256 key that signs route tickets. Put its public key in `REMOTE_TICKET_PUBLIC_JWKS`. |
| Signal | `DISCORD_BOT_TOKEN` | The bot token. |
| Signal | `DISCORD_APPLICATION_ID` | The application ID. |
| Signal | `DISCORD_MESSAGE_CONTENT` | Optional. `false` stops Signal asking for the Message Content intent. Not a secret. |

`scripts/deploy-auth-api.ts` (`bun run --cwd apps/auth-api deploy`) sets the Worker secrets when they are in the environment. Without them, the
Discord routes answer 503 `discord_not_configured`. Without the Signal values, Signal keeps no Gateway
connection and Discord calls answer 503 `unavailable`; Slack and remote access continue to work.

One Signal holds one bot token, so one Signal serves one Discord application. Use a separate Signal
for the development application.

## Limits of Discord

- Discord has no thread of replies. A conversation is a chain of replies, and OpenBot replies to the
  first message of it, so that each reply to an OpenBot post names the conversation.
- Only a message that mentions OpenBot reaches it. A reply keeps the mention when its **@ ON**
  setting stays on (the default).
- Without the Message Content intent, Discord gives OpenBot the text only of a message that
  mentions it, so OpenBot does not see the message that a person replies to or the other messages
  of the channel. When Discord refuses the intent, Signal logs one line and connects without it.
- When a server has a list of roles, OpenBot ignores a mention from a member who has none of them.
- A direct message to OpenBot gets one fixed answer: a direct message has no server, so Signal cannot
  find the OpenBot server that answers it.
- An agent's post (`messaging_post`) can have at most 10 embeds, with 6,000 characters of embed text
  in all. Only a new post has embeds: an edit and the answer in a conversation have text only.
- Discord limits a bot's file to 10 MB unless the server has a higher boost level. OpenBot sends at
  most 10 MB for each file.
- Discord asks for verification before a bot can be in more than 100 servers.
