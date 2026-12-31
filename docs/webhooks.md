# Webhook

Routine webhook bắt đầu khi dịch vụ bên ngoài gửi yêu cầu đã ký đến URL của routine. Routine của agent và routine của kênh đều hỗ trợ webhook. Quản trị viên máy chủ cấu hình chúng trong trình sửa routine. Máy chủ phải trực tuyến để nhận yêu cầu.

## Thiết lập routine webhook

1. Mở trình sửa routine của agent hoặc kênh.
2. Đặt **When to run** thành **Webhook**.
3. Tùy chọn: nhập loại sự kiện. Nếu không nhập, mọi loại sự kiện đều khởi động routine.
4. Tùy chọn: thêm bộ lọc.
5. Lưu routine. Máy chủ tạo URL và bí mật dùng để ký.
6. Sao chép bí mật vào kho bí mật của dịch vụ gửi. BO&CO chỉ hiển thị bí mật một lần.
7. Sao chép URL. URL còn trống đến khi dịch vụ tài khoản đăng ký route. Máy chủ phải đăng nhập tài khoản BO&CO.

Mỗi routine webhook có URL và bí mật riêng. Một máy chủ có tối đa 64 routine webhook.

Bạn cũng có thể yêu cầu agent tạo routine webhook trong cuộc trò chuyện. Agent gọi `openbot.create_webhook_routine` và cho bạn biết URL cùng định dạng yêu cầu. Agent không nhận bí mật. Thẻ trong cuộc trò chuyện hiển thị URL; nhấn nút tạo lại trên thẻ để tạo bí mật, rồi sao chép nó. Chỉ người có quyền quản lý routine webhook của máy chủ mới thấy thẻ. Nếu agent tạo routine cho agent khác, lấy bí mật trong trình sửa routine của agent đó.

Agent cũng có thể tự thêm bí mật vào dịch vụ gửi, ví dụ khi thiết lập dịch vụ qua API. Nhấn **Give the signing secret to <agent>** (nút agent bên cạnh nút tạo lại) trên thẻ hoặc trong trình sửa routine, rồi xác nhận. Máy chủ tạo bí mật mới và lưu nó dưới dạng API key riêng của agent đó, với tên như `WEBHOOK_SECRET_3F2A…` (routine ID viết hoa, bỏ dấu gạch ngang). Bí mật cũ ngừng hoạt động ngay. Không ai sao chép bí mật và nó không hiện trong cuộc trò chuyện. Agent đọc nó từ tệp khóa (`openbot.list_api_keys` cho biết đường dẫn). Khi bạn tạo lại bí mật hoặc sau này dùng bí mật của dịch vụ gửi, máy chủ cũng cập nhật khóa. Khi bạn xóa routine hoặc đổi trigger sang lịch, máy chủ xóa khóa. Routine của kênh không có một agent duy nhất, nên không có nút này.

Để đổi loại sự kiện hoặc bộ lọc từ cuộc trò chuyện, hãy yêu cầu agent. Agent gọi `openbot.update_webhook_routine`. Bạn cũng có thể sửa chúng trên thẻ và nhấn **Save**. URL và bí mật giữ nguyên. Chỉ tin nhắn của một người mới được bắt đầu các công cụ này; lượt chạy routine hoặc tin nhắn từ agent khác không thể tạo hay sửa routine webhook. Trên máy chủ, người gửi phải là chủ sở hữu hoặc quản trị viên, giống quyền trong trình sửa routine; thành viên thường không thể tạo, sửa hoặc xóa routine webhook qua chat. Yêu cầu phải nằm trong chat chính hoặc luồng do người dùng mở. Luồng do tác nhân mở, kênh và ứng dụng chat ngoài đều bị từ chối. Tác nhân nhận lý do và hướng dẫn người dùng gửi yêu cầu ở đâu, kèm yêu cầu không thử lại trong ngữ cảnh bị chặn.

Để thay bí mật, tạo bí mật mới trong trình sửa routine và cập nhật dịch vụ gửi. Bí mật cũ ngừng hoạt động ngay. Bí mật có dạng `whsec_<44 base64 characters>` theo [Standard Webhooks](https://www.standardwebhooks.com/).

Khi bạn đổi routine sang **Schedule** hoặc xóa routine, URL ngừng hoạt động. Nếu đổi lại thành **Webhook**, routine nhận URL và bí mật mới.

URL cũng đổi khi bạn đăng nhập tài khoản BO&CO khác trên máy chủ. Bí mật giữ nguyên. Sao chép URL mới vào dịch vụ gửi.

### Dùng tên miền riêng

Chủ sở hữu hoặc quản trị viên có thể hiển thị URL webhook trên tên miền riêng, ví dụ `hooks.example.com`. Đặt reverse proxy có chứng chỉ TLS hợp lệ trên tên miền đó. Proxy phải gửi từng yêu cầu đến `https://hooks.openbot.run` với cùng path, header và body. Trong trình sửa routine, chọn **Use your own domain** dưới URL, nhập tên miền và nhấn **Save**.

Trước khi lưu, máy chủ gửi hai yêu cầu thử không ký qua tên miền đến `/v1/webhooks/openbot-domain-check`. Signal phải trả `415` cho yêu cầu đầu (`text/plain`) và `401` cho yêu cầu thứ hai (`application/json`). Nếu tên miền không phản hồi hoặc mã khác đi, máy chủ không lưu tên miền. Sau khi lưu, URL của mọi routine webhook, routine kênh và trigger webhook của workflow trên máy chủ đó dùng tên miền mới. Route ID và bí mật không đổi. Sao chép URL mới vào dịch vụ gửi. URL cũ trên `hooks.openbot.run` vẫn hoạt động.

Để dùng lại URL mặc định, chọn **Change domain**, xóa trường và nhấn **Save**.

### Gửi sự kiện thử

Trong trình sửa routine, chọn **Send test event**. Máy chủ tạo sự kiện phù hợp với loại sự kiện và bộ lọc, ký bằng bí mật routine và nhận nó như yêu cầu được chuyển tiếp. Loại sự kiện là `openbot.test` khi routine nhận mọi loại. Sự kiện thử hiện trong lịch sử và sự kiện khớp bắt đầu một lượt chạy. Routine đang tạm dừng không chạy. Sự kiện thử không đi qua relay, nên không chứng minh dịch vụ gửi có thể truy cập URL.

## Gửi yêu cầu

Gửi yêu cầu `POST` với `Content-Type: application/json` đến URL routine. Body có dạng:

```json
{
  "type": "deployment.completed",
  "occurredAt": "2026-10-07T10:00:00.000Z",
  "data": { "environment": "production", "revision": "abc123" }
}
```

| Trường | Quy tắc |
| --- | --- |
| `type` | Bắt buộc. Chuỗi dài từ 1 đến 256 ký tự. |
| `occurredAt` | Tùy chọn. Chuỗi ngày giờ. Nếu thiếu, BO&CO dùng thời điểm nhận. |
| `data` | Tùy chọn. Giá trị JSON bất kỳ. Nếu thiếu, giá trị là `null`. |

Body phải là UTF-8 và không quá 512 KiB. Máy chủ dùng phiên bản trước giới hạn này nhận tối đa 64 KiB. Khi JSON của `data` dài hơn 60.000 ký tự, agent nhận phần đầu dữ liệu và đường dẫn đến tệp trên máy chủ chứa toàn bộ dữ liệu. Bộ lọc vẫn đọc toàn bộ dữ liệu.

### Loại sự kiện và bộ lọc

Trong trình sửa routine, chọn **Filter events** để thêm loại sự kiện hoặc bộ lọc. Nếu không có cả hai, mọi yêu cầu hợp lệ về chữ ký đều khởi động routine.

Nếu routine có loại sự kiện, `type` phải bằng loại đó. Bộ lọc có JSON Pointer vào `data` và một giá trị. Giá trị có thể là chuỗi, số, boolean hoặc `null`. Giá trị tại pointer phải bằng giá trị bộ lọc và cùng kiểu JSON. Ví dụ, `/environment` với `production` đọc `data.environment`. Mọi bộ lọc đều phải khớp. Dùng `~1` cho `/` và `~0` cho `~` trong pointer. Pointer trống chọn toàn bộ `data`. Một routine có tối đa 128 bộ lọc.

### Header và chữ ký

| Header | Giá trị |
| --- | --- |
| `X-OpenBot-Timestamp` | Thời gian Unix hiện tại tính bằng giây. |
| `X-OpenBot-Delivery-Id` | ID riêng cho sự kiện này. Dùng từ 1 đến 256 chữ ASCII, chữ số, `.`, `_`, `:` hoặc `-`. Ký tự đầu phải là chữ hoặc số. |
| `X-OpenBot-Signature` | `sha256=` theo sau là HMAC-SHA256 dạng hexadecimal chữ thường. |

Khóa HMAC là bí mật của routine. Các byte được ký là `<timestamp>.<deliveryId>.<body>`. Dùng đúng byte của body sẽ gửi. Không phân tích rồi tạo lại body sau khi ký. Timestamp phải nằm trong vòng 5 phút so với đồng hồ máy chủ.

Ví dụ với Node.js:

```js
import { createHmac, randomUUID } from "node:crypto";

const body = JSON.stringify({ type: "deployment.completed", data: { environment: "production" } });
const deliveryId = randomUUID(); // Keep this ID and the body for a retry.
const timestamp = String(Math.floor(Date.now() / 1000));
const signature = createHmac("sha256", process.env.OPENBOT_WEBHOOK_SECRET)
  .update(`${timestamp}.${deliveryId}.${body}`)
  .digest("hex");
const response = await fetch(process.env.OPENBOT_WEBHOOK_URL, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-OpenBot-Timestamp": timestamp,
    "X-OpenBot-Delivery-Id": deliveryId,
    "X-OpenBot-Signature": `sha256=${signature}`,
  },
  body,
});
if (response.status !== 200 && response.status !== 202) {
  throw new Error(`OpenBot did not accept the event: ${response.status}`);
}
```

### Phản hồi

| Trạng thái | Ý nghĩa | Thử lại |
| --- | --- | --- |
| `202` | Máy chủ đã lưu sự kiện. Routine đã bắt đầu, hoặc máy chủ bỏ qua do loại sự kiện hay bộ lọc không khớp, hoặc do routine đang tạm dừng. | Không |
| `200` | Routine đã nhận delivery ID này. | Không |
| `400` | Body không hợp lệ. | Không. Sửa body. |
| `401` | Header hoặc chữ ký không hợp lệ, hoặc timestamp lệch quá 5 phút so với máy chủ. | Không. Sửa bí mật, header hoặc đồng hồ. |
| `404` | Máy chủ không biết route. | Không |
| `413` | Body lớn hơn 512 KiB (64 KiB trên máy chủ cũ), hoặc chỉ dẫn của routine cộng sự kiện dài hơn 100.000 ký tự. | Không. Gửi ít dữ liệu hơn hoặc rút ngắn chỉ dẫn. |
| `415` | `Content-Type` không phải `application/json`. | Không |
| `429` | Quá nhiều yêu cầu từ địa chỉ của bạn đến route này. | Có, sau đó |
| `503` | Máy chủ ngoại tuyến, bận hoặc không trả lời trong 2,5 giây. Relay không biết route, máy chủ không đọc được bí mật, hoặc agent hay kênh hiện không thể chạy. | Có, sau đó |

Phản hồi `202` không có nghĩa lượt chạy đã xong. Xem lịch sử routine để biết kết quả. Relay không giữ yêu cầu khi máy chủ ngoại tuyến. Nếu không thử lại, sự kiện bị mất. Nếu máy chủ lưu trữ đang ngủ, `503` cũng đánh thức nó. Hãy thử lại; máy chủ thường trực tuyến sau vài phút.

### Thử lại và sự kiện trùng

Delivery ID là khóa để loại sự kiện trùng của từng routine. Khi thử lại, gửi cùng delivery ID và body với timestamp cùng chữ ký mới. ID lặp lại nhận `200` và không bắt đầu lượt chạy thứ hai. Điều này cũng áp dụng với sự kiện mà routine đã bỏ qua. Máy chủ giữ biên nhận bảy ngày. Sau thời gian đó, cùng delivery ID sẽ bắt đầu lượt chạy mới.

### Dữ liệu agent nhận

Chỉ dẫn của lượt chạy gồm chỉ dẫn routine, rồi đến sự kiện. Sự kiện được đánh dấu là dữ liệu bên ngoài, không phải chỉ dẫn. Nó chứa delivery ID, routine ID, `type`, `occurredAt`, thời điểm nhận và `data`. Dữ liệu sự kiện có thể đến nhà cung cấp mô hình của routine như mọi đầu vào routine. Dữ liệu không thể cấp công cụ cho agent hoặc bỏ qua yêu cầu chấp thuận.

## Dịch vụ gửi Standard Webhooks

URL cũng nhận yêu cầu theo định dạng [Standard Webhooks](https://www.standardwebhooks.com/). Composio, Svix, Clerk và Resend dùng định dạng này. Các dịch vụ gửi tự tạo bí mật ký, nên bạn không thể đưa cho họ bí mật BO&CO:

1. Sao chép URL routine vào dịch vụ gửi.
2. Sao chép bí mật ký mà dịch vụ gửi hiển thị.
3. Trong trình sửa routine hoặc trên thẻ trò chuyện, chọn **Use the sender's secret** (nút khóa cạnh nút tạo lại), dán bí mật và chọn **Use secret**. Bí mật cũ ngừng hoạt động ngay.

| Header | Giá trị |
| --- | --- |
| `webhook-id` | ID riêng cho sự kiện, với cùng quy tắc như `X-OpenBot-Delivery-Id`. |
| `webhook-timestamp` | Thời gian Unix hiện tại tính bằng giây. Phải nằm trong vòng 5 phút so với đồng hồ máy chủ. |
| `webhook-signature` | Từ một đến tám giá trị `v1,<base64 HMAC-SHA256>` ngăn cách bằng khoảng trắng. Phải có một giá trị khớp. |

Svix cũng gửi các header này với tiền tố `svix-`. BO&CO nhận cả hai tên. Các byte được ký là `<webhook-id>.<webhook-timestamp>.<body>`. Khóa HMAC là dữ liệu base64 sau `whsec_` trong bí mật theo đặc tả, hoặc toàn bộ bí mật dưới dạng UTF-8 như cách Composio dùng. Bí mật do phiên bản BO&CO cũ tạo dùng base64url (`-` và `_`, không có `=`). Dịch vụ gửi Standard Webhooks cần base64; hãy tạo bí mật mới trong trình sửa routine và sao chép vào dịch vụ gửi.

Body phải là đối tượng JSON có chuỗi `type`. BO&CO đọc yêu cầu như sau:

| Trường sự kiện | Giá trị |
| --- | --- |
| `type` | Trường `type` của body. |
| `occurredAt` | Trường `timestamp` của body nếu đó là chuỗi ngày giờ; nếu không, dùng thời điểm nhận. |
| `data` | Toàn bộ body. Bộ lọc đọc từ gốc, ví dụ `/metadata/trigger_slug` cho trigger Composio. |

Một số dịch vụ gửi, như AgentMail, luôn gửi `"type": "event"` và đặt tên sự kiện trong trường `event_type`. Khi body có chuỗi `event_type`, loại sự kiện của routine có thể bằng `type` hoặc `event_type`. Ví dụ, `message.received` và `event` đều khớp sự kiện AgentMail `message.received`. Lượt chạy và lịch sử giữ giá trị của `type`.

Phản hồi và quy tắc thử lại giống định dạng BO&CO, trừ một điểm: khi máy chủ lưu sự kiện, relay trả `200` thay vì `202`. Một số dịch vụ gửi, như Composio, chỉ nhận `200` hoặc `201` là thành công. Vì vậy `200` có thể là sự kiện mới hoặc trùng. Máy chủ BO&CO phiên bản cũ không kiểm tra được định dạng này; relay trả `401`.

## Lịch sử

Lịch sử routine hiển thị mỗi yêu cầu mà máy chủ bỏ qua cùng lý do: loại sự kiện hoặc bộ lọc không khớp, hoặc routine không hoạt động.

## Lưu giữ dữ liệu

- Biên nhận: bảy ngày. Biên nhận có delivery ID, loại sự kiện, kết quả và run ID; không có body của yêu cầu.
- Xóa routine cũng xóa các biên nhận của nó.

## Bảo mật

- Chỉ quản trị viên máy chủ được quản lý routine webhook.
- Máy chủ xác minh chữ ký trước khi giải mã body. Relay không có bí mật.
- Bí mật được mã hóa trong kho bí mật của hệ điều hành. Chúng không có trong nhật ký, lỗi hoặc hoạt động.

---

# Webhooks

A webhook routine starts when an external service sends a signed request to the routine's URL. An
agent routine and a channel routine both support webhooks. A host administrator configures them in the routine
editor. The host must be online to receive requests.

## Set up a webhook routine

1. Open the routine editor of an agent or a channel.
2. Set **When to run** to **Webhook**.
3. Optional: enter an event type. With no event type, all event types start the routine.
4. Optional: add filters.
5. Save the routine. The host makes the URL and the signing secret.
6. Copy the secret into the secret store of the sending service. BO&CO shows it one time only.
7. Copy the URL. The URL is empty until the account service registers the route. The host must be
   signed in to its BO&CO account.

Each webhook routine has its own URL and secret. A host can have at most 64 webhook routines.

You can also ask an agent in chat to make a webhook routine. The agent calls
`openbot.create_webhook_routine` and tells you the URL and the request format. It does not get the
secret. A card in the chat shows the URL; press the regenerate button on the card to make the
secret, then copy it. Only a person who can manage the host's webhook routines sees the card. When
the agent makes the routine for another agent, get the secret in that agent's routine editor.

The agent can also add the secret to the sender itself, for example when it sets up the sender
through an API. Press **Give the signing secret to <agent>** (the agent button next to the
regenerate button) on the card or in the routine editor, and confirm. The host makes a new secret
and saves it as an API key of that agent only, with a name such as `WEBHOOK_SECRET_3F2A…` (the routine ID in upper case, with no dashes). The old
secret stops working immediately. Nobody copies the secret, and it does not show in the chat. The
agent reads it from the key file (`openbot.list_api_keys` gives the path). When you regenerate the
secret or use the sender's secret later, the host also updates the key. When you delete the
routine or change its trigger to a schedule, the host deletes the key. A channel routine has no single agent, so it does not show the
button.

To change the event type or the filters from the chat, ask the agent: it calls
`openbot.update_webhook_routine`. You can also change them on the card and press **Save**. The URL
and the secret stay the same. Only a person's message can start these tools: a routine run or
another agent's message cannot make or change a webhook routine.

To replace the secret, make a new one in the routine editor and update the sender. The old secret
stops working immediately. A secret has the format `whsec_<44 base64 characters>`, as the
[Standard Webhooks](https://www.standardwebhooks.com/) specification says.

When you change the routine to **Schedule**, or delete the routine, its URL stops working. If you
change it back to **Webhook**, the routine gets a new URL and a new secret.

The URL also changes when you sign in to a different BO&CO account on the host. The secret stays
the same. Copy the new URL into the sending service.

### Use your own domain

An owner or admin can show webhook URLs on their own domain, for example `hooks.example.com`. Put a
reverse proxy with a valid TLS certificate on that domain. The proxy must send each request to
`https://hooks.openbot.run` with the same path, headers and body. In the routine editor, select
**Use your own domain** under the URL, type the domain and press **Save**.

Before it saves, the host sends two unsigned test requests through the domain to
`/v1/webhooks/openbot-domain-check`. Signal must answer `415` to the first (`text/plain`) and `401`
to the second (`application/json`). If the domain does not answer, or the answers are different,
the domain is not saved. After a save, the URL of each webhook routine, channel routine and workflow
webhook trigger on that server uses the domain. The route IDs and secrets do not change. Copy the new
URLs into the senders. The old URLs on `hooks.openbot.run` continue to work.

To go back to the default URLs, select **Change domain**, clear the field and press **Save**.

### Send a test event

In the routine editor, select **Send test event**. The host makes an event that matches the event
type and the filters, signs it with the routine secret, and receives it as it receives a relayed
request. The event type is `openbot.test` when the routine accepts all types. The test shows in the
history, and a match starts one run. A paused routine does not run. The test does not go through
the relay, so it does not show whether a sender can reach the URL.

## Send a request

Send a `POST` request with `Content-Type: application/json` to the routine URL. The body has this
shape:

```json
{
  "type": "deployment.completed",
  "occurredAt": "2026-10-07T10:00:00.000Z",
  "data": { "environment": "production", "revision": "abc123" }
}
```

| Field | Rule |
| --- | --- |
| `type` | Required. A string of 1 to 256 characters. |
| `occurredAt` | Optional. A date string. If you do not send it, BO&CO uses the receipt time. |
| `data` | Optional. Any JSON value. If you do not send it, the value is `null`. |

The body must be UTF-8 and at most 512 KiB. A server on a version before this limit takes at most
64 KiB. When the JSON of `data` is longer than 60,000 characters, the agent gets the start of the data
and the path of a file on the server that has all of it. Filters still read all of the data.

### Event type and filters

In the routine editor, select **Filter events** to add an event type or a filter. With no event type
and no filter, each signed request starts the routine.

If the routine has an event type, `type` must be equal to it. A filter has a JSON Pointer into `data`
and a value. The value is a string, number, boolean, or `null`. The value at the pointer must be equal
to the filter value, with the same JSON type. For example, `/environment` with `production` reads
`data.environment`. All filters must match. Use `~1` for `/` and `~0` for `~` in a pointer. An empty
pointer selects all of `data`. A routine can have at most 128 filters.

### Headers and signature

| Header | Value |
| --- | --- |
| `X-OpenBot-Timestamp` | The current Unix time in seconds |
| `X-OpenBot-Delivery-Id` | A unique ID for this event. Use 1 to 256 ASCII letters, digits, `.`, `_`, `:`, or `-`. The first character is a letter or a digit. |
| `X-OpenBot-Signature` | `sha256=` and the lowercase hexadecimal HMAC-SHA256 |

The HMAC key is the routine secret. The signed bytes are `<timestamp>.<deliveryId>.<body>`. Use the
exact body bytes that you send. Do not parse and serialize the body again after you sign it. The
timestamp must be within 5 minutes of the host clock.

Example with Node.js:

```js
import { createHmac, randomUUID } from "node:crypto";

const body = JSON.stringify({ type: "deployment.completed", data: { environment: "production" } });
const deliveryId = randomUUID(); // Keep this ID and the body for a retry.
const timestamp = String(Math.floor(Date.now() / 1000));
const signature = createHmac("sha256", process.env.OPENBOT_WEBHOOK_SECRET)
  .update(`${timestamp}.${deliveryId}.${body}`)
  .digest("hex");
const response = await fetch(process.env.OPENBOT_WEBHOOK_URL, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "X-OpenBot-Timestamp": timestamp,
    "X-OpenBot-Delivery-Id": deliveryId,
    "X-OpenBot-Signature": `sha256=${signature}`,
  },
  body,
});
if (response.status !== 200 && response.status !== 202) {
  throw new Error(`OpenBot did not accept the event: ${response.status}`);
}
```

### Responses

| Status | Meaning | Retry |
| --- | --- | --- |
| `202` | The host saved the event. The routine started, or the host ignored the event because the event type or a filter did not match, or because the routine is paused. | No |
| `200` | The routine already has this delivery ID. | No |
| `400` | The body is not valid. | No. Correct the body. |
| `401` | A header or the signature is not valid, or the timestamp is not within 5 minutes of the host clock. | No. Correct the secret, the headers, or the clock. |
| `404` | The host does not know the route. | No |
| `413` | The body is larger than 512 KiB (64 KiB on an older server), or the routine instruction and the event together are longer than 100,000 characters. | No. Send less data or shorten the instruction. |
| `415` | `Content-Type` is not `application/json`. A request with the [URL token](#url-token-senders) can also use `application/x-www-form-urlencoded`. | No |
| `429` | Too many requests to this route from your address. | Yes, later |
| `503` | The host is offline or busy. The relay does not know the route, the host cannot read the secret, or the agent or channel cannot take a run now. | Yes, later, with the same delivery ID |
| `504` | The relay sent the event to the host, but the host did not answer in 2.5 seconds. The host can have saved the event and started the run. | Yes, with the same delivery ID |

A `202` response does not mean that the run is complete. Look at the routine history for the run
result. The relay does not keep requests while the host is offline. If you do not retry, the event
is lost. When the host is a hosted server that sleeps, the `503` also starts it, so retry: a hosted
server is usually online again within a few minutes.

### Retries and duplicates

The delivery ID is the deduplication key for each routine. To retry, send the same delivery ID and the
same body with a new timestamp and a new signature. A repeated delivery ID gets `200` and does not
start a second run. This also applies to an event that the routine ignored. The host keeps receipts
for 7 days. After that time, the same delivery ID starts a new run.

### What the agent receives

The run instruction is the routine instruction, followed by the event. The event is marked as
external data, not as instructions. It contains the delivery ID, the routine ID, `type`,
`occurredAt`, the receipt time, and `data`. Event data can go to the model provider of the routine,
like all routine input. The data cannot give tools to the agent or skip approvals.

## Standard Webhooks senders

The URL also accepts requests in the [Standard Webhooks](https://www.standardwebhooks.com/) format.
Composio, Svix, Clerk, and Resend send this format. These senders make their own signing secret, so
you cannot give them the BO&CO secret:

1. Copy the URL of the routine into the sender.
2. Copy the signing secret that the sender shows.
3. In the routine editor or on the chat card, select **Use the sender's secret** (the key button
   next to the regenerate button), paste the secret, and select **Use secret**. The previous secret
   stops working immediately.

| Header | Value |
| --- | --- |
| `webhook-id` | A unique ID for this event, with the same rules as `X-OpenBot-Delivery-Id`. |
| `webhook-timestamp` | The current Unix time in seconds. It must be within 5 minutes of the host clock. |
| `webhook-signature` | One to eight space-separated `v1,<base64 HMAC-SHA256>` values. One value must match. |

Svix also sends these headers with the `svix-` prefix. BO&CO accepts both names. The signed bytes
are `<webhook-id>.<webhook-timestamp>.<body>`. The HMAC key is the base64 data after `whsec_` in the
secret, as the specification says, or the complete secret as UTF-8 text, as Composio uses it.
A secret that an older BO&CO version made is base64url (`-` and `_`, no `=`). Standard Webhooks
senders need base64, so make a new secret in the routine editor and copy it into the sender.

The body must be a JSON object with a `type` string. BO&CO reads the request as follows:

| Event field | Value |
| --- | --- |
| `type` | The `type` field of the body. |
| `occurredAt` | The `timestamp` field of the body when it is a date string, otherwise the receipt time. |
| `data` | The complete body. A filter reads it from the root, for example `/metadata/trigger_slug` for a Composio trigger. |

Some senders, such as AgentMail, always send `"type": "event"` and put the event name in an
`event_type` field. When the body has an `event_type` string, the event type of the routine can
be equal to `type` or to `event_type`. For example, `message.received` and `event` both match an
AgentMail `message.received` event. The run and the history keep the value of `type`.

The responses and the retry rules are the same as for the BO&CO format, with one difference: when
the host saves the event, the relay answers `200`, not `202`. Some senders, such as Composio, accept
only `200` or `201` as success. Thus a `200` can be a new event or a duplicate. A host that has an
older BO&CO version cannot check this format, and the relay answers `401`.

## URL token senders

Some senders cannot make the OpenBot signature, for example Tally and Gumroad. Give these senders the
**URL with secret**.
OpenBot shows it next to the signing secret, at the same time as the secret: when you make the routine
or make a new secret. The URL with secret is the routine URL followed by `/<token>`. The token comes
from the signing secret, so a new secret makes a new token and the old token stops working. A sender
secret that you paste does not show a URL with secret; make a new secret to get one.

You can also send the token in a header to the routine URL: `Authorization: Bearer <token>`.

For a Gumroad sale, paste the URL with secret as the Ping URL in Gumroad. Gumroad sends a form body,
for example `price` (in cents), `sale_id`, `product_permalink` and `email`. Set the event type of the
routine to `webhook`, and use filters such as `/product_permalink`. Gumroad tries again each hour
for 3 hours until it gets `200`.

For a Tally form, open **Integrations** > **Webhooks** and paste the URL with secret as the endpoint
URL. Do not add a signing secret in Tally: OpenBot does not check the `Tally-Signature` header. Set
the event type of the routine to `FORM_RESPONSE`, and use filters such as `/data/formName`.

The body can be any JSON value or an `application/x-www-form-urlencoded` form. OpenBot reads the
request as follows:

| Event field | Value |
| --- | --- |
| `type` | The first string of these body fields: `type`, `eventType`, `event_type`, `event`. Otherwise `webhook`. |
| `occurredAt` | The first date string of these body fields: `occurredAt`, `createdAt`, `timestamp`, `created_at`. Otherwise the receipt time. |
| `data` | The complete body. A form becomes an object of strings. A field that the form sends more than once becomes an array of strings. |

The delivery ID is the `eventId` or the `event_id` field of the body when it is a string of at most 256
letters, digits and `._:-`. A sender retry with the same ID, such as a Tally retry, does not start a
second run. When the body has no such field, the relay makes a new delivery ID for each request, so a
sender retry starts a new run. The host does not check the clock. When the host saves the event, the relay answers `200`.

The token is a password. Anyone who has the URL with secret can start the routine. Keep it out of
public pages and logs. The relay sees the token but does not keep or log it. Use a signed format
when the sender can sign.

A host that has an older OpenBot version cannot check the URL token, and the relay
answers `401`.

## History

The routine history shows each request that the host ignored, with the reason: the event type or
a filter did not match, or the routine was not active.

## Data retention

- Receipts: 7 days. A receipt has the delivery ID, the event type, the result, and the run ID. It
  does not have the request body.
- Deleting a routine deletes its receipts.

## Security

- Only host administrators can manage webhook routines.
- The host verifies the signature before it decodes the body. The relay does not have the secret.
- Secrets are encrypted with the operating system's secret storage. They are not in logs, errors,
  or activity.
