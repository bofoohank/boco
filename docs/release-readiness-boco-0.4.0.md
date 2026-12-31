# Đánh giá sơ bộ BO&CO 0.4.0 cho nhân viên

## Kết luận hiện tại sau kiểm chứng Dev perf6

**Đủ phạm vi cập nhật quan trọng đã chọn để chốt BO&CO 0.4.0 bản hiệu năng. Nên dừng mở rộng upstream và hoàn tất kiểm chứng phát hành. Chưa đủ bằng chứng để phát rộng cho nhân viên ngay.**

| Hạng mục | Kết quả hiện tại |
| --- | --- |
| Phạm vi chức năng | Hoàn tất 20/20 nhóm ưu tiên (48 ghi chú nguồn) và 6 nhóm bổ sung. Bảng tổng có 150 mục Xong; số này khác số nhóm. Không khẳng định đã rà sâu hết 1.667 mục hoặc mọi P2 đều không cần thiết |
| 6 nhóm bổ sung | Mac critical RAM, Computer Use socket recovery, Docker MCP init, giữ phiên browser, quét/xuất workspace và Hermes helper cleanup đã nhập, có fixture tập trung |
| Kiểm tra mã | Node, i18n, Biome 38 tệp, hồi quy ACP/queue/Stop đạt; browser native 25 ca, memory policy/native sysctl 9 ca. Docker và socket/Hermes còn giới hạn giả lập như bảng tích hợp |
| Dev DMG | perf6 ARM64 đã build, checksum VALID; 73 JS main và 6 marker triển khai khớp ASAR. Gói này có trước đợt security; ws/js-yaml cũ, cần build lại để thử các bản vá mới |
| Khởi động và Keychain thật | Đạt 3 lần mở trên profile thử mới, gồm 2 lần trực tiếp từ DMG chỉ đọc. Vault lưu/đọc/cập nhật và phục hồi sau restart đúng; ciphertext v10, không fallback, không Not found. Lượt đầu chờ SecurityAgent là lịch sử, không còn chặn kết quả này |
| Dependency/upgrade mới | 26 high cũ +9 high mới đã xử lý; 0 high/critical. Binary upgrade đúng app thường0.3.2 và Keychain thật đạt trên fixture; chi tiết ở [bảng security/upgrade](boco-040-security-upgrade-audit.md) |
| Version/notes | package.json vẫn 0.3.2; branch notes EN/VI đã thêm cùng mục vá dependency. Chưa chuyển CHANGELOG/What's New sang 0.4.0 |

### Điều kiện còn phải đóng trước phát rộng

1. Đã phân loại và xử lý 26 high ban đầu cùng 9 high mới. Quét cuối: 0 high/0 critical, còn 39 moderate/6 low. Bảy consumer, typecheck Node/WhatsApp và lint tệp đổi đạt. Xem [bảng security/upgrade](boco-040-security-upgrade-audit.md); Dev perf6 cũ chưa có bản vá này.
2. Nhân viên dùng BO&CO 0.3.2 bản thường. 168 ca schema upgrade (thêm snapshot BO&CO trong bước chuẩn bị Git), profile restart và credential fixture đạt; frozen migration giữ nguyên 81 tệp. Đã dùng đúng DMG thường 0.3.2 người dùng cung cấp: old → app ứng viên mới → restart đạt trên profile thử. Agent/hội thoại/memory/routine giữ nguyên, gửi tin mới và routine thủ công qua ACP giả lập đạt; schema85 →87 toàn vẹn. Vault fixture fallback cũ đọc được, cập nhật v10 qua Keychain thật và đọc lại sau restart đạt. Hộp thoại thiếu Keychain do home test thiếu tham chiếu kho của máy, đã xử lý chỉ trong fixture; không reset Keychain. Chưa xác nhận toàn bộ workflow nhân viên, provider ngoài, approval/Stop và MCP/browser trong binary upgrade; chưa kiểm tra updater feed hoặc chọn version0.4.0 vì chưa đổi version.
3. Cố định ứng viên và chạy CI trên đúng snapshot; chốt nguồn runtime có thể tái lập cho đường đóng gói chuẩn. native-runtime.lock.json vẫn có remoteDesktop.releaseArtifacts rỗng; Dev hiện dùng runtime cache đã kiểm chứng.
4. Theo phê duyệt và quy trình nhánh: đồng bộ version/CHANGELOG/What's New EN/VI trước bộ cài 0.4.0 cuối cùng. Chưa đổi version, stage/commit/push hoặc phát hành trong lượt này.

Không cần nhập thêm tính năng upstream dàn trải để có phiên bản 0.4.0. Các phần Linux/no-GPU, parser tổng hợp và phạm vi provider có điều kiện được ghi riêng, không biến thành điều kiện bắt buộc cho bản Mac local đang thử khi chưa có tiền đề/benchmark.

Bằng chứng: `.boco-build/dev-perf6-verify/summary.json`, `app-result.json`, `dmg-result.json`, `restart-result.json`; `.boco-build/dev-perf6/asar.json`, `dmg-verify.log`; `.boco-build/extra-perf/summary.json`; `.boco-build/readiness-recheck/dependency-audit.json`. Đã dùng profile thử riêng và không sửa dữ liệu nhân viên. Không gọi tác tử con.

## Chuẩn bị Git hiện tại

[Phương án Git và version0.4.0](boco-040-git-delivery-plan.md) đã có preview CHANGELOG/Whats New EN/VI và danh sách tệp chính xác. Chưa stage/commit/push/merge/đổi version. Các sửa CI còn thiếu đã được nhập vào working tree; migration168, PDF21, plan shard2 58, Node/renderer, context và lint tập trung đạt. Scan mẫu key trong phần thay đổi không còn match; cần CI trên snapshot sẽ push. Khi được duyệt: commit/push feature → PR vào dev và CI → merge local vào dev → commit/push version0.4.0 → CI dev. Không tự tag/release/main. Bộ cài cuối cần build từ snapshot được duyệt.

## Hồ sơ các lần đánh giá trước

Các phần dưới đây là snapshot lịch sử; bảng kết luận hiện tại phía trên thay thế các trạng thái “chưa nhập”, “chưa build” hoặc “Keychain đang chờ” đã được xử lý. Chưa kiểm tra lại remote PR/CI hoặc quét dependency mới trong lượt này.

## Đánh giá lại sau khi hoàn tất 20 nhóm và thử DMG với Keychain thật

**Đủ phạm vi chức năng để chốt BO&CO 0.4.0, nhưng chưa đủ bằng chứng để phát rộng cho nhân viên.** Có thể dùng Dev DMG priority20-fixed cho vòng thử hiện tại. Không cần nhập hết OpenBot 0.96.8; 20/20 nhóm và 48/48 ghi chú nguồn chỉ là danh sách đã chọn. Phần đánh giá sơ bộ phía dưới là lịch sử, không dùng các số 123 mục/434 tệp hoặc nhận xét chưa có bộ cài làm trạng thái hiện tại.

| Hạng mục | Trạng thái kiểm tra lại | Việc còn cần trước phát rộng |
| --- | --- | --- |
| Phạm vi bản hiệu năng | 20/20 nhóm đạt kiểm tra tập trung: startup, lazy MCP/provider, cleanup session/turn, queue/routine/approval, giữ dữ liệu và phục hồi | Không tự mở rộng sang toàn bộ backlog |
| Dev DMG macOS ARM64 | Đã có gói chứa cập nhật; lỗi Not found đã sửa. Keychain thật qua 3 lần mở, gồm 2 lần từ DMG chỉ đọc; Vault save/read/update/restart đạt, không fallback | Đây là smoke trên profile thử, không phải nâng cấp profile nhân viên |
| Tính nhất quán snapshot | 622 mục Git dirty, không staged; không có tệp mã/config/dependency đã sửa nào mới hơn DMG tại lần kiểm tra | Cố định ứng viên rồi chạy CI trên đúng snapshot, không dùng CI của commit khác |
| Migration | Lượt mới check:migrations đạt: v0.3.1, 81 released files unchanged | Thử nâng cấp từ đúng version/profile đang cài; frozen check không thay thế nâng cấp thực tế |
| Dependency | Lượt mới bun audit --json trả 96 advisory entries thuộc 19 package: 26 high, 58 moderate, 12 low; không critical | Phân loại runtime/build/mobile và khả năng áp dụng. Chưa được coi 26 cảnh báo là 26 lỗi khai thác được trong app desktop, cũng chưa được bỏ qua |
| Runtime đóng gói tái lập | Dev DMG dùng runtime cache đã kiểm chứng; native-runtime.lock.json vẫn có remoteDesktop.releaseArtifacts rỗng | Chốt nguồn/artifact pin phù hợp trước đường build/phân phối chuẩn |
| Version và notes | package/CHANGELOG/What's New vẫn ở 0.3.2, branch notes có thay đổi mới | Sau phê duyệt Git/version đúng quy trình: đồng bộ 0.4.0 và EN/VI; chưa đổi tại lượt này |

### Các cập nhật còn thiếu cần quyết định theo cách nhân viên dùng

| Mục chưa hoàn tất | Đánh giá cho 0.4.0 | Bằng chứng/giới hạn hiện tại |
| --- | --- | --- |
| 0.96.0 Fixed 435 — critical memory guard cho Mac desktop | Nên ưu tiên nếu chạy nhiều agent hoặc dev server trên Mac. Đây là phần bảo vệ khi thiếu RAM, khác cleanup đã tích hợp | application-services.ts chỉ tạo ServerMemory khi hostedServer/serverModeEnvironment; local desktop nhận null. Chưa có native pressure smoke |
| 0.96.0 Fixed 105 — Computer Use socket recovery | Cần trước phát hành nếu Computer Use là tác vụ chính và app mở nhiều ngày | Chưa tìm thấy socketFileMissing/watch/repair của patch trong cua-driver-runtime.ts. Chưa tái hiện lỗi native lần này |
| 0.96.1 Fixed 55 — Docker MCP cleanup | Cần nếu nhân viên dùng MCP qua docker run | docker-init.ts chưa có; không thử Docker/container của người dùng |
| 0.96.5 Fixed 65 — giữ sign-in khi unload tab idle | Cần kiểm tra nếu công việc phụ thuộc browser agent/site giữ phiên | Chưa có bằng chứng native cookie/unload smoke cho mục này; không suy từ private-session isolation là đã phủ |
| Các mục email/endpoint/hệ điều hành có điều kiện còn lại | Chọn theo tác vụ đã xác nhận; không tự coi P2 là không quan trọng | Bảng remaining-assessment là snapshot trước 20 nhóm; đọc cùng bảng tích hợp mới, không cộng số nguồn trùng |

Ưu tiên tiếp theo: phân loại và xử lý dependency áp dụng → smoke nâng cấp profile → chốt phạm vi Mac/Computer Use/Docker/browser cần dùng → ứng viên cố định/CI/notes 0.4.0. Chưa nên thêm chức năng dàn trải trong lúc các điều kiện này chưa đạt. Lượt này chỉ kiểm tra và cập nhật tài liệu, không sửa product code, không đổi version, không gọi tác tử con, không stage/commit/push.

Bằng chứng mới: `.boco-build/readiness-recheck/summary.json`, `dependency-audit.json`, `migrations.log`; Keychain/DMG ở `.boco-build/keychain-real/`. Đã đối chiếu advisory [parse5](https://github.com/advisories/GHSA-wp8c-jm64-5g84) và [domutils](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) với nguồn GitHub; các phiên bản khác nhau trong lockfile cần được phân loại theo consumer, không tự ghi đè phiên bản transitive. Không kiểm tra lại trạng thái remote CI/PR trong lượt này.

---

## Kết luận

Phạm vi đã đủ cho một phiên bản BO&CO riêng. Đề xuất MINOR `0.3.2 → 0.4.0`, vì có chức năng mới cùng nhiều thay đổi hiệu năng và độ ổn định tương thích. Đây là số phiên bản BO&CO; không có nghĩa đã nhập toàn bộ OpenBot 0.96.8.

Chưa đủ bằng chứng để phát rộng cho nhân viên ngay. Nên dừng mở rộng phạm vi upstream, cố định ứng viên phát hành, xử lý điều kiện đóng gói và kiểm thử nâng cấp trước. Không cần nhập hết 1.518 mục P2 để có một release nội bộ.

Đây là đánh giá working tree, không phải chứng nhận release. Skill `release-upgrade-safety` dừng ở Step 1 khi tree chưa sạch; chưa xác nhận pass các gate nâng cấp trên một commit/tag cố định. Không commit/stash, đổi version, push, merge, tag, build installer hay phát hành trong lần đánh giá này.

## Phạm vi và bằng chứng

- Worktree: `.boco-build/worktrees/upstream-openbot-0960`; nhánh `feature/upstream-openbot-0968`; HEAD `64ab145bbaf24151d58c100da409068a8129cc84`.
- Sau đợt117: 434 tệp thay đổi, không có thay đổi staged tại lần kiểm tra. Phải xác định đầy đủ tệp sẽ đi vào release; số123 hàng upstream không thay cho kiểm kê Git.
- `package.json`, CHANGELOG và What's New hiện vẫn ở `0.3.2`. EN/VI branch notes có cùng nhóm và số mục: Added3, Changed16, Fixed104. Việc đếm không chứng minh bản dịch hoặc mọi đường runtime đã đạt.
- Bảng0.96.8 có123 mục đã tích hợp. Đã hoàn tất12 mục bổ sung ở đợt109–117, gồm2P0 và10P1; còn1518P2 và26P3. Không còn P0/P1 được chọn chờ tích hợp; điều này không xác nhận mọi mục P2 đã được kiểm chứng là không cần thiết.
- Các nhóm lợi ích đủ cho release: giảm RAM và công việc startup; chat dài/stream/search/sync; queue/routine/approval và khôi phục; provider idle/wake/model/backup; email/MCP/WhatsApp nạp theo nhu cầu; quản lý thư mục và kết nối app đã nêu trong branch notes.
- Chỉ quảng bá các đường desktop local BO&CO đã bật. Credit, account-mediated features, joined servers/Mobile Connect và auto-update hiện bị tắt bởi chế độ BOCO local; các bài kiểm thử wire tương thích không làm những chức năng đó tự bật lên.

| Hạng mục | Bằng chứng đã có | Trạng thái sơ bộ trước phát hành |
| --- | --- | --- |
| Phạm vi chức năng | Branch notes và `docs/upstream-openbot-0968-audit.md`, 123 mục tích hợp | Đủ để chốt phạm vi một version; không cần chờ full upstream |
| Kiểm thử tập trung | Audit đợt1–108; Node/renderer/contracts ở các đợt liên quan, fixtures provider/queue/sync/migration | Có giá trị, chưa phải CI của cả snapshot ứng viên |
| Boot thực | Main app + workers, local-server-child macOS/profile trống; owner login/list/Stop; 4 boot cuối gồm cwd mất quyền | Đạt phạm vi này; chưa phải bộ cài desktop hoặc mọi provider live |
| Dữ liệu nâng cấp | HEAD đang ở schema85; working tree thêm86/87. Có bằng chứng migration/recovery/parity trong audit | Cần audit range cố định và smoke nâng cấp từ bản nhân viên thực sự đang dùng. Không có backup DB tự động; không giả định downgrade an toàn |
| Phạm vi Git | 385 tệp trước đánh giá, chưa commit; formal upgrade audit bị dừng ở Step1 | Chưa có release candidate bất biến; không thể dùng CI của commit khác để chốt |
| CI nền | PR13 vàPR14 đang mở vào `dev`, required CI checks đều SUCCESS tại lần đọc GitHub. Review tự động CANCELLED; mergeState UNSTABLE | Ghi chú TASKS cũ về required CI đỏ đã lỗi thời. Nhánh0.96.8 hiện chưa commit/push nên chưa có CI cho thay đổi này |
| Bảo mật dependency | Run `52532752312` trên `main` kết luận có1finding CVSS≥7 | Cần phân loại package/advisory và tính áp dụng cho ứng viên. Chưa lấy được package/advisory từ log, không quy kết đây là lỗi mới do nhánh này |
| Runtime đóng gói | `native-runtime.lock.json` có `remoteDesktop.releaseArtifacts: {}` và không có artifactRelease đủ target; `prepare-remote-desktop-runtime.ts` sẽ dừng đường chuẩn | Blocker thực tế trước bộ cài. Cần artifact BO&CO phù hợp được pin và kiểm chứng, không bật source-build bypass tùy tiện |
| Bộ cài | Không thấy dist/out hoặc bộ cài hiện hành trong worktree; chưa có runtime voice/remote/CUA chuẩn bị sẵn | Chưa kiểm chứng build/install/launch/reinstall hay upgrade trên máy nhân viên |
| Nhận diện/profile | Production `app.boco.desktop` / `BoCo`; packaged Dev `app.boco.desktop.dev` / `BoCo-Dev`; running dev có profile khác nữa | Phải giữ đúng nhận diện/profile của bản đang cài. Không coi việc appDev mở được profile riêng là nâng cấp production đã đạt |
| Phân phối | Auto-update bị tắt trong BOCO local. GitHub Release desktop và browser extension đang disabled_manually; repo không có GitHub Releases tại lần đọc | Có thể chuẩn bị phương án cài thủ công riêng. Tag nguồn hoặc publish config hiện có không tự tạo một kênh cập nhật hoạt động |
| Notes/version | Branch notes có sẵn, version chưa đổi | Sau khi chốt scope và tích hợp vào dev mới chuẩn bị version, CHANGELOG và What's New EN/VI đồng bộ |

## Kết quả hiệu năng nên dùng trong ghi chú nội bộ

Mẫu lịch sử đợt106 trên macOS/profile trống: median RSS toàn cây869,6→495,6MiB; median API ready1229,4→1003,6ms, với3boot thường. Không còn OpenCode ở cửa sổ API+12..15giây. Có thêm một boot cwd lỗi đạt. Đỉnh RSS lấy mẫu vẫn889,1–962,6MiB do CLI còn khởi động tạm để dò.

Đây là mẫu nhỏ, khác thời điểm, chịu ảnh hưởng cache/GC/áp lực bộ nhớ. Tổng RSS có thể đếm trùng shared pages; không dùng như bảo đảm phần trăm tiết kiệm cho mọi máy, bản đóng gói hay mọi cấu hình provider.

## Đề xuất phạm vi BO&CO 0.4.0

Tên nội dung: “BO&CO 0.4.0 — ổn định tác vụ và tối ưu bộ nhớ”. Tóm tắt release dự kiến:

- Giảm bộ nhớ giữ lại sau startup và khi provider/browser đã idle; nạp thư viện kết nối khi cần.
- Giảm công việc lặp lại ở chat dài, streaming, tìm kiếm và đồng bộ nội bộ.
- Cải thiện hàng đợi, phê duyệt, routine và khôi phục công việc sau restart.
- Cải thiện provider wake/resume, model catalog, giới hạn sử dụng và backup; giữ dữ liệu/phiên của tác nhân.
- Bổ sung quản lý thư mục và các kết nối app phù hợp với BO&CO local; chỉ liệt kê chức năng đã smoke đúng đường dùng.

Đây là bản nháp phạm vi, chưa phải What's New đã phát hành. Không ghi “đầy đủ OpenBot0.96.8”.

## Trình tự đưa tới bản dùng nội bộ

1. Xác nhận hệ điều hành/kiến trúc, phiên bản và tên app hiện nhân viên đang cài, kiểu phân phối thủ công hay auto-update. Chưa có các câu trả lời này trong phiên đánh giá.
2. Chốt phạm vi đã tích hợp; kiểm kê toàn bộ diff/untracked và secret risk trước khi xin duyệt Git. Không gom các tệp không liên quan chỉ vì cùng worktree.
3. Sau phê duyệt riêng: lưu các thay đổi đã rà soát trên nhánh feature với version0.3.2 hiện tại. Đề xuất commit tổng hợp khi scope đã xác nhận: `feat: prepare BO&CO 0.4.0 internal update`. Push/PR vào `dev`, merge, tag và phát hành là các hành động cần duyệt riêng.
4. Audit nâng cấp chính thức trên commit/range đã cố định; xác minh schema cũ, dữ liệu ngoàiSQLite, contracts, runtime và cập nhật. Chạy CI trên chính ứng viên và phân loại finding bảo mật. Không dùng pipeline/deploy OpenBot để phát hành BO&CO.
5. Gỡ blocker native runtime, chuẩn bị bộ cài đúng nền tảng. DMG nội bộ chưa ký có đường cấu hình và không đòi domain; đường ký/notarize chính thức cần danh tính BO&CO riêng. Windows cần host/native assets phù hợp. Chưa chọn lệnh build cuối khi chưa biết nền tảng nhân viên.
6. Chạy smoke bộ cài trên bản sao profile test từ version nhân viên đang dùng: cài/nâng cấp, mở lại chat/tệp, một tác vụ provider thật có sẵn, phê duyệt/Stop, routine, MCP/app cần dùng, quit/restart và giữ dữ liệu. Không hứa rollback chỉ bằng cài lại app cũ sau migration.
7. Khi scope/kiểm chứng đạt và các nhánh được chọn đã vào `dev`, xin duyệt version0.4.0 và đồng bộ CHANGELOG/What's New trước build BO&CO Dev ở version mới. Tạo ứng viên nội bộ, kiểm thử một nhóm nhỏ được chỉ định rồi mới mở rộng tới nhân viên. Mọi thao tác xuất bản vẫn cần phê duyệt.

Chưa chạy build installer hoặc bộ kiểm tra rộng trên máy local. Báo cáo packaging độc lập đã được đối chiếu lại với source; hai nhánh trợ giúp khác không hoàn thành vì workspace model hết credits. Không coi đó là review đã đạt.

## Nguồn và bằng chứng

- `docs/RELEASING.md`, phần cảnh báo BO&CO; `docs/boco-migration.md`; `.agents/skills/git_manager/SKILL.md`; `.agents/skills/release-upgrade-safety/SKILL.md` Step1.
- `electron-builder.yml`, `native-runtime.lock.json`, `scripts/prepare-remote-desktop-runtime.ts`, `scripts/native-runtime-lock.ts`, `src/main/account-service-access.ts`, `package.json`.
- `changelog.d/feature-upstream-openbot-0968.md`, bản VI tương ứng; `.boco-build/0968-audit/final-review.json`, `verification.md`, báo cáo boot và fixtures.
- GitHub đã đọc trực tiếp: [PR13](https://github.com/bofoohank/boco/pull/13), [PR14](https://github.com/bofoohank/boco/pull/14), [security run](https://github.com/bofoohank/boco/actions/runs/52532752312). Remote tag `v0.3.2` trả404 tại thời điểm kiểm tra; không dùng tag local kế thừa OpenBot làm bằng chứng BO&CO đã phát hành version đó.
- Bằng chứng đọc GitHub lưu trong `.boco-build/release-readiness/`. Trạng thái remote có thể đổi sau lần kiểm tra này.

## Bổ sung tối ưu trước khi chốt0.4.0 — đợt107–108

| Mục | Kết quả | Kiểm tra |
| --- | --- | --- |
| Cache PATH cho dashboard/widget | Giảm mở login shell trong refresh nền; cache tối đa1h khi profile không đổi, manual start đọc lại cache kéo dài |8ca shell thật/HOME tạm,20step dashboard, Node/Biome đạt |
| Process MCP phiên cũ — Fixed265 | Đóng phiên cũ sau5phút khi stream/response đã rời; giữ tool đang chạy, reconnect và phiên mới nhất |8ca HTTP/process giả, slow-start và exit-output/redaction E2E, Node/Biome đạt |

Changed9 chỉ tích hợp phần cache PATH, chưa coi toàn bộ note tổng hợp là hoàn tất. Fixed264/268 (memory leaks recorder/browser/turn/WhatsApp) cần đợt lifecycle và native smoke riêng; không nhập patch lớn sát bản phát hành. Session cache OpenCode giữ3phiên vẫn hoãn vì tăng RAM giữ lại. Upload preflight cho joined server vẫn cần fixture riêng và không phải đường nóng của BOCO local.

Hai đợt này không thay schema hoặc dependency và không thay wire/API. Tại đợt108 chưa đo lại RAM/boot toàn app; kết quả mới sau đợt117 ở phần dưới. Bằng chứng mới chứng minh giảm số lần mở shell và giải phóng process cũ trong fixture, chưa chứng minh mức giảm RSS trên tác vụ nhân viên. Giữ package.json0.3.2 trên nhánh tính năng;0.4.0 là version đề xuất. Các điều kiện đóng gói, nâng cấp profile, phạm vi Git/CI và nền tảng phân phối ở trên vẫn còn. Chưa stage/commit/push hoặc phát hành.

## Đánh giá các mục cần bổ sung sau đợt 108

Đã tích hợp đủ12/12 mục đề xuất (2P0 và10P1): bảo vệ bảng dùng chung, chống treo queue và đọc record lớn, tô màu code gần màn hình, Storage paging, giữ model khi idle wake, giữ reply/tin thread, Pi sleep/wake, default model và preview phê duyệt. Xem [bảng kết quả12 mục](upstream-openbot-0968-boco-040-recommendations.md). Host SQLite thật, provider giả qua AgentService/PiClient, DOM, Chrome, Node/renderer/contracts và Biome phạm vi thay đổi đạt. Hồi quy shared-lane gồm tin xen, retry budget, hai routine và Stop đạt sau khi nhập các patch queue. Chưa mobile typecheck/simulator, provider thật, installer/nâng cấp profile hoặc CI trên ứng viên cố định. Không có review độc lập cho12mục do công cụ subagent lỗi model.


## Hồi quy headless sau đợt117

4 boot macOS/profile thử đạt: cold1469,5ms/692,0MiB; warm1109,8ms/499,8MiB và989,8ms/496,9MiB; cwd lỗi1035,1ms/498,5MiB. Median3boot thường: API ready1109,8ms, RSS ổn định499,8MiB (API+12..15giây). Không BrowserWindow/WebContents; API login/agents đạt, app Stop53,8–70,0ms, cây process hết72,4–90,2ms, không còn crashpad. SQLite Electron3.54.1 hỗ trợ octet_length UTF-8 và setAuthorizer.

Peak RSS cây process lấy mẫu890,2–1159,8MiB. So với đợt106, chưa chứng minh thêm lợi ích startup/RAM toàn app: medianRSS495,6→499,8MiB và ready1003,6→1109,8ms; khác thời điểm/cache/áp lực bộ nhớ. Không gọi đây là benchmark trước/sau có kiểm soát. Các cải thiện đọc record16MiB và số code blocks được tô màu có fixture riêng trong bảng12mục. Bằng chứng: `.boco-build/0968-audit/final-040/`.


## Kết luận bổ sung về độ đầy đủ của scope hiệu năng

12/12 mục bổ sung đã xong; chưa thể kết luận mọi tối ưu quan trọng đã đủ. Đọc lại source cho thấy Fixed264/268 còn cleanup native sessions/recorder/WhatsApp; Fixed435 chưa có guard RAM critical cho desktop Mac; Changed60 chưa có đường nạp cửa sổ sớm và bundling của upstream. Đây là các ứng viên còn lại, chưa tích hợp hoặc tái hiện runtime trong lần đánh giá này. Xem bảng cuối trong [đánh giá scope](upstream-openbot-0968-boco-040-recommendations.md). Ưu tiên cleanup dài hạn, Mac guard khi dùng Mac và đo GUI thật trước khi chốt bản hiệu năng.12mục trước không thay cho soak test nhiều giờ, bộ cài/nâng cấp profile hoặc CI của release candidate.
