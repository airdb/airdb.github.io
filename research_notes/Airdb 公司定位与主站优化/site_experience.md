# Airdb 主站客户体验与转化研究

研究日期：2026-11-25。本文为**页面内容、源码及源图片的审查**，不是已完成的桌面/移动端视觉或交互审计。

## 关键问题一：访客能否快速理解公司、产品和合作方式

### Takeaway
主站的信息并不少，缺的是优先级和可验证的交付证据：它同时借用 SaaS、定制开发、IT 托管和技术顾问的表达，访客难以判断应购买什么、交付边界是什么。最适合先优化客户决策路径，再更换视觉主题。

### Cited Findings
- 步骤 1，首页，内容健康度：需大幅聚焦。首屏标题是“WHO WE ARE - Airdb”，说明首先介绍 AI-first/AI-inside/ABCDS 技术组合，却没有清楚写“服务谁、解决什么具体任务、交付什么”。当前源码仍如此，近期网页文本也吻合。— [首页](https://airdb.com/)、[首页源码](/opt/src/github.com/airdb/airdb.github.io/src/pages/index.astro)
- 首页的信任表达是 Expert Teams / Affordability / Innovative Solutions / Free Consultations，并无可核验的项目介绍、交付物、实施流程或团队履历紧随其后。这些用词适用于大量技术服务公司，难以形成选择理由。— [features 数据](/opt/src/github.com/airdb/airdb.github.io/src/data_files/features.json)、[首页](https://airdb.com/)
- 步骤 2，选择产品，内容健康度：存在明确分类错误。中文产品页先展示“自研产品”，再展示“代理产品”，但源码中两个区域分别调用同一个 `product.map`，没有原创/代理属性或过滤。近期网页文本两栏都是 AI agents、Website、Security、Conversational AI 四项。这会让用户无法确认知识产权和交付关系。— [中文产品页](https://airdb.com/zh-cn/products/)、[源码第 74 与 111 行附近](/opt/src/github.com/airdb/airdb.github.io/src/pages/zh-cn/products/index.astro:74)
- 步骤 3，产品详情，内容健康度：安全但说服力薄。AI Agent 页的核心内容是讨论需求、知识来源、人工审查、范围确认，未展示可操作 demo、可交付模块、集成示例或真实项目。当前更像“咨询入口”，不能仅因页面名叫 Products 就证明是可直接订阅的成熟产品。此前对产品文案做过保守重写，故该描述也不能反推真实能力不足。— [产品详情](https://airdb.com/products/a145/)、[数据](/opt/src/github.com/airdb/airdb.github.io/src/content/products/a145.md)
- 步骤 4，方案说明，内容健康度：需重新组织。解决方案同时面向 AI、网络安全、工厂数字化、云原生、数据、技术顾问/托管，彼此跨度大。— [解决方案页](https://airdb.com/solutions/)、[源码](/opt/src/github.com/airdb/airdb.github.io/src/pages/solutions.astro)
- 步骤 5，定价，内容健康度：需确认业务边界。首页三个档位为 99/349/999 美元每月，分别含企业 IT/网站托管/AI工具、工作空间和数据管道、CTO/CIO/CISO/DPO 顾问等。这些范围没有给出每月工时、部署/实施费、云成本、模型费、响应边界及不包含项。无法从内容确定三者是软件许可、人工服务还是二者组合。— [定价配置](/opt/src/github.com/airdb/airdb.github.io/src/data_files/pricing.json)、[首页](https://airdb.com/)

### Inferences
- 建议让企业客户沿着“我的问题 → 适用方案 → 一个可信交付例子 → 合作步骤/边界 → 联系”前进，而不是“技术愿景 → 泛化优势 → 示意仪表盘 → 套餐”。
- 在未确认有可自助体验和明确规格的产品前，导航可优先使用“解决方案 / 工程能力 / 项目案例 / 关于我们 / 联系”，将具体自研工具单列为“产品与开源”，不把网站建设服务和 AI Agent 当作同一种产品卡片。
- 若业务事实支持工程交付定位，主标题候选可用“为成长型企业设计、交付并持续运营 AI 与云端系统”；副标题再讲面向的客户、具体场景及云/数据/安全底座。此为待验证的编辑建议，不是已确认公司定位。
- 定价先按“需求评估 / 项目实施 / 持续运维”区分合作方式。若保留月费套餐，必须配套可兑现的服务范围。移除套餐还是保留套餐需创始人依据真实订单确认。

### Gaps
- 未获得营收构成、目标客群、单客项目规模、支持 SLA、可公开客户/真实截图。不能用网页推断这些经营事实。
- 没有进行真实客户访谈、漏斗统计或线索质量分析，本文没有断言哪项改动会提升多少转化率。

## 关键问题二：哪些细节损害可信度、联系转化与可访问性

### Takeaway
最值得先解决的信任问题是“未证实数字、产品分类冲突、把概念图片当产品界面”；转化上应统一一个清晰的下一步。网站可以保留开发者友好风格，但商业客户不应被最终 CTA 导流到一个含糊的 GitHub 入口。

### Cited Findings
- 步骤 6，信任证据，内容健康度：需核实。`solutions.astro` 第 186–205 行仍硬编码 96% 好评、99.8% 完成率、100+ 项目、85% 同比增长，网页文本同样显示这些数字。没有时间范围、口径或案例证明。应向业务核验，未核验不应作为品牌证据。— [解决方案页](https://airdb.com/solutions/)、[数据来源位置](/opt/src/github.com/airdb/airdb.github.io/src/pages/solutions.astro:186)
- 首屏所用 `social.png` 是一台户外笔记本屏幕写着 airdb.com 的品牌概念图片。已打开并目视检查本地原图；它本身不能说明任何服务工作流程、产品界面或交付结果。— [已检查源图片](/opt/src/github.com/airdb/airdb.github.io/src/images/social.png)、[使用处](/opt/src/github.com/airdb/airdb.github.io/src/pages/index.astro)
- `copilot-image-2.png` 已打开并目视检查：深色仪表盘式插画中有大量不可读、拼写不成句的界面文字，属于概念性视觉素材；不能将其作为真实软件 UI 的证据。首页在其他 tab 的 alt 仍将此类图写成界面 screenshot。建议如保留则明确“服务示意”，更好的替代是脱敏真实系统截图或清晰展示输入→处理→输出的真实场景。— [已检查源图片](/opt/src/github.com/airdb/airdb.github.io/src/images/copilot-image-2.png)、[图与 alt 定义](/opt/src/github.com/airdb/airdb.github.io/src/pages/index.astro)
- 步骤 7，结束 CTA，内容健康度：导向不一致。英文首页最终按钮文案 `Continue with Github`，中文是“前往 GitHub”，跳到组织页，未看到登录或开始使用产品的流程。文字容易让人联想到 GitHub 登录/继续操作，但实际是离站浏览代码。— [首页](https://airdb.com/)、[组件](/opt/src/github.com/airdb/airdb.github.io/src/components/sections/landing/HeroSectionAlt.astro)
- 步骤 8，联系页，内容健康度：基础可用但缺少引导。当前联系方法是邮件，正文让访客介绍项目；同一页又重复一次邮箱，且有外部 wiki、FAQ、GitHub 多个出口。没有说明初次联系应提供哪些材料、沟通将得到什么结果、面向的服务区域/语言。邮件链接自身已接通，不能再报“联系表单坏了”。— [联系页](https://airdb.com/contact/)、[联系内容组件](/opt/src/github.com/airdb/airdb.github.io/src/components/sections/misc/ContactSection.astro)
- 从源码可见移动端产品列表的说明段落使用 `hidden ... md:block`，会在小屏隐藏，只剩标题和卡片，可能进一步削弱业务解释。这里只能确认代码行为，未验证浏览器中最终布局。— [英文产品列表](/opt/src/github.com/airdb/airdb.github.io/src/pages/products/index.astro:61)、[中文产品列表](/opt/src/github.com/airdb/airdb.github.io/src/pages/zh-cn/products/index.astro:64)
- 收藏图标按钮缺乏可访问名称，且绑定按钮的构造函数被注释，字段始终 null。它是主站外围博客的小问题，不应比定位/咨询路径更优先。— [Bookmark 组件](/opt/src/github.com/airdb/airdb.github.io/src/components/ui/buttons/Bookmark.astro:5)

### Inferences
- 将主 CTA 统一为“讨论你的项目”或“预约一次技术沟通”，明确对应的交付结果，例如“梳理目标、可行性与下一步”；没有实际排期系统就先保留邮件方式，别放假的预约成功页。
- 联系页可以提供可复制的三项材料：业务/项目目标、现有系统与数据、希望启动的时间。只有团队确认能兑现，才写响应时间。
- GitHub 适合作为“查看工程实践/开源项目”的次级信任入口，放在真实项目或技术能力区；不应承担商业漏斗的最终主要动作。
- 真实案例不必靠巨额数字：写清起点问题、团队做了什么、交付产物、运行状态；无公开客户许可则做匿名案例并标注，不伪造 logo 或评价。
- 视觉方向建议：继续保留黄色/橙色识别点，整体更克制、可读；一张真实场景/系统截图应比多张无效概念仪表盘更有价值。此为资产及策略建议，**没有做已渲染页面的视觉质量评分**。

### Gaps
- 未验证键盘焦点、触摸点击、菜单/tab行为、暗色模式对比、滚动动画、屏幕阅读器或页面性能；没有截图不能宣称 WCAG 合规与否。
- 未验证邮件能否送达和团队会否响应，未发送任何邮件。
- 未查看真实浏览器中的首屏占屏比例、字体、留白、响应式溢出。因此不能把源码 class 或图片观感写成经过验证的页面渲染缺陷。

## 关键问题三：证据新鲜度与下一步如何验证

### Takeaway
应将“已确认源码与近期网页内容一致”和“旧搜索缓存”严格分开。当前材料足以提出信息架构与内容策略，但不足以宣布完成跨设备视觉/交互审计。

### Cited Findings
- CUA 尝试创建内置浏览器返回 `Browser is not available: iab`；随后可用浏览器列表为空。没有安装新浏览器，也没有请求使用用户的其他浏览器。审计截图数：0。——本次工具执行记录（本地运行证据，不是外部来源）。
- 直接 HTTP 只读请求首页、中文产品、Web产品详情、联系、解决方案五个 URL 全部返回 HTTP 403；没有绕过保护。故未获得可标作实时源站 HTTP 的完整 HTML。——本次 urllib 请求结果（本地运行证据）。
- Web 工具打开首页、中文首页、产品页、解决方案、联系页时返回的是标注“昨天/两天前抓取”的网页文本；主要内容与本地当前源码吻合。它们是近期文本快照，不应声称为实时浏览器截图。— [首页](https://airdb.com/)、[产品](https://airdb.com/products/)、[解决方案](https://airdb.com/solutions/)、[联系](https://airdb.com/contact/)
- AI Agent 详情快照标注“今天抓取”，显示的是现有业务咨询文案；但 Web Solutions 的同一工具结果标注“8个月前”，仍有五金螺丝模板、登录与订阅。源码已移除这些内容，因此不将这条旧快照作为网站当前缺陷。— [当前风格 AI Agent 文本](https://airdb.com/products/a145/)、[返回旧快照的页面](https://airdb.com/products/a765/)、[当前 Web 产品源码](/opt/src/github.com/airdb/airdb.github.io/src/content/products/a765.md)
- Product Design saved context preflight 显示当前没有 `user-context.md`；没有额外品牌规范、Figma 文件或设计参考可供沿用。——本次本地 preflight 结果。

### Inferences
- 下一阶段顺序：①确认收入重点、理想客户和可公开案例；②定一句核心定位及三条服务线；③重写首页和关键方案内容；④选择一个视觉方向；⑤实现并用真实桌面/移动端浏览器检查；⑥上线后衡量合格咨询数，而不只看页面访问量。
- 建议首页内容顺序：核心承诺与客户 → 2–3 个明确场景 → 一个真实工程/项目证据 → 评估/交付/持续运营合作方式 → 团队与工程能力 → 关键异议 FAQ → 联系。不要把所有 ABCDS 技术并列置于首屏，也不要在用户理解业务前先推出混合型月费套餐。
- 建议验证任务：首次到访者能否在一屏说出服务对象、主营工作和下一步；能否在两次导航内找到相关案例与联系；手机上能否看到与桌面等价的关键业务说明。上述是设计验收条件建议，不是已经取得的用户测试结果。

### Gaps
- 需要可用浏览器后补拍桌面与移动端：01首页首屏、02案例/场景、03产品详情、04方案/合作方式、05联系入口。父任务报告应把本次结论称为“内容与转化审查”，不称完整视觉审计。
