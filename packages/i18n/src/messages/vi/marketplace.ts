import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/marketplace";

export const messages = {
  "marketplace.category.coding": "Mã hóa",
  "marketplace.category.design": "Thiết kế",
  "marketplace.category.dataAnalytics": "Dữ liệu & Phân tích",
  "marketplace.category.documents": "Tài liệu",
  "marketplace.category.productivity": "Năng suất",
  "marketplace.category.research": "Nghiên cứu",
  "marketplace.category.automation": "Tự động hóa",
  "marketplace.category.other": "Khác",
  "marketplace.loadFailed": "Không thể tải thị trường.",
  "marketplace.loading.skills": "Đang tải kỹ năng",
  "marketplace.loading.agents": "tác nhân tải",
  "marketplace.noMatch.skills": "Không có kỹ năng phù hợp với tìm kiếm này.",
  "marketplace.noMatch.agents": "Không có tác nhân phù hợp với tìm kiếm này.",
  "marketplace.loadMore": "Tải thêm",
  "marketplace.version": "Phiên bản {version}",
  "marketplace.title": "Kho ứng dụng",
  "marketplace.kinds": "Các loại nội dung trên thị trường",
  "marketplace.tab.agents": "Tác nhân",
  "marketplace.tab.skills": "Kỹ năng",
  "marketplace.description.apps": "Kết nối các công cụ và dịch vụ mà tác nhân của bạn làm việc cùng.",
  "marketplace.description.agents": "Các tác nhân làm sẵn với các hướng dẫn và kỹ năng riêng của họ.",
  "marketplace.description.skills": "Hướng dẫn dạy cho tác nhân một nhiệm vụ hoặc một công cụ.",
  "marketplace.plugins.missing": "Plugin này không có trong danh mục BO&CO.",
  "marketplace.agents.loadingDetail": "Đang tải chi tiết tác nhân…",
  "marketplace.agents.skills": "Kỹ năng",
  "marketplace.agents.routines": "Thói quen",
  "marketplace.agents.routineInactive": "Không hoạt động",
  "marketplace.agents.by": "bởi {name}",
  "marketplace.agents.routineCount": { one: "thói quen {count}", other: "Các thói quen {count}" },
  "marketplace.agents.yours": "Tác nhân của bạn",
  "marketplace.agents.all": "Tất cả tác nhân",
  "marketplace.agents.missing": "tác nhân này không có trong Marketplace.",
  "marketplace.agents.trust.reviewed":
    "Được tạo bởi một người dùng BO&CO khác. BO&CO đã xem xét nó trước khi nó đi vào hoạt động.",
  "marketplace.agents.trust.reviewedBeforeAdd":
    "Được tạo bởi một người dùng BO&CO khác. BO&CO đã xem xét nó trước khi nó đi vào hoạt động. Nó có thể hành động thay mặt bạn sau khi được thêm vào.",
  "marketplace.agents.trust.pending": "Được chia sẻ bởi người tạo ra nó trước khi BO&CO xem xét nó.",
  "marketplace.agents.trust.pendingBeforeAdd":
    "Được chia sẻ bởi người tạo ra nó trước khi BO&CO xem xét nó. Nó có thể hành động thay mặt bạn sau khi được thêm vào.",
  "marketplace.agents.source.pending": "Chưa được xem xét",
  "marketplace.skill.loading": "Đang tải kỹ năng",
  "marketplace.try.readFailed": "BO&CO không thể đọc được kỹ năng của đặc vụ này. Hãy thử lại.",
  "marketplace.try.enable": "Kích hoạt kỹ năng này trong cài đặt tác nhân để thử nó.",
  "marketplace.try.repair": "Hãy sửa kỹ năng này trong cài đặt tác nhân để thử.",
  "marketplace.try.update": "Cập nhật kỹ năng này để thử phiên bản này.",
  "marketplace.try.composerUnavailable": "Nhà soạn nhạc tác nhân không có sẵn.",
  "marketplace.open": "Mở {name}",
  "marketplace.tab.apps": "Ứng dụng",
  "marketplace.crumbs.label": "Vị trí",
  "marketplace.search.label": "Tìm kiếm trên thị trường",
  "marketplace.search.placeholder": "Tìm kiếm",
  "marketplace.installs": { one: "Cài đặt {installs}", other: "Số lượt cài đặt {installs}" },
  "marketplace.filter.clear": "Xóa bộ lọc",
  "marketplace.noMatch.apps": "Không có ứng dụng nào phù hợp với tìm kiếm này.",
  "marketplace.noMatch.filters": "Không có gì phù hợp với các bộ lọc.",
  "marketplace.noMatch.showAgents": { one: "Hiển thị tác nhân {count}", other: "Hiển thị tác nhân {count}" },
  "marketplace.noMatch.showApps": { one: "Hiển thị ứng dụng {count}", other: "Hiển thị ứng dụng {count}" },
  "marketplace.noMatch.showSkills": { one: "Thể hiện kỹ năng {count}", other: "Thể hiện kỹ năng {count}" },
  "marketplace.empty.agents": "Chưa có tác nhân nào trên thị trường.",
  "marketplace.empty.apps": "Chưa có ứng dụng nào trên thị trường.",
  "marketplace.empty.skills": "Chưa có kỹ năng nào trên thị trường.",
  "marketplace.properties.creator": "Người sáng tạo",
  "marketplace.properties.category": "Danh mục",
  "marketplace.properties.version": "Phiên bản",
  "marketplace.properties.updated": "Đã cập nhật",
  "marketplace.properties.installs": "Số lượt cài đặt",
  "marketplace.agent.add": "Thêm",
  "marketplace.agent.addNamed": "Thêm {name}",
  "marketplace.agent.addAgent": "Thêm tác nhân",
  "marketplace.agent.added": "Đã thêm",
  "marketplace.agent.updateAvailable": "Đã có bản cập nhật",
  "marketplace.agent.update": "Cập nhật",
  "marketplace.agent.openChat": "Mở trò chuyện",
  "marketplace.agentUpdate.title": "Cập nhật {name}?",
  "marketplace.agentUpdate.body": {
    one: "Kỹ năng {count} có những thay đổi cục bộ. Nó vẫn giữ nguyên trừ khi bạn chọn Thay thế.",
    other: "Kỹ năng {count} có những thay đổi cục bộ. Chúng vẫn giữ nguyên trừ khi bạn chọn Thay thế.",
  },
  "marketplace.agentUpdate.listLabel": "Kỹ năng với những thay đổi cục bộ",
  "marketplace.agentUpdate.keep": "Những thay đổi của bạn vẫn còn",
  "marketplace.agentUpdate.lost": "Những thay đổi của bạn sẽ bị mất",
  "marketplace.agentUpdate.choiceLabel": "Giữ hoặc thay thế {name}",
  "marketplace.agentUpdate.keepOption": "Giữ",
  "marketplace.agentUpdate.replace": "Thay thế",
  "marketplace.agentUpdate.others": {
    one: "{count} kỹ năng khác cũng được cập nhật.",
    other: "{count} các kỹ năng khác cũng được cập nhật.",
  },
  "marketplace.agentUpdate.confirm": "Cập nhật tác nhân",
  "marketplace.app.connect": "Kết nối",
  "marketplace.app.reconnect": "Kết nối lại",
  "marketplace.app.connectNamed": "Kết nối {name}",
  "marketplace.app.reconnectNamed": "Kết nối lại {name}",
  "marketplace.app.connected": "Đã kết nối",
  "marketplace.app.attention": "Cần chú ý",
  "marketplace.app.partialTitle": "{name} chưa hoàn thành",
  "marketplace.app.partialDescription":
    "Một số ứng dụng hoặc kỹ năng của nó chưa được cài đặt. Kết nối lại cài đặt chúng.",
  "marketplace.app.pausedTitle": "{name} bị tắt",
  "marketplace.app.pausedDescription": "tác nhân không nhận được công cụ của {name}. Kết nối lại sẽ bật nó lên.",
  "marketplace.app.notConnected": "Không được kết nối",
  "marketplace.app.paused": "Đã tạm dừng",
  "marketplace.app.custom": "máy chủ MCP",
  "marketplace.app.githubTagline": "Kho lưu trữ, vấn đề và yêu cầu kéo",
  "marketplace.app.onePasswordTagline": "Đăng nhập vào các trang web bằng thông tin đăng nhập bạn chia sẻ",
  "marketplace.app.slackTagline": "Đề cập và tin nhắn trực tiếp trong Slack",
  "marketplace.app.discordTagline": "Đề cập và tin nhắn trực tiếp trong Discord",
  "marketplace.app.telegramTagline": "Nhóm và trò chuyện trực tiếp trong Telegram",
  "marketplace.app.whatsappTagline": "Cuộc trò chuyện của riêng bạn và những người bạn cho phép trong WhatsApp",
  "marketplace.app.bitwardenTagline": "Đăng nhập vào các trang web có thông tin đăng nhập từ thư mục dùng chung",
  "marketplace.app.protonPassTagline": "Đăng nhập vào các trang web có thông tin đăng nhập từ kho chung",
  "marketplace.xApp.title": "X",
  "marketplace.xApp.tagline": "Trả lời bài đăng trên X bằng @openbot_ và một tác nhân sẽ thực hiện công việc đó",
  "marketplace.xApp.description":
    "X thêm một tác nhân, còn được gọi là X, vào máy chủ này. Trên X, trả lời bất kỳ bài đăng nào và đề cập đến @openbot_ với nội dung bạn muốn: tóm tắt, dịch, soạn thảo câu trả lời, lưu ghi chú hoặc đặt lời nhắc. Tiện ích mở rộng BO&CO dành cho Chrome sẽ đọc bài đăng và gửi nó đến tác nhân X và X đăng câu trả lời của bạn như bình thường. Câu trả lời đang chờ trong cuộc trò chuyện X ở BO&CO. Tác nhân X không bao giờ đăng, thích, theo dõi hoặc gửi tin nhắn trên X.",
  "marketplace.xApp.developer": "BO&CO",
  "marketplace.xApp.notSetUp": "Chưa thiết lập",
  "marketplace.xApp.setUp": "thiết lập",
  "marketplace.xApp.howTitle": "Nó hoạt động như thế nào",
  "marketplace.xApp.howReplyTitle": "Trả lời X.",
  "marketplace.xApp.howReply":
    "Trả lời bất kỳ bài đăng nào và đề cập đến @openbot_ với nội dung bạn muốn, ví dụ: “@openbot_ tóm tắt điều này”.",
  "marketplace.xApp.howSendTitle": "Phần mở rộng sẽ gửi nó.",
  "marketplace.xApp.howSend":
    "BO&CO dành cho Chrome đọc bài đăng và các bài đăng phía trên bài đăng đó rồi gửi chúng đến tác nhân X. X đăng câu trả lời của bạn như thường lệ.",
  "marketplace.xApp.howWorkTitle": "X thực hiện công việc.",
  "marketplace.xApp.howWork":
    "Câu trả lời đang chờ trong cuộc trò chuyện X ở BO&CO. Không có gì từ BO&CO hiển thị trên X.",
  "marketplace.xApp.agentTitle": "Tác nhân",
  "marketplace.xApp.agentDescription": "X trả lời từng bài đăng mà bạn gửi từ X trong cuộc trò chuyện riêng của X.",
  "marketplace.xApp.extensionTitle": "Trong Chrome",
  "marketplace.xApp.extensionDescription": "X chỉ hoạt động thông qua tiện ích mở rộng BO&CO dành cho Chrome.",
  "marketplace.xApp.extensionName": "BO&CO dành cho Chrome",
  "marketplace.xApp.extensionNote":
    "Mở bảng điều khiển bên của nó và đăng nhập vào máy chủ này. Nó chỉ đọc một bài đăng khi bạn trả lời bằng @openbot_.",
  "marketplace.xApp.getExtension": "Nhận tiện ích mở rộng",
  "marketplace.xApp.stepExtension": "Tiện ích mở rộng",
  "marketplace.xApp.stepAgent": "Tác nhân",
  "marketplace.xApp.next": "Tiếp theo",
  "marketplace.xApp.extensionStepTitle": "Thêm BO&CO vào Chrome",
  "marketplace.xApp.extensionStepDescription":
    "Tiện ích mở rộng đọc bài đăng trên X khi bạn trả lời bằng @openbot_ và gửi nó đến máy chủ này.",
  "marketplace.xApp.extensionStepStore": "Mở trang BO&CO trong Cửa hàng Chrome trực tuyến",
  "marketplace.xApp.extensionStepAdd": "Nhấp vào Thêm vào Chrome",
  "marketplace.xApp.extensionStepSignIn": "Mở bảng điều khiển bên BO&CO và đăng nhập vào máy chủ này",
  "marketplace.xApp.agentStepTitle": "Thêm tác nhân X",
  "marketplace.xApp.agentStepDescription": "X nhận các bài đăng mà bạn gửi từ X. BO&CO thêm nó vào máy chủ này.",
  "marketplace.xApp.agentDoesReceive": "Nhận từng bài đăng mà bạn trả lời trên X bằng @openbot_",
  "marketplace.xApp.agentDoesWork": "Tóm tắt, dịch, soạn thảo câu trả lời, lưu ghi chú và đặt lời nhắc",
  "marketplace.xApp.agentDoesNoPost":
    "Không bao giờ đăng bài trên X: câu trả lời đang chờ trong cuộc trò chuyện của nó",
  "marketplace.xApp.addAgent": "Thêm tác nhân",
  "marketplace.xApp.doneTitle": "X đã sẵn sàng",
  "marketplace.xApp.doneDescription":
    "Trả lời bài đăng trên X và đề cập đến @openbot_. Câu trả lời đang chờ trong cuộc trò chuyện X.",
  "marketplace.app.onePasswordCategory": "Quản lý đăng nhập và thông tin xác thực",
  "marketplace.app.yourApps": "Ứng dụng của bạn",
  "marketplace.app.off": "Tắt",
  "marketplace.app.addCustom": "Thêm tùy chỉnh",
  "marketplace.app.server": "Máy chủ",
  "marketplace.app.command": "Lệnh",
  "marketplace.app.address": "Địa chỉ",
  "marketplace.app.disconnect.title": "Ngắt kết nối {name}",
  "marketplace.app.disconnect.description":
    "Xóa {name} và các kỹ năng của nó khỏi máy tính này. Bạn có thể kết nối lại sau.",
  "marketplace.app.disconnect.action": "Ngắt kết nối",
  "marketplace.app.remove.title": "Xóa máy chủ",
  "marketplace.app.remove.description":
    "Các tác nhân của bạn không còn thể sử dụng máy chủ này. Cấu hình của nó đã bị xóa.",
  "marketplace.app.remove.action": "Gỡ bỏ",
  "marketplace.app.remove.confirmTitle": "Loại bỏ {name}?",
  "marketplace.app.remove.keep": "Giữ lại",
  "marketplace.app.replace.title": "Thay thế {server}?",
  "marketplace.app.replace.description":
    "Bạn đã có một máy chủ tên {server}, nhưng nó không phải là {name}. Bạn có muốn thay thế nó bằng {name}? Cấu hình và các khóa đã lưu của nó sẽ bị xóa.",
  "marketplace.app.replace.action": "Thay thế",
  "marketplace.app.connection": "Kết nối",
  "marketplace.app.access.use": "Được sử dụng",
  "marketplace.app.access.noAgents": "Không có tác nhân",
  "marketplace.app.access.agentsOf": "Tác nhân có thể sử dụng {name}",
  "marketplace.app.access.chooseAgents": "{name}: {summary}. Chọn tác nhân",
  "marketplace.app.access.level": "Truy cập của {role} đến {name}",
  "marketplace.app.setup.account": "Đăng nhập bằng tài khoản {name} của bạn trên trình duyệt.",
  "marketplace.app.setup.key": "Cần khóa API từ tài khoản {name} của bạn.",
  "marketplace.app.setup.keySaved": "{field} được lưu trên {host}.",
  "marketplace.app.account.removeDescription": "BO&CO xóa thông tin đăng nhập của tài khoản này trên {host}.",
  "marketplace.app.setup.desktop": "Chạy trong ứng dụng máy tính để bàn {name} tại {address}.",
  "marketplace.app.setup.desktopConnected": "Đã kết nối với {address}.",
  "marketplace.app.setup.open": "Không cần đăng nhập hoặc chìa khóa.",
  "marketplace.app.blocked.update":
    "{host} chạy phiên bản BO&CO cũ hơn không thể kết nối ứng dụng. Cập nhật BO&CO trên {host} hoặc yêu cầu chủ sở hữu cập nhật.",
  "marketplace.app.blocked.member":
    "Chỉ chủ sở hữu hoặc quản trị viên của {host} mới có thể kết nối các ứng dụng ở đó. Yêu cầu một trong số họ kết nối {name} hoặc cập nhật BO&CO trên {host} để các thành viên có thể kết nối ứng dụng.",
  "marketplace.app.blocked.mac": "{name} chỉ hoạt động trên máy Mac chạy BO&CO.",
  "marketplace.app.connectAgain": "Kết nối lại",
  "marketplace.app.automation.askOnInstall": "Yêu cầu quyền truy cập macOS khi cài đặt",
  "marketplace.app.automation.title": "Truy cập vào các ứng dụng của Apple",
  "marketplace.app.automation.description":
    "macOS hiển thị một lời nhắc cho mỗi ứng dụng. Ứng dụng đã đóng sẽ mở ra trong giây lát rồi thoát.",
  "marketplace.app.automation.request": "Yêu cầu quyền truy cập",
  "marketplace.app.automation.allowed": "BO&CO hiện có thể kiểm soát tất cả các ứng dụng của Apple.",
  "marketplace.app.automation.refused":
    "macOS không cấp quyền truy cập vào {apps}. Cho phép BO&CO trong Cài đặt hệ thống > Quyền riêng tư & Bảo mật > Tự động hóa.",
  "marketplace.app.automation.failed": "BO&CO không thể hỏi macOS về {apps}. Hãy thử lại.",
  "marketplace.app.automation.app.calendar": "Lịch",
  "marketplace.app.automation.app.contacts": "Danh bạ",
  "marketplace.app.automation.app.mail": "Thư",
  "marketplace.app.automation.app.notes": "Ghi chú",
  "marketplace.app.automation.app.reminders": "Lời nhắc",
  "marketplace.app.automation.app.messages": "Tin nhắn",
  "marketplace.app.automation.app.safari": "Safari",
  "marketplace.app.signInTitle": "Đăng nhập lại vào {name}",
  "marketplace.app.signInDescription":
    "{name} đã từ chối đăng nhập đã lưu. tác nhân của bạn không thể sử dụng nó cho đến khi bạn đăng nhập lại.",
  "marketplace.plugin.aave.tagline": "Dữ liệu và giao dịch Aave",
  "marketplace.plugin.aave.description":
    "Aave giúp người dùng khám phá thị trường Aave V3 và V4 trực tiếp, xem xét vị trí ví và quản trị DAO, mô phỏng các hành động cho vay và chuẩn bị các giao dịch không giám sát. Mọi giao dịch đều được trả về không có chữ ký: plugin đọc thị trường và viết lệnh gọi, đồng thời ví sẽ ở lại với người dùng.",
  "marketplace.plugin.aave.app":
    "Thị trường V3 và V4 trực tiếp, vị trí ví, quản trị DAO và các giao dịch được chuẩn bị trên một máy chủ MCP.",
  "marketplace.plugin.aave.prompt.stablecoinYield":
    "Tôi có thể kiếm được nhiều tiền nhất từ ​​stablecoin trên Aave ngay bây giờ ở đâu?",
  "marketplace.plugin.aave.prompt.usdcRates":
    "Hiện tại, cái nào trả nhiều tiền hơn cho USDC, Aave V3 hay V4 trên Ethereum?",
  "marketplace.plugin.aave.prompt.healthFactor":
    "Yếu tố sức khỏe của 0x0a42b2f3a0d54157dbd7cc346335a4f1909fc02c là gì và còn bao lâu nữa mới bị thanh lý?",
  "marketplace.plugin.t3Code.tagline": "Bắt đầu và theo dõi các chủ đề Mã T3",
  "marketplace.plugin.t3Code.description":
    "Hãy để các tác nhân bắt đầu các chuỗi Mã T3 trong dự án của bạn, đợi họ và đọc kết quả của họ. Mã T3 quyết định những gì BO&CO có thể làm: Chỉ đọc, Được giám sát hoặc Truy cập đầy đủ.",
  "marketplace.plugin.t3Code.app": "Chủ đề, dự án và mô hình của môi trường Mã T3.",
  "marketplace.plugin.t3Code.prompt.launch": "Bắt đầu một chuỗi Mã T3 trong dự án của tôi để khắc phục lỗi kiểm tra.",
  "marketplace.plugin.t3Code.prompt.wait": "Đợi chuỗi Mã T3 của tôi kết thúc và cho tôi biết chuỗi nào cần phản hồi.",
  "marketplace.plugin.t3Code.prompt.list": "Những chủ đề mã T3 nào hiện đang chạy?",
  "marketplace.t3Code.steps": "Các bước",
  "marketplace.t3Code.step.where": "Nó chạy ở đâu",
  "marketplace.t3Code.step.signIn": "Đăng nhập",
  "marketplace.t3Code.step.agents": "Tác nhân",
  "marketplace.t3Code.where.title": "Mã T3 chạy ở đâu?",
  "marketplace.t3Code.where.description": "BO&CO kết nối với máy chủ MCP của Mã T3 đó.",
  "marketplace.t3Code.where.choice": "Nơi mã T3 chạy",
  "marketplace.t3Code.where.here": "Máy tính này",
  "marketplace.t3Code.where.server": "Máy chủ {name}",
  "marketplace.t3Code.where.found": "Đã tìm thấy",
  "marketplace.t3Code.where.looking": "đang tìm kiếm",
  "marketplace.t3Code.where.notRunning": "Không chạy",
  "marketplace.t3Code.where.foundHint": "{address} · phiên bản {version}",
  "marketplace.t3Code.where.notRunningHint": "Mở Code T3 trên máy tính này để sử dụng tại đây.",
  "marketplace.t3Code.where.notRunningServerHint": "Bắt đầu Mã T3 trên {name} để sử dụng mã đó ở đó.",
  "marketplace.t3Code.where.other": "Một máy tính khác",
  "marketplace.t3Code.where.otherHint": "Sử dụng URL MCP của nó từ Mã T3 > Cài đặt > Chia sẻ và truy cập.",
  "marketplace.t3Code.where.address": "URL MCP",
  "marketplace.t3Code.where.invalid": "Dán URL MCP mà Mã T3 hiển thị.",
  "marketplace.t3Code.where.notSecure":
    "Đăng nhập cần có địa chỉ https. Bật T3 Connect trong Mã T3 và sử dụng URL MCP của nó.",
  "marketplace.t3Code.agents.title": "Chọn tác nhân sử dụng mã T3",
  "marketplace.t3Code.agents.description":
    "Chỉ những tác nhân này mới có được công cụ Mã T3. Bạn có thể thay đổi điều này sau trên trang này.",
  "marketplace.t3Code.agents.label": "tác nhân được sử dụng mã T3",
  "marketplace.plugin.canva.tagline": "Kiểu dáng, tài sản và xuất khẩu",
  "marketplace.plugin.canva.description":
    "Canva cho phép người dùng tạo và chỉnh sửa thiết kế bằng từ ngữ, tìm kiếm thư viện thiết kế của riêng họ, tải lên và sắp xếp nội dung, xuất theo định dạng mà kênh cần và để lại nhận xét về tác phẩm. Mỗi người dùng đăng nhập vào tài khoản Canva của riêng họ và tác nhân có thể làm những gì tài khoản đó có thể làm.",
  "marketplace.plugin.canva.app":
    "Tạo và chỉnh sửa thiết kế, tìm kiếm thư viện, quản lý tài sản và thương hiệu, xuất và nhận xét trên một máy chủ MCP.",
  "marketplace.plugin.canva.prompt.recentDesign": "Cho tôi xem thiết kế Canva được chỉnh sửa gần đây nhất của tôi.",
  "marketplace.plugin.canva.prompt.socialResize":
    "Thay đổi kích thước áp phích ra mắt của tôi cho Instagram và xuất cả hai dưới dạng PNG.",
  "marketplace.plugin.canva.prompt.deckFromNotes":
    "Biến những ghi chú phát hành này thành bản trình bày Canva gồm sáu slide.",
  "marketplace.plugin.linear.tagline": "Các vấn đề và phân loại dự án",
  "marketplace.plugin.linear.description":
    "Tuyến tính cho phép tác nhân liệt kê các vấn đề được chỉ định, phân loại tồn đọng, cập nhật trạng thái và soạn thảo các vấn đề mới trong không gian làm việc mà tài khoản đã đăng nhập thuộc về. Mỗi người dùng đăng nhập vào tài khoản Tuyến tính của riêng họ thông qua trình duyệt.",
  "marketplace.plugin.linear.app":
    "Tìm kiếm, phân loại, cập nhật trạng thái và tạo vấn đề trên máy chủ MCP của Linear bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.linear.prompt.myWeek": "Tuần này tôi được giao nhiệm vụ gì?",
  "marketplace.plugin.linear.prompt.backlog": "Phân loại tồn đọng: cái gì đã cũ, bị chặn hoặc thiếu chủ sở hữu?",
  "marketplace.plugin.linear.prompt.newIssue": "Gửi sự cố về sự cố trong hàng đồng bộ hóa bằng các bước sao chép.",
  "marketplace.plugin.notion.tagline": "Tài liệu và cơ sở kiến thức",
  "marketplace.plugin.notion.description":
    "Notion cho phép tác nhân đọc và viết trang, tìm kiếm không gian làm việc cũng như lưu giữ các ghi chú và thông số cuộc họp ở nơi nhóm đã làm việc. Mỗi người dùng đăng nhập vào tài khoản Notion của riêng họ thông qua trình duyệt.",
  "marketplace.plugin.notion.app":
    "Tìm kiếm trang, đọc, viết và điều hướng không gian làm việc trên máy chủ MCP của Notion khi đăng nhập vào trình duyệt.",
  "marketplace.plugin.notion.prompt.findSpec": "Tìm thông số khởi chạy hiện tại và tóm tắt các câu hỏi mở.",
  "marketplace.plugin.notion.prompt.meetingNotes":
    "Biến những dấu đầu dòng này thành một ghi chú cuộc họp có cấu trúc trong không gian nhóm của tôi.",
  "marketplace.plugin.notion.prompt.updateDoc":
    "Cập nhật tài liệu giới thiệu với danh sách kiểm tra bản phát hành mới.",
  "marketplace.plugin.cobrain.tagline": "Bộ nhớ dùng chung cho các tác nhân AI của bạn",
  "marketplace.plugin.cobrain.description":
    "Cobrain là bộ nhớ Markdown mà mọi AI bạn kết nối đều có thể đọc và ghi. Tác nhân tải ngữ cảnh của khách hàng hoặc dự án trước khi làm việc, tìm kiếm các ghi chú và quyết định trong quá khứ, đồng thời lưu những gì họ học được để chuỗi tiếp theo bắt đầu ở nơi chuỗi cuối cùng kết thúc. Mỗi người dùng đăng nhập vào tài khoản Cobrain của riêng họ.",
  "marketplace.plugin.cobrain.app": "Đọc, tìm kiếm và viết ghi chú trong não Cobrain của bạn trên một máy chủ MCP.",
  "marketplace.plugin.cobrain.prompt.startSession":
    "Tải ngữ cảnh Cobrain của tôi cho dự án này trước khi chúng ta bắt đầu.",
  "marketplace.plugin.cobrain.prompt.searchDecision":
    "Tìm kiếm ghi chú Cobrain của tôi để biết những gì chúng tôi đã quyết định về giá cả.",
  "marketplace.plugin.cobrain.prompt.saveNote":
    "Lưu ghi chú trong Cobrain về những gì chúng tôi đã làm hôm nay và những gì còn lại.",
  "marketplace.plugin.honcho.tagline": "Bộ nhớ của bạn trên các công cụ AI",
  "marketplace.plugin.honcho.description":
    "Honcho của Plastic Labs mang đến cho các tác nhân ký ức lâu dài về bạn mà các công cụ AI khác mà bạn kết nối có thể chia sẻ. Các tác nhân lưu lại những gì họ học được và Honcho dựa vào đó để xây dựng mô hình về sở thích, mục tiêu và cách làm việc của bạn. Các tác nhân đặt câu hỏi trước khi bắt đầu. Các tác nhân BO&CO cũng giữ bộ nhớ riêng của họ; Honcho là bộ nhớ theo bạn đến các công cụ khác. Tin nhắn mà tác nhân lưu sẽ được chuyển đến tài khoản Honcho của bạn.",
  "marketplace.plugin.honcho.app":
    "Lưu và truy vấn bộ nhớ dài hạn trong không gian làm việc Honcho của bạn trên một máy chủ MCP.",
  "marketplace.plugin.honcho.prompt.recall":
    "Hãy hỏi Honcho xem họ biết gì về cách tôi thích làm việc trước khi chúng ta bắt đầu.",
  "marketplace.plugin.honcho.prompt.save": "Lưu các quyết định từ chủ đề này vào Honcho.",
  "marketplace.plugin.honcho.prompt.preferences":
    "Honcho nói gì về phong cách viết của tôi? Hãy sử dụng nó cho bản dự thảo này.",
  "marketplace.plugin.honcho.hint.apiKey": "Tạo khóa tại app.honcho.dev.",
  "marketplace.plugin.hindsight.tagline": "Trí nhớ học theo thời gian",
  "marketplace.plugin.hindsight.description":
    "Hindsight của Vectorize mang đến cho các tác nhân trí nhớ dài hạn trong Hindsight Cloud. Các tác nhân lưu giữ các sự kiện và sự kiện, nhớ lại chúng theo ý nghĩa, thời gian và thực thể, rồi phản ánh về chúng để hình thành các mô hình tinh thần. Ký ức được lưu giữ trong ngân hàng và các tác nhân có thể tạo ngân hàng cho từng dự án hoặc mỗi người. Các tác nhân BO&CO cũng giữ bộ nhớ riêng của họ; Nhận thức muộn màng là bộ nhớ mà các công cụ AI khác mà bạn kết nối có thể chia sẻ. Những gì tác nhân giữ lại sẽ được chuyển vào tài khoản Hindsight Cloud của bạn.",
  "marketplace.plugin.hindsight.app":
    "Giữ lại, gọi lại và phản ánh những kỷ niệm trong ngân hàng Hindsight Cloud của bạn trên một máy chủ MCP.",
  "marketplace.plugin.hindsight.prompt.recall":
    "Hãy nhớ lại từ Hindsight những gì chúng ta biết về dự án này trước khi bắt đầu.",
  "marketplace.plugin.hindsight.prompt.retain": "Giữ lại các quyết định và câu hỏi mở từ chủ đề này trong Hindsight.",
  "marketplace.plugin.hindsight.prompt.reflect":
    "Hãy suy ngẫm về những ký ức Nhận thức muộn màng của tôi: bạn thấy những khuôn mẫu nào trong tháng làm việc cuối cùng của tôi?",
  "marketplace.plugin.hindsight.hint.apiKey": "Tạo khóa trên trang Kết nối của Hindsight Cloud.",
  "marketplace.plugin.figma.tagline": "Thiết kế và nguyên mẫu",
  "marketplace.plugin.figma.description":
    "Figma cho phép các tác nhân đọc các tệp thiết kế, kiểm tra các thành phần, kiểu dáng và biến số cũng như chuyển giao các thông số kỹ thuật sản xuất cho các kỹ sư. Nó kết nối với máy chủ MCP trong ứng dụng máy tính để bàn Figma trên máy tính này. Máy chủ chỉ có thể đọc thiết kế; hỗ trợ viết đang được tiến hành.",
  "marketplace.plugin.figma.app":
    "Thiết kế bối cảnh, siêu dữ liệu, biến và ảnh chụp màn hình trên máy chủ MCP trong ứng dụng máy tính để bàn Figma. Hiện tại chỉ đọc.",
  "marketplace.plugin.figma.prompt.handoff": "Bàn giao tệp kiểm tra: liệt kê màn hình, thành phần và kiểu dáng.",
  "marketplace.plugin.figma.prompt.audit": "Kiểm tra tệp này để tìm khoảng cách và cách sử dụng màu không nhất quán.",
  "marketplace.plugin.figma.prompt.assets": "Trích xuất các biểu tượng tiếp thị ở mức 2x cho gói ứng dụng.",
  "marketplace.plugin.paper.tagline": "Sử dụng Paper Desktop",
  "marketplace.plugin.paper.description":
    "Paper cho phép các tác nhân đọc và ghi tệp thiết kế mở trong Paper Desktop: kiểm tra các bản vẽ nghệ thuật, các lựa chọn, kiểu được tính toán, JSX và mã thông báo, đồng thời tạo hoặc thay đổi khung, văn bản và kiểu. Cài đặt Paper Desktop, mở nó một lần và mở một tệp trước khi bắt đầu. BO&CO khởi động Paper CLI mà Paper Desktop cài đặt. Giấy không cần chìa khóa. Công cụ ghi sẽ thay đổi tệp đang mở, vì vậy hãy xem lại từng lần ghi trước khi bạn phê duyệt.",
  "marketplace.plugin.paper.app":
    "Đọc và ghi tệp Paper Desktop đang mở, qua máy chủ MCP cục bộ mà Paper CLI chuyển tiếp. Cần Paper Desktop với một tập tin đang mở.",
  "marketplace.plugin.paper.prompt.implement":
    "Triển khai khung Giấy đã chọn trong cơ sở mã này bằng các quy ước mã của chúng tôi.",
  "marketplace.plugin.paper.prompt.codeToDesign":
    "Sử dụng các kiểu trong kho lưu trữ này và thiết kế trang cài đặt trong Paper.",
  "marketplace.plugin.paper.prompt.tokens":
    "Liệt kê các mã thông báo thiết kế trong tệp Giấy đang mở và so sánh chúng với chủ đề của chúng tôi.",
  "marketplace.plugin.paperCloud.tagline": "Không cần Paper Desktop",
  "marketplace.plugin.paperCloud.description":
    "Paper cho phép tác nhân đọc và chỉnh sửa tệp thiết kế Paper: xem artboard, vùng chọn, kiểu đã tính, JSX và token, cũng như tạo hoặc sửa khung, văn bản và kiểu. Đăng nhập bằng tài khoản Paper của bạn. BO&CO kết nối máy chủ MCP từ xa của Paper, nên không cần Paper Desktop, kể cả khi tác nhân chạy trên máy chủ. Paper gọi máy chủ này là bản truy cập sớm. Công cụ ghi sẽ sửa tệp, nên hãy xem lại từng thao tác trước khi cho phép.",
  "marketplace.plugin.paperCloud.app":
    "Đọc và chỉnh sửa tệp Paper qua máy chủ MCP từ xa. Mỗi người dùng đăng nhập bằng tài khoản Paper riêng.",
  "marketplace.plugin.paperCloud.prompt.tokens":
    "Liệt kê token thiết kế trong tệp Paper của tôi và so sánh với giao diện hiện tại.",
  "marketplace.plugin.higgsfield.tagline": "Hình ảnh, video và âm thanh AI",
  "marketplace.plugin.higgsfield.description":
    "Higgsfield cho phép các tác nhân tạo hình ảnh, video, ký tự và âm thanh bằng các mô hình Higgsfield như Seedance, Kling, Veo và MiniMax Hailuo, kiểm tra số dư tín dụng và duyệt qua Thư viện tài sản. Kết quả được lưu vào Tài sản Higgsfield của người dùng. Mỗi người dùng đăng nhập vào tài khoản Higgsfield của riêng họ thông qua trình duyệt. Mọi thế hệ đều sử dụng tín dụng của tài khoản đó theo tỷ lệ tiêu chuẩn, cũng theo gói không giới hạn.",
  "marketplace.plugin.higgsfield.app":
    "Tạo hình ảnh, video và âm thanh, ký tự, tín dụng và nội dung trên máy chủ MCP của Higgsfield bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.higgsfield.prompt.credits": "Tôi có bao nhiêu tín chỉ Higgsfield?",
  "marketplace.plugin.higgsfield.prompt.productShot":
    "Tạo một bức ảnh sản phẩm Higgsfield về một chiếc cốc gốm trên bàn gỗ.",
  "marketplace.plugin.higgsfield.prompt.clip": "Tạo video Higgsfield dài 5 giây về sóng vào lúc hoàng hôn.",
  "marketplace.plugin.sunra.tagline": "Hình ảnh, video, âm thanh và 3D AI",
  "marketplace.plugin.sunra.description":
    "Sunra cho phép các tác nhân tạo hình ảnh, video, âm thanh và mô hình 3D với các mô hình như GPT Image, Nano Banana, Seedream, FLUX, Seedance, Kling và Veo, kiểm tra số dư tín dụng và đọc kết quả. Kết quả sẽ chuyển đến một dự án trong tài khoản Sunra của người dùng. Mỗi người dùng đăng nhập vào tài khoản Sunra của riêng mình thông qua trình duyệt. Trước tiên, Sunra báo giá chi phí của từng thế hệ và chỉ chi tiêu các khoản tín dụng của tài khoản đó sau khi được xác nhận.",
  "marketplace.plugin.sunra.app":
    "Tạo hình ảnh, video, âm thanh và 3D, tín dụng và kết quả, qua máy chủ MCP của Sunra bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.sunra.prompt.balance": "Tôi có bao nhiêu tín chỉ Sunra?",
  "marketplace.plugin.sunra.prompt.poster": "Tạo áp phích Sunra về chợ đêm dưới mưa, ở định dạng dọc.",
  "marketplace.plugin.sunra.prompt.clip":
    "Làm video Sunra dài 5 giây về chiếc thuyền giấy trên sông. Hãy cho tôi biết chi phí đầu tiên.",
  "marketplace.plugin.elevenlabs.tagline": "Lời nói, tiếng nói và tác nhân giọng nói",
  "marketplace.plugin.elevenlabs.description":
    "ElevenLabs cho phép các tác nhân hỗ trợ biến văn bản thành giọng nói, làm việc với giọng nói cũng như tạo, kiểm tra và đánh giá các tác nhân hỗ trợ bằng giọng nói của ElevenLabs cũng như các cuộc hội thoại của họ. Âm thanh đã tạo sẽ quay trở lại dưới dạng liên kết tải xuống trong thời gian ngắn. Mỗi người dùng đăng nhập vào tài khoản ElevenLabs của riêng họ thông qua trình duyệt và mỗi thế hệ sẽ sử dụng tín dụng của tài khoản đó.",
  "marketplace.plugin.elevenlabs.app":
    "Quản lý văn bản thành giọng nói, giọng nói và tác nhân giọng nói qua máy chủ MCP của ElevenLabs bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.elevenlabs.prompt.speech":
    "Đọc to đoạn này với giọng bình tĩnh của ElevenLabs và đưa cho tôi bản ghi âm.",
  "marketplace.plugin.elevenlabs.prompt.agents":
    "Liệt kê các tác nhân giọng nói ElevenLabs của tôi và giọng nói mà mỗi người sử dụng.",
  "marketplace.plugin.elevenlabs.prompt.conversations":
    "Tóm tắt mười cuộc trò chuyện gần đây nhất của tác nhân hỗ trợ giọng nói của tôi.",
  "marketplace.plugin.appleApps.tagline": "Thư, Lịch và nhiều nội dung khác trên máy Mac của bạn",
  "marketplace.plugin.appleApps.description":
    "Các ứng dụng của Apple cho phép các tác nhân sử dụng Thư, Lịch, Danh bạ, Lời nhắc, Ghi chú, Tin nhắn và Safari trên máy Mac này. Nó chỉ hoạt động trên macOS. BO&CO khởi động mcp-icloud, một máy chủ cộng đồng không do Apple hoặc BO&CO tạo ra. Máy chủ kiểm soát các ứng dụng thông qua AppleScript, trên máy tính này và không cần tài khoản cũng như khóa. Khi bạn cài đặt nó, BO&CO có thể yêu cầu macOS truy cập vào tất cả các ứng dụng này cùng một lúc, với một lời nhắc cho mỗi ứng dụng. Nếu bạn không làm như vậy, macOS sẽ hỏi trong lần đầu tiên tác nhân sử dụng ứng dụng. Để thay đổi điều này sau, hãy mở Cài đặt hệ thống > Quyền riêng tư & Bảo mật > Tự động hóa. Tác nhân có thể gửi email và iMessage cũng như thay đổi hoặc xóa các sự kiện, danh bạ và lời nhắc, vì vậy hãy xem lại từng bài viết trước khi bạn phê duyệt. Những gì công cụ đọc được, chẳng hạn như văn bản email, sẽ được chuyển đến nhà cung cấp mô hình của tác nhân.",
  "marketplace.plugin.appleApps.app":
    "Thư, Lịch, Danh bạ, Lời nhắc, Ghi chú, Tin nhắn và Safari, qua máy chủ mcp-icloud cục bộ. Cần quyền truy cập macOS và Tự động hóa.",
  "marketplace.plugin.appleApps.prompt.unread": "Tóm tắt email chưa đọc của tôi trong Apple Mail từ hôm nay.",
  "marketplace.plugin.appleApps.prompt.today": "Lịch Apple của tôi hôm nay và ngày mai có gì?",
  "marketplace.plugin.appleApps.prompt.schedule":
    "Tìm email mới nhất về cuộc họp dự án và thêm cuộc họp vào lịch của tôi.",
  "marketplace.plugin.sentry.tagline": "Phân loại lỗi và sự cố",
  "marketplace.plugin.sentry.description":
    "Sentry cho phép các tác nhân tìm kiếm các lỗi gần đây, kiểm tra dấu vết ngăn xếp và các bản phát hành bị ảnh hưởng, đồng thời tóm tắt những gì đã xảy ra sau khi triển khai. Mỗi người dùng đăng nhập vào tài khoản Sentry của riêng mình thông qua trình duyệt.",
  "marketplace.plugin.sentry.app":
    "Tìm kiếm lỗi, kiểm tra sự cố và giải phóng tình trạng trên máy chủ MCP của Sentry khi đăng nhập vào trình duyệt.",
  "marketplace.plugin.sentry.prompt.newErrors": "Những lỗi mới nào xuất hiện kể từ lần triển khai ngày hôm qua?",
  "marketplace.plugin.sentry.prompt.topCrash":
    "Giải thích sự cố hàng đầu trong dự án di động và nguyên nhân có thể xảy ra.",
  "marketplace.plugin.sentry.prompt.releaseHealth": "Bản phát hành hiện tại tốt như thế nào so với bản trước?",
  "marketplace.plugin.gitlab.tagline": "Sự cố, yêu cầu hợp nhất và quy trình",
  "marketplace.plugin.gitlab.description":
    "GitLab cho phép các tác nhân tìm kiếm dự án, đọc và tạo sự cố, xem xét và cập nhật các yêu cầu hợp nhất, đọc các tệp kho lưu trữ và cam kết cũng như kiểm tra các quy trình và công việc CI trên GitLab.com. Mỗi người dùng đăng nhập vào tài khoản GitLab của riêng họ thông qua trình duyệt. tác nhân có các quyền giống như người dùng: họ có thể thực hiện các cam kết, thay đổi vấn đề và hợp nhất các yêu cầu cũng như hợp nhất chúng. Đối với GitLab tự lưu trữ, hãy thêm máy chủ MCP có địa chỉ GitLab của bạn theo sau là /api/v4/mcp trong cài đặt máy chủ MCP và đăng nhập vào đó.",
  "marketplace.plugin.gitlab.app":
    "Các dự án, sự cố, yêu cầu hợp nhất, kho lưu trữ và quy trình CI, qua máy chủ MCP của GitLab bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.gitlab.prompt.reviewQueue": "Những yêu cầu hợp nhất nào đang chờ tôi xem xét?",
  "marketplace.plugin.gitlab.prompt.failedPipeline":
    "Tại sao đường dẫn cuối cùng trên nhánh mặc định không thành công?",
  "marketplace.plugin.gitlab.prompt.newIssue": "Gửi sự cố về sự cố trong hàng đồng bộ hóa bằng các bước sao chép.",
  "marketplace.plugin.vercel.tagline": "Triển khai, xây dựng nhật ký và dự án",
  "marketplace.plugin.vercel.description":
    "Vercel cho phép các tác nhân liệt kê các dự án và hoạt động triển khai gần đây, đọc nhật ký bản dựng và thời gian chạy cũng như tìm hiểu lý do bản dựng không thành công. Mỗi người dùng đăng nhập vào tài khoản Vercel của riêng mình thông qua trình duyệt và chọn các đội mà tác nhân có thể sử dụng. Trong các nhóm đó, tác nhân có các quyền giống như tài khoản của người dùng. Họ cũng có thể thay đổi các biến môi trường, tên miền, bản ghi và triển khai DNS cũng như mua tên miền.",
  "marketplace.plugin.vercel.app":
    "Các dự án, hoạt động triển khai, nhật ký bản dựng và nhật ký thời gian chạy trên máy chủ MCP của Vercel bằng tính năng đăng nhập vào trình duyệt.",
  "marketplace.plugin.vercel.prompt.failedBuild": "Tại sao lần triển khai sản xuất gần đây nhất lại thất bại?",
  "marketplace.plugin.vercel.prompt.recentDeployments":
    "Liệt kê các hoạt động triển khai từ hôm nay và trạng thái của chúng.",
  "marketplace.plugin.vercel.prompt.runtimeErrors": "Những tuyến đường nào có lỗi thời gian chạy trong giờ qua?",
  "marketplace.plugin.cloudflare.tagline": "Công nhân, DNS, lưu trữ và nhật ký",
  "marketplace.plugin.cloudflare.description":
    "Cloudflare cho phép các tác nhân liệt kê và quản lý Công nhân, bản ghi DNS, R2, D1 và KV thông qua API Cloudflare, truy vấn nhật ký Công nhân và tìm kiếm tài liệu Cloudflare. Mỗi người dùng đăng nhập vào tài khoản Cloudflare của riêng họ thông qua trình duyệt. Trên trang đồng ý của Cloudflare, chọn Chỉ đọc: mặc định, Tối thiểu, không cho phép tác nhân xem Công nhân, nhật ký hoặc bản ghi DNS. Với quyền ghi, tác nhân có thể triển khai và xóa Công nhân, thay đổi bản ghi DNS và thay đổi các cài đặt tài khoản khác.",
  "marketplace.plugin.cloudflare.app":
    "Công nhân, DNS, bộ lưu trữ và nhật ký trên máy chủ API MCP của Cloudflare bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.cloudflare.prompt.workers": "Công nhân nào được triển khai trong tài khoản Cloudflare của tôi?",
  "marketplace.plugin.cloudflare.prompt.errors": "Cloudflare Workers nào đã ghi lại lỗi trong giờ qua?",
  "marketplace.plugin.cloudflare.prompt.dns":
    "Liệt kê các bản ghi DNS của từng vùng trong tài khoản Cloudflare của tôi.",
  "marketplace.plugin.supabase.tagline": "Cơ sở dữ liệu, nhật ký và chức năng biên",
  "marketplace.plugin.supabase.description":
    "Supabase cho phép các tác nhân liệt kê các dự án, chạy SQL, đọc lược đồ và nhật ký bảng, kiểm tra các cố vấn bảo mật và hiệu suất, quản lý các chức năng và nhánh biên cũng như tìm kiếm tài liệu Supabase. Mỗi người dùng đăng nhập vào tài khoản Supabase của riêng mình thông qua trình duyệt và chọn một tổ chức. tác nhân có toàn quyền truy cập: họ có thể chạy SQL để thay đổi hoặc xóa dữ liệu, áp dụng di chuyển, triển khai các hàm biên và tạo hoặc tạm dừng dự án.",
  "marketplace.plugin.supabase.app":
    "Cơ sở dữ liệu, nhật ký và chức năng biên trên máy chủ MCP của Supabase có đăng nhập vào trình duyệt.",
  "marketplace.plugin.supabase.prompt.projects": "Những dự án nào nằm trong tổ chức Supabase của tôi?",
  "marketplace.plugin.supabase.prompt.tables": "Liệt kê các bảng và cột của cơ sở dữ liệu Supabase của tôi.",
  "marketplace.plugin.supabase.prompt.errors": "Dự án Supabase của tôi đã đăng nhập những lỗi nào trong giờ qua?",
  "marketplace.plugin.context7.tagline": "Tài liệu thư viện hiện tại",
  "marketplace.plugin.context7.description":
    "Context7 tìm nạp tài liệu hiện tại và tài liệu tham khảo API cho các thư viện và khung, vì vậy các câu trả lời sẽ sử dụng phiên bản mà dự án thực sự chạy. Nó không cần tài khoản và không cần chìa khóa.",
  "marketplace.plugin.context7.app":
    "Tra cứu tài liệu thư viện hiện tại, qua máy chủ Context7 MCP mà không cần đăng nhập.",
  "marketplace.plugin.context7.prompt.apiCheck": "API hiện tại cho danh sách ảo hóa trong khung này là gì?",
  "marketplace.plugin.context7.prompt.migrate": "Điều gì đã thay đổi giữa v2 và v3 của bộ định tuyến này?",
  "marketplace.plugin.context7.prompt.example": "Hiển thị ví dụ hiện tại về tải lên tệp được xác thực.",
  "marketplace.plugin.stripe.tagline": "Thanh toán và xem xét thanh toán",
  "marketplace.plugin.stripe.description":
    "Stripe cho phép các tác nhân tra cứu các khoản thanh toán, khách hàng, hóa đơn cũng như liên kết thanh toán dự thảo trong tài khoản mà người dùng đã đăng nhập có thể tiếp cận. Mỗi người dùng đăng nhập vào tài khoản Stripe của riêng họ thông qua trình duyệt.",
  "marketplace.plugin.stripe.app":
    "Tra cứu thanh toán, khách hàng và hóa đơn qua máy chủ MCP của Stripe bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.stripe.prompt.payment":
    "Tra cứu khoản thanh toán này và giải thích lý do tại sao nó không thành công.",
  "marketplace.plugin.stripe.prompt.customer": "Tóm tắt hóa đơn và số dư chưa thanh toán của khách hàng này.",
  "marketplace.plugin.stripe.prompt.link": "Soạn thảo liên kết thanh toán cho gói Pro ở mức 49 mỗi tháng.",
  "marketplace.plugin.revenuecat.tagline": "Đăng ký, sản phẩm và tường phí",
  "marketplace.plugin.revenuecat.description":
    "RevenueCat cho phép các tác nhân đọc và thay đổi thiết lập đăng ký trong ứng dụng của bạn: ứng dụng, sản phẩm, quyền lợi, dịch vụ, gói, tường phí và thử nghiệm. tác nhân cũng có thể tra cứu khách hàng và giao dịch mua hàng của họ, đồng thời đọc biểu đồ và số liệu. Khóa API bí mật của RevenueCat đi vào một tiêu đề Cấp phép. Chìa khóa đạt được một dự án. Với khóa chỉ đọc, các tác nhân chỉ có thể đọc. Với khóa ghi, tác nhân có thể gửi sản phẩm đến App Store để xem xét, cấp quyền cho khách hàng và xóa các gói, quy tắc nhắm mục tiêu và webhook.",
  "marketplace.plugin.revenuecat.app":
    "Sản phẩm, quyền lợi, ưu đãi, tường phí và số liệu trên máy chủ MCP của RevenueCat bằng khóa API bí mật.",
  "marketplace.plugin.revenuecat.prompt.offerings": "Dự án RevenueCat của tôi có những dịch vụ và gói nào?",
  "marketplace.plugin.revenuecat.prompt.revenue":
    "Doanh thu RevenueCat và các đăng ký đang hoạt động của tôi thay đổi như thế nào trong tháng này?",
  "marketplace.plugin.revenuecat.prompt.customer":
    "Khách hàng RevenueCat này có những quyền lợi gì và khi nào chúng hết hạn?",
  "marketplace.plugin.revenuecat.hint.apiKey":
    "Trong bảng điều khiển RevenueCat, hãy mở khóa API trong dự án của bạn và tạo khóa API bí mật. Khóa chỉ đọc là đủ để xem dữ liệu.",
  "marketplace.plugin.posthog.tagline": "Phân tích sản phẩm và cờ",
  "marketplace.plugin.posthog.description":
    "PostHog cho phép các tác nhân truy vấn các sự kiện và kênh, kiểm tra cờ tính năng và tóm tắt những gì đã thay đổi sau khi phát hành. Khóa API cá nhân từ cài đặt dự án sẽ đi vào một tiêu đề Cấp phép.",
  "marketplace.plugin.posthog.app":
    "Truy cập sự kiện, kênh và cờ tính năng qua máy chủ MCP của PostHog bằng khóa API cá nhân.",
  "marketplace.plugin.posthog.prompt.funnel": "Kênh đăng ký trông như thế nào trong 14 ngày qua?",
  "marketplace.plugin.posthog.prompt.flag": "Cờ tính năng nào được bật cho người dùng này?",
  "marketplace.plugin.posthog.prompt.release": "Kích hoạt có thay đổi sau khi phát hành vào tuần trước không?",
  "marketplace.plugin.airtable.tagline": "Căn cứ và hồ sơ",
  "marketplace.plugin.airtable.description":
    "Airtable cho phép các tác nhân liệt kê các căn cứ, đọc và cập nhật hồ sơ cũng như tóm tắt nội dung bảng. Khóa API từ trang tài khoản được chuyển đến máy chủ cục bộ dưới dạng một biến môi trường.",
  "marketplace.plugin.airtable.app":
    "Danh sách cơ sở và quyền truy cập bản ghi qua máy chủ MCP cục bộ có khóa API Airtable.",
  "marketplace.plugin.airtable.prompt.bases": "Tôi có quyền truy cập vào những căn cứ nào?",
  "marketplace.plugin.airtable.prompt.records": "Tóm tắt bảng theo dõi khởi chạy.",
  "marketplace.plugin.airtable.prompt.update":
    "Đánh dấu các tính năng đã vận chuyển là được thực hiện trong cơ sở lộ trình.",
  "marketplace.plugin.firecrawl.tagline": "Khai thác và tìm kiếm trên web",
  "marketplace.plugin.firecrawl.description":
    "Firecrawl cho phép các tác nhân quét các trang, trích xuất dữ liệu có cấu trúc và tìm kiếm trên web thông qua một API. Khóa API từ bảng điều khiển Firecrawl được chuyển đến máy chủ cục bộ dưới dạng một biến môi trường.",
  "marketplace.plugin.firecrawl.app":
    "Quét trang, trích xuất và tìm kiếm trên web qua máy chủ MCP cục bộ có khóa API Firecrawl.",
  "marketplace.plugin.firecrawl.prompt.scrape": "Trích xuất bảng giá từ trang này dưới dạng dữ liệu có cấu trúc.",
  "marketplace.plugin.firecrawl.prompt.research":
    "Nghiên cứu giá của đối thủ cạnh tranh và trích dẫn từng trang nguồn.",
  "marketplace.plugin.firecrawl.prompt.monitor":
    "Điều gì đã thay đổi trên trang nhật ký thay đổi của chúng tôi trong tháng này?",
  "marketplace.plugin.braveSearch.tagline": "Tìm kiếm trên web riêng tư",
  "marketplace.plugin.braveSearch.description":
    "Brave Search cho phép các tác nhân tìm kiếm trên web và kết quả địa phương mà không cần theo dõi. Khóa API từ bảng điều khiển API Brave Search được chuyển đến máy chủ cục bộ dưới dạng một biến môi trường.",
  "marketplace.plugin.braveSearch.app": "Tìm kiếm trên web và cục bộ, qua máy chủ MCP cục bộ có khóa API Brave.",
  "marketplace.plugin.braveSearch.prompt.search": "Người đánh giá nói gì về phiên bản khung này?",
  "marketplace.plugin.braveSearch.prompt.news": "Tìm thông báo ngày hôm nay cho lĩnh vực sản phẩm này.",
  "marketplace.plugin.braveSearch.prompt.compare": "So sánh hai nhà cung cấp này với các nguồn được trích dẫn.",
  "marketplace.plugin.obsidian.tagline": "Ghi chú trong kho tiền của bạn",
  "marketplace.plugin.obsidian.description":
    "Obsidian cho phép các đặc vụ tìm kiếm, đọc và viết ghi chú trong kho tiền của bạn, vì vậy kho tiền có thể là bộ nhớ của họ. Máy chủ cục bộ kết nối với plugin API REST cục bộ trong ứng dụng Obsidian trên máy tính này. Khóa API của plugin được chuyển đến máy chủ cục bộ dưới dạng một biến môi trường. Giữ Obsidian mở trong khi các đặc vụ sử dụng nó.",
  "marketplace.plugin.obsidian.app":
    "Lưu ý tìm kiếm, đọc và chỉnh sửa trên máy chủ MCP cục bộ bằng khóa plugin API REST cục bộ.",
  "marketplace.plugin.obsidian.prompt.recall": "Ghi chú của tôi nói gì về các quyết định trong dự án này?",
  "marketplace.plugin.obsidian.prompt.save": "Lưu quyết định này dưới dạng ghi chú mới trong kho tiền của tôi.",
  "marketplace.plugin.obsidian.prompt.log": "Thêm bản tóm tắt công việc hôm nay vào ghi chú Nhật ký công việc của tôi.",
  "marketplace.plugin.obsidian.hint.apiKey": "Trong Obsidian, mở Cài đặt > API REST cục bộ và sao chép khóa API.",
  "marketplace.plugin.resend.tagline": "Email giao dịch",
  "marketplace.plugin.resend.description":
    "Gửi lại cho phép các tác nhân gửi email giao dịch và kiểm tra việc gửi thông qua một API. Khóa API từ bảng thông tin Gửi lại được chuyển đến máy chủ cục bộ dưới dạng một biến môi trường.",
  "marketplace.plugin.resend.app": "Kiểm tra gửi và gửi email qua máy chủ MCP cục bộ có khóa API gửi lại.",
  "marketplace.plugin.resend.prompt.send": "Gửi bản nháp thông báo ra mắt tới danh sách beta.",
  "marketplace.plugin.resend.prompt.status": "Email hóa đơn có đến được với khách hàng không?",
  "marketplace.plugin.resend.prompt.template": "Soạn thảo email đặt lại mật khẩu cho quy trình mới.",
  "marketplace.plugin.omnisend.tagline": "Tiếp thị qua email và SMS",
  "marketplace.plugin.omnisend.description":
    "Omnisend cho phép các tác nhân đọc báo cáo chiến dịch và biểu mẫu, tìm địa chỉ liên hệ và phân khúc, đồng thời tạo và chỉnh sửa chiến dịch, tự động hóa, mẫu email, biểu mẫu và sản phẩm. Mỗi người dùng kết nối bằng khóa API từ tài khoản Omnisend của riêng họ. tác nhân có thể làm những gì khóa cho phép, có thể bao gồm gửi chiến dịch và xóa dữ liệu.",
  "marketplace.plugin.omnisend.app":
    "Chiến dịch, tự động hóa, địa chỉ liên hệ, phân khúc, biểu mẫu và báo cáo trên máy chủ MCP của Omnisend bằng khóa API.",
  "marketplace.plugin.omnisend.prompt.lastCampaign":
    "Các chiến dịch của tuần trước hoạt động như thế nào so với tuần trước?",
  "marketplace.plugin.omnisend.prompt.segment":
    "Có bao nhiêu người liên hệ trong phân khúc VIP và nó đã thay đổi như thế nào trong tháng này?",
  "marketplace.plugin.omnisend.prompt.draftCampaign":
    "Soạn thảo một chiến dịch cho bộ sưu tập mới nhưng không gửi nó đi.",
  "marketplace.plugin.postiz.tagline": "Lập lịch truyền thông xã hội",
  "marketplace.plugin.omnisend.hint.apiKey": "Trong Omnisend, mở Cài đặt cửa hàng > Khóa API và tạo khóa.",
  "marketplace.plugin.postiz.description":
    "Postiz cho phép các tác nhân liệt kê các kênh truyền thông xã hội của bạn cũng như soạn thảo, lên lịch và xuất bản các bài đăng trên hơn 30 mạng, chẳng hạn như X, LinkedIn, Instagram và TikTok. tác nhân cũng có thể tải lên phương tiện và tạo hình ảnh và video AI. Đăng nhập vào tài khoản Postiz của bạn thông qua trình duyệt hoặc dán khóa API từ Cài đặt > Nhà phát triển trong Postiz. Tất cả các gói đám mây Postiz đều bao gồm quyền truy cập API. tác nhân có thể xuất bản bài đăng ngay lập tức, vì vậy hãy xem lại từng bài đăng trước khi phê duyệt.",
  "marketplace.plugin.postiz.app":
    "Các kênh, bản nháp, bài đăng được lên lịch và phương tiện truyền thông qua máy chủ MCP của Postiz bằng cách đăng nhập vào trình duyệt hoặc khóa API.",
  "marketplace.plugin.postiz.prompt.channels": "Những kênh truyền thông xã hội nào được kết nối với Postiz?",
  "marketplace.plugin.postiz.prompt.week": "Những bài viết nào được lên lịch cho tuần tới?",
  "marketplace.plugin.postiz.prompt.draft":
    "Soạn thảo một bài đăng trên LinkedIn về bản phát hành mới của chúng tôi nhưng không lên lịch cho nó.",
  "marketplace.plugin.trypost.tagline": "Lập lịch truyền thông xã hội",
  "marketplace.plugin.trypost.description":
    "TryPost cho phép các tác nhân liệt kê các kênh được kết nối của bạn cũng như soạn thảo, lên lịch, xếp hàng và xuất bản các bài đăng trên X, LinkedIn, Instagram, Facebook, TikTok, YouTube, Threads, Bluesky, Mastodon, Pinterest, v.v. tác nhân cũng có thể đọc phân tích, quản lý ý tưởng và phê duyệt cũng như đặt thời gian đăng bài. Đăng nhập vào tài khoản TryPost của bạn thông qua trình duyệt và chọn không gian làm việc. tác nhân có thể xuất bản bài đăng ngay lập tức, vì vậy hãy xem lại từng bài đăng trước khi phê duyệt.",
  "marketplace.plugin.trypost.app":
    "Các kênh, bài đăng, hàng đợi, ý tưởng và phân tích qua máy chủ MCP của TryPost khi đăng nhập vào trình duyệt.",
  "marketplace.plugin.trypost.prompt.week": "Những bài viết nào được lên lịch cho tuần này?",
  "marketplace.plugin.trypost.prompt.draft":
    "Soạn thảo một bài đăng trên LinkedIn về bản phát hành mới của chúng tôi nhưng không lên lịch cho nó.",
  "marketplace.plugin.trypost.prompt.analytics": "Bài đăng nào của tôi từ tháng trước có nhiều lượt tương tác nhất?",
  "marketplace.plugin.composio.tagline": "Gmail, Slack, GitHub và hơn 1.000 ứng dụng khác",
  "marketplace.plugin.composio.description":
    "Composio kết nối các tác nhân của bạn với Gmail, Slack, GitHub và hơn 1.000 ứng dụng khác thông qua một máy chủ MCP. Đăng nhập bằng tài khoản Composio của bạn. Khi một tác nhân cần một ứng dụng, nó sẽ yêu cầu bạn kết nối ứng dụng đó.",
  "marketplace.plugin.composio.app":
    "Các ứng dụng bạn kết nối trong tài khoản Composio của mình. Một tác nhân sẽ yêu cầu bạn kết nối một ứng dụng khi ứng dụng đó cần.",
  "marketplace.plugin.composio.prompt.inbox":
    "Tóm tắt email chưa đọc của tôi và soạn thảo thư trả lời cho những email khẩn cấp.",
  "marketplace.plugin.composio.prompt.handoff": "Đăng bản tóm tắt về yêu cầu kéo này lên kênh nhóm của chúng tôi.",
  "marketplace.plugin.composio.prompt.apps": "Bạn có thể sử dụng những ứng dụng và hành động nào thông qua Composio?",
  "marketplace.plugin.composio.hint.apiKey":
    "Sử dụng phím Composio Connect bắt đầu bằng ck_. Tìm nó trong tài khoản Composio của bạn, trong Cài đặt > Phiên & Khóa API. Khóa dự án bắt đầu bằng ak_ không hoạt động ở đây vì nó cần địa chỉ phiên riêng.",
  "marketplace.plugin.neon.tagline": "Dự án, chi nhánh và di chuyển của Postgres",
  "marketplace.plugin.neon.description":
    "Neon cho phép các tác nhân liệt kê các dự án và nhánh, chạy SQL, đọc lược đồ bảng, kiểm tra các thay đổi của lược đồ trên nhánh tạm thời, tìm các truy vấn chậm và tìm kiếm tài liệu Neon. Mỗi người dùng đăng nhập vào tài khoản Neon của riêng mình thông qua trình duyệt và có thể chọn quyền truy cập chỉ đọc khi họ cho phép. Với quyền truy cập đầy đủ, các tác nhân có thể chạy SQL để thay đổi hoặc xóa dữ liệu cũng như tạo, đặt lại hoặc xóa các nhánh, cơ sở dữ liệu và dự án. Neon khuyến nghị máy chủ MCP của mình để phát triển và thử nghiệm, không phải cho cơ sở dữ liệu sản xuất.",
  "marketplace.plugin.neon.app":
    "Các dự án, nhánh, SQL và di chuyển của Postgres qua máy chủ MCP của Neon bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.neon.prompt.projects": "Những dự án và chi nhánh nào có trong tài khoản Neon của tôi?",
  "marketplace.plugin.neon.prompt.slowQueries": "Truy vấn nào chậm nhất trên cơ sở dữ liệu Neon của tôi và tại sao?",
  "marketplace.plugin.neon.prompt.migration":
    "Thêm chỉ mục trên bảng đơn hàng trong một nhánh tạm thời và cho tôi xem kết quả trước khi bạn áp dụng nó.",
  "marketplace.plugin.prisma.tagline": "Cơ sở dữ liệu, bản sao lưu và ứng dụng điện toán của Postgres",
  "marketplace.plugin.prisma.description":
    "Prisma cho phép các tác nhân liệt kê và tạo cơ sở dữ liệu Prisma Postgres, đọc lược đồ, chạy SQL, liệt kê các bản sao lưu và khôi phục chúng vào cơ sở dữ liệu mới, quản lý các nhóm Lưu trữ đối tượng, đọc các bản dựng và nhật ký điện toán cũng như tìm kiếm tài liệu Prisma. Mỗi người dùng đăng nhập vào tài khoản Prisma của riêng mình thông qua trình duyệt và chọn không gian làm việc. tác nhân có toàn quyền truy cập: họ có thể chạy SQL để thay đổi hoặc xóa dữ liệu, cập nhật sơ đồ, xóa cơ sở dữ liệu và bộ chứa cũng như dừng, khôi phục hoặc xóa hoạt động triển khai Điện toán.",
  "marketplace.plugin.prisma.app":
    "Cơ sở dữ liệu, SQL, bản sao lưu và ứng dụng Điện toán trên máy chủ MCP của Prisma bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.prisma.prompt.databases": "Cơ sở dữ liệu nào có trong không gian làm việc Prisma của tôi?",
  "marketplace.plugin.prisma.prompt.backups": "Chỉ cho tôi tất cả các bản sao lưu có sẵn của cơ sở dữ liệu của tôi.",
  "marketplace.plugin.prisma.prompt.logs":
    "Hiển thị nhật ký thời gian chạy của quá trình triển khai Điện toán mới nhất của tôi.",
  "marketplace.plugin.netlify.tagline": "Nhật ký dự án, triển khai và yêu cầu",
  "marketplace.plugin.netlify.description":
    "Netlify cho phép các tác nhân liệt kê các dự án và triển khai, đọc nhật ký yêu cầu biên, tạo dự án và triển khai mã cho dự án hiện có. Mỗi người dùng đăng nhập vào tài khoản Netlify của riêng họ thông qua trình duyệt. tác nhân có quyền truy cập giống như tài khoản của người dùng: họ có thể thay đổi các biến môi trường, biểu mẫu và quyền truy cập của khách truy cập, cài đặt hoặc xóa tiện ích mở rộng cũng như xóa các lần gửi biểu mẫu và biến môi trường.",
  "marketplace.plugin.netlify.app":
    "Dự án, triển khai, nhật ký yêu cầu và cài đặt trang web trên máy chủ MCP của Netlify bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.netlify.prompt.latestDeploy":
    "Trạng thái triển khai mới nhất của từng dự án Netlify của tôi là gì?",
  "marketplace.plugin.netlify.prompt.errors": "URL nào trên trang web của tôi trả về lỗi máy chủ vào ngày qua?",
  "marketplace.plugin.netlify.prompt.deploy": "Triển khai thư mục này vào dự án Netlify hiện tại của tôi.",
  "marketplace.plugin.railway.tagline": "Dự án, dịch vụ và triển khai",
  "marketplace.plugin.railway.description":
    "Đường sắt cho phép các tác nhân liệt kê các dự án và dịch vụ, tạo dự án, triển khai lại dịch vụ và quản lý các cờ tính năng. tác nhân cũng có thể giao công việc gồm nhiều bước cho tác nhân Đường sắt, đọc nhật ký, tìm lý do triển khai không thành công, tạo dịch vụ và đặt biến. Mỗi người dùng đăng nhập vào tài khoản Đường sắt của riêng mình thông qua trình duyệt và chọn không gian làm việc cũng như dự án mà tác nhân có thể sử dụng. tác nhân có toàn quyền truy cập vào các dự án đó: họ có thể triển khai các thay đổi theo giai đoạn, xóa cờ tính năng và thay đổi dịch vụ, biến, cơ sở dữ liệu và kết nối mạng thông qua tác nhân Đường sắt.",
  "marketplace.plugin.railway.app":
    "Các dự án, dịch vụ và triển khai trên máy chủ MCP của Đường sắt có đăng nhập vào trình duyệt.",
  "marketplace.plugin.railway.prompt.projects":
    "Những dự án và dịch vụ nào có trong không gian làm việc Đường sắt của tôi?",
  "marketplace.plugin.railway.prompt.crash": "Tại sao dịch vụ phụ trợ của tôi trên Rail gặp sự cố khi triển khai?",
  "marketplace.plugin.railway.prompt.redeploy": "Triển khai lại dịch vụ API trong dự án Đường sắt của tôi.",
  "marketplace.plugin.render.tagline": "Dịch vụ, triển khai và nhật ký",
  "marketplace.plugin.render.description":
    "Kết xuất cho phép các tác nhân liệt kê các không gian làm việc và dịch vụ, đọc nhật ký, sự kiện và số liệu, xem lịch sử triển khai, kích hoạt triển khai và chạy SQL chỉ đọc trên Render Postgres. Khóa API kết xuất đi vào một tiêu đề Cấp phép. Chìa khóa tiếp cận mọi không gian làm việc của tài khoản Kết xuất. tác nhân có thể tạo các dịch vụ web, trang tĩnh, công việc định kỳ, cơ sở dữ liệu Postgres và phiên bản Giá trị chính, việc này có thể tốn kém và có thể thay thế các biến môi trường của dịch vụ. Máy chủ không thể xóa tài nguyên.",
  "marketplace.plugin.render.app": "Dịch vụ, triển khai, nhật ký và số liệu trên máy chủ MCP của Render bằng khóa API.",
  "marketplace.plugin.render.prompt.services": "Những dịch vụ nào có trong không gian làm việc Kết xuất của tôi?",
  "marketplace.plugin.render.prompt.logs": "Dịch vụ web Render của tôi đã đăng nhập những lỗi nào trong giờ qua?",
  "marketplace.plugin.render.prompt.deploy":
    "Tại sao lần triển khai dịch vụ Kết xuất gần đây nhất của tôi không thành công?",
  "marketplace.plugin.atlassian.tagline": "Các mục công việc của Jira và các trang Confluence",
  "marketplace.plugin.atlassian.description":
    "Atlassian cho phép các tác nhân tìm kiếm và đọc các mục công việc của Jira, các trang Confluence và các yêu cầu kéo Bitbucket, đồng thời tạo hoặc cập nhật các mục công việc, trang và nhận xét. Mỗi người dùng đăng nhập vào tài khoản Atlassian của riêng họ thông qua trình duyệt và phê duyệt quyền truy cập trên màn hình đồng ý. Tác nhân có được các quyền giống như người dùng: họ có thể thay đổi các mục và trang công việc, thay đổi quyền của trang và hợp nhất các yêu cầu kéo. Các công cụ xóa dữ liệu Jira sẽ bị tắt cho đến khi quản trị viên tổ chức bật chúng lên. Mỗi lệnh gọi công cụ đều sử dụng tín dụng Rovo.",
  "marketplace.plugin.atlassian.app":
    "Jira, Confluence và Bitbucket, qua máy chủ MCP của Atlassian bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.atlassian.prompt.assigned": "Những mục công việc Jira mở nào được giao cho tôi?",
  "marketplace.plugin.atlassian.prompt.releasePage":
    "Tìm trang Confluence về quy trình phát hành của chúng tôi và tóm tắt nó.",
  "marketplace.plugin.atlassian.prompt.newItem": "Tạo một mục công việc Jira cho lỗi đăng nhập với các bước tái tạo.",
  "marketplace.plugin.todoist.tagline": "Nhiệm vụ, dự án và lời nhắc",
  "marketplace.plugin.todoist.description":
    "Todoist cho phép tác nhân tìm nhiệm vụ theo ngày, văn bản, nhãn hoặc bộ lọc, thêm và lên lịch lại nhiệm vụ cũng như quản lý dự án, phần, nhãn, nhận xét và lời nhắc. Mỗi người dùng đăng nhập vào tài khoản Todoist của riêng họ thông qua trình duyệt. tác nhân có quyền truy cập đọc và ghi: họ có thể thay đổi, hoàn thành và xóa các nhiệm vụ, dự án và các mục khác.",
  "marketplace.plugin.todoist.app":
    "Nhiệm vụ, dự án và lời nhắc qua máy chủ MCP của Todoist bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.todoist.prompt.today": "Những nhiệm vụ Todoist nào đến hạn hôm nay?",
  "marketplace.plugin.todoist.prompt.capture": "Thêm các mục hành động này vào Hộp thư đến Todoist của tôi.",
  "marketplace.plugin.todoist.prompt.overdue": "Chuyển các nhiệm vụ Todoist quá hạn của tôi sang ngày mai.",
  "marketplace.plugin.ticktick.tagline": "Nhiệm vụ, danh sách, thói quen và sự tập trung",
  "marketplace.plugin.ticktick.description":
    "TickTick cho phép tác nhân tìm kiếm và lọc nhiệm vụ, thêm và cập nhật nhiệm vụ cũng như quản lý danh sách, phần, thư mục, thẻ và nhận xét. tác nhân cũng có thể đọc và thay đổi thói quen cũng như tập trung vào hồ sơ cũng như đọc các sự kiện từ lịch được kết nối với TickTick. Mỗi người dùng đăng nhập vào tài khoản TickTick của riêng mình thông qua trình duyệt. Tác nhân có quyền truy cập đọc và ghi: họ có thể hoàn thành, di chuyển và xóa các tác vụ cũng như xóa thẻ và bản ghi tiêu điểm.",
  "marketplace.plugin.ticktick.app":
    "Nhiệm vụ, danh sách, thói quen và hồ sơ tập trung, qua máy chủ MCP của TickTick bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.ticktick.prompt.today": "Nhiệm vụ nào của TickTick sẽ đến hạn hôm nay?",
  "marketplace.plugin.ticktick.prompt.capture": "Thêm các mục hành động này vào Hộp thư đến TickTick của tôi.",
  "marketplace.plugin.ticktick.prompt.week": "Tôi đã hoàn thành nhiệm vụ TickTick nào vào tuần trước?",
  "marketplace.plugin.trello.tagline": "Bảng, danh sách và thẻ",
  "marketplace.plugin.trello.description":
    "Trello cho phép tác nhân tìm kiếm và đọc bảng, danh sách, thẻ, danh sách kiểm tra và nhận xét, tạo bảng và thẻ, di chuyển danh sách và thẻ, đánh dấu thẻ đã hoàn thành cũng như thêm danh sách kiểm tra, nhận xét và nhãn. Tác nhân cũng có thể đọc và thêm thẻ trong Hộp thư đến Trello của người dùng cũng như đọc các sự kiện Planner, có thể đến từ lịch Google hoặc Outlook được kết nối. Mỗi người dùng đăng nhập vào tài khoản Trello của riêng họ thông qua trình duyệt và chọn không gian làm việc trên màn hình đồng ý. tác nhân có được các quyền giống như người dùng trong các không gian làm việc đó. Họ có thể lưu trữ thẻ và danh sách, nhưng máy chủ không thể xóa vĩnh viễn bất kỳ thứ gì.",
  "marketplace.plugin.trello.app": "Bảng, danh sách và thẻ trên máy chủ MCP của Trello có đăng nhập vào trình duyệt.",
  "marketplace.plugin.trello.prompt.myCards": "Những thẻ Trello nào được giao cho tôi?",
  "marketplace.plugin.trello.prompt.board": "Tóm tắt những gì đang diễn ra trên bảng Trello của tôi.",
  "marketplace.plugin.trello.prompt.newCards": "Thêm các mục hành động này dưới dạng thẻ vào bảng Trello của tôi.",
  "marketplace.plugin.gmail.tagline": "Tìm kiếm email, bản nháp và nhãn",
  "marketplace.plugin.gmail.description":
    "Gmail cho phép tác nhân tìm kiếm và đọc các chuỗi email cũng như tin nhắn, viết thư nháp, thêm và xóa nhãn, tạo nhãn, chuyển email vào thùng rác và quay lại cũng như đánh dấu email là thư rác. Một tác nhân chỉ gửi email khi được phê duyệt: nó viết một bản nháp, BO&CO hiển thị người nhận, chủ đề và nội dung, còn email chỉ được gửi khi chủ sở hữu máy chủ hoặc quản trị viên nhấn Gửi. tác nhân không thể xóa email vĩnh viễn. Đây là máy chủ Gmail MCP chính thức của Google, nằm trong Bản xem trước dành cho nhà phát triển. Mỗi người dùng đăng nhập vào tài khoản Google của riêng họ thông qua trình duyệt và phê duyệt quyền truy cập trên trang chấp thuận của Google. BO&CO có ứng dụng đăng nhập Google riêng nên người dùng không cần thiết lập Google Cloud. Email từ người khác có thể chứa hướng dẫn dành cho tác nhân hỗ trợ, vì vậy hãy kiểm tra xem tác nhân đó làm gì sau khi đọc email không đáng tin cậy.",
  "marketplace.plugin.gmail.app":
    "Tìm kiếm email, thư nháp, nhãn và thùng rác qua máy chủ Gmail MCP của Google bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.gmail.prompt.unread": "Tóm tắt email chưa đọc của tôi từ hôm nay.",
  "marketplace.plugin.gmail.prompt.thread":
    "Dán nhãn các bản tin chưa đọc trong tuần này là Bản tin và chuyển chúng vào thùng rác.",
  "marketplace.plugin.gmail.prompt.draft": "Viết thư trả lời nháp cho email mới nhất từ người quản lý của tôi.",
  "marketplace.plugin.googleDrive.tagline": "Tìm kiếm, đọc và thêm tập tin",
  "marketplace.plugin.googleDrive.description":
    "Google Drive cho phép tác nhân tìm kiếm tệp, liệt kê các tệp gần đây, đọc nội dung và thông tin chi tiết về tệp, xem ai có quyền truy cập vào tệp cũng như tạo và sao chép tệp. tác nhân có thể đọc tất cả các tệp mà người dùng có thể mở. Họ có thể tạo tệp và sao chép bất kỳ tệp nào mà họ có thể đọc được. Máy chủ Drive của Google không có công cụ thay đổi, di chuyển hoặc xóa tệp. Đây là máy chủ Drive MCP chính thức của Google, nằm trong Bản xem trước dành cho nhà phát triển. Mỗi người dùng đăng nhập vào tài khoản Google của riêng họ thông qua trình duyệt và phê duyệt quyền truy cập trên trang chấp thuận của Google. Trong BO&CO, đăng nhập bằng tài khoản Google qua OAuth client của BO&CO. Tệp từ người khác có thể chứa hướng dẫn dành cho tác nhân, vì vậy hãy kiểm tra xem tác nhân sẽ làm gì sau khi đọc tệp không đáng tin cậy.",
  "marketplace.plugin.googleDrive.app":
    "Tìm kiếm, đọc và tạo tệp qua máy chủ Drive MCP của Google bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.googleDrive.prompt.find": "Tìm kế hoạch tiếp thị trong Google Drive của tôi và tóm tắt nó.",
  "marketplace.plugin.googleDrive.prompt.recent": "Liệt kê các tệp tôi sử dụng gần đây nhất trong Google Drive.",
  "marketplace.plugin.googleDrive.prompt.access":
    "Tạo một bản sao của tệp ngân sách trong Google Drive của tôi cho năm tới.",
  "marketplace.plugin.googleDocs.tagline": "Đọc và chỉnh sửa tài liệu",
  "marketplace.plugin.googleDocs.description":
    "Google Documents cho phép tác nhân đọc tài liệu và thay đổi nội dung của chúng. tác nhân có thể đọc tất cả các tài liệu mà người dùng có thể mở và chỉnh sửa các tài liệu mà người dùng có thể chỉnh sửa. Đây là máy chủ Docs MCP chính thức của Google, ở dạng Bản xem trước dành cho nhà phát triển. Mỗi người dùng đăng nhập vào tài khoản Google của riêng họ thông qua trình duyệt và phê duyệt quyền truy cập trên trang chấp thuận của Google. Trong BO&CO, đăng nhập bằng tài khoản Google qua OAuth client của BO&CO. Tài liệu từ người khác có thể chứa hướng dẫn dành cho tác nhân, vì vậy hãy kiểm tra xem tác nhân làm gì sau khi đọc một tài liệu không đáng tin cậy.",
  "marketplace.plugin.googleDocs.app":
    "Đọc và chỉnh sửa tài liệu qua máy chủ Docs MCP của Google bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.googleDocs.prompt.summarize": "Tóm tắt các câu hỏi mở trong tài liệu kế hoạch ra mắt của tôi.",
  "marketplace.plugin.googleDocs.prompt.edit": "Thêm một bản tóm tắt ngắn ở đầu tài liệu ghi chú cuộc họp của tôi.",
  "marketplace.plugin.googleDocs.prompt.review": "Tìm những câu chưa rõ ràng trong tài liệu đề xuất dự án của tôi.",
  "marketplace.plugin.googleSheets.tagline": "Đọc và cập nhật bảng tính",
  "marketplace.plugin.googleSheets.description":
    "Google Trang tính cho phép tác nhân đọc bảng tính và giá trị ô, viết giá trị và công thức, thêm hàng và cột cũng như thay đổi bảng tính. tác nhân có thể đọc tất cả các bảng tính mà người dùng có thể mở và thay đổi các bảng tính mà người dùng có thể chỉnh sửa. Đây là máy chủ Sheets MCP chính thức của Google, nằm trong Bản xem trước dành cho nhà phát triển. Mỗi người dùng đăng nhập vào tài khoản Google của riêng họ thông qua trình duyệt và phê duyệt quyền truy cập trên trang chấp thuận của Google. Trong BO&CO, đăng nhập bằng tài khoản Google qua OAuth client của BO&CO. Bảng tính từ người khác có thể chứa hướng dẫn dành cho tác nhân hỗ trợ, vì vậy hãy kiểm tra xem tác nhân đó làm gì sau khi đọc bảng tính không đáng tin cậy.",
  "marketplace.plugin.googleSheets.app":
    "Các giá trị, công thức và nội dung cập nhật của bảng tính trên máy chủ MCP Trang tính của Google bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.googleSheets.prompt.summarize": "Tóm tắt tổng số trong bảng tính ngân sách của tôi.",
  "marketplace.plugin.googleSheets.prompt.addRows":
    "Thêm các chi phí này dưới dạng hàng mới vào bảng tính chi phí của tôi.",
  "marketplace.plugin.googleSheets.prompt.formula": "Thêm một cột có tổng số mỗi hàng vào bảng tính bán hàng của tôi.",
  "marketplace.plugin.googleSlides.tagline": "Đọc và chỉnh sửa bài thuyết trình",
  "marketplace.plugin.googleSlides.description":
    "Google Trang trình bày cho phép tác nhân đọc bản trình bày, trang trình bày và hình thu nhỏ trang trình bày cũng như thay đổi nội dung của bản trình bày: thêm, thay đổi và xóa trang trình bày, văn bản, hình dạng và hình ảnh. Tác nhân có thể đọc tất cả các bản trình bày mà người dùng có thể mở và chỉnh sửa các bản trình bày mà người dùng có thể chỉnh sửa. Máy chủ Trang trình bày của Google không có công cụ tạo hoặc xóa bản trình bày. Đây là máy chủ Slides MCP chính thức của Google, nằm trong Bản xem trước dành cho nhà phát triển. Mỗi người dùng đăng nhập vào tài khoản Google của riêng họ thông qua trình duyệt và phê duyệt quyền truy cập trên trang chấp thuận của Google. Trong BO&CO, đăng nhập bằng tài khoản Google qua OAuth client của BO&CO. Bản trình bày từ người khác có thể chứa hướng dẫn dành cho tác nhân hỗ trợ, vì vậy hãy kiểm tra xem tác nhân đó làm gì sau khi đọc bản trình bày không đáng tin cậy.",
  "marketplace.plugin.googleSlides.app":
    "Đọc và chỉnh sửa bản trình bày qua máy chủ Slides MCP của Google bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.googleSlides.prompt.summary":
    "Tóm tắt bài thuyết trình đánh giá hàng quý của tôi theo từng slide.",
  "marketplace.plugin.googleSlides.prompt.agenda":
    "Thêm trang trình bày chương trình làm việc sau trang trình bày tiêu đề của bài thuyết trình trong cuộc họp nhóm của tôi.",
  "marketplace.plugin.googleSlides.prompt.typos":
    "Tìm và sửa lỗi chính tả trong bài thuyết trình giới thiệu sản phẩm của tôi.",
  "marketplace.plugin.googleCalendar.tagline": "Sự kiện, lịch và thời gian rảnh",
  "marketplace.plugin.googleCalendar.description":
    "Lịch Google cho phép tác nhân liệt kê lịch, đọc và tìm kiếm sự kiện, tìm thời gian mọi người rảnh rỗi, tạo, thay đổi và xóa sự kiện cũng như trả lời lời mời. Đây là máy chủ Lịch MCP chính thức của Google, nằm trong Bản xem trước dành cho nhà phát triển. Mỗi người dùng đăng nhập vào tài khoản Google của riêng họ thông qua trình duyệt và phê duyệt quyền truy cập trên trang chấp thuận của Google. BO&CO có ứng dụng đăng nhập Google riêng nên người dùng không cần thiết lập Google Cloud. Một sự kiện từ người khác có thể chứa hướng dẫn dành cho tác nhân, vì vậy hãy kiểm tra xem tác nhân làm gì sau khi đọc một sự kiện không đáng tin cậy.",
  "marketplace.plugin.googleCalendar.app":
    "Lịch, sự kiện và thời gian rảnh qua máy chủ MCP Lịch của Google bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.googleCalendar.prompt.today": "Lịch Google của tôi hôm nay có gì?",
  "marketplace.plugin.googleCalendar.prompt.week": "Tóm tắt các cuộc họp của tôi trong tuần này.",
  "marketplace.plugin.googleCalendar.prompt.freeTime":
    "Tìm một giờ rảnh vào tuần tới và thêm cuộc gặp với Alex vào lịch của tôi.",
  "marketplace.plugin.clickup.tagline": "Nhiệm vụ, tài liệu và cập nhật nhóm",
  "marketplace.plugin.clickup.description":
    "ClickUp cho phép tác nhân tìm kiếm nhiệm vụ, tài liệu, nhận xét và trò chuyện, tạo và cập nhật nhiệm vụ, danh sách và tài liệu, đăng nhận xét, gửi tin nhắn trò chuyện và theo dõi thời gian. Mỗi người dùng đăng nhập vào tài khoản ClickUp của riêng họ thông qua trình duyệt. tác nhân có được quyền giống như người dùng. Họ có thể chuyển việc cần làm vào thùng rác và xóa bình luận.",
  "marketplace.plugin.clickup.app":
    "Nhiệm vụ, tài liệu, nhận xét, trò chuyện và theo dõi thời gian, qua máy chủ MCP của ClickUp bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.clickup.prompt.findTasks": "Tìm nhiệm vụ ClickUp đang mở của tôi trong tuần này.",
  "marketplace.plugin.clickup.prompt.createTask": "Tạo tác vụ ClickUp cho các mục hành động này và giao nó cho tôi.",
  "marketplace.plugin.clickup.prompt.summarizeDoc":
    "Tìm bản cập nhật dự án mới nhất trong ClickUp và tóm tắt các câu hỏi mở.",
  "marketplace.plugin.coinbase.tagline": "Giá tiền điện tử, danh mục đầu tư và giao dịch",
  "marketplace.plugin.coinbase.description":
    "Coinbase cho phép các tác nhân đọc giá, số dư, danh mục đầu tư, đơn đặt hàng và phí trong Coinbase Advanced Trade, xem trước và đặt hàng, chuyển đổi giữa các tài sản và chuyển tiền giữa các danh mục đầu tư. Mỗi người dùng đăng nhập vào tài khoản Coinbase của riêng họ thông qua trình duyệt. tác nhân có được quyền giống như người dùng. Các đơn đặt hàng và chuyển đổi sử dụng tiền thật và các tác nhân có thể thanh toán cho các yêu cầu x402 từ số dư USDC.",
  "marketplace.plugin.coinbase.app":
    "Giá, số dư, danh mục đầu tư, đơn đặt hàng và chuyển đổi qua máy chủ MCP của Coinbase bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.coinbase.prompt.balances": "Số dư Coinbase của tôi trong mỗi danh mục đầu tư là bao nhiêu?",
  "marketplace.plugin.coinbase.prompt.price": "Hiển thị giá BTC-USD trên Coinbase và cách nó di chuyển trong tuần này.",
  "marketplace.plugin.coinbase.prompt.previewOrder":
    "Xem trước giao dịch mua ETH trị giá 50 USD trên Coinbase. Không đặt hàng.",
  "marketplace.plugin.robinhood.tagline": "Tài khoản môi giới và giao dịch tác nhân",
  "marketplace.plugin.robinhood.description":
    "Robinhood cho phép các tác nhân đọc tài khoản, vị trí, số dư, lịch sử giao dịch và danh sách theo dõi của khách hàng Robinhood, đọc dữ liệu thị trường và đặt hàng cổ phiếu, quyền chọn và tiền điện tử. Mỗi người dùng đăng nhập vào tài khoản Robinhood của riêng họ thông qua trình duyệt. Ở lần đăng nhập đầu tiên, Robinhood yêu cầu người dùng mở một tài khoản Agentic riêng. tác nhân chỉ có thể giao dịch bằng tài khoản đó và theo mặc định, họ đặt lệnh mà không yêu cầu người dùng phê duyệt từng tài khoản.",
  "marketplace.plugin.robinhood.app":
    "Tài khoản, vị thế, dữ liệu thị trường và giao dịch trên máy chủ MCP của Robinhood bằng cách đăng nhập vào trình duyệt.",
  "marketplace.plugin.robinhood.prompt.positions":
    "Tóm tắt các vị trí Robinhood của tôi và cách chúng di chuyển ngày hôm nay.",
  "marketplace.plugin.robinhood.prompt.watchlist":
    "Mỗi cổ phiếu trong danh sách theo dõi Robinhood của tôi biến động như thế nào trong tuần này?",
  "marketplace.plugin.robinhood.prompt.agenticCash": "Có bao nhiêu tiền mặt trong tài khoản Robinhood Agentic của tôi?",
  "marketplace.plugin.huggingface.tagline": "Mô hình, bộ dữ liệu và bài viết trên Hub",
  "marketplace.plugin.huggingface.description":
    "Ôm mặt cho phép các tác nhân tìm kiếm mô hình, tập dữ liệu, Không gian, bộ sưu tập và giấy tờ trên Hugging Face Hub, đọc thẻ mô hình và tệp kho lưu trữ, xem trước tập dữ liệu và tìm kiếm tài liệu Ôm mặt. Nó sử dụng dữ liệu Hub công cộng và không cần tài khoản cũng như khóa. Các công cụ chỉ đọc: tác nhân không thể tạo kho lưu trữ hoặc chạy công việc.",
  "marketplace.plugin.huggingface.app":
    "Tìm kiếm mô hình, tập dữ liệu, Không gian, giấy và tài liệu trên máy chủ MCP của Hugging Face mà không cần đăng nhập.",
  "marketplace.plugin.huggingface.prompt.models": "Tìm các mô hình mở nhỏ để nhận dạng giọng nói trên Ôm mặt.",
  "marketplace.plugin.huggingface.prompt.papers": "Những tờ báo nào đang thịnh hành trên Ôm Mặt hôm nay?",
  "marketplace.plugin.huggingface.prompt.dataset": "Tìm tập dữ liệu về chuỗi thời tiết và hiển thị các cột của nó.",
  "marketplace.auth.apiKey": "Khóa API",
  "marketplace.auth.personalApiKey": "Khóa API cá nhân",
  "marketplace.auth.createKey": "Tạo một chìa khóa",
  "marketplace.skill.doc": "KỸ NĂNG.md",
  "marketplace.try.in": "Hãy thử trong {name}",
  "marketplace.skills.yours": "Kỹ năng của bạn",
  "marketplace.skills.seeAll": "Xem tất cả",
  "marketplace.skills.seeAllName": "Xem tất cả: {name}",
  "marketplace.skills.none": "Chưa có tác nhân nào có kỹ năng.",
  "marketplace.skills.noneHint":
    "Một kỹ năng dạy cho một tác nhân một nhiệm vụ. Thêm một cái bên dưới hoặc tạo cái của riêng bạn.",
  "marketplace.skills.sourceLabel": "Nguồn",
  "marketplace.skills.source.all": "Tất cả",
  "marketplace.skills.source.verified": "Đã xác minh",
  "marketplace.skills.source.public": "công khai",
  "marketplace.skills.source.verifiedLong": "Được xác minh bởi BO&CO",
  "marketplace.skills.source.publicLong": "Được đánh giá bởi BO&CO",
  "marketplace.skills.sortLabel": "Sắp xếp",
  "marketplace.skills.sortName": "Sắp xếp: {name}",
  "marketplace.skills.sort.installs": "Được sử dụng nhiều nhất",
  "marketplace.skills.sort.updated": "Đã cập nhật gần đây",
  "marketplace.skills.sort.name": "Tên",
  "marketplace.skills.featured": "Nổi bật",
  "marketplace.skills.all": "Tất cả các kỹ năng",
  "marketplace.skills.count": { one: "Kỹ năng {count}", other: "Kỹ năng {count}" },
  "marketplace.skills.searchIn": "Tìm kiếm {name}",
  "marketplace.skills.missing": "Kỹ năng này không có trong Marketplace.",
  "marketplace.skills.state.off": "Tắt",
  "marketplace.skills.state.repair": "Cần sửa chữa",
  "marketplace.skills.state.update": "Đã có bản cập nhật",
  "marketplace.skills.state.modified": "Được thay đổi bởi bạn",
  "marketplace.skills.stateOn": "{state} trên {agents}",
  "marketplace.skills.version": "Phiên bản {version}",
  "marketplace.skills.origin.local": "Thực hiện trên máy tính này",
  "marketplace.skills.origin.workspace": "Trong thư mục của tác nhân này",
  "marketplace.skills.origin.marketplace": "Từ Thị trường · phiên bản {version}",
  "marketplace.skills.origin.github": "Từ GitHub · {repository}",
  "marketplace.skills.github.search": "Tìm kiếm hoặc dán liên kết GitHub",
  "marketplace.skills.github.reading": "Tìm kiếm các kỹ năng trong kho lưu trữ",
  "marketplace.skills.github.trust":
    "BO&CO không đánh giá các kỹ năng từ GitHub. Đọc một kỹ năng trước khi bạn thêm nó.",
  "marketplace.skills.github.source": "GitHub · {repository} và {commit}",
  "marketplace.skills.github.open": "GitHub",
  "marketplace.skills.github.openName": "Mở {repository} trên GitHub",
  "marketplace.skills.status.notAdded": "Chưa được thêm",
  "marketplace.skills.status.on": "Trên {agents}",
  "marketplace.skills.agentCount": { one: "tác nhân {count}", other: "tác nhân {count}" },
  "marketplace.skills.allAgents": "tất cả các tác nhân",
  "marketplace.skills.agentsTitle": "Tác nhân · {total}",
  "marketplace.skills.agents.search": "Tìm kiếm tác nhân",
  "marketplace.skills.agents.searchName": "Tìm kiếm tác nhân với {name}",
  "marketplace.skills.agents.noMatch": "Không có tác nhân nào phù hợp với “{query}”.",
  "marketplace.skills.agents.removeAll": "Xóa tất cả",
  "marketplace.skills.agents.removeAllName": {
    one: "Xóa {name} khỏi tác nhân {count}",
    other: "Xóa {name} khỏi tất cả các tác nhân {count}",
  },
  "marketplace.skills.agent.toggle": "{name} cho {agent}",
  "marketplace.skills.agent.remove": "Gỡ bỏ",
  "marketplace.skills.agent.removeName": "Xóa {name} khỏi {agent}",
  "marketplace.skills.add": "Thêm",
  "marketplace.skills.addName": "Thêm {name} vào tác nhân",
  "marketplace.skills.addToAgents": "Thêm vào tác nhân",
  "marketplace.skills.onOf": "Trên {have} của {total}",
  "marketplace.skills.chooseAgents": "{name} có trên {agents}. Chọn tác nhân",
  "marketplace.skills.dialog.list": "tác nhân có {name}",
  "marketplace.skills.dialog.search": { one: "Tìm kiếm tác nhân {count}", other: "Tìm kiếm tác nhân {count}" },
  "marketplace.skills.dialog.all": { one: "Tất cả tác nhân {count}", other: "Tất cả các tác nhân {count}" },
  "marketplace.skills.dialog.allMatches": { one: "Tất cả các trận đấu {count}", other: "Tất cả {count} phù hợp" },
  "marketplace.skills.dialog.checked": "{checked} của {total}",
  "marketplace.skills.dialog.save": "Lưu",
  "marketplace.skills.dialog.saveBoth": "Lưu: thêm {added}, xóa {removed}",
  "marketplace.skills.dialog.addTo": "Thêm vào {agents}",
  "marketplace.skills.dialog.removeFrom": "Xóa khỏi {agents}",
  "marketplace.skills.dialog.full": "Đã đạt đến giới hạn kỹ năng",
  "marketplace.skills.dialog.unread": "Kỹ năng không đọc",
  "marketplace.skills.local.gone": "Hiện tại không có tác nhân nào có kỹ năng này.",
  "marketplace.skills.library.deleteTitle": "Xóa khỏi thư viện",
  "marketplace.skills.library.deleteDescription": "Xóa kỹ năng này khỏi thư viện kỹ năng. tác nhân có nó cũng mất nó.",
  "marketplace.skills.library.confirmTitle": 'Xóa "{name}"?',
  "marketplace.skills.library.confirmDescription":
    "Thao tác này sẽ xóa kỹ năng khỏi thư viện kỹ năng. Bạn không thể hoàn tác việc này.",
  "marketplace.skills.library.confirm": "Xóa kỹ năng",
  "marketplace.skills.library.removedFrom": {
    one: "Đã xóa khỏi tác nhân {count}",
    other: "Đã xóa khỏi tác nhân {count}",
  },
  "marketplace.skills.library.unused": "Không có trên bất kỳ tác nhân nào",
  "marketplace.skills.library.selectAll": "Chọn tất cả",
  "marketplace.skills.library.deleteCount": { one: "Xóa {count}", other: "Xóa {count}" },
  "marketplace.skills.library.select": "Chọn {name}",
  "marketplace.skills.library.toDelete": "Kỹ năng xóa",
  "marketplace.skills.library.confirmManyTitle": { one: "Xóa kỹ năng {count}?", other: "Xóa kỹ năng {count}?" },
  "marketplace.skills.library.confirmManyDescription":
    "Không có tác nhân có những kỹ năng này. Việc này sẽ xóa chúng khỏi thư viện kỹ năng. Bạn không thể hoàn tác việc này.",
  "marketplace.skills.library.confirmMany": { one: "Xóa kỹ năng {count}", other: "Xóa kỹ năng {count}" },
  "marketplace.notice.agentAdded": "{name} đã thêm.",
  "marketplace.notice.agentUpdated": "{name} đã cập nhật.",
  "marketplace.notice.appConnected": "{name} đã kết nối.",
  "marketplace.notice.appDisconnected": "{name} đã bị ngắt kết nối.",
  "marketplace.notice.serverRemoved": "{name} đã bị xóa.",
  "marketplace.notice.skillInstalled": {
    one: "{name} được cài đặt trên tác nhân {count}.",
    other: "{name} được cài đặt trên các tác nhân {count}.",
  },
  "marketplace.notice.skillRemoved": {
    one: "{name} đã bị xóa khỏi tác nhân {count}.",
    other: "{name} đã bị xóa khỏi tác nhân {count}.",
  },
  "marketplace.error.skillPartial": "{name} không thay đổi trên các tác nhân này: {agents}. {reason}",
  "marketplace.error.openLink": "Không thể mở liên kết.",
  "marketplace.error.copyLink": "Không thể sao chép liên kết.",
  "marketplace.error.connectNoServer": "Chọn một máy chủ cục bộ để kết nối ứng dụng này.",
  "marketplace.error.installNoServer": "Chọn một máy chủ cục bộ để cài đặt plugin.",
  "marketplace.error.installNoAgent": "Chọn một tác nhân để cài đặt các kỹ năng của plugin này.",
  "marketplace.error.installLocalOnHost":
    "Cài đặt {name} trên máy tính chạy các tác nhân này: ứng dụng của nó chạy máy chủ trên máy tính đó.",
  "marketplace.error.installOnHost":
    "Cài đặt {name} trên máy tính chạy các tác nhân này: ứng dụng của nó cần đăng nhập vào trình duyệt.",
  "marketplace.error.appInvalid": "{name} không thể được thêm: {reason}",
  "marketplace.error.appNotConnected": "Không thể kết nối {name}: {reason}",
  "marketplace.error.uninstallNoServer": "Chọn một máy chủ cục bộ để uninstall một plugin.",
  "marketplace.error.uninstallPartial": "Một số {name} không thể được loại bỏ. {failures}",
  "marketplace.error.actionFailed": "Không thể hoàn thành hành động thị trường. Hãy thử lại.",
  "marketplace.thisAgent": "tác nhân này",
  "marketplace.tab.plugins": "Plugin",
  "marketplace.noMatch.plugins": "Không có plugin phù hợp.",
  "marketplace.empty.plugins": "Chưa có plugin.",
  "marketplace.noMatch.showPlugins": "Xem plugin ({count})",
  "marketplace.plugins.description":
    "Plugin cài phần mềm và thêm lệnh slash. Kỹ năng chỉ cung cấp hướng dẫn cho tác nhân.",
  "marketplace.plugins.github": "Cài từ GitHub",
  "marketplace.plugins.readManifest": "Đọc manifest",
  "marketplace.plugins.install": "Cài đặt",
  "marketplace.plugins.remove": "Gỡ cài đặt",
  "marketplace.plugins.catalog": "Catalog plugin",
  "marketplace.plugins.yours": "Plugin của bạn",
  "marketplace.plugins.none": "Bạn chưa cài plugin nào.",
  "marketplace.plugins.search": "Tìm kiếm hoặc dán liên kết GitHub",
  "marketplace.plugins.create": "Tạo plugin",
  "marketplace.plugins.name": "Tên",
  "marketplace.plugins.slug": "ID plugin",
  "marketplace.plugins.summary": "Mô tả",
  "marketplace.plugins.version": "Phiên bản",
  "marketplace.plugins.package": "Tên gói",
  "marketplace.plugins.executable": "Tệp thực thi",
  "marketplace.plugins.command": "Lệnh slash",
  "marketplace.plugins.save": "Lưu vào catalog",
  "marketplace.plugins.runtime.uv": "uv",
  "marketplace.plugins.runtime.npm": "npm",
  "marketplace.plugins.error": "Không thể hoàn tất thao tác plugin.",
  "marketplace.plugin.outlookMail.tagline": "Tìm email, soạn bản nháp và quản lý thư mục",
  "marketplace.plugin.outlookMail.description":
    "Outlook Mail cho phép tác nhân tìm và đọc email, viết và sửa bản nháp, sắp xếp thư mục và đánh dấu thư. Tác nhân chỉ gửi email sau khi chủ hoặc quản trị viên xem người nhận, tiêu đề, nội dung và nhấn Gửi. Email thường không thể bị xóa vĩnh viễn. Hỗ trợ Outlook.com cá nhân và Microsoft 365 qua Microsoft Graph trực tiếp từ máy chủ này. Nội dung email của người khác có thể chứa chỉ dẫn không đáng tin, vì vậy hãy kiểm tra hành động của tác nhân sau khi đọc thư.",
  "marketplace.plugin.outlookMail.app":
    "Tìm và đọc email, soạn bản nháp và quản lý thư mục Outlook.com hoặc Microsoft 365.",
  "marketplace.plugin.outlookMail.prompt.unread": "Tóm tắt các email Outlook chưa đọc hôm nay.",
  "marketplace.plugin.outlookMail.prompt.search": "Tìm email mới nhất về buổi đánh giá quý và liệt kê việc còn mở.",
  "marketplace.plugin.outlookMail.prompt.draft": "Soạn bản nháp trả lời email mới nhất từ quản lý của tôi.",
  "marketplace.plugin.outlookCalendar.tagline": "Lịch, sự kiện và lời mời",
  "marketplace.plugin.outlookCalendar.description":
    "Outlook Calendar cho phép tác nhân xem lịch và sự kiện, kiểm tra thời gian, tạo hoặc sửa sự kiện, hủy sự kiện và trả lời lời mời. Hỗ trợ Outlook.com cá nhân và Microsoft 365 qua Microsoft Graph trực tiếp từ máy chủ này. Lời mời của người khác có thể chứa chỉ dẫn không đáng tin; hãy kiểm tra thay đổi với sự kiện dùng chung.",
  "marketplace.plugin.outlookCalendar.app":
    "Sự kiện, lịch hẹn và phản hồi lời mời trên Outlook.com hoặc Microsoft 365.",
  "marketplace.plugin.outlookCalendar.prompt.today": "Lịch Outlook của tôi có gì hôm nay và ngày mai?",
  "marketplace.plugin.outlookCalendar.prompt.schedule": "Đặt cuộc họp dự án 30 phút vào chiều mai trong lịch Outlook.",
  "marketplace.plugin.outlookCalendar.prompt.invites": "Hiển thị những lời mời lịch tôi chưa trả lời.",
} as const satisfies PartialTranslation<typeof source>;
