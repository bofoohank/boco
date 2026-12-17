# Docker

> BO&CO chưa phát hành Docker image riêng. Các lệnh bên dưới chạy image OpenBot và dùng tạm dịch vụ tài khoản OpenBot; không phải bản cài BO&CO độc lập.

OpenBot image là bản phát hành Linux chạy trong container như một [máy chủ tự lưu trữ](self-hosted-server.md). Đây là Remote host thông thường của tài khoản bạn. Bạn dùng nó từ ứng dụng máy tính, iPhone hoặc `openbot.run/app`. Image là `ghcr.io/openbot-hub/openbot`, cho `linux/amd64` và `linux/arm64`.

## Chạy

Với Docker Compose:

```sh
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/main/docker/compose.yaml
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/main/docker/seccomp.json
docker compose up -d
docker compose exec openbot openbot login
```

Với `docker run`:

```sh
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/main/docker/seccomp.json
docker run -d --name openbot --restart unless-stopped \
  --security-opt seccomp=seccomp.json --security-opt no-new-privileges:true \
  --shm-size 1g --stop-timeout 60 \
  -v openbot-data:/data \
  ghcr.io/openbot-hub/openbot:latest
docker exec -it openbot openbot login
```

Các lệnh này lấy tệp từ `main` và chạy `latest`. Để ghim bản phát hành (xem [Tags](#tags)), lấy tệp của cùng release tag và dùng phiên bản đó trong image. Ví dụ với 0.76.1:

```sh
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/v0.76.1/docker/compose.yaml
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/v0.76.1/docker/seccomp.json
```

Sau đó đặt `image: ghcr.io/openbot-hub/openbot:0.76.1` trong `compose.yaml`, hoặc dùng `ghcr.io/openbot-hub/openbot:0.76.1` với `docker run`.

`openbot login` hỏi email và mã OpenBot gửi đến email đó. Người vận hành thiết lập container cho người khác có thể dùng `openbot login --claim` (xem [server claims](self-hosted-server.md#sign-in-with-a-server-claim)). Sau khi đăng nhập, máy chủ xuất hiện trong danh sách máy chủ của tài khoản đó. Sau đó kết nối nhà cung cấp từ ứng dụng như trên [máy chủ được lưu trữ](hosted-servers.md#providers).

Để kết nối ứng dụng điện thoại, hiển thị mã Mobile Connect trong terminal rồi quét bằng ứng dụng:

```sh
docker exec -it openbot openbot mobile-connect
```

Xem [Phone app](self-hosted-server.md#phone-app).

Các tùy chọn trong hai ví dụ đều cần thiết:

| Tùy chọn | Lý do |
| --- | --- |
| `seccomp=seccomp.json` | Electron sandbox tạo user namespace. Seccomp profile mặc định của Docker từ chối chúng nên container dừng và hiện thông báo. Xem [Security](#security). |
| `--shm-size 1g` | Chromium dùng bộ nhớ chia sẻ. Mặc định 64 MB của Docker quá nhỏ. Khi `/dev/shm` nhỏ hơn 1 GiB, Chromium dùng `/tmp`, chậm hơn. |
| `--stop-timeout 60` | OpenBot dừng agent và đóng cơ sở dữ liệu trước khi thoát. |
| `-v openbot-data:/data` | Mọi dữ liệu nằm trong `/data`. Không có volume, dữ liệu mất theo container. |

Với Amazon ECS, xem [AWS ECS](aws-ecs.md).

Container không công bố cổng nào. OpenBot chỉ kết nối ra ngoài: đến máy chủ tài khoản, nhà cung cấp, Signal và TURN để truy cập từ xa. Team API lắng nghe trên `127.0.0.1` trong container. Container không phục vụ giao diện web, trừ trang thiết lập của `OPENBOT_SETUP_PAGE_PORT` (xem [Umbrel](umbrel.md#the-setup-page)). Sau `openbot login`, dùng [`openbot.run/app`](https://openbot.run/app) với cùng tài khoản để chọn máy chủ. Image này không có web client ở origin riêng của bạn. [Dịch vụ tài khoản tự lưu trữ](self-hosting.md#what-changes) là bản triển khai riêng với giới hạn client riêng.

## Mạng

Container dùng mạng Docker bridge. Trong container, OpenBot chỉ thấy địa chỉ bridge của nó. Thiết bị kết nối qua địa chỉ công khai của host hoặc qua TURN. Trên máy chủ công khai, điều này đủ: kiểm tra trên VPS cho cùng thời gian kết nối với bridge và host networking.

Khi thiết bị ở cùng mạng cục bộ hoặc Tailscale tailnet với host, bridge có thể làm kết nối chậm: container không thấy địa chỉ cục bộ hoặc `tailscale0` của host, nên thiết bị thường dùng TURN. Với host networking, OpenBot thấy mọi địa chỉ host và thiết bị có thể kết nối trực tiếp. Thêm `network_mode: host` vào dịch vụ trong `compose.yaml` hoặc `--network host` vào `docker run`. Host networking có trên Linux với Docker Engine.

Host networking bỏ cách ly mạng của container:

- Chương trình khác trên host có thể kết nối đến listener OpenBot trên `127.0.0.1`. Các listener này nhận token và yêu cầu nhóm.
- Agent có thể kết nối dịch vụ trên host chỉ lắng nghe `127.0.0.1`.
- Màn hình ảo `:0` và `:1` của container dùng abstract X socket trong network namespace. Khi host có màn hình `:0` hoặc `:1`, container không khởi động. Chương trình khác trên host có thể kết nối đến màn hình, xem màn hình agent và gửi đầu vào.

Chỉ dùng trên host mà bạn tin cậy các chương trình và người dùng khác. Không dùng với [nhiều instance trên một host](#several-instances-on-one-host): firewall của chúng chỉ hoạt động trên mạng bridge `openbot`.

## Tag

| Tag | Image |
| --- | --- |
| `latest` | Bản phát hành mới nhất. |
| `<version>`, ví dụ `0.30.0` | Một bản phát hành. Dùng để tự chọn thời điểm nâng cấp. |
| `v<version>` | Tên khác của `<version>` cho bản phát hành sau 0.31.0. Bản cũ dùng tag không có `v`. |
| `sha-<commit>` | Bản phát hành của commit đó. |
| `<version>-amd64`, `<version>-arm64` | Một bản phát hành cho một kiến trúc. |

Image công khai không cần đăng nhập GHCR. Nếu `latest` hoặc phiên bản không có `v` trả `denied`, `unauthorized` hoặc `not found`, người bảo trì cần kiểm tra khả năng truy cập package. Xem [Docker package access](RELEASING.md#docker-package-access).

## Dữ liệu

`/data` là thư mục home của người dùng `openbot` (UID 1000, GID 1000). OpenBot và agent chạy với người dùng đó và giữ mọi thứ tại đây:

| Đường dẫn | Nội dung |
| --- | --- |
| `/data/.config/OpenBot` | Cơ sở dữ liệu `openbot.db`, nhật ký, runtime nhà cung cấp đã tải và dữ liệu trình duyệt. |
| `/data/OpenBot` | Workspace của agent (`Agents`), `Shared` và `Downloads`. |
| `/data/.local/share/keyrings`, `/data/.config/openbot-container` | Keyring và mật khẩu của nó. Keyring có khóa của dữ liệu mã hóa trong `/data`. |
| `/data/.local/bin` | Chương trình bạn hoặc agent cài, ví dụ với `uv` hoặc `pipx`. Image thêm thư mục này vào `PATH`. |
| Tệp khác trong `/data` | Phiên đăng nhập nhà cung cấp và tệp công cụ agent, ví dụ `~/.codex` và `~/.claude`. |

Cập nhật tạo container mới từ image mới, nên package cài ngoài `/data`, ví dụ bằng `apt-get`, sẽ mất. Cài công cụ với người dùng `openbot` vào `~/.local`. Ví dụ `curl -LsSf https://astral.sh/uv/install.sh | sh`, rồi `~/.local/bin/uv python install`, cho agent bản Python còn sau khi cập nhật.

Giữ `/data` là một khối. Dữ liệu mã hóa không mở được nếu thiếu keyring, và keyring không mở được nếu thiếu tệp mật khẩu. Chỉ dùng một volume cho một container tại một thời điểm.

Với bind mount, trước tiên giao thư mục cho người dùng của image:

```sh
mkdir openbot-data && sudo chown 1000:1000 openbot-data
```

Dữ liệu chứa phiên tài khoản, đăng nhập nhà cung cấp và cuộc trò chuyện. Bảo vệ nó như thư mục home. Để sao lưu, dừng container rồi sao chép volume. Instance trong `docker/instances` có lệnh cho việc này; xem [Backups](#backups).

## Lệnh

Trong container, `openbot status`, `login`, `mobile-connect`, `logout`, `name` và `version` hoạt động như trên [máy chủ tự lưu trữ](self-hosted-server.md#commands). Làm các tác vụ khác với Docker trên host:

| Tác vụ | Lệnh |
| --- | --- |
| Đọc nhật ký | `docker logs openbot` |
| Dừng, chạy, khởi động lại | `docker stop openbot`, `docker start openbot`, `docker restart openbot` |
| Nâng cấp | `docker compose pull && docker compose up -d`, hoặc tải image rồi tạo lại container với cùng volume |
| Gỡ bỏ | `docker exec openbot openbot logout`, rồi `docker stop openbot && docker rm openbot`. Dữ liệu vẫn ở volume. `docker volume rm openbot-data` sẽ xóa nó. |

## Nhiều instance trên một host

`docker/instances/` chạy nhiều container OpenBot trên một host Linux có systemd. Mỗi instance có giới hạn CPU, bộ nhớ và đĩa riêng, cùng dữ liệu và tài khoản riêng. Sao chép thư mục `docker` của kho lên host, ví dụ vào `/opt/openbot-docker`, rồi chạy với quyền root:

```sh
/opt/openbot-docker/instances/openbot-instance setup
/opt/openbot-docker/instances/openbot-instance create main --cpus 8 --mem 32g --disk 200G
/opt/openbot-docker/instances/openbot-instance run main login
```

| Đường dẫn | Nội dung |
| --- | --- |
| `instances/<name>.env` | Tên và giới hạn instance. Đổi `OPENBOT_CPUS` hoặc `OPENBOT_MEM`, rồi chạy `openbot-instance up <name>`. `OPENBOT_DISK` chỉ để tham khảo; đổi nó không có tác dụng. |
| `/srv/openbot/<name>/data.img` | Image ext4 có kích thước bằng giới hạn đĩa. `create` dành trước toàn bộ dung lượng trên đĩa host, nên các image không thể cần nhiều dung lượng hơn host có. |
| `/srv/openbot/<name>/data` | Điểm mount của image, là `/data` trong container. `/etc/fstab` mount nó trước khi Docker khởi động. `X-fstrim.notrim` ngăn `fstrim.timer` giải phóng dung lượng đã dành. |
| `/srv/openbot/<name>/update-requests` | Yêu cầu cập nhật của ứng dụng. Container ghi tệp trống ở đây. Đây là tmpfs 64 KiB, tối đa 16 tệp, được mount bởi `/etc/fstab`. |
| `/srv/openbot/<name>/update-status` | Trạng thái cập nhật do root ghi. Container chỉ đọc. |

Container có tên `openbot-<name>`. Hệ thống tệp gốc của nó chỉ đọc: lớp container nằm trên đĩa host, nơi Docker trên ext4 không giới hạn kích thước được. Ngoài `/data`, container chỉ ghi vào các thư mục `tmpfs` tính vào giới hạn bộ nhớ: `/tmp` (8 GiB), `/var/tmp` (1 GiB), `/run/lock`, `/run/openbot` và tmpfs nhỏ của yêu cầu cập nhật. Trước khi mount image, root sở hữu thư mục nên container không ghi được vào `/data` và dừng. Nó không bao giờ chạy với thư mục home trống.

### CPU và bộ nhớ của instance

`--cpus` giới hạn thời gian CPU. Container vẫn thấy mọi CPU của host trong `/proc/cpuinfo` và `/proc/stat`, nên chương trình chọn số worker theo số CPU có thể mở quá nhiều: `next build` đã mở 63 worker trên host 64 CPU dù instance được cấp 8 CPU; hai lần build dùng hết 32 GiB. `setup` cài LXCFS với `--enable-cfs` (`lxcfs-openbot.conf`) ở bước cuối. Nếu lỗi, nó in cảnh báo và giữ các bước thiết lập trước. Khi LXCFS chạy, `openbot-instance` thêm `lxcfs.yaml`: container đọc giới hạn CPU của mình trong `/proc/cpuinfo`, giới hạn bộ nhớ trong `/proc/meminfo` và `/proc/swaps`. Trên cgroup v2, LXCFS 5.0 không giới hạn số dòng CPU của `/proc/stat` mà `os.cpus()` của Node đếm, nên OpenBot tự giới hạn chương trình Node của agent (xem [agent processes](hosted-servers.md#memory)). `nproc`, `os.cpu_count()` của Python và chương trình đọc CPU affinity hoặc `/sys/devices/system/cpu/online` vẫn thấy CPU của host. Tệp đó không được mount: LXCFS liệt kê CPU từ 0 đến giới hạn trừ 1, nhưng tiến trình vẫn chạy trên CPU bất kỳ của host, làm Gemini CLI thoát với SIGILL. Nếu không có LXCFS, instance vẫn khởi động để cập nhật từ ứng dụng không bị lỗi, và `ready` in cảnh báo.

Instance nhận các tệp LXCFS khi container được tạo lại: chạy `openbot-instance up <name>` sau `setup`. Khởi động lại LXCFS làm hỏng tệp trong container đang chạy, nên `setup` không khởi động lại nó khi container đang dùng. Mỗi lần `setup` sẽ in cảnh báo đến khi LXCFS chạy với `--enable-cfs`. Docker khởi động sau LXCFS (`docker-openbot.conf`).

`start` cũng kiểm tra container không dùng swap (`memory.swap.max` bằng 0), và cảnh báo nếu nó có thể dùng swap hoặc không đọc được giá trị. Container dùng swap có thể dừng nhiều giây khi đầy bộ nhớ và client mất kết nối.

### Nhật ký

Nhật ký container đi qua driver `syslog` đến socket rsyslog `/var/lib/openbot-docker/dev/log`, không đến journal hoặc `/var/log/syslog` vì các dịch vụ khác dùng chung giới hạn dung lượng của chúng. rsyslog ghi `/var/log/openbot/openbot-<name>.log`. logrotate xoay tệp mỗi ngày hoặc sớm hơn khi tệp vượt 200 MB. `openbot-logrotate.timer` kiểm tra mỗi năm phút. Nó giữ 30 tệp xoay mới nhất và không giữ tệp quá 30 ngày; một instance giữ tối đa 31 tệp khoảng 200 MB. Instance ghi rất nhiều có thể giữ ít hơn 30 ngày. `docker logs` chỉ đọc bộ nhớ đệm cục bộ của Docker, nơi giữ các dòng gần đây. rsyslog cắt dòng dài hơn 8 KB. `setup` cài tệp rsyslog, logrotate và timer. Drop-in `docker.service.d/openbot.conf` cho Docker khởi động sau rsyslog vì container không khởi động được nếu thiếu socket, và yêu cầu `openbot-firewall.service`; nếu firewall lỗi, Docker không khởi động.

### Cài đặt host

`setup` cũng cài `/etc/sysctl.d/90-openbot-docker.conf`. Với userns-remap, mọi container chạy dưới một người dùng host và dùng chung giới hạn inotify, nên tệp này nâng giới hạn đó. Mỗi container có thể mở 65536 tệp (Docker mặc định 1024). Thêm `"live-restore": true` vào `/etc/docker/daemon.json`, rồi chạy `systemctl reload docker`: khởi động lại hoặc nâng cấp Docker sau đó không dừng các instance.

### Cách ly

Agent có toàn quyền trong container, nên host giới hạn nơi container có thể truy cập.

- **Mạng.** `setup` tạo mạng Docker `openbot` (`172.30.0.0/16`, bridge `br-openbot`) và tắt lưu lượng giữa container. Nó cài `openbot-firewall.service` chạy `instances/openbot-firewall` trước Docker. Chain `OPENBOT-EGRESS` trong `DOCKER-USER` chặn dải địa chỉ riêng, cục bộ, multicast và địa chỉ trong `/etc/openbot-docker/deny`. Quy tắc đầu `INPUT` chặn lưu lượng từ bridge đến host. Container chỉ truy cập Internet. `create`, `up` và `upgrade` từ chối khởi động khi firewall tắt.
- **Máy chủ khác.** Lưu lượng container đi ra với địa chỉ host. Đặt các máy chủ tin cậy địa chỉ đó vào `/etc/openbot-docker/deny`, mỗi dòng một địa chỉ, rồi chạy lại `setup`.
- **Người dùng.** Với `"userns-remap": "default"` trong `/etc/docker/daemon.json`, UID 1000 trong container bằng điểm đầu dải `dockremap` trong `/etc/subuid` cộng 1000 trên host, là người dùng không có quyền ở đó. `create` giao dữ liệu cho người dùng này. Cài đặt áp dụng cho toàn bộ Docker daemon: Docker sau đó dùng thư mục dữ liệu khác, nên container, image và mạng cũ không hiện đến khi bỏ cài đặt. Để bật cho instance hiện có: `down` từng instance, thêm cài đặt, khởi động lại Docker, chạy `setup`, chạy `chown -R <uid>:<gid>` cho từng `/srv/openbot/<name>/data`, rồi `up` từng instance. `setup` cảnh báo khi cài đặt tắt.
- **DNS.** Docker gửi truy vấn DNS của container từ mạng container, nên firewall cũng áp dụng. Nếu host dùng resolver ở địa chỉ riêng hoặc link-local, ví dụ trên AWS hoặc GCP, container không có DNS. Khi đó đặt `dns:` trong `compose.yaml` thành resolver trên Internet.
- **Kernel.** Các container dùng chung kernel host. Với chủ sở hữu bạn không tin cậy, dùng host không có dịch vụ khác hoặc một máy ảo cho mỗi instance.

| Tác vụ | Lệnh |
| --- | --- |
| Hiển thị instance | `openbot-instance list` |
| Dừng, chạy, khởi động lại | `openbot-instance down <name>`, `up <name>`, `restart <name>` |
| Đọc nhật ký | `openbot-instance logs <name> -f` (dòng gần đây) hoặc `/var/log/openbot/openbot-<name>.log*` (30 ngày) |
| Nâng cấp | Trong ứng dụng (xem [Updates from the app](#updates-from-the-app)), hoặc `openbot-instance upgrade <name>` hay `upgrade --all` |
| Lệnh `openbot` | `openbot-instance run <name> status`, `login`, `mobile-connect`, `name <name>` |
| Tăng kích thước đĩa | `down <name>`, `umount /srv/openbot/<name>/data`, `fallocate --length <new size> data.img`, `e2fsck -f data.img`, `resize2fs data.img`, `mount /srv/openbot/<name>/data`, `up <name>` |

Không có lệnh gỡ instance. Để gỡ và xóa dữ liệu: `run <name> logout`, `down <name>`, `systemctl disable --now openbot-instance-update@<name>.path`, `umount /srv/openbot/<name>/data /srv/openbot/<name>/update-requests`, xóa hai dòng của nó trong `/etc/fstab`, rồi xóa `/srv/openbot/<name>` và `instances/<name>.env`.

### Cập nhật từ ứng dụng

Chủ sở hữu hoặc quản trị viên cập nhật instance trong **Server settings › Updates** hoặc hộp thoại cập nhật như trên máy chủ được lưu trữ. Container không bao giờ có Docker socket. OpenBot ghi tệp yêu cầu trống vào `/srv/openbot/<name>/update-requests`. `openbot-instance-update@<name>.path` thấy tệp và chạy `openbot-instance update-request <name>` với quyền root. Root chỉ kiểm tra và xóa yêu cầu; nó không đọc hoặc đi theo tệp. Nó tải image của instance và chỉ ghi phiên bản vào `update-status` khi phiên bản mới hơn container. Khi cài, nó tạo lại container từ image đó với cùng dữ liệu. Nó ghi trạng thái yêu cầu vào `update-status`, được container mount chỉ đọc.

Sau mỗi lần tải và khởi động, `openbot-instance` xóa các OpenBot image không có tag và không container nào dùng (`docker image prune` với nhãn `org.opencontainers.image.source` của OpenBot). Mỗi bản phát hành thêm khoảng 1,4 GB; nếu không xóa, đĩa host sẽ đầy. Image của chương trình khác, image có tag (`OPENBOT_TAG`) và image container đang dùng vẫn còn. Host có bản sao thư mục `docker` cũ giữ mọi image cũ: sao chép thư mục mới lên host, rồi chạy `docker image prune --filter label=org.opencontainers.image.source=https://github.com/openbot-hub/openbot` một lần.

`setup` cài các unit. `create`, `up` và `upgrade` tạo thư mục, thêm tmpfs yêu cầu vào `/etc/fstab` và bật path unit của instance. Instance có `OPENBOT_TAG` trong env giữ tag đó và không có tùy chọn cập nhật trong ứng dụng. Instance tạo trước bản này nhận các mục đó sau `setup`, rồi chạy `openbot-instance upgrade <name>` một lần. Container chạy bằng `docker/compose.yaml` hoặc `docker run` không có thư mục yêu cầu, nên không có tùy chọn cập nhật trong ứng dụng.

### Sao lưu

`openbot-instance backup <name>` sao chép toàn bộ `/data` của instance vào một archive: cuộc trò chuyện, tệp đính kèm, agent, routine, ký ức, skill, workspace, `Shared` cùng bảng dùng chung, cả hai cơ sở dữ liệu, đăng nhập nhà cung cấp và keyring cùng mật khẩu. Khôi phục archive này trả lại cùng instance với cùng agent ID, conversation ID và memory ID. Nó không phải [chuyển dữ liệu](architecture/agents.md#instance-transfer), thao tác thêm agent với ID mới vào máy chủ khác.

Đặt thư mục sao lưu trong `instances/<name>.env`, rồi chạy bản sao lưu đầu tiên với quyền root:

```sh
echo OPENBOT_BACKUP_DIR=/var/backups/openbot >>/opt/openbot-docker/instances/main.env
/opt/openbot-docker/instances/openbot-instance backup main --verify
```

| Cài đặt | Công dụng |
| --- | --- |
| `OPENBOT_BACKUP_DIR` | Thư mục sao lưu. Mỗi instance có thư mục `<name>` trong đó. Không đặt trong dữ liệu instance vì bản sao lưu có các khóa của instance. Dùng đĩa khác hoặc sao chép thư mục sang máy khác. |
| `OPENBOT_BACKUP_KEEP` | Số bản sao lưu hoàn chỉnh cần giữ, mặc định 7. Bản cũ chỉ bị xóa sau khi bản mới hoàn chỉnh; với `--verify`, sau khi bản mới được xác minh. |
| `OPENBOT_BACKUP_MAX_AGE` | Số giờ. Khi bản hoàn chỉnh mới nhất cũ hơn, `backups` báo quá hạn và thoát với mã 1. |
| `OPENBOT_BACKUP_WORK` | Thư mục `verify` giải nén bản sao lưu, mặc định `/var/tmp`. Cần đủ chỗ cho dữ liệu và người dùng của dữ liệu phải truy cập được. |

Sao lưu dừng container, chờ OpenBot đóng cơ sở dữ liệu, ghi archive rồi chạy lại container. Instance ngoại tuyến khi archive được ghi. Đầu ra và trạng thái cho biết thời gian. Lượt agent đang chạy sẽ dừng như khi khởi động lại. Mỗi bản sao lưu là thư mục `<UTC time>` gồm:

| Tệp | Nội dung |
| --- | --- |
| `data.tar.zst` | `/data` trừ `lost+found`. Dùng `gzip` (`data.tar.gz`) khi host không có `zstd`. |
| `manifest.json` | Phiên bản và image OpenBot, kích thước, checksum archive, thư mục trong `/data`, lần dừng và thời gian ngoại tuyến. |
| `required.sha256` | Checksum của `openbot.db`, keyring, mật khẩu keyring và `agent-data.db`. |
| `instance.env` | Bản sao env file của instance. |
| `SHA256SUMS` | Checksum của các tệp khác. |
| `verified.json` | Kết quả xác minh gần nhất nếu có. |

Bản sao lưu ghi vào `<UTC time>.partial` và chỉ đổi tên thư mục khi mọi tệp đã được ghi. Nếu không đọc được tệp, thư mục còn ít chỗ trống hơn dữ liệu đang dùng, quá trình sao chép dừng, hoặc thiếu cơ sở dữ liệu hay keyring, sao lưu thất bại và giữ các bản trước.

`openbot-instance verify <name> [<backup>]` kiểm tra bản mới nhất hoặc bản được chỉ định. Host cần `sqlite3` 3.37 trở lên. Lệnh so sánh checksum, giải nén archive vào thư mục tạm trong `OPENBOT_BACKUP_WORK`, rồi kiểm tra cơ sở dữ liệu, keyring và mật khẩu có mặt và là tệp đã sao chép. Nó chạy `PRAGMA integrity_check` trên cả hai cơ sở dữ liệu, đọc phiên bản schema, đếm agent, thread, tin nhắn, ký ức và bảng dùng chung, rồi tìm bảng dùng chung có chủ sở hữu không phải agent trong bản sao lưu. Không thứ gì trong thư mục chạy: không routine nào bắt đầu và không tin nhắn nào được gửi. Root không giải nén archive hoặc mở cơ sở dữ liệu vì agent có thể thay đổi mọi tệp trong `/data`. Người dùng dữ liệu thực hiện việc đó và `sqlite3` chạy ở chế độ `-safe`. Vì vậy người dùng đó (UID 1000 nếu không dùng user namespace remapping) có thể đọc thư mục tạm đến khi xác minh xóa nó. Xác minh không kiểm tra từng tệp đính kèm.

`openbot-instance backups <name>` hiển thị bản sao lưu và lần sao lưu, xác minh gần nhất, kèm lỗi nếu có. `--json` cho cùng dữ liệu để giám sát, với `lastBackup` và `lastVerify` là `ok`, `failed`, `running`, `stopped` hoặc `none`. `stopped` nghĩa là lượt chạy kết thúc mà không có kết quả, ví dụ khi bị kill hoặc host khởi động lại. Lệnh thoát mã 1 nếu lần sao lưu hoặc xác minh cuối bị lỗi hay dừng, hoặc bản mới nhất quá hạn. Root giữ trạng thái trong `/srv/openbot/<name>/backup-status`.

Sao lưu mỗi ngày lúc 04:00, rồi xác minh:

```sh
systemctl enable --now openbot-instance-backup@main.timer
systemctl edit openbot-instance-backup@main.timer   # another time: OnCalendar= under [Timer]
```

Timer chạy ngoài container nên nó cũng sao lưu instance không hoạt động. `setup` cài unit. Sao lưu, xác minh, khôi phục, cập nhật, `up`, `down`, `restart` và `upgrade` của cùng một instance dùng chung khóa. Thao tác sau chờ thao tác trước kết thúc; không thao tác nào dừng hoặc chạy container trong lúc thao tác khác đang chạy.

Để khôi phục, instance phải tồn tại. Trên host mới, chạy `create` với cùng tên trước.

```sh
openbot-instance restore main 20261014T040000Z --replace
openbot-instance up main
```

`restore` kiểm tra checksum và xác minh bản sao lưu trong thư mục tạm trước khi dừng container. Nó dùng cùng kiểm tra và dung lượng tạm như `verify`, kể cả khi bản sao lưu đã được xác minh. Vì vậy `restore` cũng cần `sqlite3` 3.37 trở lên trên host. Nếu xác minh thất bại, mục tiêu và dữ liệu giữ nguyên. Trạng thái xác minh ghi lỗi và giữ kết quả thành công trước. Sau xác minh, `restore` dừng container và giải nén bản sao lưu cạnh dữ liệu. Chỉ khi giải nén xong, nó mới thay `/data`. Nếu instance có dữ liệu, `restore` cần `--replace`, thao tác này xóa dữ liệu đó; hãy sao lưu nó trước. Vì dữ liệu cũ còn đến cuối, đĩa instance cần đủ chỗ cho dữ liệu của bản sao lưu. Nếu không đủ, sao chép dữ liệu cũ sang đĩa khác, xóa khỏi `/srv/openbot/<name>/data` rồi khôi phục vào thư mục trống.

`restore` không khởi động instance:

- Chỉ khởi động nếu instance của bản sao lưu không còn chạy nơi khác. Hai bản sao sẽ dùng cùng danh tính máy chủ và phiên tài khoản.
- `restore` từ chối bản sao lưu có phiên bản OpenBot mới hơn image của instance. Tải image mới hơn trước. OpenBot cũ không mở được cơ sở dữ liệu đã được bản mới migration. Không dùng bản sao lưu để trở về phiên bản cũ.
- OpenBot mới migration cơ sở dữ liệu ở lần khởi động đầu. Nếu muốn giữ phiên bản của bản sao lưu, hãy sao lưu dữ liệu đã khôi phục một lần nữa trước khi nâng cấp.
- Bản sao lưu có phiên đăng nhập nhà cung cấp. Nhà cung cấp vẫn có thể yêu cầu đăng nhập lại khi phiên hết hạn. Phiên tài khoản cũng có trong bản sao lưu.

## Nâng cấp

Khi OpenBot không thể khởi động, ví dụ sau khi image mới khởi động lỗi, nó dừng vòng lặp khởi động và chạy chế độ an toàn: ứng dụng của mỗi thành viên hiển thị lý do máy chủ không khởi động và phiên bản đang chạy. Chế độ an toàn không mở cơ sở dữ liệu. Sau một giờ nó thoát; chính sách restart chạy lại container. Image mới hơn là cách sửa. Xem [máy chủ được lưu trữ](hosted-servers.md#start-loop).

Entrypoint cũng khởi động [watchdog](hosted-servers.md#watchdog) của máy chủ được lưu trữ. Khi main không cập nhật tệp heartbeat trong 10 phút, ví dụ vì main thread bị chặn, watchdog dừng OpenBot bằng `SIGKILL`. Container thoát và chính sách restart chạy lại nó. Main thread bị chặn không trả lời `docker stop`; không có watchdog, container sẽ tiếp tục chạy mà không phản hồi đến khi được khởi động lại thủ công.

OpenBot không tự cập nhật trong container. Image mới thay thế nó. Instance `docker/instances` có thể yêu cầu host cập nhật từ ứng dụng; xem [Updates from the app](#updates-from-the-app). Không trở về tag cũ: OpenBot cũ không mở được cơ sở dữ liệu đã được bản mới migration, nên nó không khởi động.

### Tự động hóa cập nhật

`latest` theo bản phát hành mới nhất. Workflow phát hành không xuất bản tag minor di động như `0.39` hoặc tag `stable` riêng. Để kiểm soát nâng cấp, giữ phiên bản chính xác trong Compose file hoặc `OPENBOT_TAG` trong env file của instance.

[GitHub latest-release API](https://docs.github.com/en/rest/releases/releases#get-the-latest-release) là nguồn dữ liệu máy đọc được cho bản phát hành đầy đủ mới nhất. Ví dụ lệnh chỉ đọc này in tag:

```sh
gh api repos/openbot-hub/openbot/releases/latest --jq '.tag_name'
```

Tự động hóa có thể thăm dò metadata đó và tải image. Cài đặt cần các bước kiểm tra sau:

1. Đọc ghi chú phát hành và kiểm tra bản dự kiến mới hơn bản đang chạy. Dừng nếu API lỗi hoặc tag bất thường. Không thay `latest` khi tra phiên bản thất bại.
2. So sánh tệp triển khai của bạn với tệp ở release tag dự kiến. Kiểm tra `docker/compose.yaml` và `docker/seccomp.json`. Với instance `docker/instances`, kiểm tra cả các tệp `docker/instances/`. Các tệp này có thể thay đổi giữa bản phát hành; không có bảo đảm bản cũ vẫn đủ. Dừng để người vận hành xem khi chúng thay đổi. Giữ các cài đặt cục bộ.
3. Tải đúng image tag và kiểm tra phiên bản phát hành cùng kiến trúc trước khi thay container. Workflow công bố GitHub Release trước image tag, nên bản phát hành có thể hiện trước khi image sẵn sàng. Nếu tải lỗi, việc cài đặt vẫn đang chờ.
4. Sao lưu toàn bộ đơn vị phục hồi `/data`, gồm keyring và tệp mật khẩu. Với instance `docker/instances`, chạy `openbot-instance backup <name> --verify`; xem [Backups](#backups). Với container từ `docker/compose.yaml` hoặc `docker run`, dừng container, xác nhận đã dừng rồi sao chép volume; xem [Data](#data). Giữ bản sao lưu hoàn chỉnh trước đó.
5. Thay container bằng image đã chọn, giữ cùng volume và tùy chọn runtime. Với instance `docker/instances`, đặt `OPENBOT_TAG` trong env file rồi chạy `openbot-instance upgrade <name>`. Lệnh này khóa instance để sao lưu, khôi phục hoặc cập nhật từ ứng dụng không chạy cùng lúc. Thay thủ công không lấy khóa. Kiểm tra `openbot status` và nhật ký container trước khi báo nâng cấp hoàn tất.

Công cụ theo dõi image tự động không thực hiện các kiểm tra này hoặc tạo bản sao lưu nhất quán. Để người vận hành kiểm soát bước cài trừ khi job của bạn thực hiện đủ các bước. Nâng cấp lỗi không được chạy image cũ trên dữ liệu đã nâng cấp. Phục hồi dùng bản sao lưu hoàn chỉnh với bản phát hành tương thích, không chỉ đổi image tag trên volume đang dùng.

## Bộ nhớ

Container dùng các bộ bảo vệ bộ nhớ của máy chủ được lưu trữ (xem [Memory](hosted-servers.md#memory)). Khi bộ nhớ trống ít, lượt mới chờ trong hàng đợi và bắt đầu khi bộ nhớ có lại. Tin nhắn từ người dùng bắt đầu trước. Trình duyệt không mở tab mới và bỏ tải trang không dùng sớm hơn.

Trần bộ nhớ là giá trị nhỏ hơn giữa bộ nhớ host và giới hạn container (`--memory` hoặc `mem_limit` trong Compose). Không có giới hạn, trần bằng bộ nhớ host. Số lượt chạy đồng thời cố định: 2 khi trần đến 5 GiB, 8 khi đến 10 GiB và 16 khi cao hơn. `/dev/shm` và thư mục `tmpfs` cũng tính vào giới hạn. `docker exec openbot openbot status` hiển thị trần, bộ nhớ trống, mức (`ok`, `low` hoặc `critical`) và giới hạn lượt chạy.

Bộ bảo vệ đọc cgroup v2, được Docker host hiện nay dùng. Với cgroup v1, container chỉ thấy bộ nhớ host nên bộ bảo vệ dùng giá trị đó và ghi một cảnh báo.

Main có OOM score adjustment bằng 0 trong container; mỗi tiến trình nó khởi động nhận 500. Khi container hết bộ nhớ, kernel có nhiều khả năng dừng provider CLI, MCP server hoặc công cụ agent hơn OpenBot. Tiến trình agent cũng chạy với nice 10; ở mức `critical`, main dừng tiến trình agent còn sót, ví dụ worker của build có tiến trình cha đã dừng. Xem [agent processes](hosted-servers.md#memory). Container không tách cgroup; tiến trình agent dùng chung CPU, đĩa và bộ nhớ với main.

## Môi trường

Truyền các giá trị này bằng `-e` hoặc `environment` của Compose file, không đưa vào image. Agent kế thừa môi trường OpenBot nên có thể đọc các giá trị.

| Biến | Công dụng |
| --- | --- |
| `XAI_API_KEY`, `CURSOR_API_KEY`, `CLINE_API_KEY` | Khóa API của nhà cung cấp. |
| `OPENBOT_CODEX_PATH`, `OPENBOT_CLAUDE_PATH`, `OPENBOT_GROK_PATH`, `OPENBOT_OPENCODE_PATH`, `OPENBOT_CURSOR_PATH`, `OPENBOT_CLINE_PATH`, `OPENBOT_KIMI_PATH`, `OPENBOT_DEVIN_PATH`, `OPENBOT_COPILOT_PATH`, `OPENBOT_MISTRAL_PATH`, `OPENBOT_ANTIGRAVITY_PATH`, `OPENBOT_PI_PATH`, `OPENBOT_MUSE_PATH`, `OPENBOT_HERMES_PATH` | Tệp thực thi nhà cung cấp khác. Mount chỉ đọc trong container. Với `OPENBOT_HERMES_PATH`, OpenBot không đề nghị tải Hermes. |
| `OPENBOT_AUTH_API_URL` | Máy chủ tài khoản khác, ví dụ [dịch vụ tài khoản tự lưu trữ](self-hosting.md). |
| `OPENBOT_REMOTE_SIGNAL_URL` | Signal của [dịch vụ tài khoản tự lưu trữ](self-hosting.md#4-start-the-app), dạng URL `wss:`. Đặt cùng `OPENBOT_AUTH_API_URL`. Không có biến đó OpenBot không khởi động. |
| `OPENBOT_DISPLAY_SIZE` | Kích thước màn hình ảo mà Computer Use đọc, dạng `WIDTHxHEIGHT` từ 640x480 đến 2576x2576. Mặc định 1280x800. Giá trị sai ghi cảnh báo trong `docker logs` và container dùng 1280x800. Xem [Display size](self-hosted-server.md#display-size) để biết khi nào dùng 1920x1080. `docker/instances/compose.yaml` không truyền biến này, nên instance dùng 1280x800. |
| `OPENBOT_SETUP_PAGE_PORT` | Cổng từ 1024 đến 65535 cho [trang thiết lập](umbrel.md#the-setup-page), dùng để đăng nhập máy chủ qua trình duyệt. Ứng dụng Umbrel đặt biến này. Chỉ công bố cổng sau proxy có mật khẩu: mọi client truy cập được đều có thể đăng nhập máy chủ đang đăng xuất. |

## Bảo mật

- **Giữ Electron sandbox bật.** `seccomp.json` là profile mặc định của Docker ([moby/profiles](https://github.com/moby/profiles/blob/6fe7deb1b9fb7c0397a4593480d7d22b9ee8caef/seccomp/default.json)) với thêm một quy tắc: `clone` và `unshare` không giới hạn flag. Container có thể tạo user namespace, cho tiến trình trong container gọi thêm phần kernel. Kernel vẫn từ chối namespace khác với tiến trình không nằm trong user namespace riêng. Không dùng `seccomp=unconfined`, `--privileged` hoặc `--no-sandbox` thay thế.
- **Không chạy root.** Image chạy UID 1000. Root sở hữu bản phát hành, nên agent không sửa được nó. Bản phát hành không có tệp SUID. `no-new-privileges` giữ điều đó.
- **Agent có toàn quyền trong container.** Chúng chạy lệnh, sửa mọi thứ trong `/data` và dùng mạng. Container là ranh giới. Mọi agent chạy UID 1000, nên một agent có thể đọc tệp và tiến trình của agent khác, kể cả API key file của khóa Vault dành cho agent khác. Đặt agent không được dùng chung khóa vào các container khác nhau. Không mount Docker socket, thư mục home hoặc thư mục host khác mà agent không được sửa.
- **Kiểm tra image.** Mỗi release image có build provenance attestation từ workflow phát hành. Lệnh sau chỉ nhận attestation do workflow đó tạo cho tag của bản phát hành:

  ```sh
  gh attestation verify oci://ghcr.io/openbot-hub/openbot:<version> \
    --repo openbot-hub/openbot \
    --signer-workflow openbot-hub/openbot/.github/workflows/release.yml \
    --source-ref refs/tags/v<version>
  ```

### Kiểm tra user namespace

Khi khởi động, container kiểm tra khả năng tạo user namespace cho Electron sandbox. Nếu không được, container dừng và `docker logs` hiển thị lỗi `unshare` cùng các nguyên nhân có thể:

| Lỗi | Nguyên nhân có thể |
| --- | --- |
| `Operation not permitted` | Container thiếu `seccomp.json` hoặc host đặt `kernel.unprivileged_userns_clone` bằng 0. |
| `Permission denied` | Chính sách AppArmor của host hoặc Docker từ chối user namespace. |
| `write failed /proc/self/uid_map` | Host hạn chế user namespace không đặc quyền, ví dụ qua `kernel.apparmor_restrict_unprivileged_userns`. |
| `No space left on device` | Host đặt `user.max_user_namespaces` bằng 0. |

Để tìm nguyên nhân, chạy các lệnh sau trên host. Chúng không thay đổi gì. Lệnh thứ ba chạy container tạm rồi dừng ngay. Lệnh cuối cho biết AppArmor profile nào từ chối user namespace.

```sh
sudo docker version --format '{{.Server.Version}}'
sysctl user.max_user_namespaces kernel.unprivileged_userns_clone kernel.apparmor_restrict_unprivileged_userns
sudo docker run --rm --security-opt seccomp=seccomp.json --entrypoint unshare ghcr.io/openbot-hub/openbot:<version> --user --map-root-user true
sudo journalctl -k | grep 'apparmor="DENIED"' | grep -i userns
```

Không dùng `seccomp=unconfined`, `--privileged` hoặc `--no-sandbox` để vượt kiểm tra.

Chưa xác nhận: trên umbrelOS 2.0.1 (Debian 13, Docker 28.5.0), người dùng báo `Permission denied`; một báo cáo có dòng kernel `apparmor="DENIED" operation="userns_create" profile="docker-default"` (#14843, #21460, #28732). Có thể do trước Docker 29.5, profile `docker-default` không có dòng `abi`, nên AppArmor parser của Debian 13 biên dịch nó với chức năng quản lý user namespace. Docker 29.5 trở lên thêm `abi <abi/3.0>` vào profile khi host có ABI file đó. Chưa kiểm tra với host có Docker mới hơn.

## Cách hoạt động

Workflow phát hành (`.github/workflows/release.yml`) tạo image trên runner của từng kiến trúc từ AppImage của bản phát hành sau khi kiểm tra AppImage với checksum. `docker/Dockerfile` giải nén AppImage vào `/opt/OpenBot/app` và cài các package của máy chủ tự lưu trữ từ bản phát hành đó. Workflow chạy thử rồi dừng mỗi image một lần và chỉ đẩy lên GHCR sau khi công bố GitHub Release.

Bước cài package lấy các bản cập nhật bảo mật Ubuntu hiện tại vì Ubuntu base image có thể cũ hơn bản sửa: tháng 11 năm 2026, image `ubuntu:24.04` mới nhất vẫn có libc6 2.39-0ubuntu8.9 trong khi bản sửa glibc của USN-9065-1 chỉ có trong Ubuntu archive. Dependabot mở pull request mỗi tuần khi có digest `ubuntu:24.04` mới. Nó không đổi tag: danh sách package dành cho Ubuntu 24.04.

`tini` là tiến trình 1. Nó chạy `resources/hosting/openbot-container` từ bản phát hành. Script kiểm tra khả năng tạo user namespace, khởi động D-Bus, hai màn hình ảo và keyring, rồi trở thành OpenBot với `OPENBOT_SERVER=1`. OpenBot hiển thị cửa sổ trên `:0` ở 1280x800. Agent làm việc trên `:1`, với kích thước `OPENBOT_DISPLAY_SIZE` được script đặt tên trong `OPENBOT_AGENT_DISPLAY`. Computer Use và remote desktop dùng `:1`, nên không hiển thị cửa sổ OpenBot. `:1` có trình quản lý cửa sổ Openbox từ `openbot-desktop`, được tini nhận cùng Xvfb. Khi dừng, tini gửi tín hiệu cho OpenBot rồi chờ. `/opt/OpenBot/hosted/mode` là `container`, nên lệnh `openbot` nói chuyện qua control socket và không dùng systemd.

## Giới hạn

- Remote desktop và Computer Use cần màn hình. Container có màn hình ảo cho agent, nhưng hai tính năng này chưa được kiểm tra trong đó. Bản arm64 không có runtime remote desktop.
- Không có lời nhắc bằng giọng nói: container không có microphone và ứng dụng web không có lời nhắc bằng giọng nói.
- Gemini đăng nhập trên trang Google trong trình duyệt container. Chủ sở hữu hoặc quản trị viên mở trang bằng **Connect** trong ứng dụng rồi đăng nhập qua live view của trang. Cần bản phát hành có `provider-host-sign-in-v1` ở cả hai đầu. Chưa kiểm tra trong container.
- Bitwarden và Vaultwarden kết nối bằng API key và mật khẩu chính (`bitwarden-connector-v1`). Container phải truy cập máy chủ vault qua HTTPS. Trên host có nhiều instance, firewall chặn địa chỉ riêng nên không dùng được Vaultwarden trên mạng cục bộ.

## Chưa xác nhận

- Đã kiểm tra trên Docker Desktop 4.45 (Docker Engine 28.3, `linux/arm64`) với AppImage 0.29.0 và script của image này: khởi động với sandbox bật, `openbot status`, khởi động lại, container mới trên cùng volume sau khi kill, dừng với mã 0, thông báo khi thiếu seccomp profile hoặc người dùng không ghi được vào volume. Workflow phát hành cũng khởi động từng image.
- Chưa kiểm tra: `openbot login` trong container, truy cập container từ xa bằng ứng dụng, Podman, Kubernetes, rootless Docker và host hạn chế user namespace bằng AppArmor như Ubuntu 23.10 trở lên. Host như vậy có thể cần AppArmor profile cho phép `userns`. Xem [User namespace check](#user-namespace-check).
- Host networking: người dùng báo kết nối nhanh trên mạng cục bộ và Tailscale tailnet. Chưa kiểm tra tại đây. Trên VPS Ubuntu 24.04 công khai với Docker 29, bridge kết nối trong 2,0–2,6 giây và host networking trong 2,0–2,4 giây.
- Hai màn hình của entrypoint đã được kiểm tra bằng chương trình thay OpenBot: `:0` là 1280x800 và `:1` có kích thước đã đặt. Chưa kiểm tra Computer Use và remote desktop trên `:1`.
- Desktop Openbox trên `:1` đã được kiểm tra trong container Ubuntu 24.04 và 26.04 (arm64) với các bước của `openbot-container` và chương trình thay OpenBot: nền, menu, terminal, trình quản lý tệp, focus, Alt+Tab, Alt+F4, kéo thanh tiêu đề, phóng to, nút đóng và khởi động lại sau khi kill. Chưa tạo image thật với thành phần này.
- Chưa kiểm tra agent Codex có quyền Workspace only trong container. Codex chạy lệnh trong bubblewrap, nơi mount root trong user namespace. Seccomp profile chỉ cho phép `mount` với `CAP_SYS_ADMIN` và luôn từ chối `pivot_root`; AppArmor profile `docker-default` từ chối `mount`, nên lệnh có thể lỗi. Báo cáo người dùng xác nhận lỗi (`bwrap: Failed to make / slave: Operation not permitted`, #9694). Cuộc trò chuyện sau đó hiện cảnh báo chọn Ask first hoặc Full access. Agent với hai tùy chọn đó không dùng bubblewrap.

---

# Docker

> BO&CO has not published its own Docker image. The commands below run the OpenBot image and temporarily use OpenBot account services; this is not an independent BO&CO installation.

The OpenBot image is the Linux release, run as a [self-hosted server](self-hosted-server.md) in a
container. It is a normal Remote host of your account. You use it from the desktop app, the iPhone
app or `openbot.run/app`. The image is `ghcr.io/openbot-hub/openbot`, for `linux/amd64` and
`linux/arm64`.

## Run

With Docker Compose:

```sh
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/main/docker/compose.yaml
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/main/docker/seccomp.json
docker compose up -d
docker compose exec openbot openbot login
```

With `docker run`:

```sh
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/main/docker/seccomp.json
docker run -d --name openbot --restart unless-stopped \
  --security-opt seccomp=seccomp.json --security-opt no-new-privileges:true \
  --shm-size 1g --stop-timeout 60 \
  -v openbot-data:/data \
  ghcr.io/openbot-hub/openbot:latest
docker exec -it openbot openbot login
```

These commands get the files from `main` and run `latest`. To pin a release (see [Tags](#tags)),
get the files of the same release tag, and use its version in the image. For example, for 0.76.1:

```sh
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/v0.76.1/docker/compose.yaml
curl -fsSLO https://raw.githubusercontent.com/openbot-hub/openbot/v0.76.1/docker/seccomp.json
```

Then set `image: ghcr.io/openbot-hub/openbot:0.76.1` in `compose.yaml`, or use
`ghcr.io/openbot-hub/openbot:0.76.1` in `docker run`.

`openbot login` asks for your email and the code that OpenBot sends to it. An operator who sets up
the container for somebody else can use `openbot login --claim` instead (see
[server claims](self-hosted-server.md#sign-in-with-a-server-claim)). After the sign-in, the
server shows in the server list of that account. Then connect a provider from the app, as on a
[hosted server](hosted-servers.md#providers).

To connect the phone app, show a Mobile Connect code in the terminal and scan it with the app:

```sh
docker exec -it openbot openbot mobile-connect
```

See [Phone app](self-hosted-server.md#phone-app).

The options in both examples are necessary:

| Option | Why |
| --- | --- |
| `seccomp=seccomp.json` | The Electron sandbox makes user namespaces. The default seccomp profile of Docker refuses them, and the container stops with a message. See [Security](#security). |
| `--shm-size 1g` | Chromium uses shared memory. The Docker default of 64 MB is too small. When `/dev/shm` is smaller than 1 GiB, Chromium uses `/tmp`, which is slower. |
| `--stop-timeout 60` | OpenBot stops its agents and closes its database before it exits. |
| `-v openbot-data:/data` | All data is in `/data`. Without a volume, it goes away with the container. |

For Amazon ECS, see [AWS ECS](aws-ecs.md).

The container publishes no port. OpenBot only connects out: to the account server, to the providers,
and to Signal and TURN for remote use. The Team API listens on `127.0.0.1` in the container.
The container does not serve a web interface, except the setup page of
`OPENBOT_SETUP_PAGE_PORT` (see [Umbrel](umbrel.md#the-setup-page)). After `openbot login`, use
[`openbot.run/app`](https://openbot.run/app) with the same account to select the server. A web
client at your own origin is not included in this image. The
[self-hosted account service](self-hosting.md#what-changes) is a separate deployment with its own
client limits.

## Network

The container uses the Docker bridge network. In the container, OpenBot sees only its bridge
address. Devices connect to it through the public address of the host or through TURN. On a public
server, this is sufficient: a test on a VPS gave the same connection time with the bridge network
and with host networking.

When the devices are on the same local network or Tailscale tailnet as the host, the bridge network
can make the connection slow: the container does not see the local or `tailscale0` addresses of the
host, so devices often use TURN. With host networking, OpenBot sees all addresses of the host, and
devices can connect directly. Add `network_mode: host` to the service in `compose.yaml`, or
`--network host` to `docker run`. Host networking is available on Linux with Docker Engine.

Host networking removes the network isolation of the container:

- Other programs on the host can connect to the listeners of OpenBot on `127.0.0.1`. These
  listeners take tokens and team requests.
- Agents can connect to the services of the host that listen only on `127.0.0.1`.
- The virtual displays `:0` and `:1` of the container use abstract X sockets, which are in the
  network namespace. When the host has its own display `:0` or `:1`, the container does not start.
  Other programs on the host can connect to the displays, see the agent display and send input to it.

Use it only on a host where you trust the other programs and users. Do not use it with
[several instances on one host](#several-instances-on-one-host): their firewall works only on the
`openbot` bridge network.

## Tags

| Tag | Image |
| --- | --- |
| `latest` | The newest release. |
| `<version>`, for example `0.30.0` | One release. Use it to choose when to upgrade. |
| `v<version>` | Alias for `<version>` in releases published after 0.31.0. Earlier releases use the tag without `v`. |
| `sha-<commit>` | The release of that commit. |
| `<version>-amd64`, `<version>-arm64` | One release for one architecture. |

Public images need no GHCR sign-in. If `latest` or a version without `v` returns `denied`,
`unauthorized` or `not found`, a maintainer must check the package visibility. See
[Docker package access](RELEASING.md#docker-package-access).

## Data

`/data` is the home folder of the user `openbot` (UID 1000, GID 1000). OpenBot and its agents run as
that user and keep everything there:

| Path | Contents |
| --- | --- |
| `/data/.config/OpenBot` | The database `openbot.db`, logs, the downloaded provider runtimes and the browser data. |
| `/data/OpenBot` | The agent workspaces (`Agents`), `Shared` and `Downloads`. |
| `/data/.local/share/keyrings`, `/data/.config/openbot-container` | The keyring and its password. The keyring has the key of the encrypted data in `/data`. |
| `/data/.local/bin` | Programs that you or agents install, for example with `uv` or `pipx`. The image puts this folder on `PATH`. |
| Other files in `/data` | Provider sign-ins and the files of agent tools, for example `~/.codex` and `~/.claude`. |

An update makes a new container from the new image, so a package that you install outside `/data`,
for example with `apt-get`, goes away. Install tools as the user `openbot` into `~/.local`. For
example, `curl -LsSf https://astral.sh/uv/install.sh | sh`, then `~/.local/bin/uv python install`,
gives agents a Python that stays after updates.

Keep `/data` as one unit. The encrypted data cannot open without the keyring, and the keyring cannot
open without its password file. Use one volume for one container at a time.

For a bind mount, give the folder to the user of the image first:

```sh
mkdir openbot-data && sudo chown 1000:1000 openbot-data
```

The data has your account session, your provider sign-ins and your conversations. Protect it as you
protect a home folder. To back it up, stop the container and copy the volume. An instance of
`docker/instances` has commands for this, see [Backups](#backups).

## Commands

In the container, `openbot status`, `login`, `mobile-connect`, `logout`, `name` and `version` work as on a
[self-hosted server](self-hosted-server.md#commands). Do the other tasks with Docker on the host:

| Task | Command |
| --- | --- |
| Read the log | `docker logs openbot` |
| Stop, start, restart | `docker stop openbot`, `docker start openbot`, `docker restart openbot` |
| Upgrade | `docker compose pull && docker compose up -d`, or pull the image and make the container again with the same volume |
| Remove | `docker exec openbot openbot logout`, then `docker stop openbot && docker rm openbot`. The data stays in the volume. `docker volume rm openbot-data` deletes it. |

## Several instances on one host

`docker/instances/` runs more than one OpenBot container on one Linux host with systemd. Each
instance has its own CPU, memory and disk limit, its own data and its own account. Copy the `docker`
folder of the repository to the host, for example to `/opt/openbot-docker`, and run as root:

```sh
/opt/openbot-docker/instances/openbot-instance setup
/opt/openbot-docker/instances/openbot-instance create main --cpus 8 --mem 32g --disk 200G
/opt/openbot-docker/instances/openbot-instance run main login
```

| Path | Contents |
| --- | --- |
| `instances/<name>.env` | The name and the limits of the instance. Change `OPENBOT_CPUS` or `OPENBOT_MEM`, then run `openbot-instance up <name>`. `OPENBOT_DISK` is for information only: a change to it does nothing. |
| `/srv/openbot/<name>/data.img` | An ext4 image. Its size is the disk limit. `create` reserves all of it on the disk of the host, so the images can never need more space than the host has. |
| `/srv/openbot/<name>/data` | The mount of the image, which is `/data` in the container. `/etc/fstab` mounts it before Docker starts. `X-fstrim.notrim` stops `fstrim.timer` from freeing the reserved space. |
| `/srv/openbot/<name>/update-requests` | The update requests of the app. The container writes empty files here. It is a tmpfs of 64 KiB and 16 files, which `/etc/fstab` mounts. |
| `/srv/openbot/<name>/update-status` | The state of an update, which root writes. The container can only read it. |

The container is `openbot-<name>`. Its root file system is read-only: the container layer is on the
disk of the host, where Docker on ext4 cannot limit its size. Outside `/data`, the container writes
only to `tmpfs` folders that count toward the memory limit: `/tmp` (8 GiB), `/var/tmp` (1 GiB),
`/run/lock` and `/run/openbot`, and to the small tmpfs of its update requests. Before the image is mounted, root owns the folder, so the container cannot write to
`/data` and stops. It never starts with an empty home folder.

### CPU and memory of the instances

`--cpus` is a CPU time limit. The container still sees every CPU of the host in `/proc/cpuinfo` and
`/proc/stat`, so a program that sizes itself from the CPU count starts too many workers: `next build`
started 63 on a 64-CPU host that gives the instance 8, and two builds filled 32 GiB. `setup`
installs LXCFS with `--enable-cfs` (`lxcfs-openbot.conf`) as its last step; when that fails, it
prints a warning and the rest of the setup stays done. When LXCFS runs, `openbot-instance` adds
`lxcfs.yaml`: the container then reads its own CPU limit in `/proc/cpuinfo`, and its memory limit in
`/proc/meminfo` and `/proc/swaps`. On cgroup v2, LXCFS 5.0 does not limit the CPU lines of
`/proc/stat`, which Node's `os.cpus()` counts, so OpenBot limits the Node programs of agents itself
(see [agent processes](hosted-servers.md#memory)). `nproc`, Python's `os.cpu_count()` and other
programs that read the CPU affinity or `/sys/devices/system/cpu/online` still see the CPUs of the
host. That file is not mounted: LXCFS lists CPUs 0 to limit-1 in it, but a process still runs on any
CPU of the host, and the Gemini CLI then exits with SIGILL. Without LXCFS, an instance still starts
(an update from the app must not fail), and `ready` prints a warning.

An instance gets the LXCFS files when its container is made again: run `openbot-instance up <name>`
after `setup`. A restart of LXCFS breaks its files in the containers that run, so `setup` does not
restart it while a container uses it; each `setup` prints a warning until LXCFS runs with
`--enable-cfs`. Docker starts after LXCFS (`docker-openbot.conf`).

`start` also checks that the container cannot swap (`memory.swap.max` is 0), and prints a warning if
it can, or if it cannot read the value. A container that swaps stops for seconds at a time when its memory is full, and its clients
lose the connection.

### Logs

The container log goes through the `syslog` log driver to a socket of rsyslog,
`/var/lib/openbot-docker/dev/log`, and not to the journal or `/var/log/syslog`, whose size limits
other services share. rsyslog writes `/var/log/openbot/openbot-<name>.log`. logrotate rotates it each
day, or sooner when it is larger than 200 MB. `openbot-logrotate.timer` checks every 5 minutes. It keeps
the 30 newest rotated files and none older than 30 days, so one instance keeps at most 31 files of
about 200 MB. An instance that writes very much keeps less than 30 days. `docker logs` reads the local
cache of Docker, which keeps
only the recent lines. rsyslog cuts a line longer than 8 KB. `setup` installs the rsyslog and logrotate
files and the timer. Its drop-in `docker.service.d/openbot.conf` makes Docker start after rsyslog, because
a container does not start without the socket, and require `openbot-firewall.service`: when the
firewall fails, Docker does not start.

### Host settings

`setup` also installs `/etc/sysctl.d/90-openbot-docker.conf`. With userns-remap, all containers run as
one host user and share its inotify limits, so the file raises them. Each container may open 65536
files (Docker gives 1024 by default). Add `"live-restore": true` to `/etc/docker/daemon.json`, then run
`systemctl reload docker`: a restart or upgrade of Docker then does not stop the instances.

### Isolation

Agents have full access in their container, so the host limits what a container can reach.

- **Network.** `setup` makes the Docker network `openbot` (`172.30.0.0/16`, bridge `br-openbot`)
  with inter-container traffic off, so instances cannot reach each other. It installs
  `openbot-firewall.service`, which runs `instances/openbot-firewall` before Docker starts. The
  chain `OPENBOT-EGRESS` in `DOCKER-USER` drops traffic to private, local and multicast ranges and to
  the addresses in `/etc/openbot-docker/deny`. A rule at the start of `INPUT` drops traffic from the
  bridge to the host. The containers reach only the internet. `create`, `up` and `upgrade` refuse
  to start a container when the firewall is off.
- **Other servers.** Traffic from a container leaves with the address of the host. Put servers that
  trust that address in `/etc/openbot-docker/deny`, one per line, then run `setup` again.
- **Users.** With `"userns-remap": "default"` in `/etc/docker/daemon.json`, UID 1000 in the
  container is the start of the `dockremap` range in `/etc/subuid` plus 1000 on the host, a user with
  no rights there. `create` gives the data to that user. This setting is for the whole Docker
  daemon: Docker then uses another data folder, so containers, images and networks made before are
  not visible until it is removed. To turn it on for existing instances: `down` each instance, add
  the setting, restart Docker, run `setup`, `chown -R <uid>:<gid>` each `/srv/openbot/<name>/data`,
  then `up` each instance. `setup` shows a warning when it is off.
- **DNS.** Docker sends the DNS queries of a container from the network of the container, so the
  firewall also applies to them. When the host uses a resolver on a private or link-local address,
  for example on AWS or GCP, the containers have no DNS. Then set `dns:` in `compose.yaml` to
  resolvers on the internet.
- **Kernel.** The containers share the kernel of the host. For owners that you do not trust, use a
  host with no other services, or a virtual machine for each instance.

| Task | Command |
| --- | --- |
| Show the instances | `openbot-instance list` |
| Stop, start, restart | `openbot-instance down <name>`, `up <name>`, `restart <name>` |
| Read the log | `openbot-instance logs <name> -f` (recent lines), or `/var/log/openbot/openbot-<name>.log*` (30 days) |
| Upgrade | In the app (see [Updates from the app](#updates-from-the-app)), or `openbot-instance upgrade <name>` or `upgrade --all` |
| `openbot` commands | `openbot-instance run <name> status`, `login`, `mobile-connect`, `name <name>` |
| Make the disk larger | `down <name>`, `umount /srv/openbot/<name>/data`, `fallocate --length <new size> data.img`, `e2fsck -f data.img`, `resize2fs data.img`, `mount /srv/openbot/<name>/data`, `up <name>` |

There is no command to remove an instance. To remove one and delete its data: `run <name> logout`,
`down <name>`, `systemctl disable --now openbot-instance-update@<name>.path`,
`umount /srv/openbot/<name>/data /srv/openbot/<name>/update-requests`, delete its two lines in
`/etc/fstab`, then delete `/srv/openbot/<name>` and `instances/<name>.env`.

### Updates from the app

The owner or an admin updates an instance in Server settings › Updates, or in the update dialog, as on a
hosted server. The container never gets the Docker socket. OpenBot writes an empty request file to
`/srv/openbot/<name>/update-requests`. `openbot-instance-update@<name>.path` sees it and runs
`openbot-instance update-request <name>` as root. Root only tests and removes the request; it never
reads or follows it. It pulls the image of the instance and writes its version to `update-status` only
when it is newer than the container. For an install, it makes the container again from that image,
with the same data. It writes the state of the request to `update-status`, which the container mounts
read-only.

After each download and each start, `openbot-instance` removes the OpenBot images that have no tag
and that no container uses (`docker image prune` with the label `org.opencontainers.image.source` of
OpenBot). Each release adds about 1.4 GB, so without this the disk of the host fills up. Images of
other programs, tagged images (`OPENBOT_TAG`) and the images that a container uses stay. A host with
an older copy of the `docker` folder keeps all old images: copy the new folder to the host, then run
`docker image prune --filter label=org.opencontainers.image.source=https://github.com/openbot-hub/openbot`
once.

`setup` installs the units. `create`, `up` and `upgrade` make the folders, add the tmpfs of the
requests to `/etc/fstab` and enable the path unit of the instance. An instance with `OPENBOT_TAG` in
its env file keeps that tag and offers no update in the app. An instance made before this release gets them with `setup`, then
`openbot-instance upgrade <name>` once. A container started with `docker/compose.yaml` or
`docker run` has no request folders, so it offers no update in the app.

### Backups

`openbot-instance backup <name>` copies all of `/data` of an instance into one archive: the
conversations, attachments, agents, routines, memories, skills, workspaces, `Shared` with the shared
tables, both databases, the provider sign-ins and the keyring with its password. A restore of this
archive gives back the same instance, with the same agent, conversation and memory IDs. It is not a
[transfer](architecture/agents.md#instance-transfer), which adds agents with new IDs to another server.

Set the folder of the backups in `instances/<name>.env`, then run the first backup as root:

```sh
echo OPENBOT_BACKUP_DIR=/var/backups/openbot >>/opt/openbot-docker/instances/main.env
/opt/openbot-docker/instances/openbot-instance backup main --verify
```

| Setting | Use |
| --- | --- |
| `OPENBOT_BACKUP_DIR` | The folder of the backups. Each instance has the folder `<name>` in it. It must not be in the data of an instance, because a backup has the keys of the instance. Use another disk, or copy the folder to another computer. |
| `OPENBOT_BACKUP_KEEP` | The number of complete backups to keep. The default is 7. An older backup is deleted only after a new one is complete, and with `--verify` only after the new one is verified. |
| `OPENBOT_BACKUP_MAX_AGE` | Hours. When the newest complete backup is older, `backups` shows it as overdue and exits with 1. |
| `OPENBOT_BACKUP_WORK` | The folder where `verify` unpacks a backup. The default is `/var/tmp`. It needs free space for the data, and the user of the data must be able to reach it. |

A backup stops the container, waits until OpenBot closes its databases, writes the archive and starts
the container again. The instance is offline while the archive is written. The output and the status
show how long. A running turn stops, as on a restart. Each backup is a folder `<UTC time>` with:

| File | Contents |
| --- | --- |
| `data.tar.zst` | `/data` without `lost+found`. With `gzip` (`data.tar.gz`) when the host has no `zstd`. |
| `manifest.json` | The OpenBot version and image, the size, the checksum of the archive, the folders in `/data`, the stop and the time offline. |
| `required.sha256` | The checksums of `openbot.db`, the keyring, its password and `agent-data.db`. |
| `instance.env` | A copy of the env file of the instance. |
| `SHA256SUMS` | The checksums of the other files. |
| `verified.json` | The result of the last verification, when there is one. |

The backup writes to `<UTC time>.partial` and renames the folder only when all files are written. A
backup fails, and keeps the earlier backups, when a file cannot be read, the folder has less free space
than the data uses, the copy stops, or the database or the keyring is missing.

`openbot-instance verify <name> [<backup>]` checks the newest backup or the one given. It needs
`sqlite3` 3.37 or later on the host. It compares the checksums, unpacks the archive into a temporary
folder in `OPENBOT_BACKUP_WORK`, and checks that the database, the keyring and its password are there and
are the files that were copied. It runs `PRAGMA integrity_check` on both databases, reads the schema
version, counts agents, threads, messages, memories and shared tables, and finds shared tables whose
owner is not an agent of the backup. Nothing in the folder runs: no routine starts and no message goes
out. Root does not unpack the archive or open a database, because agents can change every file in
`/data`. The user of the data does that, and `sqlite3` runs in `-safe` mode. Thus that user (UID 1000
without user namespace remapping) can read the temporary folder until verification deletes it.
Verification does not check each attachment file.

`openbot-instance backups <name>` shows the backups and the last backup and verification, with the
error when one failed. `--json` gives the same for a monitor, with `lastBackup` and `lastVerify` set to
`ok`, `failed`, `running`, `stopped` or `none`. `stopped` means that the run ended without a result, for
example when it was killed or the host restarted. It exits with 1 when the last backup or verification
failed or stopped, or the newest backup is overdue. Root keeps the state in
`/srv/openbot/<name>/backup-status`.

A daily backup at 04:00, with a verification after it:

```sh
systemctl enable --now openbot-instance-backup@main.timer
systemctl edit openbot-instance-backup@main.timer   # another time: OnCalendar= under [Timer]
```

The timer runs outside the container, so it also backs up an instance that does not work. `setup`
installs the units. Backups, verifications, restores, updates, `up`, `down`, `restart` and `upgrade` of
one instance take the same lock. One waits until the other ends, so none starts or stops the container
while another runs.

To restore, the instance must exist. For a new host, `create` it with the same name first.

```sh
openbot-instance restore main 20261014T040000Z --replace
openbot-instance up main
```

`restore` checks the checksums and verifies the backup in a temporary folder before it stops the
container. It uses the same checks and temporary space as `verify`, even if the backup was verified
before. Thus `restore` also needs `sqlite3` 3.37 or later on the host. A failed verification keeps
the target in its current state and its data unchanged. The verification status records the failure
and keeps the last successful result. After verification, `restore` stops the container and unpacks
the backup next to the data. Only when the archive is unpacked does it replace `/data`. When the
instance has data, `restore` needs `--replace`, which deletes that data, so back it up first.
Because the old data stays until the end, the disk of the instance needs free space for the data of
the backup. When it has less, copy the old data to another disk, delete it from
`/srv/openbot/<name>/data`, and restore into the empty folder.
`restore` does not start the instance:

- Start it only when the instance of the backup does not run anywhere else. Two copies would use the
  same server identity and the same account session.
- `restore` refuses a backup from a newer OpenBot than the image of the instance. Pull a newer image
  first. An older OpenBot cannot open a database that a newer one migrated. Do not use a backup to go
  back to an older version.
- A newer OpenBot migrates the database on its first start. Back up the restored data again before you
  upgrade when you want to keep the version that the backup had.
- The provider sign-ins are in the backup. A provider can still ask for a new sign-in when its session
  expired. The account session is in the backup too.

## Upgrades

When OpenBot cannot start, for example after a failed start of a new image, it stops its start loop
and runs its safe mode: each member's app shows why the server does not start and which version it
runs. The safe mode opens no database. After one hour it exits, and the restart policy starts the
container again. A newer image is the fix. See [hosted servers](hosted-servers.md#start-loop).

The entrypoint also starts the [watchdog](hosted-servers.md#watchdog) of the hosted servers. When
main stops updating its heartbeat file for 10 minutes, for example because its main thread is
blocked, the watchdog stops OpenBot with `SIGKILL`. The container then exits, and the restart policy
starts it again. A blocked main thread cannot answer `docker stop`, so without the watchdog the
container stayed running and did not answer until someone restarted it.

OpenBot does not update itself in a container. A new image replaces it. An instance of
`docker/instances` can ask the host for that from the app, see
[Updates from the app](#updates-from-the-app). Do not go back to an older tag: an older OpenBot cannot
open a database that a newer one migrated, so it does not start.

### Update automation

`latest` follows the newest published release. The release workflow does not publish a floating
minor tag such as `0.39`, or a separate `stable` tag. For a controlled upgrade, keep an exact
version in your Compose file or `OPENBOT_TAG` in the instance env file.

The [GitHub latest-release API](https://docs.github.com/en/rest/releases/releases#get-the-latest-release)
is the machine-readable source for the newest full release. For example, this read-only command
prints its tag:

```sh
gh api repos/openbot-hub/openbot/releases/latest --jq '.tag_name'
```

Automation can poll that metadata and download an image. Installation needs these checks:

1. Read the release notes and check that the candidate is newer than the running version. Stop on
   an API error or an unexpected tag. Do not substitute `latest` for a failed version lookup.
2. Compare your deployment files with the files at the candidate release tag. Check
   `docker/compose.yaml` and `docker/seccomp.json`. For an instance of `docker/instances`, check
   the `docker/instances/` files too. These files can change between releases; there is no promise
   that an old copy remains sufficient. Stop for operator review when they change. Keep local
   settings.
3. Pull the exact image tag and check its release version and architecture before replacing the
   container. The release workflow publishes the GitHub release before the image tags, so a new
   release can appear while its image is not available yet. A failed pull leaves installation pending.
4. Back up the complete `/data` recovery unit, including the keyring and password file. For an
   instance of `docker/instances`, run `openbot-instance backup <name> --verify`, see
   [Backups](#backups). For a container from `docker/compose.yaml` or `docker run`, stop the
   container, confirm that it stopped, and copy the volume, see [Data](#data). Keep the previous
   complete backup.
5. Replace the container with the chosen image and the same volume and runtime options. For an
   instance of `docker/instances`, set `OPENBOT_TAG` in its env file and run
   `openbot-instance upgrade <name>`. This command takes the lock of the instance, so no backup,
   restore or update from the app runs at the same time. A manual replacement does not take the
   lock. Check `openbot status` and the container log before the upgrade is reported as complete.

An unattended image watcher does not perform these checks or make a consistent backup. Keep the
installation step under operator control unless your own job implements them. A failed upgrade
must not start an older image against the upgraded data. Recovery uses the complete backup with
a compatible release, not an image-tag rollback of the live volume.

## Memory

The container uses the memory guards of a hosted server (see [Memory](hosted-servers.md#memory)).
When free memory is low, new turns wait in the queue and start again when memory is available. A
message from a person starts first. The browser opens no new tab and unloads idle pages sooner.

The memory ceiling is the smaller of the memory of the host and the memory limit of the container
(`--memory`, or `mem_limit` in Compose). Without a limit, the ceiling is the memory of the host. A
fixed number of turns run at the same time: 2 up to 5 GiB of ceiling, 8 up to 10 GiB, and 16 above.
`/dev/shm` and the `tmpfs` folders count toward the limit too. `docker exec openbot openbot status`
shows the ceiling, the free memory, the level (`ok`, `low` or `critical`) and the turn limit.

The guard reads cgroup v2, which current Docker hosts use. On a host with cgroup v1, the container
sees only the memory of the host, so the guard uses it, and the log has one warning.

Main has an OOM score adjustment of 0 in the container, and each process that it starts gets 500.
So when the container is out of memory, the kernel is more likely to stop a provider CLI, an MCP
server or an agent tool than OpenBot. Agent processes also run at nice 10, and at the `critical` level
main stops leftover agent processes, such as the workers of a build whose parent was stopped. See
[agent processes](hosted-servers.md#memory). The container does not split its cgroup: agent processes
share the CPU, disk and memory of the container with main.

## Environment

Pass these with `-e` or the `environment` of the Compose file, never in an image. Agents inherit the
environment of OpenBot, so they can read these values.

| Variable | Use |
| --- | --- |
| `XAI_API_KEY`, `CURSOR_API_KEY`, `CLINE_API_KEY` | A provider API key. |
| `OPENBOT_CODEX_PATH`, `OPENBOT_CLAUDE_PATH`, `OPENBOT_GROK_PATH`, `OPENBOT_OPENCODE_PATH`, `OPENBOT_CURSOR_PATH`, `OPENBOT_CLINE_PATH`, `OPENBOT_KIMI_PATH`, `OPENBOT_DEVIN_PATH`, `OPENBOT_COPILOT_PATH`, `OPENBOT_MISTRAL_PATH`, `OPENBOT_ANTIGRAVITY_PATH`, `OPENBOT_PI_PATH`, `OPENBOT_MUSE_PATH`, `OPENBOT_HERMES_PATH` | Another provider executable. Mount it read-only in the container. With `OPENBOT_HERMES_PATH`, OpenBot does not offer the Hermes download. |
| `OPENBOT_AUTH_API_URL` | Another account server, for example a [self-hosted account service](self-hosting.md). |
| `OPENBOT_REMOTE_SIGNAL_URL` | The Signal of a [self-hosted account service](self-hosting.md#4-start-the-app), as a `wss:` URL. Set it together with `OPENBOT_AUTH_API_URL`. Without that variable, OpenBot does not start. |
| `OPENBOT_DISPLAY_SIZE` | The size of the virtual display that computer use reads, as `WIDTHxHEIGHT` from 640x480 to 2576x2576. The default is 1280x800. A value that is not valid writes a warning in `docker logs`, and the container starts with 1280x800. See [Display size](self-hosted-server.md#display-size) for when to use 1920x1080. `docker/instances/compose.yaml` does not pass it, so an instance uses 1280x800. |
| `OPENBOT_SETUP_PAGE_PORT` | A port from 1024 to 65535 for the [setup page](umbrel.md#the-setup-page), which signs the server in from a browser. The Umbrel app sets it. Publish the port only behind a proxy that asks for a password: any client that reaches it can sign in a server that is signed out. |

## Security

- **The Electron sandbox stays on.** `seccomp.json` is the default profile of Docker
  ([moby/profiles](https://github.com/moby/profiles/blob/6fe7deb1b9fb7c0397a4593480d7d22b9ee8caef/seccomp/default.json))
  with one more rule: `clone` and `unshare` without limits on their flags. This lets the container
  make user namespaces, which gives processes in the container more of the kernel to call. The kernel
  still refuses other namespaces to a process that is not in its own user namespace. Do not use
  `seccomp=unconfined`, `--privileged` or `--no-sandbox` instead.
- **Not root.** The image runs as UID 1000. Root owns the release, so agents cannot change it. The
  release has no SUID file. `no-new-privileges` keeps it that way.
- **Agents have full access in the container.** They run commands, change all of `/data` and use the
  network. The container is the boundary. All agents run as UID 1000, so an agent can read the files
  and processes of the other agents, also the API key files of a Vault key that is for other agents.
  Put agents that must not share keys in different containers. Do not mount the Docker socket, your home folder or another
  host folder that agents must not change.
- **Check the image.** Each release image has a build provenance attestation from the release
  workflow. This command accepts only an attestation that this workflow made for the tag of that
  release:

  ```sh
  gh attestation verify oci://ghcr.io/openbot-hub/openbot:<version> \
    --repo openbot-hub/openbot \
    --signer-workflow openbot-hub/openbot/.github/workflows/release.yml \
    --source-ref refs/tags/v<version>
  ```

### User namespace check

At its start, the container checks that it can make a user namespace for the Electron sandbox. When
it cannot, the container stops, and `docker logs` shows the error of `unshare` and the causes that
can give that error:

| Error | Possible cause |
| --- | --- |
| `Operation not permitted` | The container does not have `seccomp.json`, or the host sets `kernel.unprivileged_userns_clone` to 0. |
| `Permission denied` | An AppArmor policy of the host or of Docker refuses the user namespace. |
| `write failed /proc/self/uid_map` | The host restricts unprivileged user namespaces, for example with `kernel.apparmor_restrict_unprivileged_userns`. |
| `No space left on device` | The host sets `user.max_user_namespaces` to 0. |

To find the cause, run these commands on the host. They change nothing. The third command starts a
temporary container that stops at once. The last command shows the AppArmor profile that refused the
user namespace.

```sh
sudo docker version --format '{{.Server.Version}}'
sysctl user.max_user_namespaces kernel.unprivileged_userns_clone kernel.apparmor_restrict_unprivileged_userns
sudo docker run --rm --security-opt seccomp=seccomp.json --entrypoint unshare ghcr.io/openbot-hub/openbot:<version> --user --map-root-user true
sudo journalctl -k | grep 'apparmor="DENIED"' | grep -i userns
```

Do not use `seccomp=unconfined`, `--privileged` or `--no-sandbox` to pass the check.

Not confirmed: on umbrelOS 2.0.1 (Debian 13, Docker 28.5.0), users report `Permission denied`, and
one report has the kernel line `apparmor="DENIED" operation="userns_create" profile="docker-default"`
(#14843, #21460, #28732). A possible reason: before Docker 29.5, the `docker-default` profile has no
`abi` line, so the AppArmor parser of Debian 13 can compile it with user namespace mediation. Docker
29.5 and newer adds `abi <abi/3.0>` to that profile when the host has that ABI file. A host with a
newer Docker was not tested.

## How it works

The release workflow (`.github/workflows/release.yml`) builds the image on a runner of each
architecture from the AppImage of that release, after it checks the AppImage against the release
checksums. `docker/Dockerfile` unpacks the AppImage to `/opt/OpenBot/app` and installs the packages
of a self-hosted server from that release. The workflow starts and stops each image once, and pushes
the images to GHCR only after the GitHub Release is published.

The package step installs the current Ubuntu security updates, because the Ubuntu base image can be
older than a fix: in November 2026 the newest `ubuntu:24.04` image still had libc6 2.39-0ubuntu8.9,
and the glibc fixes of USN-9065-1 were only in the Ubuntu archive. Dependabot opens a pull request
each week when a new `ubuntu:24.04` digest is available. It does not change the tag: the package
lists are for Ubuntu 24.04.

`tini` is process 1. It starts `resources/hosting/openbot-container` from the release, which checks
that it can make a user namespace, starts D-Bus, two virtual displays and the keyring, and then
becomes OpenBot with `OPENBOT_SERVER=1`. OpenBot shows its windows on `:0`, at 1280x800. The agents
work on `:1`, at the size of `OPENBOT_DISPLAY_SIZE`, which the script names in
`OPENBOT_AGENT_DISPLAY`. Computer Use and remote desktop use `:1`, so they do not show the OpenBot
window. `:1` has a window manager (Openbox, from `openbot-desktop`), which tini adopts as it adopts
Xvfb. On a stop, tini gives the signal to OpenBot and waits for it.
`/opt/OpenBot/hosted/mode` is `container`, so the `openbot` command talks to the control socket and
does not use systemd.

## Limits

- Remote desktop and Computer Use need a display. The container has a virtual display for the
  agents, but remote desktop and Computer Use were not tested in it. The arm64 release has no remote desktop runtime.
- Voice prompts are not available: the container has no microphone, and the web app has no voice prompts.
- Gemini signs in on a Google page in the browser of the container. An owner or admin opens it
  with Connect in the app, and signs in through the live view of that page. This needs a release
  with `provider-host-sign-in-v1` on both sides. It was not tested in a container.
- Bitwarden and Vaultwarden connect with an API key and the master password (`bitwarden-connector-v1`).
  The container must reach the vault server over HTTPS. On a host with several instances, the
  firewall blocks private addresses, so a Vaultwarden server on the local network cannot be used.

## Not confirmed

- Tested on Docker Desktop 4.45 (Docker Engine 28.3, `linux/arm64`) with the 0.29.0 AppImage and the
  scripts of this image: the start with the sandbox on, `openbot status`, a restart, a new container
  on the same volume after a kill, a stop that exits with 0, and the messages for a missing seccomp
  profile and for a volume that the user cannot write. The release workflow also starts each image.
- Not tested: a sign-in with `openbot login` in a container, remote use of a container from the app,
  Podman, Kubernetes, rootless Docker, and hosts that restrict user namespaces with AppArmor, such as
  Ubuntu 23.10 or newer. On such a host, the container can need an AppArmor profile that permits
  `userns`. See [User namespace check](#user-namespace-check).
- Host networking: users report that it makes the connection fast on a local network and on a
  Tailscale tailnet. This was not tested here. On a public Ubuntu 24.04 VPS with Docker 29, the
  bridge network connected in 2.0 to 2.6 s and host networking in 2.0 to 2.4 s.
- The two displays of the entrypoint were tested with a stand-in for OpenBot: `:0` is 1280x800 and
  `:1` has the display size. Computer Use and remote desktop on `:1` were not tested.
- The Openbox desktop on `:1` was tested in Ubuntu 24.04 and 26.04 containers (arm64) with the
  steps of `openbot-container` and a stand-in for OpenBot: the background, the menu, the terminal
  and the file manager, focus, Alt+Tab, Alt+F4, title bar drag, maximize, the close button, and a
  restart after a kill. The image itself was not built with it.
- Not tested: a Codex agent with Workspace only access in a container. Codex runs its commands in
  bubblewrap, which mounts its root in a user namespace. The seccomp profile allows `mount` only with
  `CAP_SYS_ADMIN` and always refuses `pivot_root`, and the `docker-default` AppArmor profile refuses
  `mount`, so these commands can fail. A user report confirms the failure
  (`bwrap: Failed to make / slave: Operation not permitted`, #9694). The chat then shows a warning
  that tells the user to choose Ask first or Full access. Agents with these two options do not use
  bubblewrap.
