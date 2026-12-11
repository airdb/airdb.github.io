# Airdb 的商业定位与主站信息架构

研究时间：2026-11-25。范围为本地仓库现状、页面所表达的业务与转化逻辑；未接触合同、营收、客户访谈、产品运行后台或网站流量。以下“官网声称”只证明文案存在，不证明业务已经发生。此前本会话对四个产品详情进行过保守重写，因此不能把这些由助手整理的描述反过来当成企业真实能力的独立证据。

## 一、现有网站支持怎样的公司判断

### Takeaway

本地网站最一致的叙事是“面向企业的技术咨询、软件实施和持续运维服务”，同时试图采用“自研 AI 产品/SaaS 平台”的表达。两套表达尚未被明确的交付证据连接起来。建议当前将 Airdb 视为一家有 AI、云、数据与安全技术方向的工程服务公司候选，而不是据此认定为成熟 SaaS、基础模型研发公司或安全产品厂商；这是基于网站内容的定位假设，需用真实订单结构验证。

### Cited Findings

- 首页首屏把 Airdb 自述为“frontier AI-native startup”，同时列出 AI、Blockchain、Cloud、Data、Security 五类技术。中文首屏基本同义，强调“AI 优先、AI 内嵌、ABCDS”。它说了技术理念，但没有明确哪类客户、哪种业务问题或可购买交付物。— [英文首页源码](/opt/src/github.com/airdb/airdb.github.io/src/pages/index.astro)；[中文首页源码](/opt/src/github.com/airdb/airdb.github.io/src/pages/zh-cn/index.astro)
- Solutions 页把六个方向并列：AI 智能应用、企业网络安全、工厂数字化、云原生转型、数据驱动增长、技术顾问与托管 IT。最后一项明确写咨询、高阶技术领导、运维、人员补充、路线图规划。条款另写数据库管理、托管、数据管理、云基础设施与监控。— [解决方案源码](/opt/src/github.com/airdb/airdb.github.io/src/pages/solutions.astro)；[服务条款](/opt/src/github.com/airdb/airdb.github.io/src/content/docs/about/terms-of-service.mdx)
- 四个“产品”是 AI Agent、Web Solutions、Secure Gateway、AI Chatbots。详情 CTA 都是“Discuss your project”，正文是需求识别、集成与交付规划，没有提供可验证的产品 Demo、功能文档、API、账户入口或版本规格。该网站侧证的是服务咨询入口，而非产品成熟度。— [AI Agent](/opt/src/github.com/airdb/airdb.github.io/src/content/products/a145.md)；[Web Solutions](/opt/src/github.com/airdb/airdb.github.io/src/content/products/a765.md)；[Secure Gateway](/opt/src/github.com/airdb/airdb.github.io/src/content/products/b203.md)；[Chatbots](/opt/src/github.com/airdb/airdb.github.io/src/content/products/f303.md)
- 首页价格分别为 99、349、999 USD/月。其中 349 包含“专属 AI Copilot workspace、data pipeline integration、5 seats”；999 包含 CTO/CIO/CISO/DPO as a service 与 unlimited seats。所有按钮实际进入联系页。这只能证明网站列出了这些价格，不证明它们是已履约的 SKU 或真实收入来源。— [英文定价数据](/opt/src/github.com/airdb/airdb.github.io/src/data_files/pricing.json)；[中文定价数据](/opt/src/github.com/airdb/airdb.github.io/src/data_files/zh-cn/pricing.json)
- 联系页实际使用 mailto:support@airdb.cn；无需求表单后台、在线结账或自助账户。可见路径是先联系再商谈。— [联系组件](/opt/src/github.com/airdb/airdb.github.io/src/components/sections/misc/ContactSection.astro)；[README 维护说明](/opt/src/github.com/airdb/airdb.github.io/README.md)
- 首页结尾“Learn. Build. Grow. Earn. Together.”/“生在中国，走向世界”按钮导向 GitHub；其英文按钮文本为“Continue with Github”，不是实际 OAuth 登录。这是 B2B 咨询意图与开发者探索意图混杂的具体例子。— [首页](/opt/src/github.com/airdb/airdb.github.io/src/pages/index.astro)；[结尾 CTA 组件](/opt/src/github.com/airdb/airdb.github.io/src/components/sections/landing/HeroSectionAlt.astro)
- 本地文档集合只有两个语言的文档首页、服务条款、隐私政策，共六个文件。Docs 导航目前不足以证明提供完整产品使用文档；文档首页又把访问者导向 airdb.wiki。— [文档目录](/opt/src/github.com/airdb/airdb.github.io/src/content/docs)；[文档首页](/opt/src/github.com/airdb/airdb.github.io/src/content/docs/welcome-to-docs.mdx)
- 另有重要信任残留：Solutions 仍展示 96% 客户评价、99.8% 完成率、100+ 项目、85% 客户增长。未见计算口径、时间区间、公开案例或来源，不可采纳为公司事实。首页之前移除类似数字，并未清理这个页面。— [解决方案末尾 FeaturesStats](/opt/src/github.com/airdb/airdb.github.io/src/pages/solutions.astro)
- Blog 三篇英文正文发布日期均为 2024 年 2 月，主题偏 AI 概念；Insights 三篇为机器人、工业 AI、智慧城市形象叙述。未形成解释当前交付方法或可检验结果的案例库。— [博客目录](/opt/src/github.com/airdb/airdb.github.io/src/content/blog/en)；[洞察目录](/opt/src/github.com/airdb/airdb.github.io/src/content/insights/en)
- 仓库未检索到分析埋点集成，隐私政策明确说明站点未集成 analytics/advertising tracking；不能用现有代码声称某个模块已经导致流失。— [隐私政策](/opt/src/github.com/airdb/airdb.github.io/src/content/docs/about/privacy-policy.mdx)；[package.json](/opt/src/github.com/airdb/airdb.github.io/package.json)

### Inferences

1. **当前最可信的商业形态候选是咨询 → 项目交付 → 持续支持。**它能解释“讨论需求”“按项目确认集成、时间、报价”“托管、维护、顾问”等大部分内容。是否已有稳定续费收入，网站无法证明。
2. **网站的问题不是服务很多，而是所有服务都像同等重要的主业务。**AI/Cloud/Data/Security 可以作为底层能力，但主站只应让买家先识别一两个高频购买场景，再了解完整能力。当前六类服务跨业务负责人、IT、安全、制造、初创企业等多种买家，缺少主次。
3. **SaaS 套餐与专业服务存在购买预期错配。**“workspace/席位/升级”会使买家期待可立即使用的产品；“CTO/CISO/DPO 按月 999”又容易让买家不知道买的是软件权限、顾问时长、结果责任还是人力配置。没有服务小时、系统数量、使用额度、响应窗口、建设费、模型/云资源费用、排除项等边界，价格不能帮助有效筛选。
4. **AI Agent 和 Chatbot 应先按客户任务解释。**如果二者底层实施方式和采购者相同，可合并为“知识与工作流助手”，再按检索问答、客服协助、内部流程拆场景；无需因为技术名词不同而给客户四个独立产品的错觉。
5. **现有 Web Solutions 若是重要现金流，应诚实保留。**但可以放在“数字业务平台建设”交付能力之下；若不是主收入，不应在首页与 AI、安全并列争夺注意力。

### Gaps

- 没有收入构成、订单均价、复购/续约、交付团队结构、工时、项目毛利、客户来源数据，不能判定真实商业模式与最佳增长线。
- 没有可运行/可试用的自研产品与客户使用证据，不能把“AI-native”或“our platform”当成成熟平台事实。
- 价格是否真实卖出、包括哪些成本与职责，需创始人确认；不能凭普遍市场常识宣布价格“过低”或“过高”。
- 企业网络安全能力、DPO/CISO 角色供给、资质与责任边界未验证，不能写认证/审计/全球合规保证。

## 二、应如何选择定位、客户与合作方式

### Takeaway

建议以“工程交付能力为底座的 AI 实施与持续技术伙伴”为当前主站假设，再由真实收入和项目证据决定是 AI 优先还是云/数据优先。选择定位应看可重复交付与可公开证据，而不是先选一个热门 Agent 概念再倒推公司。

### Cited Findings

- 公司当前以个性化方案、设计开发、托管和安全的端到端支持为卖点，而非特定的单一产品功能或可验证技术性能。— [产品目录页](/opt/src/github.com/airdb/airdb.github.io/src/pages/products/index.astro)
- 首页 features 主要是“Dedicated Expert Teams / Simplicity and Affordability / Innovative Solutions / Free Consultations”，没有提供竞争差异的事实依据。— [features 数据](/opt/src/github.com/airdb/airdb.github.io/src/data_files/features.json)
- FAQ 讨论套餐升级、折扣、标准支持与优先支持、企业级项目及 staffing，但未解答交付、所有权、运行成本、接入系统或验收方式。— [FAQ 数据](/opt/src/github.com/airdb/airdb.github.io/src/data_files/faqs.json)

### Inferences

**三种定位方案与证据门槛（不是三个视觉风格）：**

| 方案 | 站点应如何说 | 适用前提/证据门槛 | 主要取舍 |
|---|---|---|---|
| A 服务主导，优先推荐验证 | “帮助企业把 AI 接入已有业务，并交付、运行相应系统” | 近期真实项目、交付者履历、项目范围与服务流程；至少能给出一项可展示交付物 | 销售需咨询与方案沟通，成交链更长；但与现有信息最一致，也最容易诚实建立信任 |
| B 产品主导 | 某个具名产品解决某类明确用户任务，提供 Demo/文档/清晰版本 | 稳定可运行产品、独立用户、版本迭代、功能边界、支持与计费方式；最好有用户反馈及可演示场景 | 聚焦强、可自助转化；但不应在证据缺失时把服务包装成 SaaS |
| C 服务与产品双轨 | “解决方案/服务”与“开发者产品/开源项目”两条清楚路径 | 至少一项真实产品有单独受众和维护资源，且服务线有客户；能明确产品如何支撑服务而非四个咨询卡片 | 可保留长期产品化方向，但首页仍需一个主 CTA，不能再把一切并列 |

**建议购买对象（待验证，并非已知客户画像）：**

- 主候选：已有业务系统、需要落地 AI/自动化或改善技术运维、但缺少完整内部交付团队的成长企业。决定人可能是创始人、业务负责人、IT 负责人；其共同问题是“能否接入现有流程，谁负责上线和后续维护”。
- 如果真实收入主要来自初创团队：更适合“从首个可用系统到稳定运行的技术伙伴”，保留 AI 作为增量能力，不把成熟企业合规作为首页主故事。
- 如果收入主要来自成熟企业的云/数据平台：应把可靠工程与集成作为主线，把 AI 放成应用层；与“便宜 AI SaaS”价格预期隔开。
- “工厂数字化/制造业”只有存在真实项目或团队专长才应独立主场景。现有页面只能证明提到该场景，无法证明行业聚焦。
- 新加坡/中国/国际业务市场优先级须由真实客户、语言、交付覆盖验证；不能从中英文站点或办公地址直接推断跨境业务优势。

**合作方式应替代无边界的三档套餐：**

1. 需求与架构评估：明确当前流程、可用数据、系统边界、风险与验收方法。输出应写为实际能交付的评估材料；时长和收费先由团队确认。
2. 约定范围的实施：明确功能、集成、验收、交付物、客户参与项、时间、费用与变更规则。
3. 持续运行与优化：以系统范围、服务窗口、响应规则、实际工作量定义 retainer，而不是一概“unlimited seats”。

若团队确实已经稳定销售 99/349/999 套餐，可以保留在“标准托管/维护服务”独立页，补齐范围、资源费、响应时间、建设费与适用边界。不要未经确认自动删掉真实商品，也不要在首页把未知 SKU 当作销售主入口。

**推荐的首屏文案草案（待业务确认）：**

中文：

- 上标：Airdb · AI 与软件工程服务
- 主标题：把 AI 接入业务，把系统交付上线。
- 副标题：围绕您的工作流程和现有系统，提供 AI 应用、数据集成与云端交付服务，并按约定范围持续维护。
- 主 CTA：讨论项目需求
- 次 CTA：查看交付案例（只有有真实案例再上线；若尚无案例，先用“了解合作方式”）

English:

- Eyebrow: Airdb · AI and software engineering
- Heading: Bring AI into your workflows. Build the systems to run it.
- Supporting copy: We help teams design, integrate and operate AI-enabled applications across their existing data and cloud systems. Project scope and ongoing support are agreed around your needs.
- Primary CTA: Discuss your project
- Secondary CTA: See selected work / How we work（依据证据选择一个）

这套文案不是宣称独特创新；它先让访客知道买什么、如何合作。只有 GitHub/真实案例证实了特定优势后，再加“go-based infrastructure / legacy integration / bilingual delivery / production operations”等证据支持的差异点。

### Gaps

在确定首页结构前最需要创始人补充三组信息：

1. 最近一年订单按 AI 实施、网站/应用开发、云/数据、安全、托管/顾问分别占多少，未来最想增长哪项？允许给排序，不要求公开金额。
2. 最典型的两类客户是谁、谁拍板、为什么选择 Airdb、最常见采购异议是什么？
3. 哪两三个项目或产品可公开：允许披露客户名/匿名行业、交付内容、截图、代码、运行规模、前后结果与口径中的哪些信息？

## 三、主站如何围绕业务重组并验证效果

### Takeaway

主站应成为客户识别适配度、审查交付可信度、发起有效商谈的入口。工程资产、文章、社区应支撑这条路径，而不是把意向客户不断带去 GitHub 或概念文章。优先重做叙事和证据，再做视觉样式与微交互；当前不需要推倒 Astro 技术栈。

### Cited Findings

- 导航顶层是 Home、Products、Solutions、Docs、Blog、Contact，缺少明确的 Work/Case Studies/About；产品与方案的内容都以宽泛服务和咨询为核心。— [导航](/opt/src/github.com/airdb/airdb.github.io/src/utils/navigation.ts)；[产品页](/opt/src/github.com/airdb/airdb.github.io/src/pages/products/index.astro)；[方案页](/opt/src/github.com/airdb/airdb.github.io/src/pages/solutions.astro)
- 所有销售入口最终依赖用户打开邮件客户端，而联系页主要重复 support 邮箱、外部 FAQ/Wiki 和地址，没有预填需求结构、清晰下一步或已验证的预约入口。— [联系组件](/opt/src/github.com/airdb/airdb.github.io/src/components/sections/misc/ContactSection.astro)
- 博客旧日期和内容方向与“企业实际交付”证据不直接对应；产品 URL 仍由 a145/a765/b203/f303 ID 产生。— [内容目录](/opt/src/github.com/airdb/airdb.github.io/src/content)；[产品路由](/opt/src/github.com/airdb/airdb.github.io/src/pages/products/[...slug].astro)

### Inferences

**建议导航（服务主导假设）：**

Solutions（按客户问题分 2–3 类） / Selected work（有案例才呈现） / How we work / About / Resources / Contact。开发者资源、GitHub、Docs 放 Resources 或次导航；如果有独立可用产品，再增加 Products，且与服务明确区分。无真实案例时不摆空案例页，也不把原模板统计重新包装成证据。

**首页从上到下八段：**

1. 一句话价值主张 + 指明客户/业务任务 + 唯一主行动；右侧放真实应用界面、简洁系统架构图或真实交付物局部，不用机器人/科幻城市暗示并不存在的硬件或平台。
2. 三个客户任务入口：例如“连接知识与工作流程”“建设和集成业务应用”“稳定运行云与数据系统”。每项写触发情景、交付结果、适用边界。具体名称根据公司实际订单调整。
3. 一项可验证交付示例：客户/匿名场景、之前的问题、Airdb 做了什么、交付了什么、运行/业务结果及验证口径。没有量化结果时放可检验交付物，不造转化率。
4. 交付能力图：从业务任务 → AI 应用 → 数据与系统集成 → 云/安全/运维。ABCDS 在这里可作为底层能力说明，不再占首屏。
5. 合作方式：评估 → 实施 → 交付验收 → 持续运行，说明客户需要准备什么、各阶段产生什么。不要未经团队确认承诺“2 周上线”“24/7”。
6. 可信度：团队真实姓名与职责、可核实工程贡献、真实代码仓库/技术文章、客户授权评价。区分自研、fork、集成与合作伙伴，不把 GitHub repo 总数当交付能力。
7. 采购 FAQ：能接现有系统吗、数据如何处理、能否部署在客户环境、代码与成果归谁、模型/云费用谁付、后续谁维护、如何确认范围。答案需由真实做法确认。
8. 最终 CTA：描述项目/发送需求。GitHub 保留小型次入口；不再用“Continue with GitHub”做销售终点。

**案例页模板（先收集证据再写）：**

业务背景 → 约束 → Airdb 的职责范围 → 架构/交付物 → 实施过程 → 结果及测量口径 → 运行与维护安排。客户保密时可匿名，但应写具体行业、项目时间、可披露范围与“匿名案例”，不能用编造名字/库存头像构成虚假证言。

**联系与转化路径：**

- 访问者在场景页选择问题 → 阅读对应交付证据/合作方式 → 点击“讨论项目需求”。
- 第一阶段可不做表单后台：保留可点击 mailto 与可复制邮箱，加预填邮件主题和简短需求模板（业务目标、现有系统、期望时间、联系方式）。这是立刻可用且低维护的改进；不能宣称已收到消息。
- 第二阶段仅在团队愿意维护时加入表单：问题控制在基本联系信息、需求类别、项目描述及可选时间范围；预算可选，避免初次咨询强迫长篇采购资料。需要真实提交接口、成功/失败状态、隐私说明、通知及处理责任人，不能只画一个表单。
- 如有真实预约工具/飞书群对外联系渠道，可按市场选择增加；不要先放未配置的预约链接或暗示有固定响应 SLA。
- “support@airdb.cn”作为唯一商务入口可能给境外访客造成支持部门/地域定位不清的印象，这是待访谈验证的体验假设。若已有业务邮箱可换用；不能直接编造 hello@airdb.com。

**实施顺序建议（工作分组，不是承诺工期）：**

- 第 0 步：核实主收入/目标业务/可公开案例，审阅价格、统计数字与能力声明。立即撤下或补充证据的高风险项：Solutions 96%/99.8%/100+/85%、独立产品/“our platform”、无范围的高级顾问和无限承诺。
- 第一批：统一一句话定位、首页、导航、两三个主要服务页、联系路径；保留现有 Astro、双语与已建立链接检查。旧产品 ID 路由保持可访问或加重定向/迁移说明，不直接制造新的死链。
- 第二批：发布 1–2 个可公开的交付案例/技术解剖、团队页、真实产品/开源入口，补齐中英文核心采购页面。
- 第三批：在取得隐私与数据处理确认后补基本衡量，记录主要 CTA、需求类型与有效咨询；根据实际咨询质量决定是否恢复产品自助和标准套餐。

**衡量方式：**

- 基础：主要客户从哪进入、看哪个服务页、是否看到案例、点击何种联系入口。
- 商业：有效咨询数、目标客户占比、从咨询到首次沟通/方案/合同的转化、销售周期。须由收件与销售记录验证，不把 mailto 点击当线索已经提交。
- 内容：哪些案例/任务页出现在有效咨询之前，而不是只看浏览量。
- 首先建立基线，之后再设改善目标；不能在没有流量与历史数据时承诺提升多少。

### Gaps

- 缺少实际客户对当前站点的理解测试，所有“会造成困惑/降低信任”是基于内容结构的 UX 假设，非已测量转化损失。
- 缺少已确认目标市场与主语言；不能为迎合“国际化”先增加多种语言或伪造海外交付能力。
- 无证据支持行业专精、模型自研、认证、托管 SLA、客户数、付费用户、融资、营收增长等宣传。
- 本笔记没有执行截图视觉审计；具体色彩、间距、响应式问题应由负责网站体验研究的同伴结合截图判断。
