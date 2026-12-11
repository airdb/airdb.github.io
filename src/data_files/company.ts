import type { Locale } from "../lib/localization";

export const engineeringProjects = [
  {
    name: "noahand",
    url: "https://github.com/airdb/noahand",
    en: "Linux host management and agent tooling.",
    zh: "Linux 主机管理与系统 Agent 工具。",
    category: "Infrastructure",
  },
  {
    name: "sgw",
    url: "https://github.com/airdb/sgw",
    en: "Gateway and WAF implementation built on Caddy.",
    zh: "基于 Caddy 的网关与 WAF 实现。",
    category: "Gateway",
  },
  {
    name: "wxwork-kf",
    url: "https://github.com/airdb/wxwork-kf",
    en: "WeChat customer service integration with Go and Serverless.",
    zh: "使用 Go 与 Serverless 连接微信客服。",
    category: "Integration",
  },
];

const en = {
  homeTitle: "AI applications, systems integration & cloud delivery | Airdb",
  description:
    "Airdb helps teams build AI-enabled applications, connect business systems and plan cloud deployment and ongoing operations.",
  hero: ["Bring AI into your workflows.", "Build the systems to run it."],
  intro:
    "For teams with a business to run and systems to connect. We help shape the right application, integrate it with your data and deliver it into operation.",
  primary: "Discuss your project",
  secondary: "How we work",
  more: "Explore our approach",
  deliverables: "What we plan together",
  boundaries: "Scope to agree",
  servicesTitle: "Start with the work you need to get done.",
  servicesIntro:
    "A new capability should fit the people, information and systems already in your business. Choose a starting point; we will work through the scope together.",
  services: [
    {
      id: "ai-workflows",
      title: "AI applications & workflows",
      problem: "Your knowledge is scattered. Your team repeats the same tasks.",
      description:
        "Plan an assistant or workflow around a specific business task, with approved knowledge sources and clear human review.",
      outputs: [
        "Use-case and knowledge-source mapping",
        "Assistant or workflow integration",
        "Evaluation criteria and handover",
      ],
      scope:
        "Model choice, data access, evaluation and the actions that need a person’s approval.",
      tags: "Knowledge · Workflows · Human review",
    },
    {
      id: "systems-integration",
      title: "Business applications & integration",
      problem:
        "Your tools work separately. Your business needs them to work together.",
      description:
        "Build a website or business application, connect APIs and channels, and make information usable across your systems.",
      outputs: [
        "Application and API design",
        "Website, backend or channel integration",
        "Deployment and maintenance plan",
      ],
      scope:
        "Existing system access, migration, ownership of code and third-party service costs.",
      tags: "Web · APIs · Business channels",
    },
    {
      id: "cloud-operations",
      title: "Cloud delivery & operations",
      problem:
        "The prototype works. Now it needs a place to run and someone to maintain it.",
      description:
        "Work through deployment, gateways, monitoring and ongoing maintenance alongside your existing infrastructure.",
      outputs: [
        "Deployment and access architecture",
        "Operational documentation and monitoring plan",
        "Agreed maintenance responsibilities",
      ],
      scope:
        "Hosting, security controls, service windows, incident handling and cloud resource costs.",
      tags: "Cloud · Gateways · Operations",
    },
  ],
  proofTitle: "Engineering you can inspect.",
  proofIntro:
    "Explore selected public repositories for a closer look at our infrastructure and integration work.",
  proofNote:
    "These are public engineering projects, not customer case studies or commercial product guarantees. Production suitability is assessed for each deployment.",
  repository: "View repository",
  allCode: "Explore Airdb on GitHub",
  processTitle: "A clear path from the first conversation to handover.",
  processIntro:
    "Agree what to build, how to evaluate it and who will operate it before implementation begins.",
  steps: [
    {
      title: "Understand the task",
      text: "Discuss your users, current systems and the problem worth solving.",
      output: "A shared problem statement",
    },
    {
      title: "Define the scope",
      text: "Agree the approach, deliverables, dependencies, acceptance criteria and pricing.",
      output: "An agreed delivery plan",
    },
    {
      title: "Build & validate",
      text: "Implement in reviewable stages and evaluate against the agreed requirements.",
      output: "A tested implementation",
    },
    {
      title: "Handover & operate",
      text: "Document the system, clarify ownership and arrange ongoing support if needed.",
      output: "A handover and operations plan",
    },
  ],
  stepOutput: "Outcome",
  processLink: "See the collaboration details",
  architectureTitle: "The application is one part of the system.",
  architectureCaption: "Illustrative delivery flow — not a product interface.",
  architecture: [
    { title: "Your business", text: "People, tasks and decisions" },
    { title: "Application layer", text: "AI assistants and business software" },
    { title: "Connected systems", text: "Knowledge, data and APIs" },
    { title: "Running in practice", text: "Cloud, gateways and operations" },
  ],
  aboutTitle: "Software thinking. Engineering follow-through.",
  aboutText:
    "Airdb brings application development, Go-based tooling and cloud integration into the same conversation. We start with the business task and work through how the system will be delivered and maintained.",
  aboutLink: "About Airdb",
  faqTitle: "Before we start.",
  faqs: [
    {
      question: "Do we need a complete specification?",
      answer:
        "No. Start with the problem, the people affected and your current systems. The first conversation helps identify what needs to be clarified before a scope can be proposed.",
    },
    {
      question: "Can you work with our existing systems?",
      answer:
        "Integration starts with a review of the available APIs, data access and operational constraints. The approach and any dependencies are agreed before implementation.",
    },
    {
      question: "How is a project priced?",
      answer:
        "Pricing is based on the agreed scope and delivery responsibilities. Implementation, ongoing support, cloud resources and model usage should be identified separately in the proposal.",
    },
    {
      question: "Who owns the code, and where will the system run?",
      answer:
        "Code ownership, deployment location, access and handover are agreed for each project. Tell us about any existing requirements during the initial discussion.",
    },
    {
      question: "Is ongoing support included?",
      answer:
        "Ongoing maintenance can be discussed as a separate service. Coverage, service windows, responsibilities and response arrangements need to be agreed; they are not assumed from a project enquiry.",
    },
  ],
  contactTitle: "Tell us what needs to work better.",
  contactText:
    "A short description of your goal and current setup is enough to start a useful conversation.",
  contactPrepare: "Three things to include",
  contactPrompts: [
    "What you want to change, and who it helps",
    "Your current systems and any important constraints",
    "Your preferred start date or decision timeline",
  ],
  email: "Start an email",
  emailNote:
    "Opens your email app. Nothing is sent until you send the message.",
  emailSubject: "Project enquiry — Airdb",
  emailBody:
    "Hello Airdb,\n\nProject goal and users:\n\nCurrent systems and constraints:\n\nPreferred timing:\n\nName and company:\n",
  contactNextTitle: "What happens next",
  contactNext:
    "We will review your enquiry and discuss the context, fit and information needed to define a scope. A proposal can then set out the deliverables, responsibilities and pricing.",
  contactPrivacy:
    "Please do not include passwords, API keys or sensitive customer information in an initial enquiry.",
  privacy: "Privacy policy",
  emailFallback:
    "You can also copy the address into your preferred email service.",
  contactAddress: "Company address",
  location: "AIRDB PTE LTD · Singapore",
  officeNote: "For a visit, please arrange a meeting by email first.",
  servicesPageTitle: "Services built around your business systems.",
  servicesPageIntro:
    "From a focused AI workflow to the application and infrastructure around it. We define the outcome, integration requirements and operational boundaries with you.",
  productsTitle: "Application & integration capabilities",
  productsIntro:
    "Explore four starting points for a project. These pages describe services to discuss, rather than self-service software subscriptions.",
  productNames: [
    "AI agents & workflow assistants",
    "Websites & business applications",
    "Gateways & access integration",
    "Conversational applications",
  ],
  productDescriptions: [
    "Identify a task, connect approved information and plan human oversight.",
    "Plan, build and deploy a website or business application around your users.",
    "Review access, integration and operational requirements for your services.",
    "Connect questions, knowledge sources and a path to human support.",
  ],
  productDetails: "Explore this capability",
  productsNote:
    "Not sure where your project fits? Start with your business problem.",
  workTitle: "Agree the outcome. Understand the delivery.",
  workIntro:
    "Projects involve more than writing code. We make scope, dependencies and operational ownership part of the plan from the beginning.",
  workBoundariesTitle: "Make the boundaries explicit.",
  workBoundaries: [
    {
      title: "Project implementation",
      text: "Deliverables, milestones, acceptance criteria and the information we need from your team.",
    },
    {
      title: "External costs",
      text: "Model usage, cloud resources, domains, licenses and other third-party services.",
    },
    {
      title: "Ongoing operations",
      text: "Maintenance scope, service windows, changes, access and incident responsibilities.",
    },
  ],
  aboutPageTitle: "Engineering that connects the pieces.",
  aboutIntro:
    "Airdb works across applications, integration and cloud infrastructure. Our focus is bringing those pieces together around a practical business need.",
  aboutPrinciples: [
    {
      title: "Start with the task",
      text: "Choose technology for the problem and the people using it, not the other way around.",
    },
    {
      title: "Make the work inspectable",
      text: "Discuss the design, review the implementation and agree how to evaluate the result.",
    },
    {
      title: "Plan beyond launch",
      text: "Include documentation, ownership and operations in the delivery conversation.",
    },
  ],
  aboutScope:
    "AI where it serves the workflow. Software and infrastructure to support it.",
};

type CompanyCopy = typeof en;
const zh: CompanyCopy = {
  homeTitle: "AI 应用、系统集成与云端交付 | Airdb",
  description:
    "Airdb 围绕业务需求，提供 AI 应用建设、业务系统集成、云端交付与持续运行服务。",
  hero: ["把 AI 接入业务，", "把系统交付上线。"],
  intro:
    "面向已有业务与系统、需要推进下一步的团队。从具体任务出发，建设应用、连接数据，并把上线与运行一起考虑。",
  primary: "讨论项目需求",
  secondary: "了解合作方式",
  more: "了解我们的思路",
  deliverables: "一起规划的交付内容",
  boundaries: "需要约定的范围",
  servicesTitle: "从您要解决的问题开始。",
  servicesIntro:
    "新能力应适合现有的团队、信息和系统。选择一个切入点，再一起梳理实现路径和交付范围。",
  services: [
    {
      id: "ai-workflows",
      title: "AI 应用与工作流",
      problem: "知识分散在不同地方，团队反复处理相似任务。",
      description:
        "围绕具体业务任务规划助手或工作流，连接经过确认的知识来源，并明确人工审核环节。",
      outputs: [
        "梳理使用场景与知识来源",
        "集成助手或业务工作流",
        "确定评估方法与交接内容",
      ],
      scope: "模型选择、数据权限、评估标准，以及需要人工批准的操作。",
      tags: "企业知识 · 工作流 · 人工审核",
    },
    {
      id: "systems-integration",
      title: "业务应用与系统集成",
      problem: "工具各自运行，业务需要它们协同起来。",
      description:
        "建设网站或业务应用，连接 API 与业务渠道，让信息在系统间流转并服务于实际工作。",
      outputs: [
        "应用与 API 设计",
        "网站、后端或业务渠道集成",
        "部署与维护方案",
      ],
      scope: "现有系统访问、迁移、代码归属，以及第三方服务费用。",
      tags: "网站应用 · API · 业务渠道",
    },
    {
      id: "cloud-operations",
      title: "云端交付与持续运行",
      problem: "原型已经跑通，但部署与后续维护还需要落实。",
      description:
        "结合现有基础设施，梳理部署、网关、监控和持续维护，让上线后的运行也有明确安排。",
      outputs: ["部署与访问架构", "运行文档和监控方案", "明确的维护职责"],
      scope: "托管、安全措施、服务窗口、故障处理，以及云资源费用。",
      tags: "云基础设施 · 网关 · 运维",
    },
  ],
  proofTitle: "可查看的工程实践。",
  proofIntro: "通过精选公开仓库，了解我们在基础设施与业务集成上的技术实践。",
  proofNote:
    "这些是公开工程项目，不是客户案例或商业产品承诺。用于生产环境前，需要按具体部署评估适用性。",
  repository: "查看仓库",
  allCode: "在 GitHub 了解更多",
  processTitle: "从第一次沟通，到明确的交付。",
  processIntro:
    "在开始实施前，一起确认要建设什么、如何验收，以及上线后由谁负责。",
  steps: [
    {
      title: "理解业务任务",
      text: "了解使用者、现有系统，以及真正值得解决的问题。",
      output: "共同确认的问题定义",
    },
    {
      title: "约定交付范围",
      text: "明确实现思路、交付物、依赖条件、验收标准和费用。",
      output: "清晰的实施计划",
    },
    {
      title: "分阶段建设与验证",
      text: "以可检查的阶段推进实现，按照约定要求评估结果。",
      output: "经过验证的实现",
    },
    {
      title: "交接与持续运行",
      text: "交付文档、明确归属；如有需要，另行约定持续支持。",
      output: "交接与运行安排",
    },
  ],
  stepOutput: "阶段产物",
  processLink: "查看详细合作方式",
  architectureTitle: "应用只是系统的一部分。",
  architectureCaption: "交付流程示意，并非产品界面。",
  architecture: [
    { title: "您的业务", text: "人员、任务与决策" },
    { title: "应用层", text: "AI 助手与业务软件" },
    { title: "连接现有系统", text: "知识、数据与 API" },
    { title: "投入实际运行", text: "云端、网关与运维" },
  ],
  aboutTitle: "理解软件，也关注交付之后。",
  aboutText:
    "Airdb 将应用开发、Go 工具与云端集成放在同一条交付路径中。从业务任务出发，讨论系统如何建设、接入现有环境，并持续维护。",
  aboutLink: "了解 Airdb",
  faqTitle: "开始合作前，您可能想了解。",
  faqs: [
    {
      question: "需要先准备完整的需求文档吗？",
      answer:
        "不需要。先描述问题、相关使用者和现有系统即可。第一次沟通帮助双方识别需要进一步确认的信息，再讨论具体范围。",
    },
    {
      question: "可以接入我们已有的系统吗？",
      answer:
        "先检查可用 API、数据权限和运行环境的限制，再确定集成路径与依赖条件。具体可行性需要结合您的系统评估。",
    },
    {
      question: "项目如何报价？",
      answer:
        "依据约定的交付范围和职责报价。实施、持续支持、云资源和模型调用费用应在方案中分别说明。",
    },
    {
      question: "代码归谁，系统部署在哪里？",
      answer:
        "代码归属、部署地点、访问权限和交接方式按项目约定。如已有相关要求，请在初次沟通时说明。",
    },
    {
      question: "上线后的维护包含在项目中吗？",
      answer:
        "持续维护可以另行讨论。维护范围、服务窗口、职责和响应安排需要明确约定，不能仅凭项目咨询推定已经包含。",
    },
  ],
  contactTitle: "告诉我们，哪件事需要做得更好。",
  contactText: "简单说明业务目标和现有环境，就可以开始一次有价值的沟通。",
  contactPrepare: "邮件中可以包含这三点",
  contactPrompts: [
    "希望改变什么，为哪些人解决问题",
    "现有系统，以及重要的限制条件",
    "期望的启动时间或决策安排",
  ],
  email: "通过邮件开始沟通",
  emailNote: "会打开您的邮件应用，只有您发送后邮件才会发出。",
  emailSubject: "项目需求咨询 — Airdb",
  emailBody:
    "您好，Airdb 团队：\n\n业务目标与使用者：\n\n现有系统与限制条件：\n\n期望时间：\n\n姓名与公司：\n",
  contactNextTitle: "接下来会发生什么",
  contactNext:
    "我们会了解咨询背景、合作适配情况，以及定义范围所需的信息。在此基础上，再通过方案明确交付物、双方职责和费用。",
  contactPrivacy: "初次咨询请勿发送密码、API 密钥或敏感客户资料。",
  privacy: "隐私政策",
  emailFallback: "也可以复制邮箱地址，使用您常用的邮件服务联系。",
  contactAddress: "公司地址",
  location: "AIRDB PTE LTD · 新加坡",
  officeNote: "如需到访，请先通过邮件预约。",
  servicesPageTitle: "围绕业务系统，规划可落地的服务。",
  servicesPageIntro:
    "从一个明确的 AI 工作流，到它所连接的应用与基础设施，一起确认目标、集成需求和运行边界。",
  productsTitle: "应用与集成能力",
  productsIntro:
    "从四类能力了解项目的切入点。这些页面介绍可讨论的服务范围，并非自助购买的软件订阅。",
  productNames: [
    "AI Agent 与工作流助手",
    "网站与业务应用",
    "网关与访问集成",
    "对话式应用",
  ],
  productDescriptions: [
    "定义任务，连接经过确认的信息，并规划人工审核。",
    "围绕使用者，规划、建设并部署网站或业务应用。",
    "评估业务服务的访问、集成和运行要求。",
    "连接用户问题、知识来源与人工支持流程。",
  ],
  productDetails: "了解这项能力",
  productsNote: "不确定项目属于哪一类？从您遇到的问题开始。",
  workTitle: "约定目标，也明确交付方式。",
  workIntro:
    "项目不只包含编写代码。范围、依赖条件和上线后的归属，应当从规划阶段开始讨论。",
  workBoundariesTitle: "把合作边界说明白。",
  workBoundaries: [
    {
      title: "项目实施",
      text: "交付物、阶段节点、验收标准，以及需要客户团队提供的信息。",
    },
    {
      title: "外部费用",
      text: "模型调用、云资源、域名、软件许可和其他第三方服务。",
    },
    {
      title: "持续运行",
      text: "维护范围、服务窗口、变更、权限和故障处理职责。",
    },
  ],
  aboutPageTitle: "把应用、数据与基础设施连接起来。",
  aboutIntro:
    "Airdb 关注应用开发、业务集成与云基础设施。围绕具体业务需求，将这些能力组织为可讨论、可交接的工程实践。",
  aboutPrinciples: [
    {
      title: "先理解任务",
      text: "根据问题和使用者选择技术，而不是让业务围绕技术名词展开。",
    },
    {
      title: "让过程可检查",
      text: "讨论设计、检查实现，并共同约定如何评估交付结果。",
    },
    {
      title: "把上线之后也考虑在内",
      text: "在交付讨论中纳入文档、归属和后续运行安排。",
    },
  ],
  aboutScope: "让 AI 服务于工作流，让软件与基础设施支持它运行。",
};

export function getCompanyCopy(locale: Locale): CompanyCopy {
  return locale === "zh-CN" ? zh : en;
}
export function companyPath(path: string, locale: Locale): string {
  return `${locale === "zh-CN" ? "/zh-cn" : ""}/${path ? `${path}/` : ""}`;
}
export function enquiryLink(locale: Locale): string {
  const copy = getCompanyCopy(locale);
  return `mailto:info@airdb.com?subject=${encodeURIComponent(copy.emailSubject)}&body=${encodeURIComponent(copy.emailBody)}`;
}
