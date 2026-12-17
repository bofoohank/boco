# Báo cáo lỗi tự động

Agent có thể đề nghị gửi báo cáo trong cuộc trò chuyện với người dùng. Mỗi issue hoặc bình luận công khai đều cần được chấp thuận. Một lệnh công cụ lỗi, tin nhắn đến chậm hoặc yêu cầu đăng nhập riêng lẻ chưa đủ để xác định lỗi. Agent kiểm tra xem BO&CO hoặc quy trình phục hồi của nó có lỗi hay không. Agent không được lặp lại một khoản thanh toán, thao tác ghi hoặc thao tác gửi để tái hiện lỗi. Một lần sập ứng dụng hoặc nguy cơ mất công việc có thể đã đủ.

BO&CO kiểm tra hoạt động trò chuyện gần đây. Ứng dụng có thể phát hiện lỗi công cụ lặp lại, lệnh gọi thành công sau đó, lỗi gửi tin nhắn, tin nhắn nằm trong hàng đợi ít nhất 10 phút và lỗi trả lời lặp lại. Các quan sát này không phát hiện được mọi bản ghi thiếu, tin nhắn mất hoặc lỗi nhà cung cấp. Chúng không mở phiên mô hình trong nền.

## Theo dõi

Triển khai dịch vụ tài khoản trước bản phát hành desktop và máy chủ. Client cũ vẫn dùng cách tìm issue và bình luận ban đầu. Cập nhật máy chủ cho client tham gia máy chủ.

Đặt một câu hỏi trên issue đang mở từ ứng dụng. Làm theo [hướng dẫn phân loại](../.agents/skills/triage/SKILL.md). Kết thúc bình luận bằng dấu như `<!-- openbot-request:steps -->`. Dùng `steps`, `frequency`, `regression`, `error`, `recovery` hoặc `surface`. Chỉ thành viên hoặc chủ sở hữu tổ chức GitHub mới được yêu cầu câu hỏi theo cách này. Dịch vụ kiểm tra hai trang bình luận cuối và xác minh dấu chủ sở hữu của tài khoản. Câu trả lời từ tài khoản đó thay thế yêu cầu trước. Ứng dụng không nhận văn bản bình luận.

Máy chủ có thể kiểm tra một báo cáo gần đây khi người dùng mở cuộc trò chuyện hoặc gửi tin nhắn trong đó. Thông báo, tải trước hoặc làm mới trong nền không yêu cầu kiểm tra. Trên máy chủ đã tham gia, cả hai đầu phải hỗ trợ `feedback-check-v1` để lượt mở yêu cầu kiểm tra. Nếu client mở cuộc trò chuyện từ bộ nhớ đệm mà không gửi yêu cầu đến máy chủ, tin nhắn tiếp theo của người dùng vẫn có thể bắt đầu kiểm tra. Máy chủ kiểm tra tối đa 100 tin nhắn trong 14 ngày gần nhất. Nó giữ kết quả trong bộ nhớ sáu giờ cho mỗi issue. Nếu dịch vụ không sẵn có, nó có thể thử lại sau năm phút. Người dùng không trở lại cuộc trò chuyện có thể bỏ lỡ câu hỏi.

## Đánh giá chất lượng

Chạy `bun scripts/feedback-quality.ts YYYY-MM-DD` với GitHub CLI đã đăng nhập. Dùng ngày UTC đầu tiên của giai đoạn bảy ngày. Script đọc các issue có đủ ba nhãn `from-app`, `agent-reported` và `bug`. Nó lưu số liệu tại `.openbot-build/feedback-quality/YYYY-MM-DD.json`. GitHub Search giới hạn mỗi lần chạy ở 1.000 issue. Số báo cáo không có phản hồi dùng văn bản của bình luận cuối trong các issue đã đóng với trạng thái not planned.

So sánh các tuần tại cùng một thời điểm sau khi mỗi tuần kết thúc. Đếm số issue trùng đã đóng, yêu cầu hết hạn và báo cáo có các bước tái hiện, ứng dụng, tần suất và hành vi trước đây. Có trường thông tin không chứng minh câu trả lời đúng. Nếu người dùng gặp lỗi hai lần, ghi hai lần xảy ra. Chỉ nêu tổng số lần thử khi người dùng hoặc quan sát trực tiếp xác nhận.

Để ước lượng báo cáo sai, xem một mẫu ngẫu nhiên của mỗi tuần. Phân loại mỗi báo cáo là lỗi BO&CO đã xác nhận, kết quả bên ngoài hoặc đúng như dự kiến đã xác nhận, hoặc chưa rõ. Ghi riêng các bản trùng; một bản trùng vẫn có thể mô tả lỗi thật. Hết hạn là trường hợp chưa kết luận được. Nêu kích thước mẫu và số trường hợp chưa rõ cùng với ước lượng. Để tìm lỗi bị bỏ sót, chạy lại các lỗi đã biết và so sánh với báo cáo do người dùng tự gửi. GitHub không cho thấy lỗi mà không ai báo cáo.

Chạy `bun run test:messaging-owner-card` để kiểm tra agent cục bộ và quy trình chấp thuận. Chạy `bun scripts/feedback-github-e2e.ts` để kiểm tra việc ghép issue trên GitHub và theo dõi bằng phản hồi GitHub giả lập. Hai lệnh này không đăng issue.

---

# Automatic bug reports

An agent can offer a report in a user chat. Each public issue or comment needs approval.
A tool failure, delayed delivery or sign-in request alone does not establish a bug.
The agent checks for a fault in BO&CO or its recovery. It must not repeat a payment,
write or send to reproduce a fault. A single crash or risk of lost work can be sufficient.

BO&CO checks recent chat activity. It can identify repeated tool errors, a later successful
call, delivery failures, messages in the queue for at least 10 minutes and repeated reply
failures. These observations cannot detect every missing recording, lost message or provider
fault. They do not start a background model session.

## Follow-up

Deploy the account service before the desktop and server release. Older clients still use the
original issue search and comment behavior. Update the host for joined clients.

Ask one question on an open issue from the app. Follow the [triage instructions](../.agents/skills/triage/SKILL.md).
End the comment with a marker such as `<!-- openbot-request:steps -->`.
Use `steps`, `frequency`, `regression`, `error`, `recovery` or `surface`.
Only a GitHub organization member or owner can request a question this way.
The service checks the last two pages of comments and verifies the account's owner mark.
A reply from that account supersedes an earlier request. The app gets no comment text.

The host can check one recent report when a user opens a chat or sends a message in it.
A notification, a preload or a background refresh does not request a check. On a joined server,
both ends must support `feedback-check-v1` for the visit to request a check. If the client
opens a cached chat without a host request, the next user message can still start a check.
The host checks up to 100 messages from the last 14 days. It keeps the result for six hours
per issue in memory. If the service is unavailable, it can try again after five minutes.
A user who does not return to the chat can miss a question.

## Quality review

Run `bun scripts/feedback-quality.ts YYYY-MM-DD` with a signed-in GitHub CLI.
Use the first UTC date of a seven-day period. The script reads issues with all three labels
`from-app`, `agent-reported` and `bug`. It saves counts in
`.openbot-build/feedback-quality/YYYY-MM-DD.json`. GitHub Search limits a run to 1,000 issues.
The no-reply count uses the text of the last comment on issues closed as not planned.

Compare weeks at the same time after each week ends. Count duplicate closures, requests
that timed out and reports that include steps, the app, frequency and prior behavior.
The presence of a field does not show that the answer is correct. If the user saw the
problem twice, record two occurrences. Only give an attempt total when the user or a
direct observation establishes it.

For a false positive estimate, review a random sample from each week. Classify each report
as a confirmed BO&CO fault, a confirmed external or expected result, or unresolved.
Record duplicates separately. A duplicate can describe a real fault. A timeout is inconclusive.
Report the sample size and unresolved count with the estimate. To check for missed faults,
also replay known failures and compare with reports that users filed themselves.
GitHub cannot show faults that nobody reported.

Run `bun run test:messaging-owner-card` for the local agent and approval flow.
Run `bun scripts/feedback-github-e2e.ts` for GitHub matching and follow-up checks with
simulated GitHub responses. Neither check publishes an issue.
