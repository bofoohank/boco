# 12 mục bổ sung cho BO&CO 0.4.0 — kết quả tích hợp

Đã tích hợp và kiểm tra tập trung đủ **12/12 mục**, gồm2P0 và10P1, qua đợt109–117. Đây là kết quả working tree, chưa phải chứng nhận bản cài phát hành. Giữ version0.3.2; chưa stage, commit hoặc push.

Nguồn OpenBot v0.96.8: `e7215f207cf03d9daac9febdd1548f1caca98127`. Danh sách chọn từ phần cộng dồn0.96.0–0.96.7;7 mục trực tiếp0.96.8 đã hoàn tất trước đó. Bảng tổng hiện có123 mục xong,1518P2 và26P3; không còn P0/P1 được chọn chờ tích hợp.

| Mục | Mức | Đợt | Thay đổi đã tích hợp | Bằng chứng tập trung đạt |
| --- | --- | --- | --- | --- |
| 0.96.0 Fixed 84 | P0 | 109 | Từ chối ghi khi không đọc được chủ bảng | Host SQLite thật; lỗi catalog không làm mất bảo vệ/dữ liệu. |
| 0.96.1 Fixed 123 | P0 | 109 | Bảo vệ index và chặn tạo view mới | Authorizer: index của agent khác bị chặn, giữ view cũ. |
| 0.96.0 Fixed 80 | P1 | 110 | Đọc record Pi/Claude theo phần | UTF-8/CRLF/EOF/limit; fixture Claude16MiB trước/sau. |
| 0.96.4 Fixed 31 | P1 | 111 | Đo Storage theo trang500 tin | 1501 tin UTF-8, yield/hủy; octet_length đúng trên SQLite Electron3.54.1. |
| 0.96.0 Changed 31 | P1 | 112 | Tô màu code gần màn hình | 3 ca DOM; Chrome80 khối chỉ16 được tô màu ở viewport840/380px. |
| 0.96.6 Fixed 178 | P1 | 113 | Giữ lựa chọn model khi đánh thức provider | AgentService với provider giả: idle/crash switch, gửi ngay và dedup. |
| 0.96.4 Fixed 62 | P1 | 113 | Pi không tính thời gian máy ngủ vào timeout | PiClient thật/clock giả: ngủ15phút giữ turn; im lặng10phút vẫn timeout. |
| 0.96.0 Fixed 79 | P1 | 114 | Retry khi lưu trạng thái bắt đầu thất bại | Inject markStarting lỗi, backoff15giây, Stop/restart và không chạy trùng. |
| 0.96.1 Fixed 64 | P1 | 115 | Giữ reply chưa đọc từ agent khác | 4 ca mailbox/retry; AgentService E2E reply tự retry hoặc xuất hiện ở tin kế tiếp. |
| 0.96.1 Fixed 93 | P1 | 116 | Giữ tin và tệp sau Stop/archive | History read/search/paging; archive/restore/delete; không tự chạy lại. |
| 0.96.1 Fixed 51 | P1 | 117 | Giữ model mặc định khi thêm provider | 5 ca helper, mock HTTP detection và Chrome lưu endpoint giữ ChatGPT. |
| 0.96.1 Fixed 122 | P1 | 117 | Giữ nguyên dấu đô la trong thẻ phê duyệt | 3 ca DOM/mobile parser; Chrome Markdown E2E, chat thường vẫn có toán. |

Node, renderer, contracts và Biome phạm vi thay đổi đã đạt. Bằng chứng từng đợt nằm trong `.boco-build/0968-audit/batch109` đến `batch117`; bảng đầy đủ và giới hạn ở [bảng rà soát](upstream-openbot-0968-audit.md).

Fixture16MiB Claude:325,7→28,9ms, snapshot RSS process730,8→321,8MiB. Đây là một mẫu trước/sau gồm fixture/GC, không phải peak hoặc RAM toàn ứng dụng. CodeBlock đo số khối tô màu, chưa đo RSS renderer.

Hồi quy cuối shared-lane và4boot headless đạt. Median API ready1109,8ms/RSS499,8MiB; peak890,2–1159,8MiB, chưa chứng minh giảm thêm RAM startup. Chi tiết ở báo cáo readiness.

Không đổi migration hoặc wire trong12mục. Chưa chạy mobile typecheck/simulator, provider thật hoặc bộ cài. Default-provider guard dùng trạng thái provider, chưa có model catalog ở component BOCO này; fallback chỉ có model không-chat vẫn giữ hành vi tương thích cũ. Không có review độc lập vì công cụ subagent trả lỗi model. Các gate release trong [đánh giá sẵn sàng](release-readiness-boco-0.4.0.md) vẫn áp dụng.

## Có điều kiện hoặc nên tách sau 0.4.0

- **0.96.1 Fixed 55 — Docker MCP** (`d9cd3b0352b8`): nên nhập nếu nhân viên dùng MCP qua docker run. Patch thêm docker-init và kiểm tra CLI/image, không chỉ thêm --init vào mọi command. Chưa xác minh nhu cầu Docker của nhân viên hoặc probe behavior BOCO.
- **0.96.0 Fixed 105 — Computer Use socket recovery** (`b7f57aa9e415`): source BOCO chưa có socketFileMissing/watch/repair. Có lợi khi app mở nhiều ngày trên Mac; cần xác nhận Computer Use là tác vụ phát hành và native smoke sau khi runtime đóng gói đã sẵn sàng.
- **0.96.0 Fixed 264/268 — memory leaks dài hạn** (`59056591b7f9`): có giá trị, nhưng trải recorder, private sessions, sign-in, WhatsApp và vòng đời turn. Fixed 265 MCP đã nhập không đồng nghĩa hai note này xong. Chỉ chọn component sau fixture native/cancellation, không kéo toàn commit sát release.
- **0.96.1 Changed 6 và phần còn lại Changed 9** (`eb69c703cc0a`): markdown parser có tác động link, math, RTL và wrappers. BOCO đã có parser streaming từng phần; chưa đủ phép đo/fixture để coi thay toàn parser là lợi ích chắc chắn trước 0.4.0.
- **0.96.0 Fixed 435 — memory pressure macOS** (`ca02358b43ad`): BOCO có machine metrics/HostMemory/memory hold một phần; chưa đối chiếu đầy đủ để kết luận thiếu toàn tính năng. Cần tách audit memory-pressure với background cleanup, không nhập dồn.
- **0.96.7 Fixed 31 — giữ 3 phiên OpenCode**: tiếp tục hoãn vì tăng RAM giữ lại. Upload preflight joined, Linux MemoryMax, mobile/cloud, animation và App Studio không phải ưu tiên cho bản desktop local hiện tại.

## Điều kiện phát hành vẫn còn

12 mục này đã được tích hợp, nhưng chưa phải chứng nhận sẵn sàng phát hành. Vẫn cần gỡ runtime artifact blocker, kiểm tra dependency finding đã ghi, CI trên đúng ứng viên và nâng cấp từ bản/profile nhân viên đang dùng. Đã đổi product code theo scope12mục; chưa đổi version, stage/commit/push hoặc publish.

Nguồn phát hành: [OpenBot v0.96.8](https://github.com/openbot-hub/openbot/releases/tag/v0.96.8). Đánh giá source ban đầu tại `.boco-build/0968-audit/scope-040-review.json`; kết quả tích hợp tại `final-review.json` và `batch109`–`batch117` trong cùng thư mục.


## Đánh giá lại tính đầy đủ của bản hiệu năng sau đợt117

Phạm vi hiện tại đủ để đặt tên BO&CO0.4.0, nhưng12/12 là danh sách đã chọn, không phải toàn bộ tối ưu phù hợp của upstream.123 mục xong cũng không xác nhận1518P2 đã được rà soát sâu hoặc không cần thiết. Không thay priority chính thức trong lần đánh giá này; các mức sau là đề xuất trước khi chốt scope. Không sửa product code hoặc chạy lại tests trong lần đọc source này.

| Mục còn thiếu hoặc một phần | Đối chiếu mã BOCO | Ưu tiên đề xuất cho0.4.0 | Điều kiện kiểm chứng |
| --- | --- | --- | --- |
| Fixed264/268,0.96.0 — cleanup dài hạn (`59056591b7f9`) | Recorder vẫn tạo UUID partition mỗi lần; private tab/sign-in/human-check cũng tạo partition mới và chưa có PrivateSessionPool. WhatsApp chưa giữ/đóng cache Signal key khi reconnect. BOCO đã có một số itemTurns/givenTurnContext cleanup, nên không kết luận toàn bộ leak turn còn thiếu. | Cao: nên tách và nhập phần phù hợp trước khi gọi bản này hoàn thiện về RAM khi dùng cả ngày. | Lặp open/close/record/reconnect nhiều lần; không tăng session/handler/timer vô hạn; giữ cookies/secrets cách ly, download đang chạy, late events và Stop. Chưa có phép đo heap/native-session dài hạn mới. |
| Fixed435,0.96.0 — critical memory macOS (`ca02358b43ad`) | ApplicationServices chỉ tạo ServerMemory ở hosted/server mode, chưa có DesktopMemory cho Mac local. Metrics/HostMemory hiện có không tự bật guard desktop này. | Cao có điều kiện: nên nhập nếu nhân viên dùng Mac với nhiều agent/dev server. | Chỉ critical mới hold; warning không chặn; phục hồi queue đúng một lần, không kill nhầm công việc, giữ stop note qua idle/restart cần thiết. Chưa chạy pressure test. |
| Changed60,0.96.0 — desktop startup (`9811c894a85d`) | Index vẫn await createApplicationServices rồi mới loadRenderer; chưa có renderer-entry-hold. Vite vẫn externalize phần lớn npm dependencies, catalog load chưa chạy song song theo patch. | Có lợi cho bản hiệu năng; nên đo desktop thật trước khi chốt. Headless readiness không đo thời gian cửa sổ sẵn dùng. | IPC/protocol/settings sẵn sàng, ASAR integrity, sandbox, native module và database-host imports; kiểm tra bộ cài đúng nền tảng. Không kéo code cache user-writable đã bị upstream bỏ. |
| Changed9,0.96.1 — phần ngoài PATH cache (`eb69c703cc0a`) | PATH cache đã nhập; note tổng hợp còn parser/i18n/channel/build khác. | Để sau nếu chưa có hotspot đo được; không nhập toàn commit. | Đo chat dài/stream/locale và đối chiếu prerequisite, giữ Markdown/math/link. |
| Fixed55,0.96.1 — Docker MCP | Chưa có docker-init adapter của source. | Cần trước phát hành nếu nhân viên dùng MCP bằng docker run; nếu không dùng thì hoãn. | Container dừng khi session/Test kết thúc; phiên bản Docker/image và opt-out đúng. |

Đây là các khoảng trống xác nhận bằng source, chưa phải kết quả tái hiện leak/freeze/startup bằng runtime mới. Đã đọc các file browser-host.ts, browser-recorder.ts, whatsapp-session.ts, turn-lifecycle.ts, thread-lifecycle.ts, local-sign-in-window.ts, human-check-window.ts, application-services.ts, index.ts và electron.vite.config.ts. Công cụ subagent vẫn trả Unknown model; không có review độc lập. Không tuyên bố không còn mục bỏ sót trong toàn1667note.

Khuyến nghị: chốt một đợt cuối tập trung cleanup dài hạn và kiểm chứng desktop; thêm critical-memory guard khi Mac là nền tảng phát hành. Sau đó ưu tiên runtime artifacts, CI và thử nâng cấp bộ cài thay vì tiếp tục nhập dàn trải. Bộ đo headless hiện có chỉ chạy khoảng15giây sau API ready mỗi boot, không loại trừ leak sau nhiều giờ.
