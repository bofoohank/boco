# API cho script cục bộ

Script trên máy đang chạy BO&CO có thể gửi tin nhắn cho agent, chờ câu trả lời, chạy routine, đọc câu hỏi và yêu cầu chấp thuận đang chờ, gửi phản hồi, đổi mô hình, tài khoản nhà cung cấp, hồ sơ và chỉ dẫn của agent, quản lý routine, tạo agent cùng nhóm và bắt đầu cuộc trò chuyện mới với agent. Bật **Local scripts** cho từng agent mà phần tích hợp cần dùng. Dùng API này cho cầu nối Slack cục bộ, để báo kết quả build hoặc giao việc cho agent từ terminal.

```sh
long-job; curl -sS -X POST "$(cat "$OPENBOT_AUTOMATION/url")/v1/agents/<agentId>/routines/<routineId>/run" \
  -H @"$OPENBOT_AUTOMATION/headers" \
  -H 'Content-Type: application/json' \
  -d '{"payload":"long-job ended with code 0"}'
```

BO&CO không đặt `$OPENBOT_AUTOMATION`. Nó đại diện cho thư mục bên dưới.

## Dòng lệnh

`boco-cli` dùng API này nên bạn không cần tự viết yêu cầu. Nó cần Node 18 trở lên. BO&CO đặt nó trong thư mục resources:

- macOS: `/Applications/BO&CO.app/Contents/Resources/cli/boco-cli.mjs`
- Linux: `resources/cli/boco-cli.mjs` trong thư mục cài đặt (với AppImage, sao chép nó ra khỏi image)
- Windows: `resources\cli\boco-cli.mjs` trong thư mục cài đặt. Thư mục mặc định là `%LOCALAPPDATA%\Programs\BO&CO`.

```sh
alias boco-cli='node "/Applications/BO&CO.app/Contents/Resources/cli/boco-cli.mjs"'
boco-cli list                                    # the agents with Local scripts on
boco-cli run "Ada" "Run the tests and tell me what failed" --wait
boco-cli run "Ada" - --wait --json < task.md     # the task from standard input, one JSON answer
boco-cli status "Ada" <deliveryId>               # a delivery that an earlier run left
boco-cli agent set-account "Ada" <accountId>     # or "default" for the provider's own sign-in
boco-cli agent set-model "Ada" claude-opus-5-5 --effort high
boco-cli agent new-chat "Ada"                    # the agent forgets the chat; its setup stays
boco-cli agent create "Ada" "Rex" --description "Reviews PRs" --task "Review open PRs"
boco-cli agent profile "Ada" --title "Lead" --description "Plans the work"
boco-cli agent instructions "Ada"                # prints AGENTS.md
boco-cli agent instructions "Ada" --set notes.md # replaces it; "-" reads standard input
boco-cli routine list "Ada"
boco-cli routine create "Ada" "Standup" --instruction "Post the plan" --schedule '{"kind":"daily","time":"09:00"}'
boco-cli routine update "Ada" <routineId> --pause # or --resume, --name, --instruction, --schedule
boco-cli routine delete "Ada" <routineId>
```

`<agent>` là agent ID hoặc tên, không phân biệt chữ hoa chữ thường. Nếu không có `--wait`, `run` trả về khi tin nhắn đã vào hàng đợi. Với `--wait`, lệnh in câu trả lời khi lượt chạy kết thúc. `--timeout` (`90s`, `5m`, `2h`; mặc định `30m`) chỉ dừng chờ, không dừng công việc. `--id <key>` là khóa dùng khi gửi lại tin nhắn (xem `POST /v1/agents/:agentId/messages`); nếu thiếu, mỗi lần chạy gửi tin nhắn mới. Với `--json`, đầu ra là một đối tượng JSON, kể cả khi lỗi (`{ "ok": false, "exitCode", "error" }`).

| Mã thoát | Ý nghĩa |
| --- | --- |
| 0 | Xong. Với `run --wait`, lượt chạy đã hoàn tất. |
| 1 | Lượt chạy lỗi, bị dừng hoặc hủy; BO&CO từ chối yêu cầu; hoặc không biết delivery. |
| 2 | Dòng lệnh sai hoặc có hai agent trùng tên. |
| 3 | Agent đang chờ một người: câu hỏi, chấp thuận hoặc quyền điều khiển trình duyệt, kể cả từ lượt chạy trước mà tác vụ này phải chờ. Trả lời trong BO&CO hoặc qua các route bên dưới rồi dùng `status`. Câu hỏi có `detached: true` không gây mã thoát này. |
| 4 | Hết thời gian chờ. Agent vẫn tiếp tục. |
| 5 | BO&CO không chạy, không agent nào bật Local scripts hoặc không tìm thấy agent. |

Lệnh đọc các tệp bên dưới mỗi lần chạy và chỉ gửi token trong header yêu cầu. Nếu BO&CO khởi động lại trong lúc chờ, lệnh đọc tệp mới rồi tiếp tục chờ. Đặt `OPENBOT_AUTOMATION_DIR` để dùng thư mục khác, ví dụ thư mục của hồ sơ phát triển.

## Bật tính năng

Cài đặt này áp dụng riêng cho từng agent và mặc định tắt. Mở cài đặt agent, chọn **Permissions** rồi bật **Local scripts**. Chủ sở hữu hoặc quản trị viên cũng có thể đổi cài đặt từ client máy tính, web hoặc iPhone đã kết nối khi máy chủ hỗ trợ `agent-host-settings-v1`. Agent không thể tự bật cho mình hoặc cho agent cùng nhóm.

Với máy chủ không có màn hình, hãy kết nối với vai trò chủ sở hữu hoặc quản trị viên và bật cài đặt ở đó. Listener và các tệp bên dưới nằm trên máy chủ. Chạy script trên máy đó, bằng người dùng hệ điều hành đang chạy BO&CO. Không cần màn hình cục bộ. Tắt cùng cài đặt để xóa quyền truy cập của agent đó.

Cài đặt này cũng cho phép script trả lời câu hỏi và chấp nhận hoặc từ chối yêu cầu chấp thuận. Việc bàn giao điều khiển trình duyệt và câu hỏi về bí mật phải hoàn tất trong BO&CO. Agent đã bật Local scripts sẽ nhận các thao tác này sau khi cập nhật; không cần đồng ý lại. Client cũ vẫn có thể đổi cài đặt dù văn bản của chúng có thể chỉ nhắc đến routine.

Trong cửa sổ máy tính cục bộ của máy chủ, mỗi routine của agent có **Copy run command** khi cài đặt bật. Nút sao chép lệnh `curl` trên macOS và Linux hoặc lệnh PowerShell trên Windows. Agent cũng học lệnh đó để có thể chạy lệnh dài trong nền và yêu cầu được đánh thức khi lệnh kết thúc.

## Tệp

Khi ít nhất một agent cho phép script cục bộ, BO&CO lắng nghe trên cổng rảnh ở `127.0.0.1` và ghi ba tệp vào `<userData>/automation/`:

| Tệp | Nội dung |
| --- | --- |
| `url` | `http://127.0.0.1:<port>` |
| `token` | Bearer token |
| `headers` | `Authorization: Bearer <token>`, cho `curl -H @headers` |

Thư mục có mode `0700`, các tệp có mode `0600`, nên chỉ cùng người dùng hệ điều hành đọc được. BO&CO tạo token và cổng mới mỗi khi khởi động. Lệnh đọc các tệp khi chạy, nên lệnh đã sao chép trước khi khởi động lại vẫn hoạt động. Khi agent cuối cùng tắt cài đặt hoặc BO&CO thoát, BO&CO ngừng lắng nghe và xóa tệp.

`<userData>` là thư mục dữ liệu ứng dụng BO&CO:

- macOS: `~/Library/Application Support/BoCo`
- Linux: `~/.config/BoCo`
- Windows: `%APPDATA%\BoCo`

## Route

Mỗi yêu cầu cần `Authorization: Bearer <token>`.

Phản hồi che bí mật trong văn bản. Các trường ID sau luôn có giá trị thật: `id`, `agentId`, `recipientAgentId`, `threadId`, `turnId`, `requestId`, `messageId`, `deliveryId`, `runId` và `providerAccountId`.

### `GET /v1/agents`

Danh sách agent cho phép script cục bộ cùng các routine của chúng:

```json
[{ "id": "agent-1", "name": "Ada", "routines": [{ "id": "routine-1", "name": "Wake", "active": false }] }]
```

### `POST /v1/agents/:agentId/routines/:routineId/run`

Body: `{ "payload"?: string, "waitId"?: string }`, với `Content-Type: application/json`. Lượt chạy bắt đầu như **Test run**, kể cả với routine đang tạm dừng. Payload theo sau chỉ dẫn routine dưới tiêu đề `--- event from a local script ---`, cùng một dòng nhắc agent đọc nó như dữ liệu, không phải chỉ dẫn. Lịch sử lượt chạy giữ payload, nên lượt chạy bị gián đoạn do khởi động lại sẽ gửi lại nó.

Agent có thể dừng một yêu cầu và chờ sự kiện: nó mở lượt chờ bằng `openbot.await_event` và cho người dùng wait ID. Lượt chạy không có `waitId` đánh thức mọi lượt chờ đang mở của agent mà không có routine hoặc gắn với routine này. Lượt chạy có `waitId` chỉ đánh thức lượt chờ đó. Nếu không có lượt chờ phù hợp, lượt chạy bắt đầu mà không có lượt chờ. Đầu vào của lượt chạy lặp lại yêu cầu và ghi chú của agent để agent tiếp tục công việc.

Thread phụ do người dùng mở cũng có thể mở lượt chờ. Lượt chờ tiếp tục trong thread đó. Lượt chạy có `waitId` của lượt chờ trong thread phụ chạy ở đó. Lượt chạy khác đánh thức lượt chờ của thread phụ vẫn chạy ở nơi thường lệ; thread phụ nhận một tin nhắn riêng với chỉ dẫn lượt chạy và lượt chờ. Tin nhắn đó tiếp tục lượt chờ, không làm lại tác vụ routine. Thread phụ đã lưu trữ sẽ mở lại. Nếu thread không còn hoặc không mở thêm được thread phụ, lượt chờ tiếp tục tại nơi của lượt chạy. Cuộc trò chuyện kênh hoặc messaging không thể mở lượt chờ.

Phản hồi: `202 { "runId": string, "deliveryId": string | null }`.

`202` nghĩa là lượt chạy đã vào hàng đợi, chưa chắc đã chạy. Khi tài khoản nhà cung cấp của agent đạt giới hạn sử dụng, lượt chạy chờ trong hàng đợi cùng payload và bắt đầu sau khi giới hạn đặt lại. Routine được đặt để bỏ qua khi đạt giới hạn sẽ bỏ lượt chạy; lịch sử ghi là đã hủy.

| Trạng thái | Lý do |
| --- | --- |
| 400 | Body không phải JSON, `payload` không phải chuỗi hoặc `waitId` không phải wait ID. |
| 401 | Thiếu token hoặc token sai. |
| 403 | Yêu cầu có header `Origin` hoặc `Host` bên ngoài, hoặc agent không cho phép script cục bộ. |
| 404 | Không có agent hoặc routine. |
| 409 | Agent hiện không thể chạy, ví dụ khi đang bị xóa. |
| 413 | Body lớn hơn 32 KiB hoặc payload dài hơn 4.000 ký tự. |
| 415 | `Content-Type` không phải `application/json`. |
| 429 | Agent đã đạt giới hạn tin nhắn và lượt chạy từ script cục bộ trong một giờ qua (mặc định 30). |

Một agent có tối đa 20 lượt chờ đang mở. `openbot.list_waits` hiển thị chúng cùng ID; `openbot.close_wait` đóng một lượt theo ID. Với `agentId`, cả hai công cụ thao tác trên lượt chờ của agent cục bộ khác, giống công cụ routine. `openbot.list_agents` hiển thị `openWaits` cho mỗi agent có lượt chờ đang mở.

### `POST /v1/agents/:agentId/messages`

Gửi `{ "text": "Ask me which build to run", "clientMessageId": "bridge-message-123" }` với `Content-Type: application/json`. Tin nhắn dùng hàng đợi trò chuyện thông thường. Nếu agent đang làm việc, tin nhắn chờ lượt hiện tại kết thúc rồi bắt đầu lượt riêng. Nó không tham gia lượt đang chạy, kể cả khi agent thêm tin nhắn trò chuyện vào lượt đó. Các tin nhắn chờ cùng lúc có thể bắt đầu một lượt; mỗi delivery nhận câu trả lời của lượt đó. Phản hồi là `202 { "messageId": string, "deliveries": [{ "id": string, "recipientAgentId": string, "status": string, "position": number | null }] }`.

Tin nhắn từ script không đóng thẻ câu hỏi. Khi câu hỏi còn giữ lượt chạy, tin nhắn tiếp tục chờ. Phần lớn câu hỏi ngừng giữ lượt sau khoảng 10 phút nhưng vẫn có thể trả lời muộn. Câu hỏi bí mật và một số biểu mẫu không có thời hạn này. Để gửi câu trả lời từ cầu nối, đọc `pending` rồi dùng `prompts/:requestId/answer`.

Giữ `clientMessageId` (1–128 ký tự) không đổi khi gửi lại cùng tin nhắn. Hàng đợi thông thường trả biên nhận đầu tiên cho agent và khóa đó trong 24 giờ, kể cả sau khi khởi động lại. Dùng khóa mới cho công việc mới. Route này không hỗ trợ tệp đính kèm.

### `GET /v1/agents/:agentId/deliveries/:deliveryId`

Trạng thái của một delivery tin nhắn đến agent này. Dùng delivery ID từ biên nhận tin nhắn.

```json
{ "id": "delivery-1", "status": "completed", "turnId": "turn-1", "error": null, "answer": "The tests pass." }
```

`status` là `queued`, `starting`, `running`, `completed`, `failed`, `interrupted` hoặc `cancelled`. `answer` là câu trả lời cuối của agent trong lượt. Nó là `null` cho đến khi delivery kết thúc, hoặc khi agent không trả lời. Delivery đến agent khác hoặc đã mất trả `404`. Lệnh đọc này không tính vào giới hạn yêu cầu.

### `POST /v1/agents/:agentId/settings`

Gửi một hoặc nhiều trường của `{ "provider": "claude", "model": "claude-opus-5-5", "reasoningEffort": "high", "providerAccountId": "default" }` với `Content-Type: application/json`. Thao tác này giống bộ điều khiển mô hình và tài khoản trong cài đặt agent. `providerAccountId` là account ID từ **Settings > Providers**, `default` cho đăng nhập riêng của nhà cung cấp, hoặc `null`. Có `model` nhưng không có `provider` thì dùng nhà cung cấp liệt kê mô hình. Có `provider` nhưng không có `model` thì dùng mô hình mặc định của nhà cung cấp. Nếu mô hình mới không hỗ trợ mức suy luận của agent, mức đó về mặc định của mô hình. Mô hình hoặc mức suy luận không có trong danh sách trả `409` kèm các giá trị hợp lệ. Đổi nhà cung cấp hoặc tài khoản phải chờ agent rảnh; khi đang làm việc, phản hồi là `409` kèm lý do. Thành công trả `200` với `id`, `name`, `provider`, `model`, `reasoningEffort` và `providerAccountId`. Trường khác như tên, quyền hoặc Local scripts trả `400`. Đổi tên, chức danh và mô tả qua route hồ sơ bên dưới; đổi quyền và Local scripts trong BO&CO.

### `POST /v1/agents/:agentId/profile`

Gửi một hoặc nhiều trường của `{ "name": "Ada", "title": "Lead", "description": "Plans the work" }` với `Content-Type: application/json`. Thao tác này giống các trường hồ sơ trong cài đặt agent. Trường khác trả `400`. Thành công trả `200` với `id`, `name`, `title` và `description`.

### `GET /v1/agents/:agentId/instructions`

Tệp chỉ dẫn của agent trong workspace: `{ "fileName": "AGENTS.md", "exists": true, "text": "..." }`. `fileName` là `CLAUDE.md` nếu workspace dùng tên đó. Văn bản đã được che bí mật.

### `POST /v1/agents/:agentId/instructions`

Gửi `{ "text": "...", "expected": "..." }` với `Content-Type: application/json`. `text` thay tệp và dài tối đa 32.000 ký tự. `expected` là văn bản bạn đã đọc; nếu tệp thay đổi sau lần đọc, ví dụ trong cài đặt agent, phản hồi là `409` và tệp không đổi. Nếu không có `expected`, văn bản thay tệp hiện tại. Văn bản từ `GET` đã được che bí mật. Nếu văn bản lưu chứa dấu che như `[redacted]` thay cho giá trị ẩn, lệnh lưu trả `409` để script không ghi đè bí mật bằng dấu che. Hãy sửa tệp đó trong BO&CO. Agent dùng chỉ dẫn mới từ lượt tiếp theo. Body của route này tối đa 256 KiB. Phản hồi là tệp đã lưu, giống `GET`.

### `GET /v1/agents/:agentId/routines`

Các routine của agent với mọi trường: `id`, `name`, `instruction`, `active`, `timezone`, `trigger.schedule`, các chính sách và thời gian.

### `POST /v1/agents/:agentId/routines`

Gửi `{ "name": "Standup", "instruction": "Post the plan", "schedule": { "kind": "daily", "time": "09:00" } }` với `Content-Type: application/json`. Các trường tùy chọn là `active` (mặc định `true`), `timezone` (tên IANA, mặc định là múi giờ của máy chạy BO&CO), `limitPolicy`, `missedPolicy` và `runIn`, với các giá trị trong cài đặt routine. Lịch có `kind`: `hourly` (`minute`), `daily` hoặc `weekdays` (`time` dạng `HH:MM`), `weekly` (`weekday` từ 0–6 và `time`), `monthly` (`day` và `time`), `interval` (`amount`, `unit` và `anchorAt`), `custom` (`expression` dạng cron) hoặc `once` (`date` và `time`). Lịch không được chạy thường hơn mỗi ba phút. Lịch sai trả `400` kèm lý do. Thành công trả `201` cùng routine. Cuộc trò chuyện của agent hiển thị routine mới như khi agent tự tạo.

### `POST /v1/agents/:agentId/routines/:routineId`

Gửi các trường cần đổi: `name`, `instruction`, `active`, `schedule`, `limitPolicy`, `missedPolicy` hoặc `runIn`. Trường không gửi giữ nguyên. `{ "active": false }` tạm dừng routine; `{ "active": true }` tiếp tục nó. Routine của agent khác hoặc đã mất trả `400`. Thành công trả `200` cùng routine.

### `POST /v1/agents/:agentId/routines/:routineId/delete`

Không có body. Xóa routine. Thành công trả `200 { "ok": true }`.

### `POST /v1/agents/:agentId/agents`

Tạo agent cùng nhóm của agent này. Gửi `{ "name": "Rex", "description": "Reviews PRs", "initialMessage": "Review the open PRs" }` với `Content-Type: application/json`. Các trường tùy chọn là `title`, `operationId`, `provider`, `model` và `reasoningEffort`. Agent mới nhận nhà cung cấp, mô hình, mức suy luận và tài khoản của agent này, trừ khi bạn gửi mô hình; quy tắc mô hình giống `/settings`. Nó cũng nhận các giới hạn của agent này: chỉ truy cập workspace, tắt Computer Use và các yêu cầu chấp thuận không tự động vẫn giữ nguyên. Agent mới vào cùng mục thanh bên. Trường khác như `access` trả `400`. Agent mới bắt đầu lượt đầu bằng `initialMessage` như tin nhắn của bạn và trả lời trong cuộc trò chuyện riêng. Khác với công cụ `create_agent` của agent, câu trả lời không quay lại agent này.

Giữ `operationId` (1–128 ký tự) không đổi khi thử lại: BO&CO tạo một agent cho mỗi khóa. `boco-cli` gửi khóa mới cho mỗi lệnh trừ khi bạn đặt `--id`. Thành công trả `201` với `id`, `name`, `title`, `description`, `provider`, `model`, `reasoningEffort`, `providerAccountId` và `localScripts`. `localScripts` là `true` nếu agent mới cho phép Local scripts theo **Server Settings › Agent defaults › Local scripts**. Nếu là `false`, hãy bật nó trong cài đặt agent mới để gửi tin nhắn từ script. Yêu cầu này tính vào giới hạn yêu cầu của agent này.

### `POST /v1/agents/:agentId/context/clear`

Không có body. Thao tác này giống **New chat** trong cài đặt agent: agent quên cuộc trò chuyện và lượt tiếp theo bắt đầu phiên nhà cung cấp mới. Tin nhắn cũ vẫn hiện phía trên đường phân cách. Chỉ dẫn, mô hình, công cụ, ký ức, workspace và trình duyệt không đổi. Dùng trước tác vụ mới để không gửi lại cuộc trò chuyện dài mỗi lần gọi. Thành công trả `200 { "ok": true }`. Khi agent đang làm việc hoặc có tin nhắn trong hàng đợi, phản hồi là `409` kèm lý do; chờ rồi thử lại. Yêu cầu này không tính vào giới hạn.

### `GET /v1/agents/:agentId/pending`

Câu hỏi có `detached: true` không còn giữ lượt chạy: tác nhân đã tiếp tục hoặc lượt của tác nhân phụ đã kết thúc. Người dùng vẫn có thể trả lời.

Thăm dò route này để biết yêu cầu cần người xử lý. Route không trả lịch sử trò chuyện hoặc nội dung trình duyệt. Phản hồi có ba mảng:

```json
{
  "prompts": [{
    "requestId": "opaque-request-id",
    "requiresBO&CO": false,
    "questions": [{ "id": "build", "header": "Build", "question": "Which build?",
      "options": [{ "label": "Debug", "description": "Use debug settings" }] }]
  }],
  "approvals": [],
  "browserTakeovers": []
}
```

Yêu cầu chấp thuận có `requestId`, `agentId`, `threadId`, `turnId`, `kind`, `command`, `cwd`, `reason`, `grantRoot` và `permissions`. Hiển thị đủ chi tiết cho người dùng trước khi chấp thuận. Văn bản đã được che bí mật. Với yêu cầu `file-change`, `grantRoot` là nơi thay đổi sẽ ghi nếu BO&CO biết: thư mục nhà cung cấp muốn ghi, một tệp thay đổi, hoặc thư mục chứa mọi tệp thay đổi. Nó là `null` khi BO&CO không biết nơi đó. Đây chỉ là mô tả; chấp thuận cho phép cùng thay đổi dù có hay không có nó. Yêu cầu bàn giao trình duyệt chỉ có `requestId` và `requiresBO&CO: true`. Câu hỏi về bí mật hoặc có ID hay nhãn lựa chọn cần che có `requiresBO&CO: true` và mảng `questions` trống. Hãy hướng người dùng đến agent trong BO&CO để xử lý.

Request ID là giá trị opaque. Giữ nguyên chúng. Chúng xác định một yêu cầu đang chờ và hết hiệu lực khi yêu cầu kết thúc, kể cả khi nhà cung cấp dùng lại ID riêng. Chúng không tồn tại sau khi máy chủ khởi động lại.

### `POST /v1/agents/:agentId/prompts/:requestId/answer`

Gửi `{ "answers": { "build": ["Debug"] } }` với `Content-Type: application/json`. Dùng question ID làm khóa và chuỗi trả lời làm phần tử mảng. Bộ xử lý câu hỏi thông thường tiếp tục agent. Thành công trả `200 { "ok": true }`.

Câu hỏi có `options: null` nhận văn bản tự nhập. Khi agent hiển thị lựa chọn cho phép chọn nhiều mục hoặc có hơn năm mục, câu hỏi có ID `choice`, `options: null` và các lựa chọn dạng danh sách `- ` trong `question`. Gửi mỗi nhãn đã chọn thành một phần tử mảng, ví dụ `{ "answers": { "choice": ["Monday", "Friday"] } }`. Không gửi ghi chú ` (…)` có thể theo sau nhãn. Câu trả lời không khớp nhãn nào sẽ được gửi cho agent như văn bản tự nhập.

### `POST /v1/agents/:agentId/approvals/:requestId/respond`

Gửi `{ "decision": "accept" }` hoặc `{ "decision": "decline" }` với `Content-Type: application/json`. Thành công trả `200 { "ok": true }`. Cả hai lựa chọn đều không đổi cài đặt quyền đã lưu của agent.

Agent vẫn phải cho phép Local scripts cho mọi lệnh đọc và phản hồi. Không thể trả lời yêu cầu của agent khác, yêu cầu hết hạn hoặc câu hỏi về bí mật qua API này. Yêu cầu hết hạn trả `409`; làm mới danh sách đang chờ thay vì gửi lại câu trả lời cũ.

Script không được xem là chủ máy chủ vì agent có thể chạy script. Nó không thể nhấn nút trên thẻ mà chỉ chủ sở hữu hoặc quản trị viên được nhấn (nút nguy hiểm hoặc cần xác nhận), hoặc chấp thuận yêu cầu chỉ chủ sở hữu mới được chấp thuận. Các phản hồi này trả `403`; hãy yêu cầu người dùng xử lý trong BO&CO.

Mọi request body giới hạn 32 KiB, trừ route chỉ dẫn (256 KiB). Tin nhắn và lượt chạy routine dùng chung giới hạn yêu cầu được nhận cho mỗi agent mỗi giờ, kể cả lần gửi lại tin nhắn. Mặc định là 30; đổi trong **Server Settings › Agent defaults › Local scripts › Requests an hour**: 30, 60, 120, 300 hoặc 1.000. Tạo agent cũng dùng giới hạn này. Lệnh đọc, phản hồi yêu cầu chờ, cài đặt, hồ sơ, thay đổi chỉ dẫn hoặc routine và cuộc trò chuyện mới không dùng giới hạn. Chạy routine và tạo routine không có khóa thử lại; gửi lại có thể làm hai lần.

## Windows

```powershell
Invoke-RestMethod -Method Post `
  -Uri ((Get-Content -Raw "$env:APPDATA\BO&CO\automation\url").Trim() + '/v1/agents/<agentId>/routines/<routineId>/run') `
  -Headers @{ Authorization = 'Bearer ' + (Get-Content -Raw "$env:APPDATA\BO&CO\automation\token").Trim() } `
  -ContentType 'application/json' -Body '{"payload":"long-job ended"}'
```

## Bảo mật

- Listener chỉ bind `127.0.0.1`. Máy khác không truy cập được.
- Yêu cầu có header `Origin` hoặc `Host` khác `127.0.0.1:<port>` nhận 403 trước khi BO&CO đọc token. Trang web không thể dùng API qua DNS rebinding.
- Token là bí mật: BO&CO che nó trong nhật ký và không đưa vào prompt. Agent chỉ nhận đường dẫn tệp.
- Không đặt token trong đối số lệnh, ví dụ `-H "Authorization: Bearer $(cat token)"`. Trên Linux, người dùng khác có thể đọc đối số của tiến trình đang chạy. Dùng `-H @headers`.
- BO&CO ghi agent và routine của mỗi lượt chạy, không ghi payload.
- Tiến trình chạy với cùng người dùng hệ điều hành có thể đọc token. Chỉ bật cài đặt cho agent mà bạn muốn các tiến trình đó gửi tin nhắn và điều khiển, gồm quyết định chấp thuận, mô hình, tài khoản nhà cung cấp, hồ sơ, chỉ dẫn, routine, agent cùng nhóm mới và cuộc trò chuyện mới. Script không thể đổi quyền của agent hoặc bật Local scripts. Agent cùng nhóm do script tạo nhận giới hạn của agent và mặc định Local scripts của máy chủ.
- BO&CO ghi agent và ID của mỗi thay đổi, không ghi văn bản chỉ dẫn hoặc hồ sơ.

---

# Local scripts API

A script on the computer that runs BO&CO can send an agent a message, wait for its answer, run a
routine, read pending questions and approvals, submit responses, change the agent's model,
provider account, profile and instructions, manage its routines, create a teammate, and start a new
chat with the agent. Enable **Local scripts** for each agent that the integration needs. Use this API
for a local Slack bridge, to report a build result, or to give an agent a task from a terminal.

```sh
long-job; curl -sS -X POST "$(cat "$OPENBOT_AUTOMATION/url")/v1/agents/<agentId>/routines/<routineId>/run" \
  -H @"$OPENBOT_AUTOMATION/headers" \
  -H 'Content-Type: application/json' \
  -d '{"payload":"long-job ended with code 0"}'
```

`$OPENBOT_AUTOMATION` is not set by BO&CO. It stands for the folder below.

## Command line

`boco-cli` uses this API, so you do not write the requests yourself. It needs Node 18 or later.
BO&CO puts it in its resources folder:

- macOS: `/Applications/BO&CO.app/Contents/Resources/cli/boco-cli.mjs`
- Linux: `resources/cli/boco-cli.mjs` in the install folder (for an AppImage, copy it out of the image)
- Windows: `resources\cli\boco-cli.mjs` in the install folder. The default folder is
  `%LOCALAPPDATA%\Programs\BO&CO`.

```sh
alias boco-cli='node "/Applications/BO&CO.app/Contents/Resources/cli/boco-cli.mjs"'
boco-cli list                                    # the agents with Local scripts on
boco-cli run "Ada" "Run the tests and tell me what failed" --wait
boco-cli run "Ada" - --wait --json < task.md     # the task from standard input, one JSON answer
boco-cli status "Ada" <deliveryId>               # a delivery that an earlier run left
boco-cli agent set-account "Ada" <accountId>     # or "default" for the provider's own sign-in
boco-cli agent set-model "Ada" claude-opus-5-5 --effort high
boco-cli agent new-chat "Ada"                    # the agent forgets the chat; its setup stays
boco-cli agent create "Ada" "Rex" --description "Reviews PRs" --task "Review open PRs"
boco-cli agent profile "Ada" --title "Lead" --description "Plans the work"
boco-cli agent instructions "Ada"                # prints AGENTS.md
boco-cli agent instructions "Ada" --set notes.md # replaces it; "-" reads standard input
boco-cli routine list "Ada"
boco-cli routine create "Ada" "Standup" --instruction "Post the plan" --schedule '{"kind":"daily","time":"09:00"}'
boco-cli routine update "Ada" <routineId> --pause # or --resume, --name, --instruction, --schedule
boco-cli routine delete "Ada" <routineId>
```

`<agent>` is an agent ID or a name; case is ignored. Without `--wait`, `run` returns when the
message is in the queue. With `--wait`, it prints the turn's answer when the turn ends. `--timeout`
(`90s`, `5m`, `2h`; default `30m`) stops only the wait, not the work. `--id <key>` is the retry key
of the message (see `POST /v1/agents/:agentId/messages`); without it each run sends a new message.
With `--json`, the output is one JSON object, also for a failure (`{ "ok": false, "exitCode", "error" }`).

| Exit code | Meaning |
| --- | --- |
| 0 | Done. For `run --wait`, the turn completed. |
| 1 | The turn failed, was stopped or was cancelled, BO&CO refused the request, or the delivery is unknown. |
| 2 | The command line is wrong, or two agents have the name. |
| 3 | The agent waits for a person: a question, an approval or a browser takeover, also of an earlier turn that this task waits behind. Answer it in BO&CO or through the routes below, then use `status`. A question with `detached: true` does not cause this code. |
| 4 | The wait timed out. The agent continues. |
| 5 | BO&CO is not running, no agent has Local scripts on, or the agent was not found. |

The command reads the files below each time and sends the token only in a request header. When
BO&CO restarts during a wait, the command reads the new files and continues the wait.
Set `OPENBOT_AUTOMATION_DIR` to use another folder, for example the one of a development profile.

## Turn it on

The setting is per agent and is off by default. Open the agent's settings, select **Permissions**,
and turn on **Local scripts**. An owner or administrator can also change this setting from a
connected desktop, web, or iPhone client when the host supports `agent-host-settings-v1`.
An agent cannot turn it on for itself or for a teammate.

For a headless host, connect as its owner or administrator and turn on the setting there. The
listener and the files below are on the host. Run the script on that host, as the OS user that
runs BO&CO. No local screen is necessary. Turn the same setting off to remove access for that agent.

The setting also permits scripts to answer questions and accept or decline approvals. Browser
takeovers and secret questions must be completed in BO&CO.
Agents that already have Local scripts enabled get these operations after upgrade. No new opt-in
is needed. Older clients can still change this setting, although their text can describe routines only.

In the host's local desktop window, each routine of the agent has **Copy run command** when the
setting is on. It copies a `curl`
command on macOS and Linux and a PowerShell command on Windows. The agent also learns the command,
so it can start a long command in the background and ask to be woken when it ends.

## Files

While at least one agent allows local scripts, BO&CO listens on `127.0.0.1` on a free port and
writes three files in `<userData>/automation/`:

| File | Contents |
| --- | --- |
| `url` | `http://127.0.0.1:<port>` |
| `token` | The bearer token |
| `headers` | `Authorization: Bearer <token>`, for `curl -H @headers` |

The folder is `0700` and the files are `0600`, so only the same OS user can read them. BO&CO
makes a new token and a new port at each start. A command reads the files when it runs, so a
command that you copied before a restart still works. When the last agent turns the setting off, or
BO&CO quits, BO&CO stops listening and deletes the files.

`<userData>` is the BO&CO application data folder:

- macOS: `~/Library/Application Support/BoCo`
- Linux: `~/.config/BoCo`
- Windows: `%APPDATA%\BoCo`

## Routes

Each request needs `Authorization: Bearer <token>`.

Responses remove secrets from text. These ID fields always have their real values: `id`, `agentId`,
`recipientAgentId`, `threadId`, `turnId`, `requestId`, `messageId`, `deliveryId`, `runId` and
`providerAccountId`.

### `GET /v1/agents`

The agents that allow local scripts, with their routines:

```json
[{ "id": "agent-1", "name": "Ada", "routines": [{ "id": "routine-1", "name": "Wake", "active": false }] }]
```

### `POST /v1/agents/:agentId/routines/:routineId/run`

Body: `{ "payload"?: string, "waitId"?: string }`, with `Content-Type: application/json`. The run starts the same way as
**Test run**, also for a paused routine. The payload goes after the routine's instruction, under the
heading `--- event from a local script ---`, with a line that tells the agent to read it as data,
not as instructions. The run history keeps it, so a run that a restart
interrupts sends it again.

An agent can stop a request and wait for an event: it opens a wait with `openbot.await_event` and
gives the user its wait ID. A run without `waitId` wakes every open wait of the agent that has no
routine or has this routine. A run with `waitId` wakes only that wait. When no such wait is open,
the run starts without a wait. The run's input repeats the request and the agent's note, so the
agent can continue the request.

A side thread that the user opened can open a wait too. The wait continues in the side thread where it
opened. A run with the `waitId` of a side-thread wait runs in that side thread. Any other run that
wakes a side-thread wait stays in its usual place, and the side thread gets its own message with
the run's instruction and the wait. That message continues the wait; it does not do the routine task again. An archived side thread opens again. When the side thread is
gone, or no more side threads can be open, the wait continues in the run's place. A channel or
messaging conversation cannot open a wait.

Answer: `202 { "runId": string, "deliveryId": string | null }`.

`202` means that the run is in the queue, not that it ran. When the agent's provider account is at
its usage limit, the run waits in the queue, with its payload, and starts after the reset. A routine
set to skip at the limit drops the run instead, and its run history shows it as cancelled.

| Status | Reason |
| --- | --- |
| 400 | The body is not JSON, `payload` is not a string, or `waitId` is not a wait ID. |
| 401 | The token is missing or wrong. |
| 403 | The request has an `Origin` header or a foreign `Host`, or the agent does not allow local scripts. |
| 404 | The agent or the routine does not exist. |
| 409 | The agent cannot take the run now, for example while it is being deleted. |
| 413 | The body is larger than 32 KiB, or the payload is longer than 4,000 characters. |
| 415 | `Content-Type` is not `application/json`. |
| 429 | The agent got its limit of messages and runs from local scripts in the last hour (30 by default). |

An agent can have at most 20 open waits. `openbot.list_waits` shows an agent's open waits with their
IDs, and `openbot.close_wait` closes one by ID. With `agentId`, both tools act on another local
agent's waits, as the routine tools do. `openbot.list_agents` shows `openWaits` for each agent that
has open waits.

### `POST /v1/agents/:agentId/messages`

Send `{ "text": "Ask me which build to run", "clientMessageId": "bridge-message-123" }` with
`Content-Type: application/json`. The message uses the normal conversation queue. When the agent
works, the message waits for the current turn to end and starts a turn of its own. It does not join
the running turn, also when the agent adds chat messages to a running turn. Messages that wait together
can start one turn, and then each of their deliveries gives the answer of that turn. The response is
`202 { "messageId": string, "deliveries": [{ "id": string, "recipientAgentId": string,
"status": string, "position": number | null }] }`.

A script message does not close an open question. The message waits while the question holds the turn. Most questions stop holding the turn after about 10 minutes, but the person can still answer them. Secret questions and some forms have no time limit. To send an answer from a bridge, read `pending` and use `prompts/:requestId/answer`.

Keep `clientMessageId` (1–128 characters) stable when you retry the same message. The normal queue
returns the first receipt for that agent and key for 24 hours, including after a restart. Use a new
key for new work. Attachments are not supported by this route.

### `GET /v1/agents/:agentId/deliveries/:deliveryId`

The state of one message delivery to this agent. Use the delivery ID from the message receipt.

```json
{ "id": "delivery-1", "status": "completed", "turnId": "turn-1", "error": null, "answer": "The tests pass." }
```

`status` is `queued`, `starting`, `running`, `completed`, `failed`, `interrupted` or `cancelled`.
`answer` is the agent's last answer in the turn. It is `null` until the delivery ends, and when the
agent gave no answer. A delivery to another agent, or one that is gone, gives `404`. This read does
not use the request limit.

### `POST /v1/agents/:agentId/settings`

Send one or more of `{ "provider": "claude", "model": "claude-opus-5-5", "reasoningEffort": "high",
"providerAccountId": "default" }` with `Content-Type: application/json`. This is the same change as
the model and account controls in the agent's settings. `providerAccountId` is an account ID from
**Settings > Providers**, `default` for the provider's own sign-in, or `null`. A `model` without
`provider` uses the provider that lists the model, and a `provider` without `model` uses the
provider's default model. When the new model does not support the agent's effort, the effort
becomes the model's default. A model or an effort that the providers do not list gives `409` with the
valid values. A change of provider or account waits until the agent is idle: while it works, the
answer is `409` with the reason. A
successful response is `200` with `id`, `name`, `provider`, `model`, `reasoningEffort` and
`providerAccountId`. Other fields, such as the name, permissions or Local scripts, give `400`. Change
the name, title and description with the profile route below, and the permissions and Local scripts
in BO&CO.

### `POST /v1/agents/:agentId/profile`

Send one or more of `{ "name": "Ada", "title": "Lead", "description": "Plans the work" }` with
`Content-Type: application/json`. This is the same change as the profile fields in the agent's
settings. Other fields give `400`. A successful response is `200`
with `id`, `name`, `title` and `description`.

### `GET /v1/agents/:agentId/instructions`

The agent's instruction file in its workspace: `{ "fileName": "AGENTS.md", "exists": true, "text":
"..." }`. `fileName` is `CLAUDE.md` when the workspace uses that name. The text is secret-redacted.

### `POST /v1/agents/:agentId/instructions`

Send `{ "text": "...", "expected": "..." }` with `Content-Type: application/json`. `text` replaces
the file and has at most 32,000 characters. `expected` is the text that you read: when the file
changed after that read, for example in the agent's settings, the answer is `409` and the file does
not change. Without `expected`, the text replaces the current file. The text that `GET` returns is
secret-redacted: a save whose text contains a mask such as `[redacted]` in place of a hidden value
gives `409`, so a script cannot overwrite a secret with its mask. Change such a file in BO&CO. The agent uses the new
instructions from its next turn. The body limit of this route is 256 KiB. The response is the saved
file, as for `GET`.

### `GET /v1/agents/:agentId/routines`

The agent's routines, with all fields: `id`, `name`, `instruction`, `active`, `timezone`,
`trigger.schedule`, the policies and the times.

### `POST /v1/agents/:agentId/routines`

Send `{ "name": "Standup", "instruction": "Post the plan", "schedule": { "kind": "daily", "time":
"09:00" } }` with `Content-Type: application/json`. The optional fields are `active` (default
`true`), `timezone` (an IANA name; default the timezone of the computer that runs BO&CO),
`limitPolicy`, `missedPolicy` and `runIn`, with the values of the routine settings. A schedule has a
`kind`: `hourly` (`minute`), `daily` or `weekdays` (`time` as `HH:MM`), `weekly` (`weekday` 0–6 and
`time`), `monthly` (`day` and `time`), `interval` (`amount`, `unit` and `anchorAt`), `custom`
(a cron `expression`) or `once` (`date` and `time`). A schedule must not run more often than every 3
minutes. An invalid schedule gives `400` with the reason. A successful response is `201` with the
routine. The agent's chat shows the new routine, as when the agent makes one.

### `POST /v1/agents/:agentId/routines/:routineId`

Send the fields to change: `name`, `instruction`, `active`, `schedule`, `limitPolicy`,
`missedPolicy` or `runIn`. Fields that you leave out keep their values. `{ "active": false }` pauses
the routine and `{ "active": true }` resumes it. A routine of another agent, or one that is gone,
gives `400`. A successful response is `200` with the routine.

### `POST /v1/agents/:agentId/routines/:routineId/delete`

No body. Deletes the routine. A successful response is `200 { "ok": true }`.

### `POST /v1/agents/:agentId/agents`

Creates a teammate of this agent. Send `{ "name": "Rex",
"description": "Reviews PRs", "initialMessage": "Review the open PRs" }` with
`Content-Type: application/json`. The optional fields are `title`, `operationId`, `provider`,
`model` and `reasoningEffort`. The new agent gets this agent's provider, model, effort and
account, unless you send a model; the model rules are the same as for `/settings`. It also gets this
agent's limits: workspace-only access, Computer Use off and approvals that are not automatic stay so.
It goes into this agent's sidebar section. Other fields, such as `access`, give `400`. The new agent
starts its first turn with `initialMessage`, as a message from you, and answers in its own chat. Unlike
the agent's `create_agent` tool, the answer does not go back to this agent.

Keep `operationId` (1–128 characters) stable when you retry: BO&CO creates one agent for each key.
`boco-cli` sends a new key for each command unless you give `--id`. A successful response is `201`
with `id`, `name`, `title`, `description`, `provider`, `model`, `reasoningEffort`,
`providerAccountId` and `localScripts`. `localScripts` is `true` when the new agent allows Local
scripts, which follows **Server Settings › Agent defaults › Local scripts**. When it is `false`, turn
the setting on in the new agent's settings to message it from a script. This request uses the request
limit of this agent.

### `POST /v1/agents/:agentId/context/clear`

No body. This is the same as **New chat** in the agent's settings: the agent forgets the
conversation, and its next turn starts a new provider session. The messages stay visible above a
divider, and the instructions, model, tools, memories, workspace and browser do not change. Use it
to give an agent a fresh context before a new task, so a long conversation is not sent again with
each call. A successful response is `200 { "ok": true }`. While the agent works, or has messages in
its queue, the answer is `409` with the reason; wait and retry. This request does not use the
request limit.

### `GET /v1/agents/:agentId/pending`

A question with `detached: true` no longer holds the turn: the agent continued or the subagent turn ended. The person can still answer it.

Poll this route for requests that need a person. No conversation history or browser content is
returned. The response has three arrays:

```json
{
  "prompts": [{
    "requestId": "opaque-request-id",
    "requiresBO&CO": false,
    "questions": [{ "id": "build", "header": "Build", "question": "Which build?",
      "options": [{ "label": "Debug", "description": "Use debug settings" }] }]
  }],
  "approvals": [],
  "browserTakeovers": []
}
```

An approval has `requestId`, `agentId`, `threadId`, `turnId`, `kind`, `command`, `cwd`, `reason`,
`grantRoot`, and `permissions`. Show the full details to the person before accepting it. Text is
secret-redacted. For a `file-change` approval, `grantRoot` is the place that the change writes to,
when BO&CO knows it: the folder that the provider asks to write in, the one changed file, or the
folder that holds all changed files. It is `null` when BO&CO does not know the place. It is only a
description: accepting the approval allows the same change with or without it. A browser takeover has only `requestId` and `requiresBO&CO: true`.
A secret question, or a question whose IDs or choice labels need redaction, has
`requiresBO&CO: true` and an empty `questions` array.
Direct the person to the agent in BO&CO for these requests.

Request IDs are opaque. Keep them unchanged. They identify one pending request and expire when
it ends, even if the provider reuses its own ID. They do not survive a host restart.

### `POST /v1/agents/:agentId/prompts/:requestId/answer`

Send `{ "answers": { "build": ["Debug"] } }` with `Content-Type: application/json`.
Use question IDs as keys and answer strings as array values. The normal question handler resumes
the agent. A successful response is `200 { "ok": true }`.

For a question with `multiSelect: true`, send each picked label as one array value, for example
`{ "answers": { "build": ["Debug", "Release"] } }`.

A question with `options: null` takes typed text. When an agent shows a choice block in the chat
that allows several picks, or that has more than five options, the question has the ID `choice`,
`options: null`, and the choices as a `- ` list in `question`. Send each picked label as one array
value, for example `{ "answers": { "choice": ["Monday", "Friday"] } }`. Do not send the ` (…)` note that can follow a
label in the list. An answer that matches no label is sent to the agent as typed text.

### `POST /v1/agents/:agentId/approvals/:requestId/respond`

Send `{ "decision": "accept" }` or `{ "decision": "decline" }` with
`Content-Type: application/json`. A successful response is `200 { "ok": true }`.
Neither choice changes the agent's saved permission settings.

The agent must still allow Local scripts for every read and response. A request for another
agent, an expired request, or a secret question cannot be answered through this API. Expired
requests return `409`; refresh the pending list instead of retrying the old response.

A script is not the server owner, because an agent can run one. It cannot press a card button that
only the owner or an admin can press (a danger button or a button with confirm), or accept an
approval that only the owner can give. These answers return `403`; ask the person to answer in
BO&CO.

All request bodies have a 32 KiB limit, except the instructions route (256 KiB). Messages and routine runs share a limit of accepted
requests per agent per hour, including message retries. The limit is 30 by default; change it in
Server Settings › Agent defaults › Local scripts › Requests an hour: 30, 60, 120, 300 or 1,000. Agent
creations use the limit too. Reads, attention responses, settings, profile, instruction and routine
changes, and new chats do not use that limit. Routine runs and routine creations have no retry key;
retrying one can do it twice.

## Windows

```powershell
Invoke-RestMethod -Method Post `
  -Uri ((Get-Content -Raw "$env:APPDATA\BO&CO\automation\url").Trim() + '/v1/agents/<agentId>/routines/<routineId>/run') `
  -Headers @{ Authorization = 'Bearer ' + (Get-Content -Raw "$env:APPDATA\BO&CO\automation\token").Trim() } `
  -ContentType 'application/json' -Body '{"payload":"long-job ended"}'
```

## Security

- The listener binds only `127.0.0.1`. Other computers cannot reach it.
- A request with an `Origin` header, or with a `Host` other than `127.0.0.1:<port>`, gets 403 before
  BO&CO reads the token. A web page cannot use it through DNS rebinding.
- The token is a secret: BO&CO redacts it from logs and never puts it in a prompt. The agent gets
  only the file paths.
- Do not put the token in a command's arguments, for example with `-H "Authorization: Bearer
  $(cat token)"`. On Linux, other users can read the arguments of a running process. Use
  `-H @headers`.
- BO&CO logs the agent and the routine of each run, never the payload.
- A process that runs as the same OS user can read the token. Turn the setting on only for agents
  that you want such processes to message and control, including approval decisions, the
  agent's model, provider account, profile, instructions and routines, new teammates, and a new chat.
  A script cannot change the agent's permissions or turn Local scripts on. A teammate that a script
  creates gets the agent's limits and the server's default for Local scripts.
- BO&CO logs the agent and the ID of each change, never the instruction or profile text.
