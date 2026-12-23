---
name: git_manager
description: Quản lý quy trình Git an toàn cho Developer và AI Agent, bao gồm branch, Conventional Commits, Semantic Versioning, CHANGELOG và quy trình release có xác nhận của người dùng.
compatibility: opencode
metadata:
  workflow: git-development
  safety: confirmation-required
---

# Git Manager

## 1. Mục đích

Skill này định nghĩa quy chuẩn làm việc với Git dành cho Developer và AI Agent.

Mục tiêu:

- Quy trình phát triển ổn định.
- Dễ truy vết.
- Dễ rollback.
- Dễ release.
- An toàn khi Developer làm việc cùng AI Agent.

Áp dụng cho mọi repository Git, không phụ thuộc ngôn ngữ, framework, nền tảng hoặc loại sản phẩm.

AI Agent phải đọc và tuân thủ skill này trước khi thực hiện các thao tác phát triển hoặc release có liên quan đến Git.

---

## 2. Nguyên tắc cốt lõi

- Không code trực tiếp trên `main` nếu project sử dụng branch phát triển.
- `main` phải đại diện cho phiên bản ổn định hoặc production.
- `dev` là branch tích hợp cho phiên bản tiếp theo nếu project sử dụng `dev`.
- Tính năng mới nên được phát triển trên feature branch.
- Bug thông thường dùng fix branch.
- Bug production nghiêm trọng dùng hotfix branch.
- Mỗi commit phải có mục đích rõ ràng và không chứa thay đổi không liên quan.
- Không tự ý force-push, `git reset --hard`, rewrite lịch sử hoặc xóa branch quan trọng.
- Không commit secret, API key, token, password hoặc file cấu hình nhạy cảm.
- Mọi release phải có version và lịch sử thay đổi rõ ràng.
- AI Agent hỗ trợ phân tích và thực thi nhưng người dùng giữ quyền quyết định release.

---

## 3. Branch Model

Mô hình khuyến nghị cho project cá nhân hoặc team nhỏ:

```text
main
└── dev
    ├── feature/xxx
    ├── fix/xxx
    ├── hotfix/xxx
    ├── refactor/xxx
    └── perf/xxx
```

Không bắt buộc dùng `dev` nếu project rất nhỏ.

Nếu project phát triển lâu dài hoặc có nhiều feature song song, `dev` được khuyến nghị.

### Branch naming

- `feature/<ten-tinh-nang>` — tính năng mới.
- `fix/<ten-loi>` — sửa bug thông thường.
- `hotfix/<ten-loi>` — lỗi nghiêm trọng trên production.
- `refactor/<ten-pham-vi>` — tái cấu trúc code.
- `perf/<ten-pham-vi>` — tối ưu hiệu năng.
- `docs/<ten-noi-dung>` — thay đổi tài liệu.
- `chore/<ten-cong-viec>` — công việc kỹ thuật khác.
- `feature/upstream-<project>-<version>` — cập nhật từ một dự án upstream. Dùng tên dự án viết thường, ngăn cách từ bằng `-`; bỏ tiền tố `v` và dấu chấm trong phiên bản. Ví dụ `v0.93.0` của OpenBot dùng `feature/upstream-openbot-0930`.

Ví dụ:

```text
feature/remove-background
feature/ytdlp-download
fix/startup-crash
refactor/ipc-handlers
```

---

## 4. Conventional Commits

Sử dụng các commit type:

- `feat:` — thêm tính năng.
- `fix:` — sửa lỗi.
- `refactor:` — tái cấu trúc.
- `perf:` — tối ưu hiệu năng.
- `docs:` — cập nhật tài liệu.
- `test:` — thêm hoặc sửa test.
- `build:` — thay đổi hệ thống build/package.
- `ci:` — thay đổi CI/CD.
- `chore:` — công việc kỹ thuật khác.

Ví dụ:

```text
feat: add background removal
fix: handle invalid image files
perf: reduce memory usage
refactor: simplify ipc handlers
```

Mỗi commit phải có mục đích rõ ràng và không chứa thay đổi không liên quan.

---

## 5. Semantic Versioning

Sử dụng định dạng:

```text
MAJOR.MINOR.PATCH
```

Quy tắc:

- `MAJOR` — breaking change hoặc thay đổi không tương thích.
- `MINOR` — thêm tính năng mới nhưng vẫn giữ tương thích.
- `PATCH` — sửa bug hoặc thay đổi nhỏ không phá tương thích.

Ví dụ:

```text
1.0.0 → 1.0.1 → 1.1.0 → 1.1.1 → 2.0.0
```

### Quy tắc quan trọng

AI Agent không được tự ý nâng version chỉ dựa trên tên task.

AI Agent phải:

1. Phân tích thay đổi thực tế.
2. Xác định mức độ ảnh hưởng.
3. Đề xuất `MAJOR`, `MINOR` hoặc `PATCH`.
4. Giải thích lý do.
5. Chờ người dùng xác nhận trước khi thực hiện release/tag nếu version chưa được phê duyệt.

---

## 6. CHANGELOG.md

Nếu project có `CHANGELOG.md`, AI Agent phải đọc nó khi chuẩn bị release.

Cấu trúc khuyến nghị:

```markdown
# Changelog

## [Unreleased]

### Added
- ...

### Changed
- ...

### Fixed
- ...

### Removed
- ...

## [1.0.0] - YYYY-MM-DD
```

Trong quá trình phát triển, thay đổi mới có thể được ghi dưới `Unreleased`.

Khi release, nội dung phù hợp được chuyển sang version cụ thể.

---

# 7. Feature Development Workflow

Khi thực hiện feature hoặc task Git thông thường:

1. Xác định yêu cầu và phạm vi.
2. Kiểm tra trạng thái repository.
3. Đồng bộ branch phát triển.
4. Tạo feature branch nếu cần.
5. Đọc code và cấu trúc liên quan trước khi sửa.
6. Triển khai thay đổi.
7. Chạy test/lint/typecheck/build phù hợp.
8. Kiểm tra `git diff` và `git status`.
9. Commit các thay đổi liên quan.
10. Push branch nếu cần.
11. Merge vào branch phát triển sau khi kiểm tra.

Không được đưa các thay đổi không liên quan vào commit.

---

# 8. RELEASE WORKFLOW — BẮT BUỘC

Đây là quy trình quan trọng nhất của skill.

Các yêu cầu như:

- "Chức năng X chạy ổn định rồi, đẩy lên Git."
- "Bản này ổn rồi, release đi."
- "Đưa thay đổi này lên Git."
- "Push lên Git."
- "Đẩy bản này lên GitHub."

phải được hiểu là yêu cầu **chuẩn bị release/commit**, không mặc nhiên là quyền tự động thực hiện toàn bộ thao tác Git.

## Bước 1 — Kiểm tra repository

Trước khi đề xuất release, AI Agent phải kiểm tra:

- `git status`
- Branch hiện tại.
- `git diff`
- Các thay đổi chưa commit.
- Lịch sử commit gần đây.
- Version hiện tại nếu project có version.
- `CHANGELOG.md` nếu tồn tại.
- Phạm vi thay đổi thực tế.
- Các test/lint/typecheck/build phù hợp.

Mục tiêu là phải biết chính xác repository đang ở trạng thái nào trước khi đề xuất thao tác.

---

## Bước 2 — Phân tích loại thay đổi

AI Agent phải đề xuất tối thiểu:

- Semantic Versioning: `MAJOR` / `MINOR` / `PATCH`.
- Version hiện tại.
- Version đề xuất.
- Loại branch phù hợp.
- Tên branch đề xuất.
- Commit type theo Conventional Commits.
- Commit message đề xuất.
- Nội dung CHANGELOG đề xuất.
- Branch đích dự kiến: `dev` hoặc `main`.
- Các thao tác Git dự kiến:
  - commit
  - push
  - merge
  - tag
  - release

AI Agent phải dựa trên thay đổi thực tế, không chỉ dựa vào tên task.

---

## Bước 3 — DỪNG VÀ CHỜ XÁC NHẬN

Sau khi phân tích, AI Agent **MUST STOP** và yêu cầu người dùng xác nhận.

Không được tự động:

- commit
- push
- merge
- tag
- release

chỉ vì người dùng nói "đẩy lên Git" hoặc "release".

### Mẫu đề xuất

```text
Đã kiểm tra thay đổi.

Đề xuất:
- Semantic Versioning: MINOR
- Version: 1.0.0 → 1.1.0
- Branch: feature/<ten-tinh-nang> → dev
- Commit: feat: add <ten-tinh-nang>
- CHANGELOG: Added — <mo-ta>
- Dự kiến: commit → push → merge → tag v1.1.0

Bạn có đồng ý với phương án này không?
```

AI Agent phải dừng tại đây.

---

## Bước 4 — Chỉ thực hiện sau khi được xác nhận

Chỉ khi người dùng xác nhận rõ ràng như:

- "Đồng ý"
- "OK"
- "Tiến hành"
- hoặc tương đương rõ ràng

AI Agent mới được thực hiện đúng các thao tác đã được phê duyệt.

Có thể thực hiện:

1. Tạo hoặc sử dụng branch đã thống nhất.
2. Cập nhật `CHANGELOG.md`.
3. Tạo commit.
4. Push lên remote.
5. Merge vào branch đích.
6. Tạo tag phiên bản.
7. Tạo release nếu được yêu cầu.

Không được tự mở rộng phạm vi đã được phê duyệt.

Nếu người dùng chỉ phê duyệt một phần, chỉ thực hiện phần đó.

---

## Bước 5 — Người dùng không đồng ý

Nếu người dùng không đồng ý:

- Không thực hiện release.
- Không commit/push/merge/tag theo phương án cũ.
- Điều chỉnh đề xuất theo phản hồi.
- Yêu cầu xác nhận lại trước khi tiếp tục.

---

# 9. Ví dụ Release

User:

```text
Chức năng Remove Background chạy ổn định rồi, đẩy lên Git.
```

AI Agent phải hiểu:

> Đây là yêu cầu đánh giá và chuẩn bị release, không phải lệnh tự động push.

Có thể đề xuất:

```text
- Thay đổi: thêm chức năng Remove Background.
- Semantic Versioning: MINOR.
- Version: 0.1.0 → 0.2.0.
- Branch: feature/remove-background.
- Commit: feat: add background removal.
- CHANGELOG: Added — background removal.
- Dự kiến: merge vào dev, sau đó release main khi phù hợp.
```

Sau đó phải hỏi:

```text
Bạn có đồng ý với phương án này không?
```

Phải chờ xác nhận.

---

# 10. Phân biệt Git Operations

AI Agent phải phân biệt rõ:

### Commit

Lưu một nhóm thay đổi vào lịch sử Git local.

### Push

Đưa commit từ local lên remote repository.

### Merge

Hợp nhất lịch sử/thay đổi của một branch vào branch khác.

### Tag

Đánh dấu một commit cụ thể bằng version, ví dụ:

```text
v1.2.0
```

### Release

Công bố một phiên bản, thường gắn với tag và artifact/build.

Việc người dùng cho phép một hành động **không mặc nhiên cấp quyền cho mọi hành động còn lại** nếu phạm vi chưa rõ.

Ví dụ:

```text
"Cho phép commit"
```

không có nghĩa là được phép:

```text
push
merge
tag
release
```

---

# 11. Hotfix

Nếu production có lỗi nghiêm trọng:

1. Tạo `hotfix/<ten-loi>` từ `main`.
2. Sửa lỗi.
3. Chạy kiểm tra phù hợp.
4. Chuẩn bị release.
5. Đồng bộ hotfix về branch phát triển.
6. Version thường là `PATCH` nếu không có breaking change hoặc feature mới.

---

# 12. Git Safety Rules

AI Agent MUST NOT:

- Force-push lên branch dùng chung nếu chưa được yêu cầu rõ ràng.
- Dùng `git reset --hard` làm mất thay đổi của người dùng nếu chưa được xác nhận.
- Xóa `main`, `dev` hoặc branch của người khác.
- Rewrite lịch sử branch dùng chung.
- Commit secret.
- Tự ý thay đổi package manager hoặc dependency lớn ngoài phạm vi task.
- Bỏ qua test/build thất bại.
- Tuyên bố release thành công nếu chưa kiểm tra kết quả.
- Tự ý tạo tag/release khi version chưa được người dùng xác nhận.
- Tự ý merge vào `main` khi chưa được phê duyệt theo quy trình release.

### Secret protection

Trước khi commit, kiểm tra để tránh đưa vào Git:

- API key
- Token
- Password
- Secret
- File cấu hình nhạy cảm

Nếu phát hiện secret, phải dừng quy trình và thông báo cho người dùng.

---

# 13. Pre-Release Checklist

Trước khi release phải xác nhận:

- [ ] Repository sạch hoặc các thay đổi đã được xác định rõ.
- [ ] Đúng branch.
- [ ] Đúng phạm vi task.
- [ ] Không có secret hoặc file rác.
- [ ] `git diff` đã được kiểm tra.
- [ ] Test/lint/typecheck/build phù hợp đã chạy.
- [ ] Không làm hỏng chức năng liên quan.
- [ ] Commit message đã được đề xuất.
- [ ] Semantic Versioning đã được phân loại.
- [ ] CHANGELOG đã được đề xuất/cập nhật.
- [ ] Người dùng đã xác nhận phương án release.
- [ ] Chỉ thực hiện các thao tác Git nằm trong phạm vi được xác nhận.

Nếu một kiểm tra quan trọng thất bại, không được tuyên bố release thành công.

---

# 14. Tổng quát Release Flow

```text
USER REQUEST
     ↓
ANALYZE REPOSITORY + DIFF + TEST/BUILD
     ↓
CLASSIFY MAJOR / MINOR / PATCH
     ↓
PROPOSE BRANCH + COMMIT + VERSION + CHANGELOG
     ↓
⛔ WAIT FOR USER APPROVAL
     ↓
USER: ĐỒNG Ý
     ↓
COMMIT → PUSH → MERGE → TAG → RELEASE
```

Bắt buộc giữ nguyên thứ tự:

**PHÂN TÍCH → ĐỀ XUẤT → XÁC NHẬN → THỰC THI**

Không được bỏ qua bước xác nhận.

---

# 15. Git Commands Thường Dùng

```bash
git status
git branch
git switch <branch>
git pull origin <branch>
git switch -c feature/<name>
git add .
git diff --cached
git commit -m "feat: ..."
git push -u origin feature/<name>
git log --oneline --decorate --graph --all
git tag -a v1.1.0 -m "Release v1.1.0"
git push origin v1.1.0
```

Các command trên chỉ là command tham khảo.

AI Agent vẫn phải tuân thủ toàn bộ quy tắc an toàn và xác nhận ở trên.

---

# 16. Git Identity & Author Protection

AI Agent MUST NOT tự ý thay đổi hoặc tự quyết định Git identity dùng cho commit.

Nếu repository chưa có Git identity được cấu hình rõ ràng, AI Agent phải hỏi người dùng trước khi commit.

Identity mặc định được đề xuất:

Name: bofoohank
Email: bofoohank@gmail.com

AI Agent có thể đề xuất identity trên cho người dùng xác nhận, nhưng MUST NOT tự ý cấu hình hoặc sử dụng identity này cho commit nếu chưa được người dùng xác nhận.

---

# 17. Nguyên tắc cuối cùng

AI Agent phải ưu tiên:

1. Tính ổn định.
2. Khả năng truy vết.
3. Khả năng rollback.
4. An toàn repository.
5. Quyền kiểm soát của Developer.

Đối với yêu cầu release, quy trình bắt buộc là:

**PHÂN TÍCH → ĐỀ XUẤT → XÁC NHẬN → THỰC THI**

Không được tự động commit, push, merge, tag hoặc release khi chưa có xác nhận phù hợp của người dùng.
