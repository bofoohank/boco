# BO&CO Mobile

Ứng dụng React Native dùng Expo SDK 58, Expo Router, TypeScript 7, Biome và Bun. Ứng dụng dùng Expo Continuous Native Generation nên thư mục native `ios/` và `android/` không được commit.

## Yêu cầu

- Node.js 24 trở lên (kho ghim phiên bản 24 trong `.nvmrc`)
- Bun 1.4.2 (phiên bản trong `packageManager` ở root)
- Expo Go để thử trên thiết bị, gồm kết nối WebRTC đến máy chủ

## Thử Mobile Connect trên iPhone bằng Expo Go

Quy trình này chạy BO&CO Desktop từ mã nguồn trên Mac và BO&CO Mobile trong Expo Go trên iPhone. Không cần build bằng Xcode, cài file IPA hay đăng nhập email BO&CO. Mac và iPhone phải ở cùng Wi-Fi hoặc mạng riêng có thể truy cập trực tiếp giữa hai thiết bị. Giữ Mac, BO&CO Desktop và hai cửa sổ Terminal chạy trong lúc thử. Expo Go cần tài khoản Expo để mở dự án phát triển trên iPhone; tài khoản này chỉ dùng cho công cụ thử ứng dụng, không phải tài khoản BO&CO. Xem [yêu cầu đăng nhập của Expo Go](https://docs.expo.dev/troubleshooting/expo-go-sign-in-required/).

### 1. Chuẩn bị trên Mac và iPhone

1. Cài đúng Node.js 24 và Bun 1.4.2 theo [hướng dẫn ở root](../../README.md#commands). Từ root của kho, chạy `bun install --frozen-lockfile` nếu chưa cài các phần phụ thuộc.
2. Cài **Expo Go** từ App Store trên iPhone. Kết nối iPhone với cùng Wi-Fi của Mac. Khi iOS hỏi, cho phép Expo Go dùng **Local Network** và camera.
3. Trong Terminal ở root kho, kiểm tra tài khoản Expo CLI bằng `bunx expo whoami`. Nếu chưa đăng nhập, chạy `bunx expo login --browser` và hoàn tất trong trình duyệt. Đăng nhập **cùng tài khoản Expo** trong Expo Go trên iPhone. Không nhập email Expo vào BO&CO Mobile.

### 2. Chạy Desktop và Metro

Mở hai cửa sổ Terminal tại root kho. Chạy một lệnh trong mỗi cửa sổ:

```bash
# Terminal 1: BO&CO Desktop từ checkout hiện tại
bun run dev
```

```bash
# Terminal 2: Metro cho Expo Go
bun run mobile:go
```

Lần chạy Desktop đầu có thể cần thời gian chuẩn bị hồ sơ phát triển và dữ liệu mẫu. Chờ cửa sổ BO&CO hiện ra. `bun run dev:status` cho biết Desktop của checkout này đang chạy. Chờ Metro in QR và địa chỉ `exp://<IP-của-Mac>:<cổng>`. Nếu Metro đã chạy, dùng phiên đang chạy thay vì mở thêm một phiên cùng cổng.

### 3. Mở BO&CO Mobile rồi ghép đôi

Ở đây có **hai mã QR khác nhau**:

1. **QR trong Terminal Metro:** mở dự án BO&CO trong Expo Go. Dùng camera iPhone quét QR này, rồi mở liên kết bằng Expo Go. Nếu Expo Go báo cần đăng nhập, kiểm tra Expo CLI và Expo Go dùng cùng tài khoản, sau đó nhấn **Try again**. Chờ BO&CO Mobile hiện màn hình **Quét mã QR**.
2. **QR trong BO&CO Desktop:** cấp phiên kết nối local cho điện thoại. Trên Desktop mở **Cài đặt → Kết nối di động → Thêm điện thoại → Có, kết nối**. Mã này dùng một lần và hết hạn sau 5 phút; khi hết hạn, nhấn **Mã mới**. Trong **BO&CO Mobile**, nhấn **Quét mã QR** và quét QR trên Desktop. Cho phép camera nếu iOS hỏi.

Chờ iPhone hiện danh sách chat và Desktop liệt kê **BO&CO Mobile** trong **Kết nối di động**. QR trong Terminal không ghép đôi với Desktop; QR trong Desktop không mở dự án Expo Go. Chức năng **Thêm máy chủ → Quét** trên iPhone quét mã lời mời máy chủ, không quét QR Mobile Connect.

### 4. Kiểm tra chat hai chiều

1. Trên iPhone, mở chat với một tác nhân có mô hình đang dùng được và gửi một câu dễ nhận biết, ví dụ `Kiểm tra Mobile Connect 1234`.
2. Xác nhận đúng câu đó hiện trong chat của cùng tác nhân trên Desktop. Nếu tin gửi được nhưng tác nhân báo lỗi mô hình, chọn một mô hình khả dụng trên Desktop rồi gửi một câu mới. Lỗi mô hình không chứng minh kết nối Mobile Connect bị hỏng.
3. Xác nhận câu trả lời mới của tác nhân hiện trên cả iPhone và Desktop. Trên màn hình chính iPhone, kiểm tra mục **cần bạn** tải được; nếu mục này báo lỗi, nhấn **Thử lại** sau khi kết nối đã ổn định.

### Ghép đôi lại và xử lý lỗi

- **Expo Go báo cần đăng nhập:** chạy `bunx expo whoami` trên Mac; đăng nhập CLI và Expo Go bằng cùng tài khoản Expo. Trên iPhone nhấn **Try again**. Đây là bước của Expo Go, không phải đăng nhập BO&CO.
- **Không mở được dự án từ QR Metro:** kiểm tra Mac và iPhone cùng Wi-Fi, Metro còn chạy và iPhone truy cập được địa chỉ IP Mac mà Metro in ra. [Expo khuyên dùng cùng Wi-Fi](https://docs.expo.dev/get-started/start-developing/). Tunnel chỉ giúp tải mã JavaScript của Expo; nó không thay kết nối mạng riêng giữa iPhone và BO&CO Desktop.
- **Không quét được QR Desktop:** xác nhận đang ở màn hình **Quét mã QR** của BO&CO Mobile, không phải màn hình quét lời mời máy chủ. Kiểm tra quyền camera, mạng riêng, Desktop còn chạy và thời hạn QR. Nhấn **Mã mới** nếu mã hết hạn.
- **iPhone báo Đang kết nối lại sau khi Desktop khởi động lại hoặc đổi mạng:** giữ hai thiết bị cùng mạng, mở lại Desktop, vào **Kết nối di động** và tạo QR mới để bật cổng kết nối local. Nếu phiên cũ vẫn không trở lại, đăng xuất phiên BO&CO Mobile rồi quét QR mới. Đường đăng xuất trên iPhone: đóng **Cài đặt máy chủ** nếu đang mở → chạm biểu tượng máy chủ ở góc trên trái → chạm dòng hồ sơ ở cuối ngăn bên → chạm dòng hồ sơ đầu tiên trong **Cài đặt** → dấu ba chấm góc trên phải → **Đăng xuất**. Sau đó chọn **Quét mã QR** ở màn hình đầu. Đăng xuất BO&CO Mobile không đăng xuất Expo Go.
- **Mục cần bạn không tải:** xác nhận điện thoại đang kết nối với Desktop của checkout mới nhất, nhấn **Thử lại**. Nếu vừa cập nhật mã nguồn Desktop, khởi động lại `bun run dev` và ghép đôi lại bằng QR mới trước khi thử.

Expo Go dùng module native có sẵn trong ứng dụng Expo Go. Một tính năng cần module native riêng của BO&CO có thể cần bản build iPhone để thử; kết quả Mobile Connect và chat trong Expo Go không xác nhận các tính năng native đó.

## Phát triển

Kho dùng hoisted linker của Bun để các module Expo native dùng một bản cài. React Native Skia 2.14 không cần bước cài riêng. CocoaPods sao chép thư viện tạo sẵn từ package `react-native-skia-apple-*`; Gradle đọc từ `react-native-skia-android`.

EAS profile ghim Bun 1.4.2 cho khớp `packageManager` ở root. Hãy dùng cùng phiên bản Bun cục bộ: đường dẫn phần phụ thuộc và metadata bản vá package ảnh hưởng runtime fingerprint. Sau khi đổi isolated linker sang hoisted linker, chuyển thư mục `apps/mobile/node_modules` cũ ra khỏi ứng dụng và chạy `bun install --frozen-lockfile` từ root. Cài đặt bình thường có thể giữ workspace symlink cũ làm fingerprint cục bộ khác bản EAS sạch.

Expo 58.1.2 được vá trong `patches/expo@58.1.2.patch` để DOM component bỏ qua props message gửi trước khi Android mount web view hoặc sau khi gỡ nó. Android từ chối các lệnh gọi đó và hiện console error. DOM component yêu cầu lại props khi sẵn sàng.

expo-splash-screen 58.0.15 được vá trong `patches/expo-splash-screen@58.0.15.patch` để Android 12 và 13 không gắn listener cho splash exit animation. Khi có listener, hệ thống ẩn cửa sổ khởi động ở lần vẽ đầu và ứng dụng sập nếu cửa sổ đã mất. Gradle liên kết AAR tạo sẵn của module Expo và bỏ qua bản vá Kotlin source, nên `expo.autolinking.android.buildFromSource` trong `package.json` build `expo-splash-screen` từ source. Bản vá native code của module Expo khác cũng cần mục tương tự. iOS mặc định liên kết module Expo biên dịch sẵn nên vá Expo Swift code cần `expo.autolinking.ios.buildFromSource`.

@react-native-masked-view/masked-view 0.3.2 được vá trong `patches/@react-native-masked-view%2Fmasked-view@0.3.2.patch` chỉ để đổi kiểu TypeScript. Các kiểu này kế thừa `NativeMethods` đã bị React Native 0.87 xóa, nên `MaskedView` không hợp lệ như JSX component. Gỡ bản vá khi bản phát hành mới sửa kiểu.

react-native-screens 4.31.0 được vá trong `patches/react-native-screens@4.31.0.patch` để vuốt toàn màn hình quay lại chat chờ pan gesture handler ở màn hình trên thất bại. Có thể bắt đầu vuốt quay lại ở mọi chỗ trong chat, trong khi vuốt phải trên bong bóng tin nhắn vẫn trả lời. Không có bản vá, không có quy tắc quyết định recognizer nào nhận thao tác. Gỡ bản vá khi bản phát hành mới đặt yêu cầu thất bại này. Nếu người dùng nhấn hàng hoặc avatar ghim trong chuyển cảnh quay lại native, ứng dụng giữ lần nhấn đến khi danh sách có focus và `transitionEnd` phát ra, rồi gọi Link handler ban đầu một lần mà không dùng thời gian chờ cố định. Focus được đọc từ `isFocused()` đang sống của route; navigator lồng nhau không luôn phát sự kiện `focus` ban đầu nên lần nhấn đầu không được phụ thuộc sự kiện đó.

Keyboard Controller 1.22.7 là bản Expo SDK 58 ghim cho Expo Go. Custom development client và ứng dụng độc lập phải build lại sau khi thêm phần phụ thuộc native này; JavaScript reload không thể đưa nó vào binary cũ. Mọi channel dùng fingerprint runtime policy, nên các cập nhật này không thể đưa đến binary app-version `1.0.0` cũ chưa có Keyboard Controller. Build và phân phối binary có fingerprint mới trước khi xuất bản OTA tương thích. Xem [over-the-air updates](#over-the-air-updates).

Chạy lệnh từ root của kho:

```bash
bun run mobile
bun run mobile:ios
bun run mobile:android
```

Chọn lệnh iOS:

| Root của kho | `apps/mobile` | Tích hợp |
| --- | --- | --- |
| `bun mobile:ios` | `bun ios` | Không cần cài RocketSim |
| `bun mobile:ios:rocketsim` | `bun ios:rocketsim` | Khởi động RocketSim và bật Connect |

Cả hai lệnh áp dụng iOS config plugin mà không xóa thư mục native, rồi build và mở ứng dụng bằng Expo. Đối số Expo như `--device` và `--port` được chuyển tiếp. Lệnh RocketSim cần ứng dụng ở `/Applications` hoặc `~/Applications`, hoặc `ROCKETSIM_APP_PATH` trỏ đến thư mục `.app`. Nếu thiếu, lệnh dừng và hiện chỉ dẫn thiết lập. Lệnh chuẩn không tìm RocketSim kể cả khi đặt `ROCKETSIM_APP_PATH` hoặc biến cũ `OPENBOT_ROCKETSIM`.

iOS scheme nhúng ứng dụng Apple Watch, nên `xcodebuild` cũng cần watchOS simulator runtime cùng Xcode SDK. Thiếu runtime, build dừng sau pods với mã thoát 70 và "watchOS <version> must be installed". Trước khi build, kiểm tra `xcrun simctl runtime list` và cài runtime thiếu trong **Xcode > Settings > Components**.

BO&CO chưa có `ios.appleTeamId` hoặc dự án EAS riêng. Trước khi build iPhone hoặc phát hành EAS, hãy cấu hình Apple Developer team và dự án Expo/EAS của BO&CO. Thay đổi `app.json` sẽ tạo runtime version mới. Hiện kho chỉ chuẩn bị mã nguồn; chưa có bản phát hành mobile của BO&CO.

Lệnh iOS giữ Xcode build ở `ios/DerivedData`, không phải `~/Library/Developer/Xcode/DerivedData`; xóa worktree sẽ xóa build. Không xóa `ios/build`: CocoaPods ghi codegen ở đó. Khi thiếu đầu ra, `bun mobile:ios` cài lại pods. Metro giữ file map cache tại `.expo/metro-file-map` của worktree.

`bun mobile:android` cũng áp dụng config plugin mà không xóa `android/`, rồi chạy `expo run:android`. Ba cài đặt cục bộ giúp build ở worktree mới nhanh hơn:

- Release variant chỉ build native code cho ABI của thiết bị đã kết nối và emulator đang chạy, không build cả bốn. Dùng `--all-arch` để build mọi ABI.
- `android/gradle.properties` cục bộ nhận `org.gradle.caching=true`. Worktree dùng chung Gradle task output trong `~/.gradle/caches/build-cache-1`. App config, fingerprint và EAS build không đổi.
- `CCACHE_BASEDIR` và `CCACHE_NOHASHDIR` cho ccache chia sẻ kết quả C++ giữa worktree. Cài bằng `brew install ccache`. React Native dùng nó cho app CMake project khi có trên `PATH`; `CMAKE_C_COMPILER_LAUNCHER` và `CMAKE_CXX_COMPILER_LAUNCHER` đưa nó vào CMake project của thư viện như Reanimated, Worklets, Expo modules và Skia.

Build đầu tiên trong worktree mới cũng dùng lại kết quả của worktree khác qua hai cache chung trong `openbot-mobile-cache.noindex` của git directory chung (`git rev-parse --git-common-dir`), trên đĩa của checkout chính. `OPENBOT_MOBILE_BUILD_CACHE=<directory>` chuyển chúng sang thư mục khác; đường dẫn tương đối tính từ root checkout. `OPENBOT_MOBILE_BUILD_CACHE=off` tắt chúng. Bạn có thể xóa thư mục bất cứ lúc nào.

- `metro/`: bản biến đổi Metro của mọi lệnh mobile (`metro-cache.js`). Mỗi tập phần phụ thuộc mobile trong `bun.lock` và bản vá có namespace riêng vì Metro cache key không gồm phiên bản Babel plugin. Package chỉ workspace khác hoặc dev dependency của app dùng không nằm trong namespace. Khi `bun.lock` hoặc bản vá mới hơn lần `bun install` gần nhất (`node_modules/.openbot-install-stamp`), Metro cảnh báo và không dùng cache chung. Namespace không worktree nào dùng trong 14 ngày sẽ bị xóa. Bản biến đổi chứa đường dẫn checkout, như component `use dom`, ở lại trong `.expo/metro-cache` của worktree. Các mục dùng file store của `@expo/metro-config`, ghi mỗi mục vào tệp tạm rồi đổi tên để nhiều Metro process dùng chung namespace. Store không phải export công khai của Expo; khi Expo chuyển nó, Metro cảnh báo và không dùng cache chung. Uniwind thay Metro cache store bằng store trong thư mục tạm hệ thống nên `metro.config.js` đặt lại; EAS build vẫn dùng store của Uniwind. Build script React Native và early bundle của `expo run` xóa Metro cache trước mỗi release bundle; `bun mobile:ios` và `bun mobile:android` giữ nó. `bun mobile -- --clear` xóa namespace cho mọi worktree.
- `xcode/`: Xcode compilation cache của `bun mobile:ios` (Swift, Objective-C, C++). Prefix mapping thay đường dẫn checkout và đường dẫn thực bằng `/^openbot` trong cache key, debug info và `__FILE__`. Chỉ lệnh `xcodebuild` có `-destination` nhận cài đặt này. Xcode xóa mục cũ khi vượt 20 GB.

Local launcher bật RocketSim Connect trong native project cục bộ. Config plugin nạp nó trước khi React Native chạy, chỉ trong Debug build trên iOS Simulator. Nó không sao chép framework vào ứng dụng. Release build và thiết bị thật không nạp được. Prebuild bình thường không qua launcher xóa hook, cũng như `bun ios`. Chuyển về lệnh chuẩn xóa hook Connect trước khi build. Nó không đóng ứng dụng RocketSim trên Mac. Ứng dụng Debug simulator đã cài từ `ios:rocketsim` cũng có thể kết nối lại khi mở qua biểu tượng trong lúc RocketSim chạy.

Trong RocketSim, chọn nguồn camera và cho quyền camera khi macOS hỏi. Cho quyền mạng cục bộ nếu được hỏi. Camera và Network Monitor cần Connect; điều khiển tốc độ mạng còn cần RocketSim Pro và chấp thuận Network Extension trong cửa sổ Networking của RocketSim. Các quyền hệ điều hành này cần người dùng thao tác. Network Monitor không chứng minh lưu lượng WebRTC DataChannel có thể quan sát được. Xem [RocketSim Connect setup](https://www.rocketsim.app/docs/getting-started/setting-up-rocketsim-connect/).

Đã kiểm tra với RocketSim 16.4.6 (332), Expo SDK 57 và iOS 26.5 iPhone 17 Pro simulator: ứng dụng build, khởi động Metro và nạp Connect framework. Camera sau đó gặp exception chưa xử lý trong `AVCaptureSession rs_stopRunning` của RocketSim: `stopRunning may not be called between calls to beginConfiguration and commitConfiguration`. Vì vậy chưa xác minh hoạt động camera với tổ hợp này. Dùng `bun ios` nếu xảy ra. CLI cũng từ chối điều khiển tốc độ mạng với `pro_required` khi không có RocketSim Pro.

Với thiết bị Expo Go ngoài mạng cục bộ đáng tin cậy của máy, khởi động Metro bằng tunnel bảo mật:

```bash
bun run mobile -- --tunnel
```

Kết nối native và Expo DOM component ẩn dùng cùng Team client. Nếu WebRTC channel vẫn đóng sau hai giây kể từ khi Signal sẵn sàng, client có thể thử [WebSocket relay mã hóa](../../remote/README.md#team-relay). Host và Signal phải hỗ trợ. Client bắt đầu xác thực trên đường sẵn có đầu tiên. Lần thử mới có thể lại dùng WebRTC. Expo Go trên Android không gồm `@expo/dom-webview`, nên component dùng `react-native-webview`. Native build liên kết package đó cho trang HTML (`html-page-view.native.tsx`); iOS cũng dùng nó cho PDF preview (`pdf-preview.ios.tsx`). Android build trước khi package được liên kết sẽ hiện trang HTML không có script.

Phục hồi kết nối từ xa bắt đầu lần thử đầu ngay. [Team client](../../docs/architecture/team-api.md) đặt thời gian giữa các lần thử. Danh sách agent hiện `Reconnecting` cạnh nút danh sách máy chủ trong header, với bộ đếm lần thử và đếm ngược nhỏ hơn bên dưới. Trạng thái biến mất khi kết nối. Chat hiện `Reconnecting · x/5 · m:ss` gọn ở giữa trên ô soạn, cùng chữ số động và không có banner. Ô soạn và trạng thái nổi trên danh sách tin nhắn bằng lớp trong suốt; khoảng trống dưới giữ tin nhắn cuối không bị che. Chúng theo việc đóng bàn phím tương tác qua `KeyboardStickyView`; `KeyboardChatScrollView` dùng cùng native keyboard frame cho inset và cuộn tin nhắn. Chat không có `KeyboardAvoidingView` hoặc timer sự kiện bàn phím khác. Đếm ngược chỉ cập nhật UI cục bộ, không gửi yêu cầu. Đưa ứng dụng xuống nền tạm dừng thử lại. Khi trở lại, ứng dụng dùng peer hiện có và tải lại workspace âm thầm. Kết nối khỏe vẫn trực tuyến và dùng được trong lúc kiểm tra; trở lại không hiện `Reconnecting` hoặc khóa gửi. Các lệnh đọc dùng WebRTC connection hiện có, không tạo account session hoặc ticket. Lệnh đọc tương thích bắt buộc có hạn ba giây; peer im lặng bị đóng và bản thay thế đầu bắt đầu ngay. RTC disconnect giữ thời gian ân hạn năm giây. Lần kết nối lỗi trước giữ hạn thử lại qua lần chuyển ứng dụng. Kết nối thành công đặt lại bộ đếm. Peer WebRTC chết bị bỏ và xác thực lại. Phục hồi tải lại cuộc trò chuyện đã cache, danh sách agent và số chưa đọc, kể cả sau khi event buffer reset. Signal gián đoạn riêng có thể phục hồi sớm hơn khi WebRTC đã xác thực vẫn khỏe, không cần ticket mới.

Liên kết trong chat dùng biểu tượng link cục bộ, nhỏ hơn trong văn bản quá trình suy nghĩ. Render link hoặc ảnh Markdown không liên hệ nơi đến; chúng chỉ mở khi nhấn.

Overlay tải Bloub trước tiên render một tư thế đứng yên. Sau commit, animation provider chuẩn bị chuỗi 30 fps dùng chung theo đợt rảnh tối đa bốn frame. Loader bị ẩn và chế độ giảm chuyển động không bắt đầu việc đó. Hình dạng khi thoát được chuẩn bị cùng cách trong lúc giữ tư thế hiện tại, rồi ổn định về tư thế đứng yên trước khi thu nhỏ; công việc chưa xong bị hủy khi không cần nữa.

Avatar đang làm việc cũng chuẩn bị chuỗi theo đợt rảnh tối đa bốn frame, chia sẻ việc đang chờ và hình dạng đã cache giữa các vị trí hiển thị. Chúng giữ tư thế đứng yên đến khi sẵn sàng; rời màn hình hoặc kết thúc hoạt động hủy đăng ký, hủy chuẩn bị nếu không còn nơi dùng. Trở về trạng thái đứng yên dùng cùng scheduler giới hạn và giữ tư thế đang hiện đến khi sẵn sàng; hoạt động lại hoặc unmount hủy lượt trở về đang chờ.

Streaming Markdown chỉ hiện dần từng từ với tin nhắn không quá 2.000 ký tự. Phản hồi dài hơn hiện văn bản đến trực tiếp để tránh phân tích toàn bộ Markdown mỗi lần hiện thêm từ.

Biểu mẫu câu hỏi có cấu trúc hiện trong chat mobile, kể cả khi mở lại lịch sử đã tải. Chúng hỗ trợ chọn mục, nhiều câu hỏi, bỏ qua và hủy. Câu trả lời tùy chỉnh nhập trong ô soạn chính và gửi đến câu hỏi hiện tại, không đăng như tin nhắn chat. Phản hồi dùng endpoint `/v1/prompts/respond` hiện có qua kết nối desktop đã xác thực; cập nhật cuộc trò chuyện đồng bộ trạng thái hoàn tất giữa thiết bị. Biểu mẫu offline bị khóa, lần gửi lỗi có thể thử lại, biểu mẫu hoàn tất hoặc hết hạn không gửi lại được. Câu trả lời riêng tư dùng ô nhập bảo mật và không có trong tóm tắt hoàn tất cục bộ; bản nháp chưa gửi chỉ ở bộ nhớ component.

Khi chưa tải agent và máy chủ đã chọn đang kết nối hoặc offline, danh sách hiện `Waiting for connection`. Lời nhắc máy chủ trống chỉ hiện khi máy chủ trực tuyến; agent đã tải vẫn hiện trong lúc kết nối lại.

Điện thoại giữ bản mã hóa của agent, agent ẩn, mục, trang chat mới nhất, kênh với 50 tin nhắn gần nhất của từng kênh đã mở, capability và giá trị drawer cuối (`drawer-snapshot.ts`) của từng máy chủ (`workspace-cache.ts`). Nó ghi khi tải máy chủ xong và khi ứng dụng xuống nền. Mỗi máy chủ có hai tệp: tệp nhỏ chứa agent, mục, danh sách kênh, capability và drawer; tệp kia chứa trang chat và kênh. Hai tệp của cùng lần ghi có cùng ID. Lúc mở, ứng dụng đọc tệp nhỏ của mỗi máy chủ trước để hiện danh sách agent, rồi đọc tệp trang. Nó không ghi máy chủ trong lúc tệp trang còn đang đọc. Bản cũ dạng một tệp được đọc một lần và thay ở lần ghi tiếp; bundle ứng dụng cũ sau đó không tìm thấy bản sao và tải từ host. Điện thoại cũng giữ danh sách máy chủ cuối của dịch vụ tài khoản. Sau khi mở, các máy chủ trong danh sách kết nối ngay trước phản hồi dịch vụ tài khoản; máy chủ có khóa khác khóa điện thoại tin cậy chờ dịch vụ. Danh sách mới thay bản sao: nó gỡ máy chủ đã rời tài khoản. Máy chủ hiện bản sao ngay và lần kết nối đầu yên lặng năm giây, như khi quay lại ứng dụng. Lệnh đọc workspace đầu đi cùng lệnh đọc tương thích nếu bản sao có capability. UI không đánh dấu bản sao; máy chủ chậm hiện trạng thái kết nối lại và avatar mờ như thường. Lệnh đọc của máy chủ thay bản sao. Đăng xuất, phiên hết hạn và gỡ máy chủ xóa nó.

Lần kết nối đầu của từng máy chủ hỏi dịch vụ tài khoản về logical session trong lúc trang peer ẩn tải (`remote-team-transport.tsx`). Dịch vụ tài khoản trả lại phiên đang hoạt động, nên peer chỉ hỏi ticket. Khi quay lại ứng dụng, máy chủ khác chờ máy chủ đã chọn tối đa ba giây. Lần thử lỗi của máy chủ đã chọn hoặc host bị Signal báo offline kết thúc chờ.

Khi máy chủ ngắt kết nối, avatar agent và bong bóng chat có màu mờ cục bộ với chuyển cảnh 280 ms. Điều khiển giọng nói và prompt gợi ý bị khóa đến khi máy chủ trực tuyến. Ô chat và tệp đính kèm vẫn dùng được: tin nhắn gửi vào outbox điện thoại và hiện nhạt hơn. Một dòng dưới tin cuối đang chờ ghi `Sends when the server is online`; giữ chạm tin đang chờ mở menu ngữ cảnh native có Edit và Don't send. Khi lịch sử chờ máy chủ, `Waiting for connection` hiện dưới trạng thái kết nối lại phía trên ô soạn; trong chat trạng thái chỉ hiện lần thử và đếm ngược. Outbox được lưu theo tài khoản trong documents của ứng dụng nên tồn tại qua khởi động lại. Mỗi chat gửi tin theo thứ tự, từng tin một, khi máy chủ trực tuyến. Tin nhắn agent có `clientMessageId` khi host quảng bá `message-client-id-v1`; tin kênh dùng cùng ID như `operationId`, nên gửi lại sau khi mất phản hồi chỉ lưu một lần. Tin nhắn bị host từ chối hiện `Not sent` và menu thêm Retry; nó giữ các tin sau của chat, hiện `Waits for the message that was not sent`. Tin bị từ chối ghi loại lỗi, số tệp và kích thước vào support log, không ghi error text vì có thể nêu tên tệp. Tin host có thể đã lưu không được gửi lại khi host không thể bỏ tin trùng hoặc sau 12 giờ từ lần thử đầu; nó hiện `Not confirmed` và bảo người dùng giữ chạm để mở menu Edit và Don't send. Trạng thái hình ảnh này chỉ do mobile UI tạo: nó không đổi avatar profile đồng bộ của agent hoặc gửi appearance update qua RTC.

Lời mời ghim desktop public key trước khi chấp nhận. Pin lưu trong Keychain/Keystore của thiết bị theo dịch vụ tài khoản và người dùng, rồi được kiểm tra khi làm mới danh mục. Tham gia cài host đã xác minh ngay; lỗi làm mới danh mục sau đó không hủy lượt tham gia thành công hoặc đòi dùng lại lời mời một lần.

Sau khi Mobile Connect đã bật công bố, khởi động lại desktop development khôi phục WebRTC host cùng HTTP API cục bộ. Trạng thái `online` chỉ cục bộ không đủ cho kết nối mobile. Test client development riêng không tự công bố.

Xác minh tài khoản và danh mục máy chủ dùng cùng chính sách làm mới, với một controller cho mỗi endpoint và tài khoản. Chúng làm mới khi đã qua 15 phút từ phản hồi thành công cuối, kể cả khi trở lại foreground. Yêu cầu lỗi thử lại sau một phút khi ở foreground. Yêu cầu đang chờ được chia sẻ; invalidation giữa yêu cầu tạo một lượt theo sau khi thành công. Vào nền dừng timer; overlay hệ thống iOS không khởi động lại. RTC lỗi thông thường không tải lại danh mục. Thu hồi phiên và thao tác thành viên vẫn làm mới. Phiên đã lưu hiện trong lúc xác minh khởi động; credential sai xóa đăng nhập, lỗi mạng giữ lại.

App lock (**Settings > App lock**) dùng PIN bốn chữ số, sinh trắc học của điện thoại với mật mã điện thoại dự phòng (`expo-local-authentication`, Android chỉ sinh trắc học mạnh), hoặc cả hai. Cài đặt nằm trong Keychain item sau lần mở khóa đầu, nên ứng dụng mở trong nền đọc chúng và bắt đầu ở trạng thái khóa. PIN lưu dạng hash PBKDF2-SHA256 có salt; số lần thất bại được lưu trước mỗi kiểm tra, cả hai trong item chỉ thiết bị này, chỉ khi mở khóa. PIN bốn chữ số không chống được người đọc Keychain; Keychain và giới hạn lần thử bảo vệ nó. Sau bốn lần lỗi, mỗi lần thử chờ lâu hơn; lần thứ mười đăng xuất. Mỗi đổi App lock yêu cầu chủ sở hữu mở khóa trước, trừ khi đã mở khóa trong năm phút. Module native `modules/app-lock` đo thời gian rời ứng dụng bằng đồng hồ chạy cả khi ngủ và bỏ qua đổi giờ điện thoại. Nó nhận biết khóa điện thoại: iOS gửi `protectedDataWillBecomeUnavailable` khoảng 10 giây sau khóa, và chỉ khi có mật mã, nên module xin một khoảng chạy nền ngắn trong lúc chờ. Android gửi `ACTION_SCREEN_OFF`. Android chỉ tính ứng dụng vắng khi không activity nào hiển thị, nên hộp thoại quyền và sinh trắc học không khóa nó. Trên Android 13 trở lên, danh sách recent apps hiện thẻ trống. Màn khóa vẽ trong `FullWindowOverlay` trên iOS và `Modal` trên Android, phía trên sheet. Điều hướng từ thông báo, Live Activity, quick action và share chờ người dùng mở khóa. Expo Go không có module này: nó đo bằng đồng hồ điện thoại và không biết điện thoại bị khóa.

## Làm mới trong nền

Khi người dùng đã đăng nhập, điện thoại xin hệ thống làm mới nền tối đa một lần mỗi 15 phút. Hệ thống quyết định thời điểm chạy. Trong lượt làm mới, workspace bật kết nối máy chủ tối đa 25 giây. Nó chờ từng máy chủ tải cùng kênh và chat đã mở hoặc dừng ở thời gian chờ thử lại, rồi lưu bản workspace mã hóa và tắt kết nối. Ứng dụng vẫn ở trạng thái "away" với host nên host tiếp tục gửi thông báo; chat trên màn hình không bị đánh dấu đã đọc. Lượt làm mới không gửi analytics kết nối.

- iOS dùng `BGAppRefreshTask` với ID `run.boco.mobile.refresh` (`UIBackgroundModes` `fetch` trong `app.json`). Module cục bộ `modules/background-refresh` đăng ký task khi mở và chuyển mỗi lượt đến JavaScript. iOS liệt kê ứng dụng trong **Settings > General > Background App Refresh**.
- Android dùng `expo-background-task` (WorkManager). `package.json` loại nó, `expo-task-manager` và `unimodules-app-loader` khỏi iOS autolinking vì package đó chỉ lập lịch idle processing task trên iOS.
- Kết nối máy chủ chạy trong React component (và web view ở đường dự phòng), nên làm mới cần React tree. Khi hệ thống mở ứng dụng trong nền mà không có cửa sổ, React Native không khởi động trên iOS hoặc không component nào mount trên Android. Lượt chạy kết thúc không có mạng và làm mới dừng đến khi người dùng mở ứng dụng.
- Support log hiển thị `Background refresh: available` (hoặc trạng thái iOS) và số máy chủ đã tải của mỗi lượt, hoặc lý do không làm gì (`Background refresh skipped: ...`). Trên iOS, device log (subsystem `run.boco.mobile`, category `BackgroundRefresh`) ghi lúc iOS khởi động và kết thúc task.
- Kiểm tra trên thiết bị: Simulator iOS không có background task. Gắn Xcode với `BO&CO`, đưa ứng dụng xuống nền rồi pause. Chọn thread không phải main (`thread select <n>`); lệnh trên main không trả về. Chạy `e -l objc -- @import Foundation`, `e -l objc -- @import BackgroundTasks` và `e -l objc -- (void)[[BGTaskScheduler sharedScheduler] performSelector:NSSelectorFromString(@"_simulateLaunchForTaskWithIdentifier:") withObject:@"run.boco.mobile.refresh"]`, rồi tiếp tục. Chờ trước khi mở ứng dụng: lượt chạy khi app ở foreground không làm gì. Trên Android, `adb shell cmd jobscheduler run -f run.boco.mobile <job id>` khởi động job.

## iOS Shortcuts

Ứng dụng Shortcuts của iOS 26 trở lên có bốn shortcut BO&CO: List Agents, Send Message, Open Agent và Talk to Agent. iOS cũ không có vì thẻ cần `SnippetIntent`.

Shortcut chạy bằng mã native, không chạy JavaScript ứng dụng. iOS có thể chạy shortcut trong nền kể cả khi ứng dụng không ở bộ nhớ. Khi đó ứng dụng không có cửa sổ, React Native không chạy và iOS tạm dừng ứng dụng ngay sau khi intent trả về.

- App Intent, thẻ và `AppShortcutsProvider` là Swift file trong `plugins/shortcuts`. `plugins/with-shortcuts.js` thêm chúng vào app target vì Xcode đọc shortcut từ target đó. iOS đọc tên và câu gọi shortcut lúc build nên chúng bằng tiếng Anh, không đến từ catalog `@openbot/i18n`. Văn bản thẻ đến từ catalog.
- Ứng dụng ghi `shortcuts.json` vào App Group (`src/features/shortcuts/model/shortcut-directory.ts`): agent, agent trong **Settings > Shortcuts**, app lock và văn bản thẻ. Đăng xuất xóa tệp. Máy chủ với public key và ảnh agent là dữ liệu ứng dụng ghi cho share extension.
- **Settings > Shortcuts** hiển thị agent đã chọn và liệt kê shortcut. Nhấn ảnh agent mở Agent page (`screens/shortcut-agent-picker-screen.tsx`) với tìm kiếm và agent theo máy chủ. Chọn sẽ lưu và quay lại. Nếu lưu lỗi, agent trước trở lại và trang hiện lỗi.
- List Agents đọc tệp đó. Nhấn agent mở chat. Nút sóng âm chạy intent ẩn Talk with Agent để bắt đầu cuộc trò chuyện giọng nói như Talk to Agent. Nút tin nhắn chạy intent ẩn Message Agent: nó hỏi văn bản, gửi như Send Message và không mở ứng dụng.
- Nút sóng âm của widget Home Screen "Ask your agent" (`BocoAgentActions`) chạy Talk with Agent cho agent trong **Settings > Shortcuts**, nên ứng dụng không mở. Nút widget chạy intent trong widget extension, nhưng iOS chạy `AudioRecordingIntent` hoặc `LiveActivityIntent` trong app khi app có intent cùng tên. Vì vậy `plugins/with-widget-intents.js` thêm bản Talk with Agent không làm gì (`plugins/widget-intents`) vào widget extension. Bản vá `expo-widgets` gán `target` của widget `Button` cho lớp `ExpoWidgetsIntentButtons` của extension để tạo nút intent. Trước iOS 26, nút là liên kết mở app và bắt đầu cuộc gọi tại đó. Nút khác của widget mở chat và focus ô soạn, mở camera/ảnh hoặc bắt đầu đọc chính tả.
- Open Agent mở app vào chat của agent trong **Settings > Shortcuts**. Nếu chưa chọn agent, nó mở Settings > Shortcuts. Nó dùng cùng đường `ShortcutBridge` như nút trên thẻ.
- Talk to Agent bắt đầu cuộc trò chuyện giọng nói với agent trong **Settings > Shortcuts**. Người dùng có thể gán vào Action Button. Ứng dụng không mở; chỉ Live Activity hiển thị cuộc trò chuyện. Các intent là `AudioRecordingIntent` chỉ chạy nền. Chúng hỏi JavaScript qua `ShortcutBridge.send` (`src/features/shortcuts/shortcut-voice-call.tsx`), bắt đầu cuộc gọi với giọng nhận dạng và trả lời đã chọn, rồi phản hồi khi microphone lắng nghe. GPT live voice không dùng ở đây vì phiên của nó bắt đầu trên kết nối web view mà iOS tạm dừng trong nền. Máy chủ cuộc gọi chuyển sang native transport như mọi cuộc gọi nền.
- Khi iOS mở app cho intent, nó tạo window scene để React Native khởi động. Nhưng main thread chờ `perform` đầu trả về, nên React Native chưa thể chạy. Sau `perform`, `AudioRecordingIntent` cho app ba giây để mở Live Activity (SessionKit); nếu không, iOS tạm dừng app. Khi không JavaScript nào lắng nghe, intent tự mở Live Activity `VoiceCall` (`plugins/shortcuts/ShortcutVoiceActivity.swift`, cùng cấu trúc `LiveActivityAttributes` như `expo-widgets`). Nó hiển thị ảnh agent từ thư mục share extension. Intent cũng bật microphone (`ShortcutMicrophoneHold`) để iOS giữ app chạy như ứng dụng ghi âm, gửi yêu cầu cho app qua `ShortcutBridge.open` rồi trả về. Khi JavaScript chạy, nó bắt đầu cuộc gọi nền và nhận Live Activity đó: voice call activity cập nhật activity đang chạy, không mở cái thứ hai. Lần khởi động nền chỉ đọc cài đặt ở foreground vì điện thoại khóa không đọc được (`src/app/_layout.tsx`). Mỗi yêu cầu shortcut giọng nói trên đường open và send đọc chúng ngay khi điện thoại đã mở khóa (`protectedDataAvailable`). Khi điện thoại khóa, cuộc gọi không bắt đầu trước khi người dùng mở app. Máy chủ của cuộc gọi shortcut đang chờ cũng kết nối trong nền. Hold kết thúc khi module speech mở capture (notification `run.boco.voice.captureWillOpen`), khi khởi động lỗi hoặc sau 45 giây; nó cũng kết thúc Live Activity. Activity còn sót kết thúc 30 giây sau khi bắt đầu nếu không có cuộc gọi. Mỗi bước JavaScript của quá trình khởi động ghi vào device log (category `VoiceIntent`) và **Settings > Support > Log**. Yêu cầu open cũng báo cho JavaScript Live Activity và microphone đã bắt đầu hay chưa để Support log có phần native của lần mở.
- Trong nền, iOS từ chối bật audio session không mix được (`'!int'`). Module speech (`modules/speech`) giữ tính trộn của phiên `playAndRecord` đang dùng để không đổi phiên đang chạy. Nó chỉ thêm `.mixWithOthers` khi đặt category mới trong nền và gỡ khi app active. Khi iOS từ chối bật phiên trong nền, module tắt phiên, đặt nó thành mixable rồi bật lại. Mỗi đổi phiên và lỗi vào device log (subsystem `run.boco.mobile`, category `VoiceAudio` và `VoiceIntent`).
- Nếu cuộc gọi không bắt đầu, intent hiện thông báo ngắn và app không mở: app lock bật, chưa chọn agent, chưa thiết lập giọng nói hoặc microphone không lắng nghe kịp.
- Send Message gửi đến agent trong **Settings > Shortcuts** bằng sender của share extension (`plugins/share-extension/ShareSender.swift` và trang `share-sender.html`, cũng được plugin thêm vào app target). Web view ẩn với Team client kết nối máy chủ agent, gửi tin nhắn rồi đóng. Session token là Keychain item của share extension. Intent trả về khi máy chủ nhận tin hoặc sau 24 giây; iOS dừng intent sau khoảng 30 giây. Câu trả lời đến bằng thông báo máy chủ.
- Tin nhắn chưa gửi sẽ mở trong ô soạn chat từ thẻ. Tin chưa có phản hồi máy chủ thì không, vì nó có thể đã ở trong chat.
- Nút trên thẻ mở app qua `modules/shortcuts` (`ShortcutBridge`), đưa đích đến `src/features/shortcuts/shortcuts-native.ts`.

Kiểm tra shortcut trên iPhone, kể cả khi đã gỡ app khỏi app switcher.

## Cài đặt giọng nói

**Settings > Voice** (`src/features/voice/screens/voice-settings-screen.tsx`) là một trang: ngôn ngữ ưu tiên, nhận dạng lời nói, giọng trả lời, rồi cài đặt của các mô hình đã chọn, cuộc trò chuyện và GPT live voice.

- Trang mô hình (`voice-models-screen.tsx`, route `settings/voice-models?kind=listen|speak`) liệt kê mô hình từ `src/features/voice/model/voice-models.ts`. Menu header lọc tất cả, trên điện thoại hoặc đám mây; thanh tìm kiếm native tìm mô hình. Bảng đầu có mô hình đạt B trở lên cho từng ngôn ngữ ưu tiên; bảng sau có phần còn lại. Hàng hiển thị mô tả, điểm (mỗi ngôn ngữ một điểm, hoặc điểm yếu nhất nếu có ít nhất ba ngôn ngữ) và tốc độ. Nhấn hàng hiện kích thước và nơi mô hình chạy, với Use, Download, Stop, Remove (không dành cho mô hình đang dùng) hoặc Set up (mô hình đám mây chưa có khóa hay voice server chưa thiết lập).
- Mô hình trên điện thoại đến từ `@openbot/contracts/speech-models` với revision và SHA-256 cố định: Parakeet v3, Parakeet Ultra (bản sherpa-onnx int8 `tpmaerk/parakeet-ultra-sherpa-onnx-int8` của `moondream/parakeet-ultra`, nạp như Parakeet v3), Parakeet Unified, Qwen3-ASR, Whisper large-v3 turbo, Zipformer Thai (tệp int8 icefall GigaSpeech2, `loadZipformerRecognizer`) và SenseVoice Small (`loadSenseVoiceRecognizer`, tự nhận ngôn ngữ, dùng chữ số cho số).
- **Settings > Voice** không hiển thị cài đặt của từng mô hình. Supertonic 3 (voice và Listen) và bộ nhận dạng điện thoại (ngôn ngữ) có liên kết Set up trên trang mô hình khi sẵn sàng; liên kết mở `settings/voice-model-setup?model=supertonic|phone-recognizer`.
- **Only my voice** (`settings/voice-profile`) tải mô hình người nói CAM++ (`voice-profile.ts`, revision và SHA-256 cố định), ghi khoảng 10 giây khi người dùng đọc văn bản (chế độ capture `stream` với âm thanh cuộc trò chuyện bật để xử lý giọng giống cuộc trò chuyện) và lưu trung bình embedding của cửa sổ 1,5 giây (`speakerEmbedding`) trong SecureStore. Trong cuộc trò chuyện, `setVoiceProfile` đưa nó cho capture: `SpeakerCheck` giữ một giây đầu của mỗi lượt nói, so embedding với hồ sơ (cosine 0,35), kiểm tra lại mỗi 1,5 giây và chỉ đưa tiếng nói khớp cho bộ nhận dạng, kết thúc lượt và theo dõi ngắt lời. Lượt quá ngắn để kiểm tra (dưới 0,3 giây) giữ quyết định giọng gần; lượt bị từ chối được kiểm tra lại mỗi 1,5 giây. Trên iOS, dòng `Capture heard` trong device log hiển thị điểm (`voiceScores`).
- Âm bắt đầu và kết thúc (`assets/sounds/voice-start.wav`, `voice-end.wav`) phát bằng `playCue`, một `AVAudioPlayer` ngoài engine capture và trả lời trên iOS, và bằng `playPcm` trên Android. Âm bắt đầu phát bằng `playPcm` khi microphone vừa mở và lắng nghe lần đầu để bộ khử echo loại nó khỏi capture. Âm kết thúc phát bằng `playCue` để việc dừng capture engine không cắt âm.
- Mô hình đám mây và server có liên kết Set up trên trang mô hình: ElevenLabs (`settings/elevenlabs`: khóa, giọng, Listen, xóa khóa), Groq (`settings/groq`: khóa, xóa khóa) và voice server (`settings/voice-server`). Groq Whisper large-v3 turbo ghi lượt nói và gửi thành một WAV đến `api.groq.com`, như đường voice server (`src/features/voice/model/groq.ts`).
- Whisper large-v3 turbo dùng tệp desktop (`WHISPER_TURBO_MODEL_FILES` trong `@openbot/contracts/speech-models`) qua sherpa-onnx (`loadWhisperRecognizer` trong `modules/speech`). Ngôn ngữ tự động; mỗi lượt giải mã cho phép 15 token mỗi giây như desktop để tiếng ồn không làm lặp từ. Cần ít nhất 6 GB bộ nhớ.
- Điểm và tốc độ trong `voice-models.ts` là ước lượng của BO&CO từ danh sách ngôn ngữ công bố của từng mô hình, không phải số đo. Sửa chúng tại đó.
- Ngôn ngữ ưu tiên (`voice-languages-screen.tsx`) được lưu trong cài đặt giọng (`preferredLanguages`). Trước khi người dùng chọn, chúng là ngôn ngữ của điện thoại.

## Âm thanh cuộc trò chuyện giọng nói

Trong cuộc trò chuyện giọng nói trên điện thoại (`src/features/chat/components/use-live-conversation.ts`), JavaScript gọi `setConversation` của module speech (`modules/speech`). Đọc chính tả trong ô soạn không đổi.

- **Tập trung vào người dùng.** Silero VAD (`silero_vad.onnx`, MIT, bản sherpa-onnx) phân biệt tiếng nói với âm khác. `pod install` và Android build tải nó và kiểm tra SHA-256 cố định; tệp không có trong kho. `VoiceFocus` (`ios/VoiceFocus.swift`, `android/.../VoiceFocus.kt`) học mức âm lượng lời nói thường thấy của người dùng trong từng cuộc trò chuyện; tiếng nói thấp hơn trên 10 dB được xem là người khác. `SpeechGate` chỉ gửi tiếng nói người dùng đến bộ nhận dạng, kèm 300 ms trước và 500 ms sau. Bộ nhận dạng điện thoại và streaming nhận khoảng lặng thay cho âm thanh khác để không dừng vì thiếu âm.
- **Kết thúc lượt.** Với native capture, lượt kết thúc khi người dùng ngừng nói theo khoảng nghỉ trong **Settings > Voice** (`onCaptureLevel` `speaking` là giọng người dùng). Lời mới của người khác không giữ lượt mở. Mọi lượt kết thúc sau 60 giây. Bộ nhận dạng điện thoại Android vẫn kết thúc khi không có từ mới.
- **Echo và tiếng ồn.** Trên iOS, capture engine bật xử lý giọng (khử echo và lọc ồn; tắt tăng âm tự động để mức vẫn phản ánh độ gần; ducking âm thanh khác ít nhất trên iOS 17 trở lên). Capture đặt session ở chế độ `voiceChat` ngay để tai nghe Bluetooth chỉ đổi route một lần. Nó giữ mở giữa các lượt và phát câu trả lời qua đó mà không đổi session, để bộ khử echo nghe được và route ổn định. Khi engine chạy nhưng tap không nhận âm trong 1,5 giây, ví dụ sau đổi route, nó mở lại. Mute giữ engine mở trong cuộc gọi có thể chạy nền vì iOS không cho app nền mở microphone lại; capture chỉ ngừng dùng âm. Khi câu trả lời đang phát, mute vẫn giữ engine để câu trả lời phát hết. Sau khi dừng, reply player rời engine; cuối cuộc trò chuyện capture bỏ nó, nên chỉ có một voice-processing engine. Trong lúc chạy, background audio hold (âm lặng trên output engine thứ hai) tạm dừng vì engine đó đổi cấu hình microphone engine và làm nó dừng. Mỗi lần engine bắt đầu/dừng, đổi cấu hình, gián đoạn và đổi route vào device log (`VoiceAudio`). Sau mỗi capture, device log (`VoiceAudio`) hiện số frame có lời nói và giọng người dùng cùng mức âm. Trên Android, khi **Interrupt by speaking** bật và điện thoại có bộ khử echo, cuộc trò chuyện dùng chế độ âm cuộc gọi, câu trả lời phát như voice communication, còn microphone chờ ngắt lời dùng `VOICE_COMMUNICATION` với `AcousticEchoCanceler` và `NoiseSuppressor`.
- **Ngắt lời bằng tiếng nói** (Settings > Voice, mặc định bật). Trong lúc phát câu trả lời và chỉ khi `conversationDuplex` đúng (có khử echo hoặc tai nghe), capture `monitor` chạy. Sau 800 ms, nếu giọng người dùng kéo dài 400 ms trong 500 ms thì tạm dừng câu trả lời (`onInterruption`); capture sau bắt đầu với âm ngay trước lúc ngắt. JavaScript chờ tối đa 2,5 giây để tìm từ không thuộc câu trả lời. Có từ đó thì câu trả lời dừng và lượt tiếp tục; không thì câu trả lời tiếp tục. Mỗi lần ngắt vào **Settings > Support > Log**.

## Cấu trúc mã nguồn

Ứng dụng mobile tổ chức theo tính năng. Tệp Expo Router cố ý mỏng: `src/app` xác định URL, nhóm route, guard và navigator option, còn màn hình nằm cùng tính năng sở hữu.

```text
src/
  app/                  Expo Router routes and layouts only
    (app)/              routes available to an authenticated session
  features/
    auth/               QR and email sign-in, session storage, and session context
    agents/             agent list, agent actions, and pin transitions
    chat/               chat screen and its focused UI sections
    search/             search model, controls, results, and screen
    servers/            server drawer and joining a server
    settings/           account settings screen
    shortcuts/          iOS shortcuts: the data that the native intents read, and Settings > Shortcuts
    workspace/          remote directory, WebRTC transport, live events, and workspace state
  shared/
    components/         UI used by more than one feature
    lib/                platform and infrastructure helpers
```

Giữ mã trong tính năng đến khi tính năng thứ hai cần nó. Chỉ chuyển vào `shared` khi không còn hành vi riêng của một tính năng. Mã dùng chung không import từ features; việc dùng trực tiếp giữa tính năng phải rõ ràng để không thành phụ thuộc vòng. Tách màn hình thành phần tập trung khi nó gộp điều hướng, trạng thái cục bộ và nhiều vùng UI riêng, ví dụ chat có header, danh sách tin nhắn và ô soạn riêng.

## Phát triển thiết kế

Hệ thống thiết kế mobile được ghi trong [`DESIGN.md`](./DESIGN.md). Đọc trước khi triển khai hoặc xem xét UI. Dùng HeroUI Native cho nội dung ứng dụng và thành phần sản phẩm dùng lại. Dùng Expo Router native và `@expo/ui` cho điều hướng, header, tab, toolbar, tìm kiếm, menu và sheet của route để mỗi nền tảng giữ giao diện hệ thống của mình và iOS có Liquid Glass khi hệ điều hành hỗ trợ.

## Xác minh

Chat theo [mô hình tương tác chat v0](https://vercel.com/blog/how-we-built-the-v0-ios-app). `use-chat-motion.ts` giữ số đo, inset khoảng trống native, vị trí ban đầu và thứ tự animation gửi. Nhóm tin nhắn giữ khóa ổn định. Phản hồi lấp khoảng trống mà không tự cuộn; mũi tên xuống về nội dung mới nhất. Keyboard Controller hấp thụ bàn phím và ô soạn lớn lên vào khoảng trống trước khi đẩy nội dung ở cuối chat.

Streaming Markdown dùng reveal pool giới hạn (bốn node active, mỗi đợt 32 ms). Nó render toàn bộ văn bản đã nhận mà không có hàng đợi gõ chữ thứ hai. Reduced motion bỏ chuyển động. Ô soạn nổi dùng Expo glass component hiện có với phương án nền đục cho trợ năng. Tệp đính kèm mobile hiện tắt bằng `CHAT_ATTACHMENTS_ENABLED` trong `use-chat-attachments.ts`; nút cộng hiện hộp thoại native Coming soon, còn văn bản dài dán vẫn ở input. Khi bật, menu native trên nút cộng mở Files. Nút cộng và input cùng một hàng, không có nút dán riêng. Input native nhiều dòng lớn đến năm dòng rồi cuộn trong; giới hạn chiều cao theo cỡ chữ hệ thống. Văn bản dài dán vào input thành tệp đính kèm văn bản. Ảnh, video và tệp khác dán vào input thành tệp đính kèm qua module native `modules/composer-paste`; Expo Go không có module nên chỉ dán văn bản. Trên iPhone, camera chat quét tài liệu giấy trong preview riêng: bản vá `expo-camera` tìm trang bằng Vision (`documentDetection`, `onDocumentDetected`) và chỉnh thẳng ảnh (`CameraView.correctDocumentAsync`). Android dùng `CameraView.scanDocumentAsync` (ML Kit document scanner của Google Play services). Bản vá cũng thêm `zoomFactor`, `exposureBias`, `onCameraRangeChanged` cho núm xoay. Trên iPhone, nó thêm Camera Control: `cameraControls` đưa slider zoom/phơi sáng và bộ chọn của hệ thống, `onCameraControlChanged` gửi thay đổi, `captureButton` với `onCaptureButton` chụp khi nhấn Camera Control hoặc nút âm lượng (`AVCaptureEventInteraction`). iOS build dùng Expo module biên dịch trước (`EXPO_USE_PRECOMPILED_MODULES`) bỏ qua bản vá, nên `expo.autolinking.ios.buildFromSource` và `expo.autolinking.android.buildFromSource` trong `package.json` liệt kê `expo-camera`. Thêm mỗi Expo module có bản vá native vào cả hai danh sách. Mobile upload dùng protocol truyền tệp đã phát hành, giới hạn 10 MB mỗi tệp. Gửi sẽ đóng bàn phím. Vùng gesture phủ chat và dùng chiều cao ô soạn đã đo để đóng bàn phím. Bản vá Keyboard Controller hit-test cho content inset cho phép cuộn trong khoảng trống.

Kiểm tra thiết bị phải bao phủ: gửi đầu khi bàn phím mở/đóng, gửi tiếp, phản hồi ngắn/dài, vị trí lịch sử ban đầu, cuộn lên khi stream, mũi tên xuống, ô soạn nhiều dòng lớn lên ở cuối và trong lịch sử, đóng bàn phím tương tác, vuốt để focus, vào/ra nền, giảm chuyển động/độ trong, dán văn bản/ảnh/tệp, upload lỗi và thử lại. Khối mã hiện ngôn ngữ của fence và thao tác Copy. Chúng dùng cùng tokenizer cú pháp như desktop, render văn bản native và giữ văn bản thuần cho ngôn ngữ không biết. Highlight không đổi khoảng trắng nguồn. Copy chỉ ghi nguồn vào clipboard. Test mô hình cục bộ và protocol không chứng minh chất lượng animation native.

```bash
bun run mobile:lint
bun run mobile:typecheck
bun run mobile:doctor
```

### Thời gian mở màn hình

`scripts/mobile-screen-open-e2e.ts` đo thời gian mở. Nó mở chat, thông tin agent, Settings, Server Settings và sheet Hidden chats N lần từ danh sách agent, ghi p50/p90 vào `.boco-build/mobile-screen-open/<label>.json`. Nó điều khiển app qua Metro inspector nên không cần nhấn hoặc deep link prompt.

Ứng dụng ghi thời gian bằng Expo Router performance mark (`unstable_enablePerformanceIntegration`) trong `src/features/screen-metrics/screen-open-probe.ts`. Probe chỉ chạy trong development bundle hoặc bundle Metro build với `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1`. Nó không gửi dữ liệu; script đọc thời gian qua inspector. `focusMs` là từ push đến `expo-router:page-focused` sau khi nội dung màn hình commit. `paintMs` cộng hai animation frame.

1. Khởi động Metro và mở development build trên simulator. Để thời gian gần release build, chạy Metro với `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` và `--no-dev --minify`.
2. Đăng nhập và mở danh sách agent.
3. Chạy `bun scripts/mobile-screen-open-e2e.ts --runs=20 --label=before`. Tùy chọn: `--metro-port`, `--screens=chat,settings`, `--device`, `--agent-id`, `--agent-server-id`, `--server-id`.
4. Sau thay đổi, chạy lại với `--label=after --baseline=.boco-build/mobile-screen-open/before.json`. Báo cáo có chênh lệch p50/p90.

Lần mở đầu của mỗi màn hình thuộc `cold`; các lần khác thuộc `warm`. So trên cùng simulator, dữ liệu và bundle mode.

### Tải với nhiều agent

`scripts/mobile-agent-load-perf-e2e.ts` (`bun run perf:mobile-agent-load`) đo công việc JavaScript của app với nhiều agent. Nó đọc `src/features/screen-metrics/workload-probe.ts` qua Metro inspector. Probe dùng cùng switch như probe mở màn hình và không gửi dữ liệu.

- Start: mở lại app `--startups=<n>` lần bằng lệnh `--relaunch=<command>`, ghi thời gian frame bị chặn, frame dài nhất và CPU profile của 20 giây đầu.
- Idle: frame bị chặn và CPU time trong năm giây không sự kiện.
- Event storm: gửi sự kiện agent (bắt đầu lượt, tiến độ, văn bản trả lời, kết thúc) cho 1, 10 và 100 agent qua cùng handler như sự kiện từ máy chủ, ghi CPU time mỗi sự kiện.

Nó ghi `.boco-build/mobile-agent-load-perf/<label>.json` và một `.cpuprofile` cho mỗi bước. Dùng `--metro=<url>`, `--device=<inspector device name>` và `--baseline=<earlier report>`.

Release build không có inspector. Build với `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` và `EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`, rồi chạy script với `--control=<port>`. Trên Android, chạy `adb reverse tcp:<port> tcp:<port>` trước. Chế độ này ghi frame bị chặn và wall time, không có CPU profile. `--startups-only` bỏ event storm. Với host nhiều agent, seed development profile bằng `bun run dev:seed --scale=agents:96`.

### Mở chat, media và streaming

`scripts/mobile-chat-perf-e2e.ts` đo Release build qua `src/features/screen-metrics/chat-perf-probe.ts`. Nó dùng cùng switch và control channel như probe trên. Build với `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` và `EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`, rồi chạy `bun scripts/mobile-chat-perf-e2e.ts --control=<port> --relaunch=<command> --settle-ms=3000`.

- Mở chat: thời gian đến khi hàng của 5 agent chat và 3 kênh hiện, rồi đến khi trang máy chủ đến, ở lần mở đầu và thứ hai.
- Media: thời gian tải `perf-small.png`, `perf-medium.png`, `perf-large.mp4` trong chat `scale-001`. Thêm chúng vào profile seed bằng dữ liệu riêng.
- Tệp mô hình: thời gian tải tệp speech model từ HuggingFace (`--platform=android` dùng lệnh tải Android).
- Streaming: câu trả lời 300 từ ở 50 từ/giây qua event handler. Báo cáo có thời gian đến từ đầu và thời gian từ lúc từ cuối đến khi hiện.

`--offline` mở chat khi host dừng; `--once` bỏ lần mở thứ hai. Dùng `--agents=`, `--channels=` để chọn chat và `--baseline=<earlier report>` để so. Kết quả ở `.boco-build/mobile-chat-perf/<label>.json`.

### Cache workspace: khởi động và nền

`scripts/mobile-workspace-cache-perf-e2e.ts` đo cache workspace mã hóa (`src/features/workspace/model/workspace-cache.ts`) trong Release build qua `src/features/screen-metrics/workspace-cache-perf-probe.ts`. Build với `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1`, `EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>` và `EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL_AT_BOOT=1`, rồi chạy `bun scripts/mobile-workspace-cache-perf-e2e.ts --control=<port> --relaunch=<command>`. Trên Android, chạy `adb reverse tcp:<port> tcp:<port>` trước.

Probe đăng nhập app vào dịch vụ tài khoản không trả lời (`http://127.0.0.1:9`) và ghi workspace cache có 60 agent, 30 chat, 12 kênh với 50 tin mỗi kênh. Dùng simulator/emulator đã đăng xuất; probe không thay phiên thật.

- Cold start (`--cold-boots`): script mở app lại và đọc thời gian cache mark trong `src/features/screen-metrics/perf-marks.ts`. `cacheWaitMs` là thời gian đường khởi động chờ cache. `startToAgentsMs` và `startToPagesMs` tính từ render workspace đầu đến khi agent/chat đã lưu vào store.
- Nền: thời gian ghi đầy đủ và ghi sau khi một chat đổi (`light`, `heavy`), cùng frame dài nhất khi ghi.
- Đọc: thời gian đọc workspace đã lưu và mọi chat với cache object mới.

Nó ghi `.boco-build/mobile-workspace-cache-perf/<label>.json`. Dùng `--baseline=<earlier report>` để so. `scripts/mobile-workspace-cache-e2e.ts` kiểm tra nâng cấp và rollback tệp cache so với mã `main` và định dạng phát hành đầu.

### Lịch routine

`scripts/mobile-routines-perf-e2e.ts` đo thời gian trang Schedule của máy chủ tải qua `src/features/screen-metrics/routines-perf-probe.ts`. Nó dùng cùng switch/control channel như các probe trên. Build app với `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` và `EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`, mở danh sách agent rồi chạy `bun scripts/mobile-routines-perf-e2e.ts --control=<port> --label=<name>`.

- Với mỗi độ trễ trong `--latencies=` (mặc định `0,150,400` ms), nó mở màn hình `--runs=` lần (mặc định 3) với cache trống và một lần với cache. Độ trễ được cộng trước mỗi team request, nên mạng chậm tốn theo số round trip.
- Báo cáo có thời gian đến khi routine hiện, thời gian đến khi mọi tuần tải xong, số team request, thời gian frame bị chặn và frame dài nhất trong lúc tải.

Với host nhiều routine, seed bằng `bun run dev:seed --scale=agents:40,channels:10,routines:3`. Routine seed không active nên không bắt đầu lượt agent. Dùng `--baseline=<earlier report>` để so. Báo cáo ở `.boco-build/mobile-routines-perf/<label>.json`.

## EAS

Dự án có build profile development, preview và production trong `eas.json`, nhưng BO&CO chưa liên kết dự án EAS riêng và chưa có Apple Developer team. Trước khi build trên đám mây hoặc phát hành, cấu hình `extra.eas.projectId`, `owner` và `ios.appleTeamId` cho BO&CO. Sau đó EAS cung cấp thông tin ký build, build number và giá trị môi trường công khai. URL OTA và metadata chữ ký của upstream vẫn giữ nguyên đến khi quyết định bản phát hành độc lập. BO&CO chưa có universal link; cần tên miền BO&CO và tệp AASA. Scheme `openbot://` còn dùng tạm để tương thích tài khoản cloud và có thể xung đột khi cài cả hai ứng dụng. Ứng dụng không dùng EAS Update; xem [over-the-air updates](#over-the-air-updates).

```bash
cd apps/mobile
bunx eas-cli@latest build --profile development --platform ios
bunx eas-cli@latest build --profile development --platform android
```

Cloud build cần giá trị cuối của `ios.bundleIdentifier` và `android.package` trong `app.json`. Gửi lên store còn cần tài khoản Apple Developer và Google Play Console.

### Build TestFlight cục bộ

Trên Mac có Xcode 27.1 trở lên (xem ghi chú iPhone Duo bên dưới), CocoaPods, Fastlane và phiên bản Node/Bun của dự án, đăng nhập Expo bằng `bunx eas-cli@latest login` từ `apps/mobile`. Cần gói Apple Developer còn hiệu lực để ký và phân phối TestFlight.

Từ root kho, chạy:

```bash
bun run mobile:ios:build:local
```

Từ `apps/mobile`, lệnh tương đương là `bun run ios:build:local`. Nó chạy EAS Build cục bộ với profile `production` và ghi `/private/tmp/openbot-testflight.ipa`. Mỗi build thành công thay tệp đó. Profile dùng remote build number và tự tăng. EAS CLI hỏi thông tin ký khi cần.

Build tải biến `Plain text` và `Sensitive` từ EAS `production`. Biến có mức hiển thị `Secret` phải được cung cấp trong môi trường cục bộ. Xem [OpenPanel configuration](#openpanel-product-analytics) để biết biến analytics bắt buộc.

Để tải lên, mở Apple Transporter, đăng nhập, thêm `.ipa` và chọn **Deliver**. Sau khi Apple xử lý, chọn build trong App Store Connect ở **TestFlight** và gán nhóm người thử. Tải lên là thao tác thủ công; lệnh không chạy EAS Submit.

### Bản TestFlight qua GitHub Actions

Workflow `Release iOS to TestFlight` build commit `main` được chọn trên runner GitHub `xcode-27` (preview image) với Xcode 27.1. Expo SDK 58 biên dịch được với Xcode 26.4 trở lên, nhưng iOS quyết định bố cục iPhone Duo theo SDK của build: iOS 26 SDK build hiện trong cửa sổ nhỏ giữa iPhone Duo mở; iOS 27.1 SDK mới lấp màn hình và chuyển thanh vào rail dọc. Giữ Xcode 27.1 trở lên và kiểm tra `DTSDKName` trong `Info.plist` của IPA sau khi đổi runner. Runner `macos-14` của desktop release không phù hợp. EAS CLI 24.1.2 chạy `--local --non-interactive` nên quá trình biên dịch dùng máy GitHub Actions. Fastlane tải trực tiếp lên Apple, không qua EAS Submit.

Thiết lập một lần:

1. Trong cài đặt kho GitHub, tạo môi trường `release-ios`. Trong deployment branches và tags, chỉ chọn `main`.
2. Thêm environment secret `EXPO_TOKEN`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_PRIVATE_KEY`. Expo token cần quyền truy cập dự án BO&CO sau khi dự án được tạo. Bí mật Apple là Key ID, Issuer ID và toàn bộ nội dung `.p8` của App Store Connect team API key có vai trò App Manager.
3. Cấu hình iOS distribution certificate và provisioning profile trong EAS trước khi chạy CI. CI tải credential đó. Nếu hết hạn hoặc cần sửa, cập nhật tương tác qua EAS trước khi thử lại; upload API key không đưa vào bước build. Mỗi target có profile riêng: ứng dụng, `ExpoWidgetsTarget` (`run.boco.mobile.ExpoWidgetsTarget`), `BocoNotificationService` (`run.boco.mobile.NotificationService`, Notification Service Extension) và `expo-sharing-extension` (`run.boco.mobile.ShareExtension`, share extension). Mỗi extension cần App Group `group.run.boco.mobile`. Khi bản phát hành thêm target, thiết lập profile tương tác một lần (`bunx eas-cli credentials -p ios`) trước khi CI build. Giữ push key đã lưu; không để EAS tạo khóa mới.
4. Giữ biến OpenPanel trong EAS `production` với mức `Plain text` hoặc `Sensitive`. Biến `Secret` không có trong local build này. Không sao chép giá trị vào source.
5. Đảm bảo App Store Connect có ứng dụng `run.boco.mobile` và nhóm TestFlight dự kiến.

Sau khi workflow được merge vào `main`, đăng nhập GitHub CLI bằng `gh auth login`, rồi chạy từ root:

```bash
bun run mobile:ios:release:testflight
```

Từ `apps/mobile`, chạy `bun run ios:release:testflight`. Lệnh dispatch bản phát hành của remote `main`, không gồm thay đổi cục bộ hoặc chưa commit. Lệnh trả về sau khi dispatch; theo dõi trong GitHub Actions ở **Release iOS to TestFlight**. Bạn cũng có thể chọn **Run workflow** trên `main`. Workflow không chạy cho push, pull request hoặc desktop release tag. Bản iOS đồng thời được xếp tuần tự; GitHub có thể thay lượt đang chờ cũ bằng yêu cầu mới, nên tránh dispatch lặp.

Workflow kiểm tra source trước build. EAS tăng remote iOS build number; build lỗi vẫn có thể dùng mất một số. Marketing version ở `app.json` và dispatch không đổi nó. Để phát hành marketing version mới, chạy `bun run mobile:release:patch`, `mobile:release:minor` hoặc `mobile:release:major` trước. Lệnh chuyển ghi chú `apps/mobile/changelog.d` vào `apps/mobile/CHANGELOG.md`, được tab Mobile của `/changelog` công khai hiển thị, và đặt version trong `app.json`, `package.json`, `bun.lock`. Merge vào `main` rồi dispatch.

Mục mới là `## [x.y.z] - In review` và `/changelog` không hiện. Apple và Google tự xem xét build, có thể mất nhiều ngày. Khi người thử cài được từ một store, chạy `bun run mobile:release` chọn 3 hoặc `bun run mobile:release:published ios` (hoặc `android`). Lệnh ghi ngày cho store đó, ví dụ `## [x.y.z] - 2026-10-14 (Android)`, rồi nâng cờ `cloudServers`, `browser` và phiên bản mới nhất của store trong `apps/auth-api/src/server/mobile-features-config.ts`. Merge thay đổi vào `main`. Sau Worker deploy, site hiển thị phiên bản với store đó và store kia là "In review". Sau đó chạy `gh workflow run mobile-release-announcement.yml --ref main` để đăng store đó lên Discord. Khi store kia phát hành, làm tương tự. Tiêu đề thành `## [x.y.z] - 2026-10-14 (Android), 2026-10-16 (iOS)` hoặc `## [x.y.z] - 2026-10-14` nếu cùng ngày. Dùng `both` khi hai store phát hành cùng ngày. Với phiên bản cũ, thêm `--version x.y.z`. Lệnh `mobile:release:*` mới dừng khi chưa store nào có phiên bản hiện tại.

Store không bao giờ phát hành một phiên bản vì bản mới hơn thay thế sẽ được đánh dấu bỏ qua: `## [x.y.z] - 2026-11-01 (iOS), Skipped (Android)`. `/changelog` hiển thị đã bỏ qua và Discord không có bài. Khi đánh dấu phiên bản mới hơn đã phát hành, menu hỏi có đánh dấu phiên bản cũ còn đang review của store là bỏ qua không (`--skip-older`). Bước 4 của menu đánh dấu thủ công là bỏ qua hoặc đang review lại.

---

# BO&CO Mobile

React Native app built with Expo SDK 58, Expo Router, TypeScript 7, Biome, and Bun. The app uses Expo Continuous Native Generation, so native `ios/` and `android/` directories are intentionally not committed.

## Requirements

- Node.js 24 or newer (the repository pins 24 in `.nvmrc`)
- Bun 1.4.2 (the version in the root `packageManager`)
- Expo Go for device testing, including the WebRTC server connection

## Development

The repository uses Bun’s hoisted linker so native Expo modules resolve to one installation.
React Native Skia 2.14 needs no install step. CocoaPods copies its prebuilt libraries from the
`react-native-skia-apple-*` packages, and Gradle reads them from `react-native-skia-android`.

EAS profiles pin Bun 1.4.2 to match the root `packageManager`. Use the same Bun version
locally: dependency paths and package patch metadata affect the runtime fingerprint.
After switching from the isolated linker to the hoisted linker, move the old
`apps/mobile/node_modules` directory out of the app and run `bun install --frozen-lockfile`
from the repository root. A normal install can retain old workspace symlinks and cause
the local fingerprint to differ from the clean EAS installation.

Expo 58.1.2 is patched in `patches/expo@58.1.2.patch` so a DOM component ignores a props
message that it sends before Android mounts its web view, or after Android removes it. Android
rejects these calls, and the rejection shows as a console error. The DOM component asks for the
props again when it is ready.

expo-splash-screen 58.0.15 is patched in `patches/expo-splash-screen@58.0.15.patch` so Android 12
and 13 get no splash exit animation listener. With the listener, the platform hides the starting
window on the first draw, and the app crashes when that window is already gone. Gradle links the
prebuilt AAR of an Expo module and ignores a patch to its Kotlin source, so
`expo.autolinking.android.buildFromSource` in `package.json` builds `expo-splash-screen` from source.
A patch to the native code of another Expo module needs the same entry. iOS also links precompiled
Expo modules by default, so a patch to Expo Swift code needs `expo.autolinking.ios.buildFromSource`.

@react-native-masked-view/masked-view 0.3.2 is patched in
`patches/@react-native-masked-view%2Fmasked-view@0.3.2.patch` to change only its TypeScript types. They
extend `NativeMethods`, which React Native 0.87 removed from its types, so `MaskedView` was not a
valid JSX component. Remove the patch when a release fixes the types.

react-native-screens 4.31.0 is patched in `patches/react-native-screens@4.31.0.patch` so the full
screen swipe back of a chat waits for a gesture handler pan in the top screen to fail. The swipe back
starts anywhere in the chat, and a swipe to the right on a message bubble still replies. Without
the patch, no rule sets which of the two recognizers gets the swipe. Remove the patch when a
release sets this failure requirement.
If a row or pinned avatar is tapped during the native return transition, the app retains that
tap until the list is focused and `transitionEnd` fires. It then invokes the original Link
handler once, without a fixed delay.
Focus is read from the route's live `isFocused()` state; nested navigators do not always emit
an initial `focus` event, so a first tap must not depend on receiving one.

Keyboard Controller 1.22.7 is the version that Expo SDK 58 pins for Expo Go. Custom development clients and
standalone apps must be rebuilt after adding this native dependency; a JavaScript reload alone
cannot add it to an existing binary. All channels use the fingerprint runtime policy, so these
updates cannot target older app-version `1.0.0` binaries without Keyboard Controller. Build and
distribute a binary with the new fingerprint before publishing compatible OTA updates. See
[over-the-air updates](#over-the-air-updates).

Run commands from the repository root:

```bash
bun run mobile
bun run mobile:ios
bun run mobile:android
```

Choose an iOS command:

| Repository root | `apps/mobile` | Integration |
| --- | --- | --- |
| `bun mobile:ios` | `bun ios` | No RocketSim installation required |
| `bun mobile:ios:rocketsim` | `bun ios:rocketsim` | Start RocketSim and enable Connect |

Both commands apply the iOS config plugins without clearing the native directory,
then build and launch the app with Expo. Expo arguments such as `--device` and
`--port` pass through. The RocketSim command requires the app in `/Applications`
or `~/Applications`, or `ROCKETSIM_APP_PATH` set to its `.app` directory. If it is
missing, the command stops with setup instructions. The standard command does not
look for RocketSim, even if `ROCKETSIM_APP_PATH` or the old `OPENBOT_ROCKETSIM`
variable is set.

The iOS scheme embeds the Apple Watch app, so `xcodebuild` also needs the watchOS simulator runtime
of the same Xcode SDK. Without it, the build stops after the pods with exit code 70 and
"watchOS <version> must be installed". Before a build, check `xcrun simctl runtime list`, and install
a missing runtime in Xcode > Settings > Components.

BO&CO has no configured `ios.appleTeamId` or independent EAS project yet. Before an iPhone build or EAS release, configure the BO&CO Apple Developer team and Expo/EAS project. A change to `app.json` creates a new runtime version. This repository currently prepares source only; BO&CO has no mobile release.

The iOS commands keep the Xcode build in `ios/DerivedData`, not in
`~/Library/Developer/Xcode/DerivedData`, so removing a worktree removes its build. Do not remove
`ios/build`: CocoaPods writes codegen output there. When that output is missing, `bun mobile:ios`
installs the pods again. Metro keeps its file map cache in `.expo/metro-file-map` of the worktree.

`bun mobile:android` also applies the config plugins without clearing `android/`, then runs
`expo run:android`. Three local settings make a build in a new worktree faster:

- A release variant builds native code only for the ABIs of the connected devices and running
  emulators, not for all four. Pass `--all-arch` to build every ABI.
- The local `android/gradle.properties` gets `org.gradle.caching=true`. Worktrees share Gradle task
  outputs in `~/.gradle/caches/build-cache-1`. The app config, fingerprint and EAS builds stay the
  same.
- `CCACHE_BASEDIR` and `CCACHE_NOHASHDIR` let ccache share C++ results between worktrees. Install
  ccache with `brew install ccache`. React Native uses it for the app CMake project when it is on
  `PATH`, and `CMAKE_C_COMPILER_LAUNCHER` and `CMAKE_CXX_COMPILER_LAUNCHER` add it to the CMake
  projects of the libraries, such as Reanimated, Worklets, Expo modules and Skia.

The first build in a new worktree also reuses the work of other worktrees through two shared caches
in `openbot-mobile-cache.noindex` of the common git directory (`git rev-parse --git-common-dir`), on
the disk of the main checkout. `OPENBOT_MOBILE_BUILD_CACHE=<directory>` puts them in another
directory; a relative path starts at the checkout root. `OPENBOT_MOBILE_BUILD_CACHE=off` turns them
off. You can remove the directory at any time.

- `metro/`: Metro transforms of all mobile commands (`metro-cache.js`). Each set of mobile
  dependencies in `bun.lock` and their patches has its own namespace, because the Metro cache key
  does not include the versions of the Babel plugins. Packages that only other workspaces or the dev
  dependencies of the app use are not in the namespace. When `bun.lock` or a patch is newer than the
  last `bun install` (`node_modules/.openbot-install-stamp`), Metro warns and does not use the shared
  cache. A namespace that no worktree used for 14 days is removed. A transform that contains the
  path of the checkout, such as a `use dom` component, stays in `.expo/metro-cache` of the worktree.
  The entries use the file store of `@expo/metro-config`, which writes each entry to a temporary file
  and renames it, so several Metro processes can use one namespace. The store is not a public export
  of Expo: when Expo moves it, Metro warns and does not use the shared cache. Uniwind replaces the
  Metro cache stores with one in the system temporary directory, so `metro.config.js` sets them
  again; EAS builds keep the store of Uniwind. React Native's build scripts and the early bundle of
  `expo run` clear the Metro cache before each release bundle; `bun mobile:ios` and
  `bun mobile:android` keep it. `bun mobile -- --clear` clears the namespace for all worktrees.
- `xcode/`: the Xcode compilation cache of `bun mobile:ios` (Swift, Objective-C and C++). Prefix
  mapping replaces the checkout path and its real path with `/^openbot` in the cache keys, in the
  debug info and in `__FILE__`. Only the `xcodebuild` build command (with `-destination`) gets these
  settings. Xcode removes old entries above 20 GB.

The local launcher enables RocketSim Connect in the local native project. The config plugin
loads it before React Native starts, only in Debug builds on the iOS Simulator.
It does not copy the framework into the app. Release builds and physical devices
cannot load it. A normal prebuild without the launcher removes the hook, as does
`bun ios`. Switching back to the standard command removes the previous Connect
hook before building. It does not close the RocketSim Mac app. The installed Debug
simulator app built with `ios:rocketsim` can also reconnect
when opened from its icon while RocketSim is running.

In RocketSim, select a camera source and allow camera access when macOS asks.
Allow local network access if requested. Camera and Network Monitor need Connect;
network speed control also needs RocketSim Pro and approval of the Network Extension
in RocketSim's Networking window. These OS approvals require user interaction.
Network Monitor does not establish that WebRTC DataChannel traffic is visible.
See [RocketSim Connect setup](https://www.rocketsim.app/docs/getting-started/setting-up-rocketsim-connect/).

Verified with RocketSim 16.4.6 (332), Expo SDK 57, and the iOS 26.5 iPhone 17 Pro
simulator: the app builds, starts Metro, and loads the Connect framework. Camera
startup then hit an uncaught exception inside RocketSim's `AVCaptureSession rs_stopRunning`:
`stopRunning may not be called between calls to beginConfiguration and commitConfiguration`.
Camera operation is therefore not verified with this combination. Use
`bun ios` if this occurs. The CLI also rejects network speed
control with `pro_required` when RocketSim Pro is unavailable.

For an Expo Go device outside the computer's trusted local network context, start Metro with a secure
tunnel:

```bash
bun run mobile -- --tunnel
```

The native connection and the hidden Expo DOM component use the same Team client. If the WebRTC
channels are still closed two seconds after Signal is ready, the client can also try the
[encrypted WebSocket relay](../../remote/README.md#team-relay). The host and Signal must support it.
The client starts authentication on the first available path. A new attempt can use WebRTC again.
Expo Go on Android does not include `@expo/dom-webview`, so there
the component uses `react-native-webview`. Native builds link that package for HTML pages
(`html-page-view.native.tsx`), and iOS also uses it for the PDF preview (`pdf-preview.ios.tsx`). An Android
build from before it was linked shows HTML pages with no scripts.

Remote connection recovery starts the first attempt immediately. The [Team client](../../docs/architecture/team-api.md)
sets the time between retries. The agent list shows `Reconnecting`
beside the server-list button in the header, with a smaller attempt counter and retry countdown below.
The status disappears once connected. Chat shows a compact, centered `Reconnecting · x/5 · m:ss`
above the composer, with the same animated digits and no banner. The composer and status float over
the message list on a transparent layer; bottom spacing keeps the last message clear of the controls.
The composer and status track interactive keyboard dismissal through `KeyboardStickyView`;
`KeyboardChatScrollView` uses the same native keyboard frames for message insets and scrolling.
There is no additional `KeyboardAvoidingView` or keyboard-event timer in the chat. The status disappears
after reconnecting. Countdown ticks are local UI
updates, not requests. Backgrounding suspends retries. Returning reuses the existing peer and reloads
workspace data silently. A healthy connection stays online and usable during this check; returning
does not show `Reconnecting` or disable sending. These reads use the existing WebRTC connection,
without creating an account session or ticket. The required compatibility read has a three-second deadline; a silent peer is closed
and its first replacement starts immediately. RTC disconnections keep their five-second recovery grace
period. A previous failed connection attempt keeps its retry deadline across app switches. A successful
connection resets the counter. Dead
WebRTC peers are discarded and authenticated again. Recovery reloads cached conversations as well
as agents and unread counts, including after an event-buffer reset. An interruption of Signal alone
can resume sooner while the authenticated WebRTC connection is still healthy, without a new ticket.

Chat links use a local link icon, with a smaller icon in thought-process text. Rendering links
or Markdown images does not contact their destinations; they open only on tap.

The Bloub loading overlay first renders a single idle pose. After commit, the animation provider
prepares one shared 30 fps sequence in idle batches of at most four frames. Hidden loaders and
reduced-motion mode do not start that work. Exit geometry is prepared the same way while holding
the current pose, then settles to idle before scaling down; unfinished preparation is cancelled
when no longer needed.

Working avatars also prepare their sequences in idle batches of at most four frames, sharing
both pending work and cached geometry across presentations. They hold the idle pose until ready;
leaving the screen or ending activity unsubscribes, cancelling preparation when no player needs it.
Returning to idle uses the same bounded scheduler and holds the displayed pose until ready;
resuming activity or unmounting cancels the pending return.

Streaming Markdown reveals words only for messages up to 2,000 characters. Longer responses
show incoming text directly, avoiding a full Markdown parse for every additional word reveal.

Structured question forms appear inline in mobile chat, including when reopening downloaded history.
They support option selection, multiple questions, skipping and cancellation. Custom answers are typed
in the main chat composer and sent to the current form question, rather than posted as chat messages. Responses
use the existing `/v1/prompts/respond` endpoint over the authenticated desktop connection; conversation
updates synchronize their resolution across devices. Offline forms are disabled, failed submissions
can be retried, and completed or expired forms cannot be submitted again. Private answers use a
secure input and are omitted from the local completion summary; unsent drafts stay in component memory.

When no agents have loaded and the selected server is connecting or offline, the agent list shows
`Waiting for connection`. The empty-server prompt appears only once the server is online; agents
already loaded remain visible during reconnection.

The phone keeps an encrypted copy of the agents, hidden agents, sections, latest chat pages,
channels with the latest 50 messages of each opened channel, capabilities and last drawer values (`drawer-snapshot.ts`) of each server (`workspace-cache.ts`),
and writes it when a server load ends and when the app goes to the background. Each server has two
files: a small one with the agents, sections, channel list, capabilities and drawer values, and one
with the chat and channel pages. Both files of one write have the same ID. At start the app reads
the small file of each server first and shows the agent list, then reads the page files. It does not
write a server while its page file is still being read. A copy in the older one-file format (from a
previous app version) is read once and replaced at the next write; an older app bundle then finds no
copy and loads from the host. It also keeps the
last server list of the account service. After a start, the servers of that list connect at once,
before the account service answers; a server whose key is not the key that the phone trusts waits
for the account service. Its list then replaces the copy: it removes a server that the account
left. A server shows its copy at once, and its first connection attempt is quiet for 5 seconds, as
a return to the app is. The first workspace reads go out with the compatibility read when the copy
has the capabilities. The UI does not mark the copy: a server that takes longer shows the usual
reconnect status and faded avatars. Its own reads then replace the copy. Sign-out, an expired
session and the removal of a server delete it.

The first connect of each server asks the account service for its logical session while the hidden
peer page loads (`remote-team-transport.tsx`). The account service gives the active session again, so
the peer then asks only for its ticket. After a return to the app, the other servers wait for the
selected server for up to 3 seconds. A failed attempt of the selected server, or its host that
Signal reports offline, ends this wait.

While a server is disconnected, its agent avatars and colored chat bubbles fade locally with the same
280 ms transition. Voice controls and suggested prompts are disabled until the server is online. The
chat input and attachments stay usable: a sent message goes to the phone's outbox and is drawn
lighter. One line under the last waiting message says `Sends when the server is online`, and touch
and hold on a waiting message opens the native context menu with Edit and Don't send. While the
history waits for the server, `Waiting for connection` shows under the reconnect status above the
composer; in the chat that status shows only the attempt and the countdown. The outbox is saved per account in the app's documents,
so it survives a restart. Each chat sends its messages one at a time and in order while its server is
online. An agent message carries a `clientMessageId` when the host advertises `message-client-id-v1`,
and a channel message uses the same id as its `operationId`, so a repeat after a lost reply stores
the message once. A message that the host refused shows `Not sent`, and its menu adds Retry; it holds
the later messages of its chat, which show `Waits for the message that was not sent`. A refused message writes its failure kind,
its file count and its size to the support log, without the error text, which can name a file. A message that the host may have stored is not repeated when
the host cannot drop a repeat, or 12 hours after its first attempt; it shows `Not confirmed` and tells
the user to touch and hold it, where its menu has Edit and Don't send. This
visual state is derived only in the mobile UI: it never changes the agent's synced avatar profile or
sends appearance updates over RTC.

Invitations pin the desktop public key before acceptance. Pins are stored in the device Keychain /
Keystore, scoped to the account service and user, and checked on later directory refreshes. Joining
installs the validated host immediately; a subsequent directory-refresh failure does not undo a
successful join or require reusing the one-use invitation.

After Mobile Connect has enabled publishing, restarting the development desktop restores its
WebRTC host as well as its local HTTP API. A local-only `online` status is not enough for mobile
connections. The separate development test client never auto-publishes.

Account validation and the server directory share the same refresh policy, with one controller per
endpoint and account. They refresh when 15 minutes have passed since the last successful response,
including on foreground return. Failed requests retry after one minute while foregrounded. Pending
requests are shared; an invalidation during a request causes one follow-up after success. Background
entry stops timers, and iOS system overlays do not restart them. Ordinary RTC failures do not reload
the directory. Session revocation and membership actions still refresh it. A stored session is shown
while startup validation runs; an invalid credential clears that login, while network failures retain it.

The app lock (Settings > App lock) uses a 4-digit PIN, the phone's biometrics with the phone
passcode as fallback (`expo-local-authentication`, Android strong biometrics only), or both. The
settings are in the after-first-unlock Keychain items, so a start in the background reads them and
starts locked. The PIN is stored as a salted PBKDF2-SHA256 hash, and the failed attempts are stored
before each check, both in when-unlocked, this-device-only items. A 4-digit PIN cannot resist a
person who reads the Keychain; the Keychain and the attempt limit protect it. After 4 failures each
attempt waits longer, and the 10th failure signs out. Every change in App lock asks the owner to
unlock first, unless the owner unlocked in the last 5 minutes. The local `modules/app-lock` native module
measures the time away with a clock that counts during sleep and ignores changes of the phone's time.
It reports a phone lock: iOS posts `protectedDataWillBecomeUnavailable` about 10 seconds after the lock,
and only with a passcode, so the module asks for the short background time while it waits for that
notification. Android reports `ACTION_SCREEN_OFF`. Android counts the app as away only when no activity
of the app is visible, so permission and biometric dialogs do not lock it. On Android 13 and later the
recent apps show a blank card. The lock screen draws in `FullWindowOverlay` on iOS and in a `Modal` on
Android, above sheets. Notification, Live Activity, quick action and share navigation waits until
the user unlocks. Expo Go does not have the module: it measures with the phone clock and cannot see a phone lock.

## Background refresh

While the user is signed in, the phone asks the system for a background refresh at most once every
15 minutes. The system decides when it runs. In a refresh, the workspace makes the server connections
active for at most 25 seconds. It waits until each server loads with its channels and open chats, or
stops at the retry cooldown, then saves the encrypted workspace copy and makes the connections
inactive again. The app stays "away" for the hosts, so they continue to send notifications, and a
chat on screen is not marked as read. A refresh sends no connection analytics.

- iOS uses `BGAppRefreshTask` with the identifier `run.boco.mobile.refresh` (`UIBackgroundModes`
  `fetch` in `app.json`). The local `modules/background-refresh` module registers the task at launch
  and gives each run to JavaScript. iOS lists the app in Settings > General > Background App Refresh.
- Android uses `expo-background-task` (WorkManager). `package.json` excludes it, `expo-task-manager`
  and `unimodules-app-loader` from iOS autolinking, because that package schedules only an idle
  processing task on iOS.
- The server connections run in React components (and, on the fallback path, in a web view), so a
  refresh needs the React tree. When the system
  starts the app in the background with no window, React Native does not start (iOS) or no component
  mounts (Android). The run then ends with no network work, and the refresh stops until the user
  opens the app again.
- The support log shows `Background refresh: available` (or the iOS status), and for each run the
  number of servers that loaded, or why the run did nothing (`Background refresh skipped: ...`). On
  iOS, the device log (subsystem `run.boco.mobile`, category `BackgroundRefresh`) shows when iOS
  started the task and when it ended.
- Test on a device. iOS has no background tasks in the Simulator. Attach Xcode to `Boco`, put
  the app in the background and pause it. Select a thread that is not the main thread
  (`thread select <n>`): on the main thread the command does not return. Then run
  `e -l objc -- @import Foundation`, `e -l objc -- @import BackgroundTasks` and
  `e -l objc -- (void)[[BGTaskScheduler sharedScheduler] performSelector:NSSelectorFromString(@"_simulateLaunchForTaskWithIdentifier:") withObject:@"run.boco.mobile.refresh"]`,
  and continue. Wait before you open the app: a run with the app in the foreground does nothing.
  On Android, `adb shell cmd jobscheduler run -f run.boco.mobile <job id>` starts the job.

## iOS shortcuts

The Shortcuts app of iOS 26 and later has four BO&CO shortcuts: List Agents, Send Message, Open
Agent and Talk to Agent. An older iOS has none: their cards need `SnippetIntent`.

The shortcuts run in native code, with no JavaScript of the app. iOS runs a shortcut in the
background, also when the app is not in memory. There the app has no window, React Native does not
start, and iOS suspends the app soon after the intent returns.

- The App Intents, their cards and the `AppShortcutsProvider` are Swift files in `plugins/shortcuts`.
  `plugins/with-shortcuts.js` adds them to the app target, because Xcode reads the shortcuts of an
  app from that target. iOS reads the names and the phrases of the shortcuts at build time, so they
  are English and not from the `@openbot/i18n` catalog. The text of the cards is from the catalog.
- The app writes `shortcuts.json` to the App Group
  (`src/features/shortcuts/model/shortcut-directory.ts`): the agents, the agent of Settings >
  Shortcuts, the app lock and the card text. Sign-out deletes it. The servers with their public
  keys and the agent pictures are the ones that the app writes for the share extension.
- Settings > Shortcuts shows the chosen agent and lists the shortcuts. A tap on the agent's picture
  opens the Agent page (`screens/shortcut-agent-picker-screen.tsx`): a search and the agents by
  server. A choice saves and goes back. When the save fails, the previous agent comes back and the
  page shows the error.
- List Agents reads that file. A tap on an agent opens its chat. The waveform button of an agent
  runs the hidden intent Talk with Agent, which starts a voice conversation with that agent as Talk
  to Agent does. The message button of an agent runs the hidden intent Message Agent: it asks for
  the text and sends it to that agent as Send Message does, and the app does not open.
- The waveform button of the "Ask your agent" Home Screen widget (`BocoAgentActions`) runs Talk
  with Agent for the agent of Settings > Shortcuts, so the app does not open. A widget button runs
  its intent in the widget extension, but iOS runs an `AudioRecordingIntent` or a
  `LiveActivityIntent` in the app when the app has an intent with the same name. So
  `plugins/with-widget-intents.js` adds a copy of Talk with Agent that does nothing
  (`plugins/widget-intents`) to the widget extension. The `expo-widgets` patch gives the `target` of
  a widget `Button` to the class `ExpoWidgetsIntentButtons` of that extension, which makes the intent
  button. Before iOS 26 the button is a link that opens the app and starts the call there. The other
  buttons of the widget open the chat and focus the composer, open the camera or the photos, or
  start dictation.
- Open Agent opens the app on the chat of the agent of Settings > Shortcuts. With no agent, it opens
  Settings > Shortcuts. It uses the same `ShortcutBridge` path as the card buttons.
- Talk to Agent starts a voice conversation with the agent of Settings > Shortcuts. The user can
  put it on the Action Button. The app does not open: only the Live Activity shows the
  conversation. The intents are `AudioRecordingIntent`s that run in the background only. They ask
  JavaScript through `ShortcutBridge.send` (`src/features/shortcuts/shortcut-voice-call.tsx`), which
  starts the call with the chosen recognition and reply voice, and answers when the microphone
  listens. GPT live voice is not used here: its session starts on the web view connection, which
  iOS pauses in the background. The call's server moves to the native transport, as for each call
  in the background.
- When iOS starts the app for an intent, it gives the app a window scene, so React Native starts.
  But the main thread waits until that first `perform` returns, so React Native cannot start
  before. After `perform`, an `AudioRecordingIntent` gives the app 3 seconds to start a Live
  Activity (a SessionKit session); with none, iOS suspends the app. So when no JavaScript listens,
  the intent starts the `VoiceCall` Live Activity itself (`plugins/shortcuts/ShortcutVoiceActivity.swift`,
  with the same `LiveActivityAttributes` shape as `expo-widgets`). It shows the agent's picture
  from the share extension folder. The intent also starts the microphone (`ShortcutMicrophoneHold`),
  so iOS keeps the app running as an app that records audio, gives the request to the app through
  `ShortcutBridge.open`, and returns. When JavaScript runs, it starts the call in the background and
  takes over that Live Activity: the voice call activity updates an activity that runs and does not
  start a second one. A start in the background reads the settings only in the foreground,
  because a locked phone cannot read them (`src/app/_layout.tsx`). Each voice shortcut request, on
  the open path and on the send path, reads them at once when the phone is unlocked
  (`protectedDataAvailable`). On a locked phone the call cannot start before the user opens the
  app. The server of a waiting shortcut call connects also in the background. The
  hold stops when the speech module opens its capture (notification
  `run.boco.voice.captureWillOpen`), when the start fails, or after 45 seconds; then it also ends
  the Live Activity. Leftover activities end 30 seconds after the start when no call runs. Each
  JavaScript step of the start goes to the device log (category `VoiceIntent`) and to Settings >
  Support > Log. The open request also tells JavaScript whether the Live Activity and the microphone
  started, so the Support log shows the native part of a launch too.
- In the background, iOS refuses to activate a non-mixable audio session (`'!int'`). The speech
  module (`modules/speech`) keeps the mixing of a `playAndRecord` session that a call already uses,
  so it never changes a session that runs. It adds `.mixWithOthers` only when it sets a new category
  in the background, and removes it when the app is active. When iOS refuses the activation in the
  background, it deactivates the session, sets it as mixable and activates it again. Each session
  change and failure goes to the device log (subsystem `run.boco.mobile`, categories `VoiceAudio`
  and `VoiceIntent`).
- When the call cannot start, the intent shows a short message and the app does not open: the app
  lock is on, no agent is chosen, no voice is set up, or the microphone does not listen in time.
- Send Message sends to the agent of Settings > Shortcuts with the sender of the share extension
  (`plugins/share-extension/ShareSender.swift` and the page `share-sender.html`, which the plugin
  also adds to the app target). A hidden web view with the Team client connects to the agent's
  server, sends the message and closes. The session token is the keychain item of the share
  extension. The intent returns when the server has the message, or after 24 seconds: iOS stops an
  intent after about 30. The reply comes as the notification of the server.
- A message that did not go opens in the composer of the chat from the card. A message with no
  answer from the server does not: it can be in the chat.
- A button of a card opens the app through `modules/shortcuts` (`ShortcutBridge`), which gives the
  target to `src/features/shortcuts/shortcuts-native.ts`.

Check the shortcuts on an iPhone, also with the app removed from the app switcher.

## Voice settings

Settings > Voice (`src/features/voice/screens/voice-settings-screen.tsx`) is one page: Preferred
languages, Speech recognition and Reply voice, then the settings of the chosen models, the
conversation settings and GPT live voice.

- The model pages (`voice-models-screen.tsx`, route `settings/voice-models?kind=listen|speak`) list
  the models of `src/features/voice/model/voice-models.ts`. A header menu filters them (all, on the
  phone, cloud), and a native search bar searches them. The first table holds the models with a
  grade of B or better for each preferred language; the second holds the rest. A row shows the
  description, the grades (one grade for each language, or the weakest one for 3 or more
  languages), and the speed. Tapping a row shows the size and where the model runs, with Use,
  Download, Stop, Remove (not for the model in use) or Set up (a cloud model with no key, or a
  voice server that is not set up).
- The models on the phone come from `@openbot/contracts/speech-models` with pinned revisions and
  SHA-256: Parakeet v3, Parakeet Ultra (the sherpa-onnx int8 conversion
  `tpmaerk/parakeet-ultra-sherpa-onnx-int8` of `moondream/parakeet-ultra`, loaded like Parakeet v3),
  Parakeet Unified, Qwen3-ASR, Whisper large-v3 turbo, Zipformer Thai (the int8 icefall GigaSpeech2
  files, `loadZipformerRecognizer`), Lomasub-open (the int8 files of `lomasub/lomasub-open-onnx`,
  saved under the Whisper turbo file names and loaded with `loadWhisperRecognizer`) and SenseVoice
  Small (`loadSenseVoiceRecognizer`, automatic language, digits for numbers).
- Settings > Voice shows no settings of one model. Supertonic 3 (voice and Listen) and the phone
  recognizer (its language) have a Set up link on the model page when they are ready, which opens
  `settings/voice-model-setup?model=supertonic|phone-recognizer`.
- Only my voice (`settings/voice-profile`) downloads the CAM++ speaker model
  (`voice-profile.ts`, pinned revision and SHA-256), records about 10 s of the user reading a text
  (capture mode `stream` with the conversation audio on, so the voice processing is the same as in a
  conversation), and saves the mean of the embeddings of 1.5 s windows (`speakerEmbedding`) in
  SecureStore. In a conversation, `setVoiceProfile` gives it to the capture: `SpeakerCheck` holds the
  first 1 s of each speech run, compares its embedding with the profile (cosine 0.35), checks again
  each 1.5 s, and
  passes only matching speech to the recognizer, the turn end and the interruption watch. A run too short to
  check (under 0.3 s) keeps the near-voice decision, and a rejected run is checked again each 1.5 s.
  On iOS, the device log line `Capture heard` shows the scores (`voiceScores`).
- The start and end sounds (`assets/sounds/voice-start.wav`, `voice-end.wav`) play with `playCue`, an
  `AVAudioPlayer` outside the capture and reply engines on iOS, and with `playPcm` on Android. The
  start sound plays with `playPcm` when the microphone is open and listening for the first time, so the
  echo canceller removes it from the capture. The end sound plays with `playCue`, so the stop of the
  capture engine does not cut it.
- Cloud and server models have a Set up link on the model page: ElevenLabs (`settings/elevenlabs`:
  key, voice, Listen, remove key), Groq (`settings/groq`: key, remove key) and the voice server
  (`settings/voice-server`). Groq Whisper large-v3 turbo records the turn and sends it as one WAV
  file to `api.groq.com`, as the voice server path does (`src/features/voice/model/groq.ts`).
- Whisper large-v3 turbo uses the files of the desktop (`WHISPER_TURBO_MODEL_FILES` in
  `@openbot/contracts/speech-models`) through sherpa-onnx (`loadWhisperRecognizer` in `modules/speech`).
  The language is automatic, and each decode allows 15 tokens per second, as on the desktop, so noise
  does not make it repeat words. It needs 6 GB of memory or more.
- The grades and speeds in `voice-models.ts` are BO&CO's estimates from the published language
  lists of each model, not measurements. Change them there.
- Preferred languages (`voice-languages-screen.tsx`) are saved in the voice settings
  (`preferredLanguages`). Until the user chooses, they are the phone's languages.

## Voice conversation audio

In a phone voice conversation (`src/features/chat/components/use-live-conversation.ts`), JavaScript
calls `setConversation` of the speech module (`modules/speech`). Dictation in the composer does not
change.

- **Focus on the user.** Silero VAD (`silero_vad.onnx`, MIT, the sherpa-onnx copy) tells speech from
  other sound. `pod install` and the Android build download it and check its pinned SHA-256; it is
  not in the repository. `VoiceFocus` (`ios/VoiceFocus.swift`, `android/.../VoiceFocus.kt`) learns the
  typical level of the user's speech in each conversation, and treats speech more than 10 dB below
  it as another person. `SpeechGate` sends to the recognizer
  only the user's speech, with 300 ms before and 500 ms after it. The phone recognizer and the
  streaming recognizers get silence in place of the other audio, so they do not stop for missing
  audio.
- **End of the turn.** With the native capture, the turn ends when the user did not speak for the
  pause of Settings > Voice (`onCaptureLevel` `speaking` is the user's voice). New words of other
  people do not keep it open. A turn ends after 60 seconds in all cases. The Android phone
  recognizer still ends the turn when no new words come.
- **Echo and noise.** On iOS the capture engine turns on voice processing (echo canceller and
  noise filter; automatic gain off, so the level still shows how near the speaker is; the least
  ducking of other audio on iOS 17 and later). The capture sets the session to `voiceChat` mode at
  once, so a Bluetooth headset changes the route only one time. It stays open between the turns of
  the conversation, and replies play through it without a session change, so the echo canceller
  hears them and the route stays. When the engine runs but its tap gets no audio for 1.5 seconds,
  such as after a route change, it opens again. Mute keeps the engine open in a call that can run
  in the background, because iOS does not let an app in the background open the microphone again;
  the capture only stops using the audio. While a reply plays, mute also keeps the engine, so the
  reply plays to its end. When it stops, the
  reply player leaves it, and at the end of the conversation the capture drops it, so only one
  voice-processing engine exists. While it runs, the background audio hold (silence on a second
  output engine) pauses: that engine changed the configuration of the microphone's engine and
  stopped it. Each engine start, stop, configuration change, interruption and route change goes to
  the device log (`VoiceAudio`). After each capture, the device log (`VoiceAudio`) shows how many frames
  had speech and the user's voice, and the levels. On Android, with
  Interrupt by speaking on and an echo canceller on the phone, the conversation uses the call audio
  mode, replies play as voice communication, and the microphone that waits for an interruption uses
  `VOICE_COMMUNICATION` with `AcousticEchoCanceler` and `NoiseSuppressor`.
- **Interrupt by speaking** (Settings > Voice, on by default). While a reply plays, and only when
  `conversationDuplex` is true (echo canceller or headphones), a `monitor` capture runs. After a
  grace of 800 ms, 400 ms of the user's voice in 500 ms pauses the reply (`onInterruption`), and
  the next capture starts with the audio from just before the interruption. JavaScript then waits
  up to 2.5 seconds for words that are not part of the reply text. With such words, the reply stops
  and the turn continues; without them, the reply continues. Each interruption goes to Settings >
  Support > Log.

## Source structure

The mobile app uses a feature-first structure. Expo Router files stay deliberately thin: `src/app`
defines URLs, route groups, guards, and navigator options, while screen implementations live with
the feature that owns them.

```text
src/
  app/                  Expo Router routes and layouts only
    (app)/              routes available to an authenticated session
  features/
    auth/               QR and email sign-in, session storage, and session context
    agents/             agent list, agent actions, and pin transitions
    chat/               chat screen and its focused UI sections
    search/             search model, controls, results, and screen
    servers/            server drawer and joining a server
    settings/           account settings screen
    shortcuts/          iOS shortcuts: the data that the native intents read, and Settings > Shortcuts
    workspace/          remote directory, WebRTC transport, live events, and workspace state
  shared/
    components/         UI used by more than one feature
    lib/                platform and infrastructure helpers
```

Keep code inside a feature until a second feature needs it. Move it to `shared` only when it has no
feature-specific behavior. Shared code must not import from features; direct feature-to-feature reuse
should stay explicit so it cannot turn into an accidental circular dependency.
Split screens into focused sections when they combine navigation, local state, and multiple distinct
UI regions; for example, chat owns separate header, message-list, and composer components.

## Design development

The mobile design system is documented in [`DESIGN.md`](./DESIGN.md). Read it before implementing or reviewing UI.

In short, use HeroUI Native for application content and reusable product components. Use native Expo Router and `@expo/ui` surfaces for navigation, headers, tabs, toolbars, search, menus, and route-level sheets so each platform owns its chrome and iOS can render Liquid Glass where the operating system supports it.

## Verification

Chat follows the [v0 chat interaction model](https://vercel.com/blog/how-we-built-the-v0-ios-app).
`use-chat-motion.ts` owns measurements, native blank-space insets, initial positioning, and send
animation sequencing. Message groups keep stable keys. Responses fill the blank space without
autoscrolling; the down-arrow returns to the latest content. Keyboard Controller absorbs keyboard
and composer growth into the blank space before shifting content at the end of the chat.

Streaming Markdown uses a bounded reveal pool (four active nodes, batches every 32 ms). It renders
the complete received text without a second typewriter queue. Reduced motion skips movement.
The floating composer uses the existing Expo glass components with an opaque accessibility fallback.
Mobile file attachments are currently disabled by `CHAT_ATTACHMENTS_ENABLED` in
`use-chat-attachments.ts`. The plus button shows a native Coming soon dialog; large pasted text
stays in the input. When enabled, the native menu on the plus button opens Files. The plus button and input share one row; there is
no separate paste button. The native multiline input grows to five lines, then scrolls internally;
its height limit follows the system font scale. Large text pasted into the input becomes a text attachment.
Photos, videos and other files pasted into the input become attachments through the local
`modules/composer-paste` native module; Expo Go does not have it and pastes text only. On iPhone, the chat camera
scans paper documents in its own preview: a patch of `expo-camera` finds the page in the preview with
Vision (`documentDetection`, `onDocumentDetected`) and straightens each photo
(`CameraView.correctDocumentAsync`). Android uses `CameraView.scanDocumentAsync` (the ML Kit document
scanner of Google Play services). The same patch adds `zoomFactor`, `exposureBias` and
`onCameraRangeChanged` for the dial. On iPhone it also adds Camera Control: `cameraControls` gives the
system zoom and exposure sliders and the pickers, `onCameraControlChanged` sends their changes, and
`captureButton` with `onCaptureButton` takes a photo when Camera Control or a volume button is pressed
(`AVCaptureEventInteraction`). The iOS build uses precompiled Expo modules (`EXPO_USE_PRECOMPILED_MODULES`), which ignore a
patch, so `expo.autolinking.ios.buildFromSource` and `expo.autolinking.android.buildFromSource` in
`package.json` list `expo-camera`. Add each Expo module that a native patch changes to both lists. Mobile uploads
use the released file-transfer protocol and are limited to 10 MB per file. Sending dismisses the
keyboard. The gesture area covers the chat and uses the measured composer height for dismissal.
The installed Keyboard Controller content-inset hit-test workaround enables scrolling in blank space.

Device verification must cover: first send with the keyboard open/closed; subsequent sends; short
and long responses; initial history position; scrolling up while streaming; down-arrow; multiline
composer growth at the end and in history; interactive keyboard dismissal and swipe-to-focus;
background/foreground; reduced motion/transparency; text/image/file paste; upload failure and retry.
Code blocks show the fence language and a Copy action. They use the same syntax tokenizer as
desktop, render native text, and retain plain text for unknown languages. Highlighting does not
change source whitespace. Copy writes only the source to the system clipboard.
The local model and protocol tests do not establish native animation quality.

```bash
bun run mobile:lint
bun run mobile:typecheck
bun run mobile:doctor
```

### Screen open times

`scripts/mobile-screen-open-e2e.ts` measures how fast screens open. It opens chat, agent info,
Settings, Server Settings and the Hidden chats sheet N times from the agent list, and writes the
p50 and p90 times to `.boco-build/mobile-screen-open/<label>.json`. It drives the app through the
Metro inspector, so it needs no taps and no deep link prompts.

The app records the times with the Expo Router performance marks
(`unstable_enablePerformanceIntegration`), in `src/features/screen-metrics/screen-open-probe.ts`.
The probe runs only in a development bundle, or in a bundle that Metro builds with
`EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1`. It sends no data: the script reads the times over the
inspector. `focusMs` is the time from the push to the `expo-router:page-focused` mark, after the
screen content commits. `paintMs` adds two animation frames.

1. Start Metro and open a development build on a simulator. For times near a release build, start
   Metro with `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` and `--no-dev --minify`.
2. Sign in and open the agent list.
3. Run `bun scripts/mobile-screen-open-e2e.ts --runs=20 --label=before`. Options: `--metro-port`,
   `--screens=chat,settings`, `--device`, `--agent-id`, `--agent-server-id` and `--server-id`.
4. After a change, run it again with `--label=after --baseline=.boco-build/mobile-screen-open/before.json`.
   The report then has the p50 and p90 differences.

The first run of each screen is in `cold`. `warm` has the other runs. Compare runs on the same
simulator, with the same data and the same bundle mode.

### Load with many agents

`scripts/mobile-agent-load-perf-e2e.ts` (`bun run perf:mobile-agent-load`) measures the JavaScript
work of the app with many agents. It reads `src/features/screen-metrics/workload-probe.ts` over the
Metro inspector. The probe has the same switch as the screen open probe and sends no data.

- Start: it starts the app again `--startups=<n>` times with the `--relaunch=<command>` command and
  records the blocked frame time, the longest frame and a CPU profile of the first 20 seconds.
- Idle: blocked frames and CPU time in 5 seconds with no events.
- Event storms: it sends agent events (turn start, progress, reply text, turn end) for 1, 10 and 100
  agents through the same handler as the events from the server, and records the CPU time per event.

It writes `.boco-build/mobile-agent-load-perf/<label>.json` and one `.cpuprofile` file for each
step. Use `--metro=<url>`, `--device=<inspector device name>` and `--baseline=<earlier report>`.

A Release build has no inspector. Build it with `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` and
`EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`, and run the script with
`--control=<port>`. The app then asks the script for the next step over HTTP after it shows the agent
list. On Android, run `adb reverse tcp:<port> tcp:<port>` first. This mode records the blocked frame
time and the wall time, but no CPU profile. `--startups-only` skips the event storms.
For a host with many agents, seed the development profile with `bun run dev:seed --scale=agents:96`.

### Chat open, media and streaming

`scripts/mobile-chat-perf-e2e.ts` measures a Release build through
`src/features/screen-metrics/chat-perf-probe.ts`. It has the same switch as the probes above and
uses the same control channel. Build the app with `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` and
`EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`, then run
`bun scripts/mobile-chat-perf-e2e.ts --control=<port> --relaunch=<command> --settle-ms=3000`.

- Chat open: the time until the rows of 5 agent chats and 3 channels show, and until the server
  page arrives, for the first and the second open.
- Media: the download time of the files `perf-small.png`, `perf-medium.png` and `perf-large.mp4`
  in the chat `scale-001`. Add them to a seeded profile with your own data.
- Model files: the time of a speech model file download from HuggingFace (`--platform=android`
  uses the Android download call).
- Streaming: a reply of 300 words at 50 words per second, sent through the event handler. The report
  has the time until the first word shows and the time after the last word arrived until it shows.

`--offline` opens the chats with the host stopped, and `--once` skips the second open. Use
`--agents=` and `--channels=` to choose the chats and `--baseline=<earlier report>` to compare.
It writes `.boco-build/mobile-chat-perf/<label>.json`.

### Workspace cache: start and background

`scripts/mobile-workspace-cache-perf-e2e.ts` measures the encrypted workspace cache
(`src/features/workspace/model/workspace-cache.ts`) in a Release build through
`src/features/screen-metrics/workspace-cache-perf-probe.ts`. Build the app with
`EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1`, `EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`
and `EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL_AT_BOOT=1`, then run
`bun scripts/mobile-workspace-cache-perf-e2e.ts --control=<port> --relaunch=<command>`. On Android,
run `adb reverse tcp:<port> tcp:<port>` first.

The probe signs the app in to an account service that does not answer (`http://127.0.0.1:9`) and
writes a cached workspace of 60 agents, 30 chats and 12 channels with 50 messages each. Use a
simulator or emulator that is signed out: the probe does not replace a real session.

- Cold start (`--cold-boots`): the script starts the app again and reads the times of the cache
  marks in `src/features/screen-metrics/perf-marks.ts`. `cacheWaitMs` is the time that the start
  path waits for the cache. `startToAgentsMs` and `startToPagesMs` go from the first workspace
  render until the saved agents and chats are in the stores.
- Background: the time of a full write and of a write after one chat changed (`light` and `heavy`
  data), and the longest frame during each write.
- Read: the time to read the saved workspace and all its chats with a new cache object.

It writes `.boco-build/mobile-workspace-cache-perf/<label>.json`. Use `--baseline=<earlier
report>` to compare. `scripts/mobile-workspace-cache-e2e.ts` checks the upgrade and rollback of the
cache files against the code of `main` and of the first released format.

### Routine schedule

`scripts/mobile-routines-perf-e2e.ts` measures how fast the Schedule screen of a server loads, through
`src/features/screen-metrics/routines-perf-probe.ts`. It has the same switch and control channel as
the probes above. Build the app with `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` and
`EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`, open the agent list, then run
`bun scripts/mobile-routines-perf-e2e.ts --control=<port> --label=<name>`.

- For each added latency in `--latencies=` (default `0,150,400` ms), it opens the screen `--runs=`
  times (default 3) with an empty cache, and one time with the cache. The latency is added before
  each team request, so a slow network costs as much as its round trips.
- The report has the time until the routines show, the time until all loaded weeks arrive, the
  number of team requests, and the blocked frame time and the longest frame while the screen loads.

For a host with many routines, seed it with `bun run dev:seed --scale=agents:40,channels:10,routines:3`.
The seeded routines are inactive, so they do not start agent turns. Use `--baseline=<earlier report>`
to compare. It writes `.boco-build/mobile-routines-perf/<label>.json`.

### Many routines

`scripts/mobile-routines-lag-perf-e2e.ts` measures how the number of routines on a server changes the
app. It uses the same switch and control channel as the probes above, and
`src/features/screen-metrics/drawer-perf-probe.tsx` for the side menu. Start `bun run dev`, build the
app with `EXPO_PUBLIC_OPENBOT_SCREEN_METRICS=1` and
`EXPO_PUBLIC_OPENBOT_WORKLOAD_CONTROL=http://127.0.0.1:<port>`, pair it, then run
`bun scripts/mobile-routines-lag-perf-e2e.ts --control=<port> --routines=40 --active=on --schedule=interval --relaunch=<command>`.

- Before it measures, it deletes all agent routines of the dev app over its debug port and makes
  `--routines` new ones. `--active=on` turns them on. `--schedule=interval` runs them every 3 to 15
  minutes, from 90 minutes after the start, so they start no agent turn during the run. Without it
  they run daily. `--skip-setup` keeps the routines.
- It starts the app again and records the blocked frames of the start, of 5 idle seconds, of 5 side
  menu opens with an empty routine cache, of 3 Schedule page opens, of 5 chat opens and of an event
  storm. For the side menu, it records the JavaScript and the UI thread frames and the team requests.

It writes `.boco-build/mobile-routines-lag/<label>.json`. The Android emulator draws about 30
frames each second, so compare the side menu with the idle time of the same run.

## EAS

The project has development, preview, and production build profiles in `eas.json`, but BO&CO is not linked to its own EAS project and has no Apple Developer team yet. Configure `extra.eas.projectId`, `owner`, and `ios.appleTeamId` for BO&CO before cloud builds or store release. EAS then provides build credentials, build numbers, and public environment values. The upstream OTA URL and signing metadata remain unchanged until an independent release decision. BO&CO has no universal links yet: they require a BO&CO domain and AASA file. The `openbot://` scheme remains for temporary cloud-account compatibility and can collide when both apps are installed. The app does not use
EAS Update: see [over-the-air updates](#over-the-air-updates).

```bash
cd apps/mobile
bunx eas-cli@latest build --profile development --platform ios
bunx eas-cli@latest build --profile development --platform android
```

Cloud builds require the final `ios.bundleIdentifier` and `android.package` values in `app.json`. Store submission also requires Apple Developer and Google Play Console credentials.

### Local TestFlight build

On a Mac with Xcode 27.1 or newer (see the iPhone Duo note below), CocoaPods, Fastlane, and this
project's Node and Bun versions installed, sign in to Expo with `bunx eas-cli@latest login` from
`apps/mobile`. An active Apple Developer membership is required for signing and TestFlight
distribution.

From the repository root, run:

```bash
bun run mobile:ios:build:local
```

From `apps/mobile`, the equivalent command is `bun run ios:build:local`.
This runs EAS Build locally with the `production` profile and writes
`/private/tmp/openbot-testflight.ipa`. Each successful build replaces that output file.
The profile uses remote build numbers and increments the build number automatically.
EAS CLI prompts for signing credentials when needed.

The build loads `Plain text` and `Sensitive` variables from the EAS `production` environment.
Variables with `Secret` visibility must be supplied in the local environment.
See [OpenPanel configuration](#openpanel-product-analytics) for the required analytics variables.

To upload, open Apple's Transporter app, sign in, add the `.ipa`, and select **Deliver**.
After Apple processes the build, select it in App Store Connect under **TestFlight** and assign
it to a tester group. Upload is manual; the command does not run EAS Submit.

### GitHub Actions TestFlight release

The `Release iOS to TestFlight` workflow builds the selected `main` commit on a GitHub-hosted
`xcode-27` runner (a GitHub preview image) with Xcode 27.1. Expo SDK 58 compiles with Xcode 26.4 or
newer, but iOS decides the iPhone Duo layout from the SDK of the build: an iOS 26 SDK build shows in
a small window in the middle of the open iPhone Duo, and only the iOS 27.1 SDK fills the screen and
moves the bars into the vertical rail. Keep Xcode 27.1 or newer, and check `DTSDKName` in the IPA
`Info.plist` after a runner change. The desktop release's `macos-14` runner is not suitable. EAS CLI
24.1.2 runs with `--local --non-interactive`, so compilation uses GitHub Actions compute. Fastlane
uploads directly to Apple without EAS Submit.

One-time setup:

1. In GitHub repository settings, create the `release-ios` environment. Under deployment branches
   and tags, select only the `main` branch.
2. Add environment secrets `EXPO_TOKEN`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, and `ASC_PRIVATE_KEY`.
   The Expo token needs access to the BO&CO project. The Apple secrets are the Key ID, Issuer ID,
   and full `.p8` contents of an App Store Connect team API key with the App Manager role.
3. Keep the iOS distribution certificate and provisioning profiles configured in EAS. CI downloads
   these existing credentials. If they expire or need repair, update them interactively through
   EAS before retrying; the upload API key is not passed to the build step. Each target has its own
   profile: the app, `ExpoWidgetsTarget` (`run.boco.mobile.ExpoWidgetsTarget`),
   `BocoNotificationService` (`run.boco.mobile.NotificationService`, the Notification Service
   Extension) and `expo-sharing-extension` (`run.boco.mobile.ShareExtension`, the share extension).
   Each extension needs the App Group `group.run.boco.mobile`. When a release adds a
   target, set up its profile interactively once (`bunx eas-cli credentials -p ios`) before CI builds
   it. Keep the saved push key; do not let EAS make a new one.
4. Keep the OpenPanel variables in EAS `production` with `Plain text` or `Sensitive` visibility.
   `Secret` variables are unavailable to this local build. Do not copy these values into source.
5. Ensure App Store Connect has the app `run.boco.mobile` and the intended TestFlight group.

After this workflow is merged into `main`, authenticate GitHub CLI with `gh auth login`, then run
from the repository root:

```bash
bun run mobile:ios:release:testflight
```

From `apps/mobile`, run `bun run ios:release:testflight`.

This dispatches a release of remote `main`, including no local or uncommitted changes. The command
returns after dispatch; follow the run in GitHub Actions under **Release iOS to TestFlight**.
You can also select **Run workflow** on `main` in GitHub. The workflow does not run on pushes,
pull requests, or desktop release tags. Concurrent iOS releases are serialized; GitHub can replace
an older pending run with a newer request, so avoid dispatching the same release repeatedly.

The workflow checks source before building. EAS increments the remote iOS build number; a failed
build can consume a number. The marketing version stays in `app.json` and is not changed by dispatch.
To release a new marketing version, run `bun run mobile:release:patch`, `mobile:release:minor` or
`mobile:release:major` first. It moves the notes in `apps/mobile/changelog.d` into
`apps/mobile/CHANGELOG.md`, which the Mobile tab of the public `/changelog` page shows, and sets the
version in `app.json`, `package.json` and `bun.lock`. Merge that change to `main`, then dispatch the release.

The new section is `## [x.y.z] - In review`, and `/changelog` does not show it. Apple and Google
review a build on their own, and each can take days. When testers can install the build from one
store, run `bun run mobile:release` and select 3, or `bun run mobile:release:published ios` (or
`android`). It writes today's date for that store, for example `## [x.y.z] - 2026-10-14 (Android)`,
and raises that store's `cloudServers` and `browser` flags and newest version in
`apps/auth-api/src/server/mobile-features-config.ts`. Merge that change to `main`. After the Worker
deploy, the site shows the version with that store and the other store as "In review". Then run
`gh workflow run mobile-release-announcement.yml --ref main` to post that store on Discord. When the other store makes the build available, do the same for that store.
The heading becomes `## [x.y.z] - 2026-10-14 (Android), 2026-10-16 (iOS)`, or `## [x.y.z] - 2026-10-14`
when both dates are the same. Use `both` when the two stores make the build available on the same day.
For an older version, add `--version x.y.z`. A new `mobile:release:*` stops while no store has the
current version.

A store that will never ship a version, because a newer one replaced it, is skipped:
`## [x.y.z] - 2026-11-01 (iOS), Skipped (Android)`. `/changelog` shows it as skipped, and Discord gets
no post. When you mark a newer version as available, the menu asks to mark the older versions that
the store still reviews as skipped (`--skip-older` on the command). Menu step 4 marks a version as
skipped by hand, or as in review again.

### Release menu

`bun run mobile:release` shows the state of the newest versions on each store and their posts, and
one menu for each step. Press a digit; Enter selects the first choice, and 0 goes back.

1. Prepare a new version (`prepare-release.ts --mobile`).
2. Build and send to TestFlight or Google Play (dispatches `release-ios.yml` or `release-android.yml` on `main`).
3. Mark a version as available in a store, with its flags and the skip of older versions.
4. Mark a version as skipped, or in review again.
5. Write the Discord highlights.
6. Show the live state: the flags and `/changelog` of production, and the posts that are due or wait.

A step that changes files needs a clean working tree. It makes a branch from the `main` of GitHub,
commits (the pre-commit hook runs), pushes, opens the pull request with the release title and body,
and goes back to your branch. It can also turn on auto-merge. The menu never merges by itself.

The signed `.ipa` is saved as a GitHub Actions artifact for seven days before upload. If upload
fails, download that artifact and retry with Transporter to avoid rebuilding. Re-running the full
workflow creates a new build number.

A successful workflow means Apple accepted the upload. Fastlane does not wait for Apple processing
or assign tester groups. Configure automatic distribution for an internal group in App Store Connect,
or assign the processed build manually. External testing can require Beta App Review. This workflow
does not submit the app for public App Store release.

The workflow uses the runner's installed Fastlane and CocoaPods and prints their versions. Update
the selected Xcode and EAS CLI versions when upgrading Expo. GitHub Actions usage and limits apply.
See [local EAS builds](https://docs.expo.dev/build-reference/local-builds/) and
[Fastlane TestFlight upload](https://docs.fastlane.tools/actions/upload_to_testflight/).

### GitHub Actions Google Play release

The `Release Android to Google Play` workflow builds the selected `main` commit on a GitHub-hosted
`ubuntu-24.04` runner with JDK 17 and the runner's Android SDK. EAS CLI 24.1.2 runs with
`--local --non-interactive`, so compilation uses GitHub Actions compute. Fastlane 2.240.1 uploads
the `.aab` directly to Google Play without EAS Submit. The workflow uploads only to the `internal`
or `alpha` (closed testing) track. Promote a release to production in Play Console.

One-time setup:

1. In GitHub repository settings, create the `release-android` environment. Under deployment branches
   and tags, select only the `main` branch.
2. Add environment secrets `EXPO_TOKEN` and `GOOGLE_PLAY_SERVICE_ACCOUNT_KEY`. The Expo token is the
   same as in `release-ios`. The Google secret is the full JSON key of a Google Cloud service account.
3. In the Google Cloud project of that service account, enable the Google Play Android Developer API.
   In Play Console, under **Users and permissions**, invite the service account email and give it
   access to `run.boco.mobile` with the release permissions for testing tracks.
4. Keep the Android upload keystore configured in EAS as the default build credentials. CI downloads
   it. Play App Signing keeps the app signing key; the EAS keystore is the upload key.
5. Keep the OpenPanel variables in EAS `production`, as for iOS.
6. Google Play accepts API uploads only after the app has one bundle. For the first release, dispatch
   the workflow with `upload` cleared, download the `android-*` artifact, and upload the `.aab` in
   Play Console under **Test and release → Testing → Internal testing**. Until the app has a
   published release, Play accepts only draft releases: dispatch with `release_status` set to `draft`
   and roll out the release in Play Console.
7. Commit `apps/mobile/google-services.json`, the Firebase file of the Android app
   `run.boco.mobile`. `app.config.js` adds it when it exists. Without it the build has no Firebase,
   and Android gets no notifications. The file has public identifiers only. The account service has
   the key that sends (`FCM_SERVICE_ACCOUNT` in [the account service](../auth-api/README.md)).

After this workflow is merged into `main`, run from the repository root:

```bash
bun run mobile:android:release:play
```

From `apps/mobile`, run `bun run android:release:play`. This dispatches a release of remote `main`
to the `internal` track with status `completed`. To choose another track, status, or a build without
upload, select **Run workflow** on `main` in GitHub, or run
`gh workflow run release-android.yml --ref main -f track=alpha -f release_status=draft -f upload=true`.

EAS increments the remote Android `versionCode`; a failed build can consume a number. iOS and Android
use the same marketing version in `app.json` and the same notes in `apps/mobile/CHANGELOG.md`. Run
`bun run mobile:release:published android` when testers can install the build from Google Play.
The signed `.aab` is saved as a GitHub Actions artifact for seven days before upload. If upload fails,
upload that artifact in Play Console to avoid rebuilding.

A successful workflow means Google Play accepted the bundle on the selected track. Fastlane does not
upload store metadata, screenshots or release notes. Write the release notes in Play Console.

Each Android form factor with its own bundle has its own versionCode range of 100000000 codes, so
the codes of two bundles of `run.boco.mobile` never collide:

| Form factor | versionCode |
| --- | --- |
| Phone, tablet, foldable and Android XR (one bundle) | the EAS build number, below `100000000` |
| Wear OS | `100000000` plus the phone versionCode |

A new form factor bundle takes the next range: `200000000`, `300000000` and so on. Google Play
accepts versionCodes up to `2100000000`. The Wear OS build stops when the phone versionCode reaches
`100000000`.

With `wear` selected, the workflow also builds the Wear OS app (`wear-production` profile) and
uploads it to the Wear OS track of the same testing track:
`wear:internal` for `internal` and `wear:alpha` for `alpha`. The Wear OS form factor and that track must
exist in Play Console first; else Google Play answers `Track not found`. A failed Wear OS upload does
not stop the build record or the APK of the phone bundle. Upload the `android-wear-*` artifact in Play
Console, on the Wear OS track, to avoid a new build.

To build a signed `.aab` on your computer, run `bun run mobile:android:build:local`. It needs JDK 17
and the Android SDK, and writes `/private/tmp/openbot-play.aab`.
See [Fastlane Google Play upload](https://docs.fastlane.tools/actions/upload_to_play_store/).

### Android APK

openbot.run offers the Android app as an APK, for a phone with no Google Play: the "Get the APK"
link on the Android card of the home page, the "Android · APK" entry of its download menu, and the
second button on `/download/android`. They open `/download/android/latest`, which redirects to the
file on GitHub.

The file is the universal APK that Google Play makes from the store bundle. Google Play signs it
with the app signing key, so it has the signature of the app on Google Play: a user can change
between the two without removing the app, and no second key or second build is necessary.

The APK is not public after the build. It becomes public when the version is marked as available.

**Stage, after the build.** After each upload, `Release Android to Google Play` calls the
`Stage the Android APK` workflow (`release-android-apk.yml`) with the build number:

1. Fastlane (`fastlane android apk`) downloads the universal APK of that `versionCode` from Google
   Play, with the `GOOGLE_PLAY_SERVICE_ACCOUNT_KEY` of the `release-android` environment.
2. `scripts/android-apk-release.ts stage` reads the package, the version and the build number in
   the file and checks its signature. It stops when the file is not that build.
3. The script puts the file on the draft GitHub release `android-v<version>` as
   `Boco-<version>.apk`. Only people who can write to the repository see a draft. A second build
   of a version replaces the file of the first. The release notes have the SHA-256 of the file and
   of the signing certificate.

The workflow saves no workflow artifact of the APK: each signed-in GitHub user can download the
artifacts of a public repository. The signed `.aab` of the build is such an artifact for seven days.

**Publish, when the version is marked as available.** The site offers the APK of
`MOBILE_LATEST_VERSIONS.android` (`apps/auth-api/src/server/mobile-features-config.ts`), so the APK
and Google Play give the same version. `bun run mobile:release:published android` sets that version.
When that change is on `main`, the `Publish the Android APK` workflow (`publish-android-apk.yml`)
makes the draft of that version public (`scripts/android-apk-release.ts publish`). The account
Worker deploys at the end of CI, some minutes later, so the file is there before the site links to
it. The release is a GitHub prerelease, as the remote desktop runtime releases are: a prerelease
cannot become the "latest" release, so desktop downloads and updates do not change, and the notes
of the next desktop release do not start from it. The workflow fails if the "latest" release changed.
Do not publish the draft by hand in the GitHub page with the prerelease mark cleared.

The site makes the link from the version and does not ask GitHub. So the publish workflow fails when
the version has no release: the link on the site is then dead. Stage the APK of that version, then
start `Publish the Android APK` again. `ANDROID_APK_FIRST_VERSION` in the same file hides the APK
download while it is `null` or newer than the newest Google Play version. It is `1.4.11` now.

**Play's automatic integrity protection must stay off.** With it, the APK that Google Play makes
has an installer check (`com.pairip.licensecheck`). After an install from the file, the app shows
"Get this app from Play" and does not continue. The APK of 1.4.9 was public on 2026-11-13 and showed
this. The protection is off in Play Console (Protected by Google Play > Automatic protection:
"Installer check: off") since 2026-11-16. It changes only new uploads, so builds up to 1.4.10 still have it, and
the first APK is the one of 1.4.11. Do not turn the protection on again: each APK on the site then
stops after an install.

The service account must have the Play Console permission to download the generated APKs of the
app. Without it, Google Play answers "The caller does not have permission" (run 43252109769). The
account of 2026-11-12 has it: run 43385420725 downloaded the APK of build 25.

When the stage job fails, the store build and its record are not affected. Run the failed jobs
again. To stage the APK of a bundle that Google Play already has, such as a build that you uploaded
in Play Console, start the workflow with its build number:

```bash
gh workflow run release-android-apk.yml --ref main -f version_code=<versionCode>
gh workflow run publish-android-apk.yml --ref main   # only when the site already offers this version
```

A release that is public keeps its file. To replace it with another build of the same version, add
`-f replace=true` to the first command.

A build with `upload` cleared has no APK until Google Play has its bundle. If Google Play has more
than one signing key for the app, Fastlane stops and lists them; the lane does not select one.

A phone with the APK gets over-the-air updates as a phone with the store app does. For a new store
version, Update in the app opens the `market://` link of the app. When no app on the phone opens
that link, it opens `/download/android`. Another store app can take the link and show no result
(not tested on a device); the user then downloads the APK from the site. Notifications use Firebase Cloud Messaging, so a phone with no Google Play services gets none.
See [Fastlane universal APK download](https://docs.fastlane.tools/actions/download_universal_apk_from_google_play/).

### Discord announcement

Each store gets its own post in the BO&CO Discord when users of that store can see the version.
The source is `apps/mobile/CHANGELOG.md`; the gate is production. The `Announce mobile release on
Discord` workflow (`mobile-release-announcement.yml`) runs only when you start it. After the
production deploy of a store release, run `gh workflow run mobile-release-announcement.yml --ref main`,
or select "Run the announcement workflow now" in `bun run mobile:release`. It posts a version for a
store only when the account Worker lists the version in `/v1/mobile/changelog?platform=<store>` and
gives it the newest version and the flags of `apps/auth-api/src/server/mobile-features-config.ts` in
`/v1/mobile/features`. Thus the post never comes before the deploy of the flags, the browser and
`/changelog`.

A tag `mobile-announced/v<version>/<store>` records each post. The workflow creates the tag, then
posts; a failed post removes the tag, so you can run the workflow again. A version with a tag gets no post
again. Only the newest dated version of each store gets a post, from 1.4.7 on. The desktop release
has its own post and its own workflow (`docs/RELEASING.md#discord-announcement`).

| Event | Title | Line under the title |
| --- | --- | --- |
| The first store | `Boco vx.y.z is out on iOS` | `The Android version comes out later.` |
| The second store | `Boco vx.y.z is out on Android` | `It is already out on iOS.` |
| Both stores in the same run | `Boco vx.y.z is out on iOS and Android` | none |
| The other store skipped the version | `Boco vx.y.z is out on iOS` | none |

The message mentions the `Mobile Release Pings` role, then has the title, the highlights, and one
line of links to each store that has the version and to `Full Changelog`, the version on the Mobile
tab of `/changelog`. It notifies only that role.

Before the first store has the build, select the 3 to 5 changes in the version section that have
the largest effect on users, and write them with the version in `apps/mobile/release-announcement.json`:

```json
{ "version": "x.y.z", "highlights": ["...", "...", "..."] }
```

Use the highlight rules of the desktop announcement. Both posts of a version use the same file.
Replace the highlights of the previous version; the file holds only one version. Run
`bun scripts/discord-mobile-release-announcement.ts check x.y.z` to see the posts.
`bun run mobile:release` and `bun run mobile:release:published` stop while the file is not ready,
and the Changelog workflow stops a pull request that adds a store date before the file is ready.

`bun scripts/discord-mobile-release-announcement.ts plan` shows the posts that are due and why the
others wait. To post a version again, or an older one, run
`gh workflow run mobile-release-announcement.yml --ref main -f version=x.y.z -f stores=ios -f again=true`.
For a post that you sent by hand, run
`bun scripts/discord-mobile-release-announcement.ts mark-posted x.y.z ios`, so the workflow does not send it again.

One-time setup:

1. In GitHub repository settings, create the `release-mobile` environment. Under deployment branches
   and tags, select only the `main` branch.
2. In Discord, open the settings of the announcement channel, then Integrations > Webhooks. Make a
   webhook named `Boco` with the BO&CO icon. Add its URL as the environment secret
   `DISCORD_MOBILE_RELEASE_WEBHOOK_URL`. It can be the same channel as the desktop post.
3. In Discord, turn on Developer Mode, open Server Settings > Roles, right-click `Mobile Release Pings`
   and select Copy Role ID. Add the ID as the environment variable `DISCORD_MOBILE_RELEASE_ROLE_ID`.
4. A tag ruleset must let GitHub Actions create and delete tags that start with `mobile-announced/`.

## Over-the-air updates

An over-the-air (OTA) update sends a new JavaScript bundle to the phones that have a store binary.
It needs no store review. The phones get it from BO&CO's own update server,
[`apps/mobile-updates`](../mobile-updates/README.md) at `https://updates.openbot.run`, not from EAS
Update. `expo-updates` is the client in the app.

Version 1.4.8 and earlier binaries ask Expo's server and get no update. A binary cannot change its
update server, so only a newer store version can get one.

### What an update can change

An update can change the TypeScript of `apps/mobile/src` and of the workspace packages that the app
imports, and the images and fonts that this code imports.

An update cannot change native code or native settings. Each binary has a runtime version: the
fingerprint, a hash of all that the native build reads (`fingerprint.config.js`). A phone asks only
for updates of its own runtime version, and the publish command refuses a commit whose runtime
version no store build has. A change to one of these makes a new runtime version and thus needs a
store build:

- `app.json` (also `version`), `app.config.js`, `eas.json`, `.gitignore` and the `scripts` of
  `apps/mobile/package.json`. Put a new script in the root `package.json`.
- `modules/`, `plugins/`, `certs/`, `assets/sounds`, and the assets that `app.json` names.
- A native dependency, and a file in the root `patches/` folder.
- The share extension code (`src/features/share/extension/share-sender.ts`).

`mobile:release:patch` changes `version`, so it starts a new runtime version. An update goes only to
the store version that `app.json` has now.

On a pull request, the CI job `Mobile runtime version` says when the change makes a new runtime
version. After such a change is on `main`, `main` cannot go to the current store build as an update.

### Commands

Run them from the repository root. The publish, rollout and rollback commands start the
`Mobile OTA update` workflow for the current branch, so push the branch first.

| Command | Use |
| --- | --- |
| `bun run mobile:ota:check` | Shows the runtime version of this checkout and the store builds that can get it. It changes nothing. |
| `bun run mobile:ota:publish -- --platform all --message "Fix the chat scroll"` | Publishes the current branch to all phones of the store builds that can get it. `--platform ios` or `android` selects one platform. `--rollout 10` gives it to 10% of the phones. `--dry-run` runs the checks and the guard, and publishes nothing. |
| `bun run mobile:ota:rollout -- --platform all --rollout 50` | Changes the percentage of phones that get the current update. |
| `bun run mobile:ota:rollback -- --platform all` | Takes the current update back. Phones get the earlier update again, or with `--to-embedded` the bundle in their binary. |
| `bun run mobile:ota:status` | Shows what the update server gives the phones of each store build. It changes nothing. It asks with no install ID, so during a rollout under 100% it shows the earlier update or "no update". |
| `bun run mobile:release:ota -- --base <store build tag> --platform all` | Writes the release notes of an update. See [the notes of an update](#release-notes-of-an-update). |

Add `--channel preview` to send an update to internal builds of the `preview` profile only. Such a
build has no tag, so the guard does not stop this publish: build the preview binary from the same
commit, or from a commit with the same runtime version (`mobile:ota:check` prints it).

### Publish a fix

1. Merge the fix to `main` with its note file in `changelog.d`.
2. Run `bun run mobile:ota:check`. When it names the store builds, `main` has no native change since
   those builds, and all of `main` can go out.
3. Write the notes with `bun run mobile:release:ota`, and merge that change before the publish. The
   update banner reads the notes from the account service when the update is ready on the phone; a
   phone that gets the update before the notes deploy never shows them. Wait for the
   `Deploy Cloudflare production` job of the merge, and confirm that
   `https://openbot.run/v1/mobile/changelog?platform=ios&after=<store version>` has the new section.
4. Run `bun run mobile:ota:publish -- --platform all --message "<what the update does>"`.
5. Follow the workflow in GitHub Actions. It runs the mobile lint, typecheck and tests, the guard,
   `expo export`, and the upload. Its summary names each update ID and the store builds that get it.

The `release-mobile-ota` agent skill (`.agents/skills/release-mobile-ota`) does these steps with the
checks before and after the publish.

When step 2 says that the checkout needs a store build, `main` has a native change. Then:

1. Make a branch from the commit of the store build. `mobile:ota:check` prints the command, such as
   `git switch -c mobile-hotfix/1.5.0 <commit>`. Each store build has a tag
   `mobile-build/<platform>/<version>/<build>/<runtime version>`.
2. Cherry-pick only the fix. Do not pick a commit that needs native code that the store build does
   not have: the guard cannot see that the JavaScript calls a module that is not in the binary.
3. Push the branch and publish from it, as above. The workflow runs only on `main` and on
   `mobile-hotfix/*` branches.

iOS and Android can have store builds from different commits. Publish each platform from a commit
that its store build accepts.

### Rollout and rollback

- A rollout change and a rollback do not use the runtime version of the branch. They find the store
  builds of each platform that have an update now, from the `mobile-build/` tags. So they work from
  `main` also after a native change, and `--platform all` changes each platform that has an update
  and names a platform that has none. When two store versions of one platform have an update, or for
  a build with no tag such as a `preview` build, name the binary: `--platform ios --runtime <version>`.
  `bun run mobile:ota:status` prints the runtime version of each store build.
- With `--rollout`, each install has a fixed place, so the same phones stay in the rollout while the
  percentage grows. The other phones keep the earlier update.
- A phone does not go back to an older update. So a rollback publishes the earlier bundle again as a
  new update. With no earlier update, or with `--to-embedded`, the server sends a signed instruction
  to use the bundle in the binary. A second rollback always returns to the bundle in the binary.
- A phone takes a rollback as it takes an update: the header comes, and **Update** restarts the app.
  Without the tap, the next cold start uses the earlier bundle. At a cold start, `expo-updates` on
  Android reports no pending update for a rollback, so the app fetches it again to show the header.
- `mobile:ota:rollout` and `mobile:ota:rollback` work from each branch and from a checkout that is
  not up to date. They run the workflow on `main`.
- If an update stops at launch, `expo-updates` starts the bundle in the binary and reports the update
  as failed. The server does not send that update to that phone again.
- A change reaches all phones after 30 seconds at the latest, which is the cache time of the server.

### How a phone gets an update

The app asks the server at a cold start, and again when it comes back to the foreground, at most
one time in 15 minutes (`src/features/app-update/model/app-update.ts`). The cold start counts as a
check, so to see a new update or a rollback at once, close the app fully and open it. It downloads a new bundle in
the background. The home header then shows **A new BO&CO is ready**, and **Update** restarts the
app with the new bundle. Without the tap, the next cold start uses it. The bundle is about 25 MB;
the server sends it compressed, and the phone downloads only the assets that it does not have.

**Settings → About** shows the short update ID after the version and build, and the support log
names the bundle, the channel and the runtime version.

### Release notes of an update

An update keeps the store version, so its notes get a section with a fourth number: `1.5.0.1` is the
first update of `1.5.0`.

```bash
bun run mobile:release:ota -- --base <store build tag or commit> --platform all
```

`--base` is the tag or commit of the store build, such as a `mobile-build/` tag. Name only the
platforms whose store has the version: the command stops for a platform that still reviews it, and
its heading then needs that platform when the store has the version.

The command moves only the note files in `changelog.d` that are new since `--base` into that section.
The guard has shown that this range has no native change, so no line in it needs a new binary. The
other files stay for the next store version. See
[the notes of OTA updates](changelog.d/README.md#ota-updates).

### Rules

- An update must not write data that the bundle in the binary cannot read. A rollback, or a start
  after a failed update, runs that older bundle with the data that the update wrote. This is true
  for `SecureStore` keys, files in the cache and the workspace copy.
- New code that needs a native module must check that the module is there, or use a feature flag of
  the app version (`useMobileFeature`), so that it does nothing in an older binary.
- `scripts/mobile-ota.ts` exports with `EXPO_NO_BUNDLE_SPLITTING=1`. Without it, `expo export` of
  Expo CLI 58 stops at the DOM components with `Asset not found: _expo/static/js/web/__common-…js`.
  The DOM components of an update are thus one file each, and those in a binary are split. Check the
  previews of a chat (diagram, PDF, spreadsheet, HTML page, audio) on a phone after a change to a
  DOM component.
- Do not change `updates.url`, the certificate or the key ID. Binaries with the old values would get
  no update.

### One-time setup of over-the-air updates

1. The update server: see [its README](../mobile-updates/README.md#deployment).
2. In GitHub repository settings, the `release-mobile-ota` environment has the deployment branches
   `main` and `mobile-hotfix/*`. Add required reviewers there if a second person must approve each
   publish.
3. Environment secrets of `release-mobile-ota`:
   - `MOBILE_OTA_PRIVATE_KEY`: the PEM text of the update signing key.
   - `MOBILE_OTA_R2_ACCESS_KEY_ID` and `MOBILE_OTA_R2_SECRET_ACCESS_KEY`: an R2 API token with
     **Object Read & Write** for the bucket `openbot-mobile-updates` only. The token in Cloudflare
     is `openbot-mobile-ota-publish`. The access key ID is the ID of the token, and the secret
     access key is the SHA-256 of its value.
   - `EXPO_TOKEN`: the same token as in `release-ios`. The workflow reads the public values of the
     EAS environment with it, such as the OpenPanel client. It does not use EAS Update.
   The workflow also reads the repository variable `CLOUDFLARE_ACCOUNT_ID`.
4. The release workflows make the `mobile-build/` tags. No tag rule may stop GitHub Actions from
   making them.

The signing key pair comes from `expo-updates codesigning:generate`. The certificate
`certs/certificate.pem` is public and in each binary; it is valid until November 2046. The private
key is only in the GitHub secret and in the backup of the developer who made it: it is never in the
repository or in Cloudflare. If the key is lost, no update can go to the binaries that have this
certificate. Then make a new pair, replace the certificate, and release a store build.

### Check before a store release

The release workflows stop when the binary does not have the update server, the channel, the
certificate, or the runtime version of its commit (`mobile-ota.ts verify-build`). A wrong value in a
released binary needs a new store build to correct, so also test an update before the store review
of the first version that uses this server, and after a change to `updates` in `app.json`:

1. Install the build from TestFlight and from the Play internal track.
2. Publish a small visible change with `--rollout 100`. Only the phones with this new build get it.
3. Open the app, leave it and come back after 15 minutes, or close and open it two times. Confirm
   the home header, the restart, the change, and the update ID in **Settings → About**.
4. Open a chat with a diagram, a PDF and an HTML page, to check the DOM components of the update.
5. Run `bun run mobile:ota:rollback -- --platform all` and confirm that the change goes away.

## OpenPanel product analytics

The app uses the official [`@openpanel/react-native` SDK](https://openpanel.dev/docs/sdks/react-native)
and `expo-application`, following the [React Native guide](https://openpanel.dev/guides/react-native-analytics).
The endpoint is fixed to `https://analytics.openbot.run/api`. No analytics credentials are committed.

### Production configuration

1. In the self-hosted OpenPanel dashboard, open the existing **Openbot** project used by desktop and the website.
   Do not create or select a separate **Openbot Mobile** project.
   Create a separate client for BO&CO Mobile with **write** access only. Copy its Client ID and
   Client Secret. Do not use an organization/root client or a client with read access.
2. In the Expo dashboard, open the **openbot** project → **Environment variables**, select the
   **production** environment, and add:

   | Variable | Value |
   | --- | --- |
   | `EXPO_PUBLIC_OPENPANEL_CLIENT_ID` | The mobile client's Client ID |
   | `EXPO_PUBLIC_OPENPANEL_CLIENT_SECRET` | The mobile client's write-only Client Secret |
   | `EXPO_PUBLIC_APP_ENV` | `production` |

   The production build profile also sets `EXPO_PUBLIC_APP_ENV=production`. Development and preview
   profiles set their own environment and never send events. Set the variable in the EAS environment
   too, so production OTA updates use the same gate. Keep the credentials out of development/preview.
3. Generate the next production native build through the usual approved release process. The new
   `expo-application` native dependency requires a new binary; do not send this change as an OTA
   update to a binary that lacks it. Build and deployment are separate operations, not part of setup.
4. In that build, leave **Settings → General → Privacy → Share product analytics** enabled.
   Before pairing, events stay in memory and do not appear in OpenPanel. Pair the phone.
   OpenPanel's Real-time view should then show `mobile_app_opened` and pairing events with
   `surface=mobile`, the account ID, and the email on its profile. Open a conversation and send
   a message. Confirm connection and message events, then disable the setting and confirm that new actions do not send events. Repeat on iOS and Android.

React Native requires a Client Secret according to OpenPanel's native SDK guide. In this direct
native integration it is an **embedded write credential**, not a confidential server secret.
Expo's `EXPO_PUBLIC_` values are visible in the shipped bundle. Use only a dedicated write client;
never embed a key for Export, Insights, Manage, or an BO&CO account/session. EAS visibility can hide
values in its UI but does not hide them in the app. See [OpenPanel client access levels](https://openpanel.dev/docs/api/authentication)
and [Expo environment variables](https://docs.expo.dev/guides/environment-variables/).

For a local production configuration, put the same variables in the ignored
`apps/mobile/.env.local`. Ordinary development mode still disables analytics. A missing Client ID,
missing Client Secret, non-production environment, or web runtime disables the client without
blocking the app. Tests replace native modules and the HTTP transport; they do not contact OpenPanel.

SDK 1.4.1 declares old peer ranges (`expo-application` 5–7 and `expo-constants` 14–18).
Expo SDK 58 uses the SDK number for these package versions. Keep the Expo-compatible versions
installed by `expo install`; do not downgrade them to silence that peer warning. Native verification
of both platforms is required before release.

### Event catalog

Every event has `surface=mobile`, `platform=ios|android`, `environment=production`,
`event_schema_version=9`, `app_version` and `build_number`. Operation outcomes use `result` and,
where available, `duration_ms`. Failure codes are fixed categories, never raw error text.

| Event | Meaning |
| --- | --- |
| `mobile_app_opened` | Cold start or return from background, with `signed_in`; iOS inactive overlays do not count as a new visit |
| `mobile_app_started` | From generation 7, once per cold start in the foreground: the milliseconds from the start of the JavaScript bundle load (React Native `performance.rnStartupTiming.startTime`; the native launch before it is not included) to the loaded first-screen settings (`preferences_ms`), the loaded session (`session_ms`) and the first screen without the splash cover (`content_ms`), with `signed_in`. Not sent when the app launched in the background or went to the background before the first screen, or above 10 minutes |
| `mobile_pairing_action` | Sign-in scanner opened, camera permission result, QR redemption result, scanner cancelled; `entry_point` is `qr` or `link` (a pairing link) |
| `mobile_connection_action` | Initial connection attempt, reconnection attempt, or connection lost; result, duration and bounded loading stage. From generation 5, the milliseconds from the start of the attempt to the Signal socket (`signal_socket_ms`), the Signal answer (`signal_ms`), the open data channels (`channels_ms`) and the host sign-in (`auth_ms`), when the attempt made a new peer connection; `route`, the candidate types and transports of the selected WebRTC path (for example `relay/tcp -> host/udp`; for a relay candidate, the transport from the phone to the relay); and `vpn` (`off`, `on`, `proxy` for a tunnel address in `198.18.0.0/15` as Clash-type proxy apps use, or `unknown`), also on `lost`. No address or VPN name is sent. From generation 6, `ticket_ms` (the account service answered the connection ticket), `bridge_ms` (the connection web view was ready, sent only when the attempt waited for it), `compatibility_ms` (the host answered the compatibility check) and, on the first attempt after the app started, `launch_ms` (from the start of the JavaScript bundle load, React Native `performance.rnStartupTiming.startTime`, to the start of the attempt; not sent above 10 minutes). From generation 8, `transport`: `native` when the app runtime managed the connection, `web_view` when it used the hidden connection web view. From generation 9, `route` can also be `websocket` for the encrypted WebSocket relay. Failed attempts include `failure_phase`. See the phases below. |
| `conversation_opened` | One visible-visit outcome and time to readable conversation, including cached/offline reads; failures when no readable conversation is available |
| `message_send` | Host receipt or failure, attachment count, reply flag, provider/model/reasoning metadata when known |
| `agent_input_action` | Submission of a structured prompt answer or an approval decision (`accept` or `decline`); no answer contents, command or path |
| `attachment_action` | Local file selection, upload, removal; result, count and coarse size bucket when known |
| `agent_action` | Create, update, duplicate or delete |
| `routine_action` | Create, update or delete, including enabling/disabling through update |
| `memory_action` | Create, update or delete |
| `search_action` | One summary when a search screen closes after using a query/filter; final result count, no query |
| `team_action` | Select, join or leave a server |
| `server_opened` | From generation 6, a switch to another server: `server_kind` (always `remote`), `connection_state` of the picked server at the pick (`unknown`, `connecting`, `online`, `offline` or `error`), `duration_ms` until its agent list shows while the server is online, `saved_ms` until its saved agent list shows while the server is not online yet (sent only when that came first), and `result` (`succeeded`, or `cancelled` when another server was picked first) |
| `conversation_action` | Pin/unpin or hide/unhide, including preference-save failures |
| `usage_viewed` | Open the agent Usage section or the server Usage page; `scope` is `agent` or `server` |
| `account_sign_out` | Sign-out result under the initiating account |
| `account_sign_in_started` | Email sign-in code request (also a resend); `method=email`, `result` is `code_sent` or `failed`, duration |
| `account_sign_in_completed` | Email sign-in code check; `method=email`, result, duration |
| `hosted_server_plans_action` | Hosted server plans sheet `viewed` and `closed`, or a server in setup opened (`setup_opened`); `entry_point` is `drawer` or `onboarding` when known. The mobile sheet has no purchase |
| `onboarding_step` | First-run `step` (`hello`, `server`, `agent`, `look`, `name`, `role`, `task`, `ready`) with `action` `viewed`, `next`, `back` or `skipped` |
| `onboarding_completed` | First run ended; `skipped` is true when the user skipped it |
| `notification_settings_action` | Notifications turned on or off, preview, thread replies or Live Activities switched (`enabled`), or the phone's permission prompt answered (`permission` is `granted`, `denied` or `undetermined`) |
| `live_activity_action` | The app started or ended a Live Activity or an Android Live Update; updates are not counted |
| `voice_conversation_action` | Voice mode `start`, or `end` with its duration and `turn_count`; `server_kind=remote` |
| `voice_turn` | One dictation session: result, listening time in `audio_duration_seconds`, time from stop to final text in `duration_ms`, and `transcription` (`local` or `cloud`) when known; no words |
| `agent_template_action` | Agent template install from a link; `action=installed`, `entry_point=deep_link`, result, duration |
| `analytics_preference_changed` | `enabled=false`, sent once before collection stops when the user turns analytics off; the app waits at most 2 seconds for it |

For a failed connection, `failure_phase` gives the step where the attempt stopped. The app uses the
error reference and the steps that finished. The `cause_code` field gives a fixed category for
the cause. For example, a timeout gives `timeout` and a refused sign-in gives `authentication`.
If the app cannot identify the cause, it sends `unknown`. It sends no error text or reference.

| Phase | Meaning |
| --- | --- |
| `before_signal` | The app did not finish setup or get a ticket. |
| `signal_socket` | The app tried to open the Signal socket. |
| `signal` | The app opened the socket but could not complete signaling. |
| `host_unavailable` | Signal reported that the host was unavailable. |
| `ice` | The app could not set up a WebRTC path. |
| `channels` | The app could not open the data channels. |
| `auth` | The app could not authenticate the connection. |
| `after_auth` | The app could not load the workspace after authentication, or lost a connection. |

Use a mobile activation funnel from open → successful QR redemption → successful connection →
conversation load or message send. Measure signed-in D1/D7 retention by BO&CO account ID. Eligible
pre-session events join that account after sign-in. Unclaimed and expired attempts are not sent, so
this funnel does not measure all abandoned pairing attempts.
A message receipt means the host accepted the message, not that the agent finished its work.
Connection retries are separate attempts; countdown ticks and background suspension are not failures.

The app does not emit host `system_turn_*` events again. Host lifecycle remains attributed to the
host owner and does not identify which client started the work. Analytics does not change Team API.

The local phone-wide preference is loaded before SDK creation. If it cannot be read, collection
stays off. Opt-out clears pending events and blocks later sends; it cannot retract a request already
sent. Account changes reset identity in order, and late results from an old account are discarded.
Error notifications and failed-action diagnostics use a persistent local queue. Other product
events still have no disk queue. Transport failures can lose those product events, and collection
never blocks product actions. Session replay, automatic screen capture, route IDs, QR values, tokens,
file names, contents, URLs and raw errors are excluded. The SDK's Android referrer and path metadata
are removed again at the final send filter. Account ID and normalized email identify the profile;
email is not an event property. The phone preference is independent of desktop/host analytics.

Pre-session events stay in memory for at most 30 minutes from the first buffered event, with a
limit of 100 events (the oldest is removed when full). Session creation sends eligible events once,
with their original timestamps, after identifying the account. Reconnects do not replay them.
Opt-out and process exit discard the buffer. Sign-out ends the previous account's operation scopes;
new signed-out activity can be claimed by the next sign-in. There is no disk queue.
Existing anonymous events already sent by older builds are not reassigned by this fix.
If mobile credentials belong to another project, replace both production variables with credentials
for a write-only client in **Openbot**, then ship a build or compatible update with those values.

Mobile schema generation 2 adds safe error diagnostics. Native error alerts and chat send errors
emit `notification_shown`; existing failed actions emit a separate `client_operation_failed`.
Only fixed cause, source, operation, and provider/model fields are sent. No alert text is sent.

Mobile schema generation 3 adds sign-in, hosted server plans, first-run, notification settings,
Live Activity, voice, agent template and opt-out events, `entry_point` on pairing, and `scope` on
`usage_viewed`. The generation comes from `ANALYTICS_GENERATIONS.mobile` in `@openbot/telemetry`.
The file queue holds at most 1,000 reports, 1 MiB, and seven days, and sends only after a local
write succeeds. Foreground and host reconnection trigger retries. Opt-out and account changes
clear this queue. See [the analytics contract](../../ANALYTICS.md#reliable-error-reports).
