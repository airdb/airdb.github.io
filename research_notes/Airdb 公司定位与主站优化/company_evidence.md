# Airdb 公司身份与工程资产证据

## Airdb 是怎样的公司

### Takeaway
公开证据更支持“以 Go、云基础设施、网关和业务系统集成为技术底座，正在把 AI 引入企业交付的工程型技术服务团队”这一定位假设。不能据此断言其营收构成、主要客户行业、人员规模或已形成成熟 AI SaaS；这些必须向公司确认。

### Cited Findings
- 第一方 LinkedIn 将行业列为 **IT Services and IT Consulting**，总部地点为 Singapore River，介绍宣称 AI-First、AI-Inside、智能 copilots 和 ABCDS 综合软件服务；这证明公司的自我表述，不证明每项能力均已商业化。[LinkedIn](https://www.linkedin.com/company/xairdb)
- 当前官网提供六类服务：AI、企业网络安全、工厂数字化、云原生转型、数据业务、技术顾问和托管 IT，并明确列出按需 CTO/CIO/CISO/DPO 和工程人员补充。因此客户面对的是多业务技术服务采购路径，而不是一个明确的单一应用订阅入口。[Services](https://airdb.com/solutions/)
- 官网最新隐私说明把运营者写为 **AIRDB PTE LTD**，范围明确是公开网站、邮件咨询，并说明没有账户注册、在线付款或 newsletter 表单。公开站目前主要承担介绍和咨询获客，而不是可自助购买/试用的产品门户。[Privacy](https://airdb.com/about/privacy-policy/)
- 官网联系页提供新加坡地址（8 Eu Tong Sen Street #16-81, Clarke Quay Central, Singapore 059818），GitHub 组织简介链接 China airdb.cn / Global airdb.com，并把团队知识库作为贡献入口；这体现中英文/跨地域接触面，但不足以证明全球商业运营规模。[Contact](https://airdb.com/contact/)、[GitHub org](https://github.com/airdb)
- GitHub 组织简介是 Learn, Build, Grow, Earn(Together)、开放贡献和知识分享叙事；Wiki 同时有开发技术、团队管理、API 文档、IT 工具内容。这是“工程团队 + 社区/技术协作品牌”的证据，不应与商业客户的采购叙事混为同一首页主线。[GitHub org](https://github.com/airdb)、[Wiki](https://airdb.wiki/)
- xairdb 的 LinkedIn 本身就自填了 11–50 employees、Founded 2015、Type Public Company，而非仅第三方目录误抄。没有交易所代码、上市公告或权威注册核验，不能把 Public Company 翻成“上市公司”，也不能把人数/2015 当作已核实法定事实。官网 copyright 2015 也不是注册证明。[LinkedIn](https://www.linkedin.com/company/xairdb)
- 本次研究截至 2026-11-25；web 打开的官网首页与隐私页已是本会话清理后的版本，但搜索结果中 product a145 的“螺丝”内容来自旧索引，不能作为当前页面事实。外部索引可能滞后，当前源代码、实时响应、索引需要分层看待。[Current homepage](https://airdb.com/)、[Current privacy](https://airdb.com/about/privacy-policy/)

### Inferences
- **定位建议（推断，非营收事实）**：Airdb 更可信的主张是“把 AI 和云技术接入已有业务、交付可运维的企业软件”，而不是“前沿基础模型公司”或“覆盖全部 ABCDS 的平台”。
- 技术资产的交集是业务入口/网关、系统集成、云运维和开发效率。这比把 AI/Blockchain/Cloud/Data/Security 五个名词并列更有识别度。
- 潜在差异化可表述为“AI 应用 + 工程落地 + 持续运维”，前提是实际项目能证明。跨境/出海也可成为细分方向，但目前只能列为验证假设，不能直接写“服务全球数百家企业”。

### Gaps
- 主要收入是一次性项目、托管运维月费、技术顾问，还是产品订阅？目前公开证据不能判断比例。
- 法定名称、注册地、注册时间、品牌创立时间、员工规模均应由创始人提供一套认可资料；LinkedIn 也要同步治理。
- 尚无可靠公开证据证明融资轮次、上市身份、自研基础模型、特定安全认证或规模化产品收入。

## 哪些工程资产能转化为可信主站内容

### Takeaway
“有工程积累”有具体证据，但必须逐个区分可运行工具、集成方案和产品规划。GitHub 的 `fork=false` 只说明不是平台登记的 fork，不等于全部原创或全部知识产权归属；README 自述也不是生产成熟度证据。

### Cited Findings
- **noahand**：公开 Go 项目，README 说明是 Linux 主机管理 agent，包含 master/worker 监督、心跳、本机管理接口、Prometheus 指标、Go 插件和 systemd 集成；仓库有实际 cmd/internal/pkg/plugins、构建与部署配置。README 也明确 self-update 只是 stub。它是运维/主机 agent，不能当作 LLM 智能体案例。[noahand](https://github.com/airdb/noahand)、[README](https://github.com/airdb/noahand/blob/main/README.md)
- **sgw**：公开 Go 项目，自称基于 Caddy 的简单 WAF，包含 allow/block/watch 决策及 IP、URI、Cookie、UserAgent 策略；根目录有 `waf`、`secmod`、`plugins`、Go 实现和 `setup_test.go`。这支持网关/规则处理工程经验，不能升级为“自研 AI 实时威胁清除/全局合规安全平台”。[sgw](https://github.com/airdb/sgw)、[README](https://github.com/airdb/sgw/blob/main/README.md)
- **adb**：公开 Go CLI，README 有可安装/发布包链接，且最近文档展示 OpenAPI/Swagger 解析、API 操作列表、示例请求、dry-run 和调用；也包含内部开发辅助命令。它可成为 developer tooling 演示，但没有证据说明是商业 SaaS，OpenAPI CLI 对外产品价值需重新整理。[adb](https://github.com/airdb/adb)、[README](https://github.com/airdb/adb/blob/main/README.md)
- **wxwork-kf**：公开 Go 微信客服集成，README 定义客服/客户/专员，说明腾讯云 Serverless 的构建和部署，含 Go 代码、SQL、serverless.yaml。适合证明“业务渠道与后端集成”的能力，不等于已交付 AI 客服或具备某个客户量。[wxwork-kf](https://github.com/airdb/wxwork-kf)、[README](https://github.com/airdb/wxwork-kf/blob/main/README.md)
- **openresty、helm、terraform、docker、service、oauth、uic、kubectl-iexec** 等公开资产覆盖网关、容器编排、基础设施代码、身份与主机服务。多项目分布比单篇 AI 文案更支持云与后端工程积累；但仓库存在和更新不能直接换算为实际生产交付经验或工作年限。[Repositories](https://github.com/orgs/airdb/repositories)、[openresty](https://github.com/airdb/openresty)、[terraform](https://github.com/airdb/terraform)、[oauth](https://github.com/airdb/oauth)
- **UGW** 是明确的反例：README 声称 Rust 统一代理和完整 Nginx 替代，但截至核查根目录仅 README 和四个 PRD，没有 Cargo.toml、src 或可构建程序；README 保留 `github.com/your-org/ugw`，roadmap 多项未勾选。因此只能列为规划/探索，不能放成已交付产品或已验证性能能力。[ugw](https://github.com/airdb/ugw)、[README](https://github.com/airdb/ugw/blob/main/README.md)
- **NexChat** 的 README 声称跨平台聊天、端到端加密、AI、多种能力，并引用 WeChat_flutter；本次未核查实现和加密方案，不宜把这些能力直接提升为公司安全承诺。**shop-insight** 的 README 是 Vue3 商铺排名前端的项目意图，尚不足以成为成熟数据智能平台案例。[NexChat](https://github.com/airdb/NexChat)、[shop-insight](https://github.com/airdb/shop-insight)
- 组织也有明确 forks，包括 casdoor、mc（MinIO Client）、ssh、dnspod、Security-PPT、Go 项目列表。应保留上游署名，不把 fork 计作自研产品数。上述 fork 属性通过公开 GitHub REST repo metadata 核对。[casdoor](https://github.com/airdb/casdoor)、[mc](https://github.com/airdb/mc)、[Repositories](https://github.com/orgs/airdb/repositories)

### Inferences
- 官网可增加“工程实践/开源”栏目，但应精选 3 个有 README、可跑示例、维护者、许可证和成熟度标签的项目，而非把全部仓库铺成产品矩阵。
- 推荐证据链：客户问题 → 技术方案/架构图 → 真实界面或调用演示 → 明确交付范围 → 运维方式 → 仓库或文档。没有客户授权时可以发布“技术演示”，明确不是客户案例。
- 公开项目可支撑三个初步服务主线：①企业 AI/工作流集成；②云与业务系统工程；③网关与运维。第一项 AI 商业成熟度需要补证，后两项公开工程证据更强。
- 不应突出仓库星数/仓库数量作为市场成功证据，也不应按仓库更新日期称“十余年持续服务”，更新有可能只是依赖维护。

### Gaps
- 哪些项目可在访客环境中演示、哪些有实际客户部署、哪些允许商业托管？需要维护者说明。
- GitHub 授权、第三方代码使用、是否实际原创需逐仓审核；本次仅确定公开可见性与 fork 元数据，没有进行版权/安全审计。
- 未取得生产规模、SLA、性能评测、认证、活跃用户、支持响应时间或交付成果数据。

## 客户证据与最需要创始人确认的问题

### Takeaway
Airdb 的公开“能力线索”比“市场验证证据”更完整。主站优化应把已验证工程经验转成能被采购理解的服务与交付边界，并补齐真实客户案例，而不是先强化宏大品牌口号。

### Cited Findings
- Wiki 展示两条客户式评价，署名 Bao Bei Hui Jia / @fangbin_lin 和 Tangyi Food / @xiaofang，并外链对应网站。但文字泛化，无项目范围、合作时间、成果或授权信息；只能当作待核实线索，不能据此宣称知名客户关系或付费项目。[Wiki](https://airdb.wiki/)
- 官网 solutions 仍有 96% 客户优秀评价、99.8% 完成率、100+ 项目、85% 年增长。这些展示没有统计口径或佐证，且在前一轮首页清理后仍存在于服务页；不能把这些数字用于公司画像或新版视觉背书。[Services](https://airdb.com/solutions/)
- 官网价格将 USD 99 / 349 / 999 月费与网站托管、AI workspace、5 seats、CTO/CIO/CISO/DPO、unlimited team seats 放在同一表里，且均跳转咨询，没有自助产品流程。公开价格并不能证明对应产品已规模化，容易形成“廉价SaaS/外包/高管顾问同时卖”的理解冲突。[Homepage pricing](https://airdb.com/)
- 官网结尾 CTA 是 GitHub，而联系页是邮件；这适合工程贡献和技术交流，但商业买家需要交付案例、合作步骤、需求入口。当前公开资料同时服务贡献者与客户，缺少优先级。[Homepage](https://airdb.com/)、[Contact](https://airdb.com/contact/)、[GitHub org](https://github.com/airdb)

### Inferences
- **推荐定位假设**：以项目交付/技术服务为当前主叙事，以可验证工具为能力证据，把尚未成熟的产品作为“实验/开源”，避免装成统一 AI SaaS 平台。
- **增长方向备选而非事实**：若主要收入来自托管与顾问，首页强调“外部技术团队/持续工程伙伴”；若已有可用 Agent 核心产品和付费客户，首页强调该产品与核心工作流；若以出海技术交付为主，突出中英服务、跨区域部署、支持与联络方式。
- **必须向创始人确认的 3 件事**：1）过去一年实际卖的是什么、未来一年最想卖什么（只需业务排序，无须披露金额）；2）最高质量客户是谁、是谁决策、什么事件促使其采购、主要市场在哪里；3）能公开展示的 2–3 个交付项目或产品是什么（角色、日期、范围、上线状态、成果口径、授权）。这三项决定首页是“服务公司获客站”还是“产品公司转化站”。
- 在答案未到之前，可先提供两个导航层：商业入口“解决的问题/交付方式/案例/团队/咨询”；工程入口“开源/文档/技术文章”，由前者主导首页。

### Gaps
- 没有通过客户官网或公开报道独立交叉验证上述客户合作，也未主动联系任何第三方。
- 未找到足够可靠的公开来源确定团队履历、创始人身份、持证资质、真实收入结构和客户所在区域。
- airdb.team 和 airdb.cn 在本次网页工具中不可访问；不能将工具不可访问直接说成网站停机。
- 公开搜索存在同名 AirDB 航空数据库、机场系统及数据库学术项目；它们与 xairdb / airdb.com / GitHub airdb 的关联未得到证明，全部排除。
