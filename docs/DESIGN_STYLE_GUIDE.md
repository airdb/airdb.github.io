# Airdb 官网视觉与配图设计规范（Official Visual & Asset Style Guide）

- **版本**：`v1.0`（已确认生效）
- **核心风格定义**：**深石墨基底 + 精密几何架构 + 琥珀金高光（Precision Modular Architecture）**
- **品牌定位匹配**：面向全球的 **AI Agent、企业软件平台与云安全基础设施** 科技公司
- **适用范围**：中英文主站（`/`、`/zh-cn/`）、解决方案页、产品能力页、技术博客与洞察封面、OG 社交分享图及品牌图标系统

---

## 1. 视觉设计总则（Design Philosophy）

Airdb 的所有视觉资产必须传递 **“工业级精密感、模块化工程能力与克制的现代智能”**（对标 Linear、Cloudflare、Vercel 等现代基础软件品牌的视觉秩序，并融合 Airdb 标志性的暖琥珀金识别色）。

1. **以几何结构替代具象噱头**：用精密节点、层叠平面、网关棱镜、数据轨道来表达 AI Agent 编排、API 网关防护与多云运行，**彻底摒弃**拟人机器人、发光人脑、黑客背影或古典油画等失真意象。
2. **暗色视窗统一明暗双主题**：全站配图统一采用 **深石墨黑满幅基底（Full-Bleed Dark Graphite）**。在浅色模式（`bg-neutral-200`）下，它能形成高对比度的深邃科技视窗；在深色模式（`dark:bg-neutral-800`）下，配合 `1px` 微亮边框可与页面自然融合。
3. **无文字纯视觉表达（Textless Visuals）**：位图插画内 **一律不渲染任何英文单词、数字标签或伪代码**，从根源杜绝 AI 生成图片的拼写乱码问题；凡需文字标注的架构图，必须采用前端原生 HTML / CSS / SVG 绘制。

---

## 2. 色彩令牌规范（70 / 20 / 10 Color Token Rule）

所有图片与矢量插画严格绑定 `src/assets/styles/global.css` 及 `BrandLogo.astro` 的色彩体系，禁止脱轨用色：

| 色彩层级 | 画面占比 | 标准色值（Hex） | 材质与用途说明 |
| :--- | :---: | :--- | :--- |
| **基底画布（Canvas）** | **70%** | `#121214`、`#18181B`、`#222226` | 画面背景与底层环境暗部。保持纯净哑光深石墨质感，无杂色噪点。 |
| **结构与介质（Structure）** | **20%** | `#27272A`、`#3F3F46`、`#71717A`、`#D4D4D8` | 阳极氧化暗金属模块、烟熏磨砂玻璃层（Smoked Frosted Glass）、`1px` 精密坐标网格线与静态结构框。 |
| **品牌高光（Brand Accent）** | **10%** | 琥珀金 `#E9A53A` / `#F59E0B`<br>暖焰橙 `#F97316` / `#EA580C`<br>核心点光 `#FEF3C7` / `#FFFFFF` | **唯一允许的高饱和强调色**。仅用于点亮核心 AI Agent 枢纽、活跃数据流脉冲、安全屏障焦点。 |

### 禁用色板（Strict Color Ban）
- **禁用** 赛博朋克粉紫 / 洋红霓虹（`#FF00FF`、`#EC4899`）
- **禁用** 大面积电光蓝 / 荧光青主导画面（避免与琥珀金主品牌色冲突）
- **禁用** 泛黄复古胶片（Sepia）滤镜、油画棕绿调或彩虹多色渐变

---

## 3. 材质、视角与光影标准（Geometry, Materials & Lighting）

- **镜头视角**：统一采用 **`30°` 等距正交视角（Isometric / Orthographic）** 或对称微俯视建筑级镜头，透视严谨、线条平直，避免广角畸变。
- **核心材质库（仅限 3 种）**：
  1. **哑光石墨金属（Matte Graphite & Anodized Aluminum）**：承载底层计算节点、服务器刀片、基础模块。
  2. **烟熏半透明毛玻璃（Translucent Smoked Glass）**：承载网关层、WAF 防护屏障、云编排平面，边缘带极细微高光倒角。
  3. **琥珀金发光导轨与晶格（Amber-Gold Optical Pathways）**：承载 AI Agent 信号分发、核心路由节点与能量焦点。
- **布光要求**：干净的深色摄影棚轮廓光（Clean Studio Rim Lighting）+ 琥珀金内部自发光漫反射，阴影柔和克制，画面四周留出 `15%–20%` 暗部呼吸空间。

---

## 4. 三大标准视觉载体（Approved Visual Archetypes）

| 载体类型 | 适用页面与槽位 | 构图规范 |
| :--- | :--- | :--- |
| **Type A：3D 精密几何系统图** | 首页 Hero 首屏、首页宽幅架构横幅、首页三大能力 Tab、Solutions 分栏配图、Products 卡片 | 满幅深石墨背景 + 中心聚焦的模块化几何拓扑 + 琥珀金信号流，**100% 无任何文字**。 |
| **Type B：原生代码/SVG 拓扑图或无字骨架 UI** | 需要表达流程步骤、系统层级或界面形态的模块 | 优先用 HTML/SVG 原生渲染真实清晰文本；若为概念配图，卡片内仅允许出现**几何骨架条与纯折线/节点符号**，严禁伪造小字。 |
| **Type C：极简编辑风封面** | Blog 文章封面、Insights 洞察封面、OG 社交分享图 | `16:9`（OG 为 `1200×630`），深石墨微网格底纹 + 单一居中几何主题符号，保持统一专栏出版物视觉。 |

---

## 5. 前端容器渲染与品牌图标规范（Frontend Container Rules）

图片本身风格统一后，前端 Astro 组件容器也必须遵循统一的框线与裁切标准：

1. **统一圆角与微边框**：所有深石墨架构配图容器统一使用 `rounded-2xl`（小卡片使用 `rounded-xl`），并配 `border border-neutral-300/70 shadow-xl dark:border-neutral-700/80`，确保在深色主题下图片边界依然利落分明。
2. **禁止人为添加异色内边距相框**：禁止为某一张 Tab 配图单独套用 `bg-neutral-300 p-3` 等拍立得式灰白外框；同组切换标签（如首页 `FeaturesNavs` 三张图）必须采用 **完全相同的宽高比与圆角样式**，避免切换时画面跳动。
3. **禁止无意义的放大裁切**：移除模板遗留的 `scale-110` 强制放大类，避免切掉核心几何构图边缘；宽幅横幅位（如 `FeaturesGeneral`）应直接使用 `16:9` 宽画幅原图配合适度高度，防止正方形图被 `max-h-[50vh] object-cover` 拦腰截断。
4. **品牌 Logo 与 Favicon 色彩对齐**：`src/images/icon.svg`、`icon.png`、`icon-maskable.png` 需与 `BrandLogo.astro` 对齐为 `#E9A53A` 琥珀金圆角矩形 + 纯白 `A` 标识，消除旧版蓝紫渐变图标造成的品牌割裂。

---

## 6. 资产尺寸、目录组织与语义化命名（Asset Taxonomy）

逐步按页面职能归档至 `src/images/` 子目录，淘汰旧五金模板遗留命名（如 `construction-workers.png`、`under-construction.png`）：

| 页面与槽位 | 标准路径与语义化文件名 | 推荐比例与最低分辨率 |
| :--- | :--- | :--- |
| **首页 — 首屏主视觉（Hero）** | `src/images/home/hero-ai-cloud.png` | `4:3` 或 `16:10`（如 `1600 × 1200`） |
| **首页 — 核心优势宽幅横幅（Why Airdb）** | `src/images/home/banner-modular-foundation.png` | `16:9` 宽幅（如 `1920 × 1080`） |
| **首页 — Tab 1（AI Agents & Platforms）** | `src/images/home/pillar-ai-agents.png` | `4:3`（如 `1600 × 1200`） |
| **首页 — Tab 2（Global Cloud & Ops）** | `src/images/home/pillar-cloud-ops.png` | `4:3`（如 `1600 × 1200`） |
| **首页 — Tab 3（Tech Leadership & Arch）** | `src/images/home/pillar-tech-architecture.png` | `4:3`（如 `1600 × 1200`） |
| **全局 — 社交分享卡片（OG Image）** | `src/images/brand/og-airdb.png` | `1.91:1`（`1200 × 630`） |
| **解决方案页 — 6 大方案配图** | `src/images/solutions/solution-*.png` | `4:3`（`1200 × 900`） |
| **博客与洞察 — 列表与文章头图** | `src/images/blog/post-*.png`、`src/images/insights/insight-*.png` | `16:9`（`1280 × 720`） |

---

## 7. 上线前“一票否决”验收清单（Zero-Tolerance QA）

每次新增或替换图片前逐项核对，任一项不满足即重新生成：

- [ ] **无字检查**：`100%` 放大后画面内无任何字母、数字、伪 UI 标签、乱码或水印。
- [ ] **题材检查**：无真人、无拟人机器人/机械臂俗套、无发光人脑、无油画/卡通/复古实拍风格。
- [ ] **色板检查**：背景为纯净深石墨色（`#121214`~`#222226`），高光仅为琥珀金与暖橙（`#E9A53A` / `#F97316`），无芭比粉与大面积刺眼电光蓝。
- [ ] **出血检查**：图片四角满幅出血，无自带白边、无内置相框或底部字幕条。
- [ ] **留白检查**：核心几何主体居中且四周保留 `15%–20%` 安全暗部边距，响应式 `object-cover` 裁切不伤主体。

---

## 8. 标准 AI 生图母版配方（Locked Prompt Blueprints）

生成新资产时，固定采用 **`[槽位主体构图] + [Master Style Suffix]`**，并附带负向排除要求：

### 通用必加风格后缀（Master Style Suffix）
```text
minimalist isometric 3D architectural hardware-software render, matte dark graphite (#18181B) and brushed dark anodized aluminum modules, smoked translucent frosted glass planes, subtle precision coordinate grid on a deep obsidian background, warm amber gold (#E9A53A) and luminous flame orange (#F97316) optical signal pathways as the only accent colors, crisp studio rim lighting, enterprise cloud infrastructure aesthetic inspired by Linear and Cloudflare, full-bleed dark background with 20% breathing room around the central structure, completely textless, zero letters, zero numbers, zero UI labels
```

### 通用排除项（Negative Constraints）
```text
Do NOT include any text, letters, numbers, words, fake UI labels, watermarks, human figures, faces, robots, androids, glowing brains, cyberpunk pink/magenta, heavy neon cyan, oil painting brush strokes, vintage photo filters, or outer white borders/frames.
```

### 首页 5 张核心配图锁定构图描述
1. **`hero-ai-cloud.png`（首屏主视觉 — AI 原生应用与全球云系统）**
   - 主体：中央悬浮一枚精密发光的琥珀金多面棱镜核心（象征 AI Agent 引擎），向四周多层烟熏磨砂玻璃云平面与哑光石墨计算模块放射出井然有序的金色光纤轨迹，整体呈稳固的立体金字塔/星系式工程拓扑。
2. **`banner-modular-foundation.png`（Why Airdb 宽幅横幅 — 模块化工程底座）**
   - 主体：`16:9` 宽画幅水平展开的端到端模块化流水线——左侧为安全网关六边形烟熏玻璃过滤阵列，中段为插拔式哑光石墨核心模块与金色高速数据总线，右侧汇聚成多区域云集群矩阵，展现产品级可复用底座。
3. **`pillar-ai-agents.png`（Tab 1 — AI Agent 与企业软件平台）**
   - 主体：智能工作流编排器立体结构——上方输入端的多路暗金属数据块经由中央琥珀金智能路由节点精准分流，点亮三条并行的模块化任务轨道并汇入有序的立体软件平台底座。
4. **`pillar-cloud-ops.png`（Tab 2 — 全球云基础设施与系统托管）**
   - 主体：高可用多云基础设施阵列——三组对称排列的哑光深灰服务器集群与容器模块置于精密坐标网格之上，上方覆盖一层带有琥珀金六边形防护纹路的半透明烟熏玻璃护盾，底部由稳定的金色心跳遥测光轨串联。
5. **`pillar-tech-architecture.png`（Tab 3 — 技术架构引领与安全治理）**
   - 主体：精密三维系统架构蓝图模型——层层对齐的半透明烟熏玻璃架构分层板（应用层、网关层、数据层、基础设施层）悬浮咬合，一条垂直贯穿的琥珀金主轴光束将各层核心节点严密对齐锁定，体现架构秩序与合规治理。
