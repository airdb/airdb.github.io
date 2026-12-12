import type { Locale } from "@/lib/localization";

export const rustbox = {
  name: "RustBox Linux",
  path: "/products/rustbox/",
  repository: "https://github.com/airdb/rustbox",
  command: "docker run --rm -it airdb/rustbox",
};

interface RustBoxCopy {
  label: string;
  tagline: string;
  description: string;
  summary: string;
  highlights: string[];
  details: string;
  source: string;
  capabilitiesTitle: string;
  capabilities: { title: string; description: string }[];
  isolationTitle: string;
  isolationDescription: string;
  quickStartTitle: string;
  quickStartDescription: string;
  quickStart: string;
  consultation: string;
}

export const rustboxCopy: Record<Locale, RustBoxCopy> = {
  en: {
    label: "Built by Airdb",
    tagline: "A customizable Linux foundation for AI agent sandboxes",
    description:
      "RustBox Linux is Airdb’s lightweight Rust userspace for AI agents and cloud code execution. Start with a static binary and add tools as needed.",
    summary:
      "Build lean execution environments for AI agents and cloud code. Start with a single static Rust binary and add only the tools your workloads need.",
    highlights: [
      "Single static binary",
      "Debian packages on demand",
      "Custom builds with Cargo features",
    ],
    details: "Explore RustBox",
    source: "View source on GitHub",
    capabilitiesTitle: "What goes into the runtime",
    capabilities: [
      {
        title: "Small by design",
        description:
          "Package the runtime in a scratch-based image and use Cargo features to include only the components a workload needs.",
      },
      {
        title: "Familiar Linux tools",
        description:
          "Run scripts with a Bash-compatible shell and use built-in core utilities. Add compatible Debian packages through APT when your workload needs more tools.",
      },
      {
        title: "Service management inside containers",
        description:
          "Use the built-in PID 1 init and systemctl to manage supported services in unprivileged containers without a systemd daemon.",
      },
    ],
    isolationTitle: "Where sandbox isolation lives",
    isolationDescription:
      "RustBox supplies the Linux userspace inside the sandbox. The container runtime or microVM provides workload isolation and enforces access to the filesystem, network, and compute resources.",
    quickStartTitle: "Try the Docker image",
    quickStartDescription:
      "Start an interactive shell with the prebuilt image for Linux amd64 or arm64. See the project README for custom build options.",
    quickStart: "Try RustBox",
    consultation: "Discuss your sandbox setup",
  },
  "zh-CN": {
    label: "Airdb 自研产品",
    tagline: "AI Agent 沙箱的可定制 Linux 底座",
    description:
      "RustBox Linux 是 Airdb 自研的轻量 Rust 用户态，面向 AI Agent 与云端代码执行，支持静态单二进制、按需安装 Debian 软件包和按功能裁剪。",
    summary:
      "为 AI Agent 和云端代码执行构建轻量运行环境。从单个静态 Rust 二进制起步，按任务裁剪组件、扩展工具。",
    highlights: [
      "静态单二进制",
      "按需安装 Debian 软件包",
      "通过 Cargo features 裁剪",
    ],
    details: "了解 RustBox",
    source: "在 GitHub 查看源码",
    capabilitiesTitle: "运行环境包含什么",
    capabilities: [
      {
        title: "从精简镜像起步",
        description:
          "以 FROM scratch 作为最终镜像底座，通过 Cargo features 选择所需组件，为不同任务定制镜像。",
      },
      {
        title: "熟悉的 Linux 工具，按需扩展",
        description:
          "内置兼容 Bash 的 Shell 和常用命令行工具。任务需要额外工具时，可通过 APT 安装兼容的 Debian 软件包。",
      },
      {
        title: "在容器内管理服务",
        description:
          "内置 PID 1 init 与 systemctl，可在非特权容器中管理支持的服务，无需运行 systemd 守护进程。",
      },
    ],
    isolationTitle: "沙箱的隔离由哪一层负责",
    isolationDescription:
      "RustBox 提供沙箱内的 Linux 用户态。容器运行时或 MicroVM 负责隔离工作负载，并限制其文件系统、网络和计算资源访问。",
    quickStartTitle: "体验 Docker 镜像",
    quickStartDescription:
      "使用预构建的 Linux amd64 或 arm64 镜像启动交互式 Shell。自定义构建方式见项目 README。",
    quickStart: "体验 RustBox",
    consultation: "讨论您的沙箱部署需求",
  },
};
