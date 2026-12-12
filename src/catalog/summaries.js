export const summaries = {
  'docker-sandboxes': {
    zh: '用本地微虚拟机运行编程智能体，默认挂载会写入真实工作区。',
    en: 'Local microVMs let coding agents edit your workspace by default.',
  },
  'boxlite': {
    zh: '把微虚拟机嵌入应用，支持保存快照和克隆运行环境。',
    en: 'Embed microVMs in apps and take snapshots or fork them.',
  },
  'microsandbox': {
    zh: '通过命令行或 SDK 启动本地微虚拟机，适合桌面智能体。',
    en: 'Launch local microVMs for desktop agents via a CLI or SDK.',
  },
  'quicksand': {
    zh: '用 Python 管理 QEMU 虚拟机和快照，无需常驻后台服务。',
    en: 'Control QEMU VMs and snapshots in Python without a daemon.',
  },
  'anthropic-srt': {
    zh: '限制本地编程智能体和 MCP 服务对文件与网络的访问。',
    en: 'Restrict file and network access for local agents and MCP.',
  },
  'opensandbox': {
    zh: '在 Docker 或 Kubernetes 上自建沙箱，通过 API 执行命令。',
    en: 'Manage self-hosted sandboxes on Docker or Kubernetes.',
  },
  'cube-sandbox': {
    zh: '通过兼容 E2B 的接口，在多个计算节点上调度微虚拟机。',
    en: 'Schedule microVMs across nodes with an E2B-compatible API.',
  },
  'k8s-agent-sandbox': {
    zh: '用 Kubernetes 自定义资源管理沙箱模板和预热池。',
    en: 'Manage sandbox templates and warm pools with Kubernetes CRDs.',
  },
  'agent-substrate': {
    zh: '调度大量长期运行的智能体，支持挂起、恢复和状态迁移。',
    en: 'Schedule, suspend and migrate long-running agent workloads.',
  },
  'e2b-infra': {
    zh: '自建沙箱后端，用模板编排和运行 Firecracker 微虚拟机。',
    en: 'Host your own sandbox backend with Firecracker microVMs.',
  },
  'sandbox0': {
    zh: '在 Kubernetes 上管理沙箱的持久卷、检查点和出站访问。',
    en: 'Manage persistent volumes, checkpoints and egress on Kubernetes.',
  },
  'agent-sandbox-org': {
    zh: '自托管代码、浏览器和桌面沙箱，兼容 E2B 接口。',
    en: 'Self-host code, browser and desktop sandboxes with E2B support.',
  },
  'scitix': {
    zh: '用 Kubernetes 在多个云上管理容器沙箱和预热池。',
    en: 'Manage warm pools of container sandboxes across clouds.',
  },
  'aio-sandbox': {
    zh: '一个 Docker 镜像集成浏览器、终端、文件工具和 VS Code。',
    en: 'Run a browser, shell and VS Code in one Docker image.',
  },
  'runtm': {
    zh: '为编程智能体管理执行节点，支持应用预览和部署。',
    en: 'Manage workers, previews and deployments for coding agents.',
  },
  'openshell': {
    zh: '用统一策略控制智能体的网络、文件访问和模型推理。',
    en: 'Set policies for file access, networking and model inference.',
  },
  'e2b': {
    zh: '从模板启动代码或桌面沙箱，可按需暂停和恢复运行。',
    en: 'Start sandboxes from templates, then pause and resume them.',
  },
  'daytona': {
    zh: '长期保留开发工作区，支持快照、存储卷和远程桌面。',
    en: 'Keep workspaces with snapshots, volumes and remote desktops.',
  },
  'runloop': {
    zh: '从蓝图创建开发环境，用快照保存状态并按需暂停或恢复。',
    en: 'Create devboxes from blueprints and save state in snapshots.',
  },
  'modal': {
    zh: '支持文件系统快照，可断网或按域名限制出站访问。',
    en: 'Snapshot filesystems and restrict outbound access by domain.',
  },
  'blaxel': {
    zh: '支持沙箱待机，可为出站流量配置固定 IP 和防火墙规则。',
    en: 'Keep sandboxes on standby and assign fixed outbound IPs.',
  },
  'codesandbox': {
    zh: '克隆开发环境、保存内存快照，并通过链接预览应用。',
    en: 'Fork workspaces, snapshot memory and preview apps via URL.',
  },
  'sprites': {
    zh: '持久保存 Linux 文件系统，可从检查点恢复并克隆磁盘。',
    en: 'Restore persistent Linux VMs from checkpoints or fork drives.',
  },
  'vercel': {
    zh: '在微虚拟机中运行生成的代码，预览 Next.js 应用。',
    en: 'Run generated code and preview Next.js apps in microVMs.',
  },
  'cloudflare': {
    zh: '从 Workers 运行沙箱，支持对象存储和出站请求拦截。',
    en: 'Run sandboxes from Workers and persist data in object storage.',
  },
  'cloud-run': {
    zh: '在服务或作业中运行不可信子任务，默认禁止出站访问。',
    en: 'Run untrusted subtasks with outbound access off by default.',
  },
  'gke': {
    zh: '在托管集群中管理沙箱预热池，支持保存 Pod 快照。',
    en: 'Manage warm pools and Pod snapshots on hosted clusters.',
  },
  'aws-agentcore': {
    zh: '让智能体运行 Python 代码，可接入 S3 和 EFS 存储。',
    en: 'Run Python for agents with access to S3 Files and EFS.',
  },
  'azure-sessions': {
    zh: '提供基于 Hyper-V 隔离的代码解释器会话池，可接入 Foundry。',
    en: 'Run code in pooled sessions with per-session Hyper-V isolation.',
  },
  'agentbay': {
    zh: '统一管理浏览器、桌面、移动和代码环境，跨会话保留数据。',
    en: 'Persist browser, desktop, mobile and code data across sessions.',
  },
  'baidu-ax': {
    zh: '在沙箱中接入模型代理和 MCP 工具，并观察运行情况。',
    en: 'Connect a model proxy and MCP tools to monitored sandboxes.',
  },
  'openai-containers': {
    zh: '在 Responses API 中执行命令、读写文件和操作 SQLite。',
    en: 'Use shell commands, files and SQLite in the Responses API.',
  },
  'azure-sandboxes': {
    zh: '用 OCI 镜像创建托管沙箱组，独立管理其生命周期。',
    en: 'Create managed sandbox groups from OCI images via API.',
  },
  'langsmith-sandboxes': {
    zh: '运行和评测智能体，可选厂商托管、自有云或自托管。',
    en: 'Run and evaluate agents in managed or self-hosted sandboxes.',
  },
  'deno-sandbox': {
    zh: '通过 API 管理 Linux 微虚拟机，执行命令并读写文件。',
    en: 'Manage Linux microVMs, commands and files through one API.',
  },
  'northflank': {
    zh: '用 SDK 管理沙箱的生命周期，在隔离环境中运行智能体代码。',
    en: 'Manage sandbox lifecycles and run agent code with an SDK.',
  },
  'beam': {
    zh: '通过 API 管理托管沙箱的文件系统、网络和生命周期。',
    en: 'Control files and networking in managed sandboxes via API.',
  },
  'beta9': {
    zh: '可独立部署的 Beam 开源后端，提供沙箱文件和网络接口。',
    en: 'Self-host the open-source execution engine behind Beam.',
  },
  'aws-lambda-microvms': {
    zh: '通过 API 管理云端微虚拟机的生命周期、镜像和快照。',
    en: 'Manage hosted microVMs with images and snapshots via API.',
  },
  'gemini-enterprise-sandbox': {
    zh: '支持执行代码、操作桌面和使用自定义容器，可保存快照。',
    en: 'Run code, control desktops and use custom containers.',
  },
  'koyeb': {
    zh: '用 SDK 管理文件和执行命令，通过开放端口预览应用。',
    en: 'Run commands, manage files and expose ports for app previews.',
  },
  'namespace-devboxes': {
    zh: '按租约管理持久化开发工作站，可控制出站网络访问。',
    en: 'Lease persistent workstations and control outbound traffic.',
  },
  'superserve': {
    zh: '按需暂停和恢复托管沙箱，管理命令、文件和端口。',
    en: 'Pause and resume managed sandboxes with file and port access.',
  },
  'tencent-ags': {
    zh: '提供代码、浏览器和桌面沙箱，可选 Windows 桌面或 GPU 环境。',
    en: 'Choose code, browser, Windows desktop or GPU sandboxes.',
  },
  'volcengine-vefaas': {
    zh: '按需创建、暂停和恢复代码、浏览器或自定义镜像沙箱。',
    en: 'Start, pause and resume code or browser sandboxes on demand.',
  },
  'volcengine-vci': {
    zh: '用 Kubernetes 或兼容 E2B 的接口管理沙箱预热池和快照。',
    en: 'Manage warm pools and snapshots with E2B-compatible APIs.',
  },
  'openkruise-agents': {
    zh: '在 Kubernetes 中统一管理沙箱预热池、快照和网络策略。',
    en: 'Manage warm pools, snapshots and network policy on Kubernetes.',
  },
  'nono': {
    zh: '由操作系统内核限制本地进程的文件访问和出站网络连接。',
    en: 'Use kernel rules to limit local file access and outbound traffic.',
  },
}
