# Gợi ý tin nhắn tiếp theo

Sau khi một lượt trả lời kết thúc, máy chủ có thể hỏi nhà cung cấp mô hình về tin nhắn mà người dùng có thể gửi tiếp. Ô soạn thảo hiển thị gợi ý bằng chữ màu xám khi đang trống. Ý tưởng này bắt nguồn từ T3 Code.

## Máy chủ

- `src/backend/agent/prompt-suggestions.ts` giữ một gợi ý đang chờ cho mỗi luồng của nhà cung cấp. `turn-lifecycle.ts` tạo gợi ý trong `#completeTurn` và xóa nó khi nhận `turn/started`.
- Máy chủ chỉ tạo gợi ý sau một lượt đã hoàn thành trong cuộc trò chuyện chính của tác nhân và khi tất cả tin nhắn của lượt đó đều đến từ người dùng. Lượt chạy im lặng, lượt tiếp diễn, tác vụ, kênh, quy trình định kỳ và luồng nhắn tin không có gợi ý.
- Claude: tùy chọn Agent SDK `promptSuggestions: true` gửi tin `prompt_suggestion` sau kết quả. `claude-client.ts` chuyển nó thành thông báo `openbot/prompt-suggestion` cho lượt vừa kết thúc. SDK không gửi gợi ý ở lượt đầu của phiên. Nó cũng không gửi khi bộ đệm prompt còn lạnh (hơn 10.000 token chưa được lưu, khoảng 5 phút sau lượt trước hoặc sau khi khởi động lại) hoặc khi bộ lọc từ chối văn bản, chẳng hạn văn bản dài hơn 12 từ. Vì vậy, sau khi tạm dừng, lượt nhanh thứ hai thường là lượt đầu có gợi ý (đã kiểm tra với Claude Code 2.1.309).
- Codex: yêu cầu App Server `thread/sample` dùng `expectedTurnId` và prompt cố định `PROMPT_SUGGESTION_SAMPLE_PROMPT`. Yêu cầu này không đổi lịch sử luồng và không phát thông báo lượt hay mục (đã kiểm tra với Codex 0.174.0). Lượt cũ trả lỗi `-32600`.
- Pi không tự dự đoán. Sau lượt trả lời, `pi-client.ts` sao chép các dòng đầy đủ của tệp phiên vào thư mục tạm riêng và chạy Pi thứ hai trên bản sao với `--session`. Bản sao dùng đối số, môi trường, mô hình và mức suy luận của Pi đang chạy. Một extension chặn mọi lệnh công cụ và thao tác rút gọn, đồng thời hủy các hộp thoại extension. Bản sao trả lời `PROMPT_SUGGESTION_SAMPLE_PROMPT`. BO&CO dừng nó sau 2 phút, xóa thư mục và dọn các thư mục cũ hơn 10 phút do tiến trình đã dừng để lại. Tệp phiên lớn hơn 32 MB không có gợi ý. Bản sao cũng kết nối máy chủ MCP và tải extension Pi của người dùng nên hook khởi động và phiên chạy lại; phiên đang dùng không thay đổi.
- Tác nhân ACP: khi bật công tắc lúc tiến trình bắt đầu, `initialize` gửi `clientCapabilities.session.promptSuggestions: {}`. Tác nhân có thể gửi bản cập nhật chưa ổn định `prompt_suggestions_update`. `acp-client.ts` đọc nó trước ACP SDK 1.9.0, chọn gợi ý đầu tiên chỉ gồm văn bản và gửi `openbot/prompt-suggestion` cho lượt đang chạy hoặc vừa kết thúc. Chưa biết tác nhân nào gửi bản cập nhật này; `claude-agent-acp` 0.117.1 không gửi.
- Mỗi luồng chỉ chạy một yêu cầu lấy mẫu. Lượt mới hoặc yêu cầu mới dừng yêu cầu cũ (`PromptSuggestions.sample`), kể cả bản sao Pi.
- Máy chủ che dữ liệu nhạy cảm bằng `redactPostText` và các giá trị bí mật đã lưu. Nó bỏ văn bản không có chữ hoặc số, hoặc dài hơn 500 ký tự. Sau đó nó phát AgentEvent `prompt-suggestion` với ID luồng công khai.
- Mỗi gợi ý là một yêu cầu mô hình ngắn bổ sung trên cùng tài khoản nhà cung cấp. Phần lớn đầu vào dùng bộ đệm prompt.

## Cài đặt

Mỗi máy chủ có một công tắc, mặc định bật. Chỉ quản trị viên có thể đổi nó (`src/main/prompt-suggestions-preference-store.ts`, `host-admin:*-prompt-suggestions`). Phiên Claude luôn bắt đầu với `promptSuggestions: true`. Trước mỗi lượt, `claude-client.ts` dùng `applyFlagSettings` để đặt `promptSuggestionEnabled` khi công tắc đổi: `false` khi tắt và `null` khi bật. Vì vậy, thiết lập `promptSuggestionEnabled: false` của người dùng trong Claude vẫn có hiệu lực. Thay đổi áp dụng cho phiên đang chạy từ lượt tiếp theo. Tác nhân ACP chỉ nhận công tắc khi tiến trình bắt đầu. Máy chủ kiểm tra lại công tắc trước khi phát gợi ý nên thao tác tắt cũng chặn gợi ý đang xử lý.

## Team API

Khả năng tùy chọn `prompt-suggestion-v1` (giao thức 10) cho phép sự kiện `prompt-suggestion` và các tuyến quản trị `/v1/admin/host/prompt-suggestions`, `/v1/admin/host/prompt-suggestions/update`. Client không gửi khả năng này sẽ không nhận sự kiện. Thành viên không có quyền xem tác nhân cũng không nhận sự kiện.

## Client

- Desktop và web: `ComposerEditor` hiển thị gợi ý cùng chỉ dẫn phím Tab. Nhấn Tab, mũi tên phải hoặc nhấp chỉ dẫn để chèn vào ô soạn. Escape xóa gợi ý trong lượt đó. Renderer chỉ hiển thị gợi ý của lượt hoàn thành gần nhất trong luồng chính của tác nhân (`src/renderer/src/features/conversation/prompt-suggestions.ts`).
- Mobile: ô soạn chat hiển thị gợi ý thay cho văn bản giữ chỗ. Nhập dấu cách làm ký tự đầu tiên để chèn gợi ý. Điện thoại chỉ giữ gợi ý trong bộ nhớ.

## Kiểm tra

- `scripts/claude-prompt-suggestion-smoke.ts`: kiểm tra hai phiên Claude thật, gồm bật và tắt công tắc trong khi chạy; xác nhận CLI không gợi ý khi tắt và có gợi ý cho lượt cuối khi bật.
- `scripts/claude-prompt-suggestion-e2e.ts`: kiểm tra dịch vụ tác nhân với Claude CLI mô phỏng, gồm che dữ liệu, đổi cờ trong phiên, không phát khi tắt và không gợi ý cho lượt của tác nhân khác.
- `scripts/pi-prompt-suggestion-e2e.ts`: kiểm tra bản sao Pi giữ ID phiên và đối số, bỏ câu trả lời trống, dừng bản sao chậm khi có lượt mới, không tạo bản sao khi tắt và xóa thư mục sau mỗi lần chạy.
- `scripts/acp-prompt-suggestion-e2e.ts`: kiểm tra khả năng ACP theo công tắc, gợi ý trước và sau câu trả lời, chọn gợi ý chỉ có văn bản và không phát khi tắt.
- `scripts/team-api-routes-e2e.ts`: kiểm tra các tuyến quản trị và khả năng.

---

# Suggested next prompt

After a turn completes, the host can ask the provider for the next message that the user will
probably send. The composer shows it as gray text in the empty message field. The idea comes from
T3 Code.

## Host

- `src/backend/agent/prompt-suggestions.ts` keeps one open offer for each provider thread.
  `turn-lifecycle.ts` makes the offer in `#completeTurn` and removes it on `turn/started`.
- The host makes an offer only for a completed turn in the agent's own chat lane, when all the
  deliveries of the turn come from the user. Quiet turns, continuations, tasks, channels, routines
  and the messaging lane get no offer.
- Claude: the Agent SDK option `promptSuggestions: true`. The SDK sends a `prompt_suggestion`
  message after the result. `claude-client.ts` sends it as the `openbot/prompt-suggestion`
  notification for the last completed turn. The SDK sends none on the first turn of a session.
  It also sends none when the prompt cache is cold (more than 10,000 uncached tokens, or about 5
  minutes after the last turn, also after a restart) or when its filter refuses the text (for
  example more than 12 words). So after a pause, the second quick turn is the first with a
  suggestion (checked on Claude Code 2.1.309).
- Codex: the app-server request `thread/sample` with `expectedTurnId` and a fixed prompt
  (`PROMPT_SUGGESTION_SAMPLE_PROMPT`). It does not change the thread history and sends no turn or
  item notifications (checked on Codex 0.174.0). A stale turn gets error `-32600`.
- Pi has no prediction of its own. After the turn, `pi-client.ts` copies the complete lines of the
  session file to a private temporary folder and starts a second Pi on the copy with `--session`.
  It uses the arguments and environment of the live Pi (key and MCP extensions, instructions) and
  the same model and thinking level, so the copy keeps the session ID and the request can use the
  prompt cache of the turn. A guard extension blocks every tool call and each compaction, and the
  copy cancels each extension dialog. The copy answers `PROMPT_SUGGESTION_SAMPLE_PROMPT`. OpenBot
  stops it after 2 minutes and deletes the folder, and deletes folders older than 10 minutes that a
  stopped process left. A session file larger than 32 MB gets no suggestion. Like the live Pi, the
  copy connects the MCP servers of the agent and loads the user's Pi extensions, so their start and
  session hooks run again. This keeps the prompt cache (decided by the developer on 2026-12-15).
  The live session file does not change.
- ACP agents: with the switch on when the agent process starts, `initialize` sends
  `clientCapabilities.session.promptSuggestions: {}`. The agent can then send the unstable session
  update `prompt_suggestions_update`. `acp-client.ts` reads it before the ACP SDK (version 1.9.0
  does not know it and would refuse it), takes the first suggestion that has only text blocks, and
  sends it as `openbot/prompt-suggestion` for the running or last turn of the session. No known
  agent sends it yet (`claude-agent-acp` 0.117.1 does not, as T3 Code found).
- One sample runs for each thread. A new turn or a newer sample stops the older one
  (`PromptSuggestions.sample`), which also stops a Pi copy.
- The host masks the text with the chat text mask (`redactPostText` and the saved secret values),
  and drops a text with no letter or digit or a text longer than 500 characters. Then it emits the
  AgentEvent `prompt-suggestion` with the public thread ID.
- Each suggestion is one more short model request on the same provider account. Most of its input
  comes from the prompt cache.

## Setting

One switch for each server, on by default. Only an admin can change it
(`src/main/prompt-suggestions-preference-store.ts`, `host-admin:*-prompt-suggestions`). A Claude
session always starts with `promptSuggestions: true`. Before each turn, `claude-client.ts` sets the
flag setting `promptSuggestionEnabled` with `applyFlagSettings` when the switch changed: `false` when
off, and `null` when on, so a `promptSuggestionEnabled: false` in the user's own Claude settings still
applies. A change thus applies to a running session at its next turn. An ACP agent gets the switch
only when its process starts. The host checks the switch again before it emits, so "off" also stops
a suggestion that is already on its way.

## Team API

The optional capability `prompt-suggestion-v1` (protocol 10) gates the `prompt-suggestion` event
and the admin routes `/v1/admin/host/prompt-suggestions` and `/v1/admin/host/prompt-suggestions/update`.
A client that does not send the capability gets no event. A member who cannot see the agent gets no
event.

## Clients

- Desktop and web client: `ComposerEditor` shows the text with a Tab key chip. Tab, the right
  arrow key or a click on the chip puts it in the field. Escape removes it for that turn. The renderer shows a suggestion
  only for the last completed turn of the agent's main thread
  (`src/renderer/src/features/conversation/prompt-suggestions.ts`).
- Mobile: the chat composer shows the text in place of the placeholder. A space as the first
  character puts it in the field. The phone keeps it in memory only.

## Tests

- `scripts/claude-prompt-suggestion-smoke.ts`: two real Claude sessions. One starts with the switch
  off and turns it on, the other starts on and turns it off. It checks that the CLI makes no
  suggestion while the switch is off and that a suggestion comes for the last turn while it is on.
- `scripts/claude-prompt-suggestion-e2e.ts`: the agent service with a stand-in Claude CLI: masking,
  the flag changes in a running session, the host drop while off, and no suggestion for a turn from
  another agent.
- `scripts/pi-prompt-suggestion-e2e.ts`: the agent service with a stand-in Pi: the copy keeps the
  session ID and the live arguments, a reply with no words is dropped, a new turn stops a slow copy,
  no copy starts while the switch is off, and each copy folder is deleted.
- `scripts/acp-prompt-suggestion-e2e.ts`: the agent service with a stand-in OpenCode: the capability
  follows the switch, a suggestion before and after the prompt answer, the first text-only
  suggestion, and the host drop while off.
- `scripts/team-api-routes-e2e.ts`: the admin routes and the capability.
