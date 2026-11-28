export const governanceModels = [
  { id: 'vendor-controlled', label: '厂商控制', short: '厂商', description: '由厂商控制产品或项目路线；SDK 开源不代表整个平台开源。' },
  { id: 'commercial-team', label: '商业团队治理', short: '团队', description: '商业团队维护项目，并可能提供托管、企业版或支持。' },
  { id: 'project-maintainer', label: '项目维护者治理', short: '维护者', description: '公开维护者机制负责技术决策，但不自动代表基金会或中立法律主体。' },
  { id: 'foundation-sig', label: '基金会 / SIG', short: '基金会', description: '由公开基金会、SIG 或正式社区治理机构管理。' },
  { id: 'unknown', label: '未确认', short: '未确认', description: '仓库或品牌可识别，但正式治理、法律主体或控制关系缺少一手证据。' },
]

export const roles = [
  { id: 'platform', label: 'Agent-facing 平台', filterLabel: '平台', note: '面向用户提供生命周期与可编程执行环境' },
  { id: 'orchestrator', label: '生命周期编排 / 控制面', filterLabel: '编排', note: '调度、池化、路由、策略与生命周期控制' },
  { id: 'runtime', label: '执行 Runtime', filterLabel: 'Runtime', note: '在单个环境内负责进程、命令、文件与网络执行' },
  { id: 'appliance', label: 'Data-plane image', filterLabel: '镜像', note: '预组装工作区镜像或 sidecar 集合，不自动构成安全边界' },
  { id: 'integrated', label: '平台内建执行环境', filterLabel: '内建环境', note: '嵌入模型、Agent 或云平台的托管执行工具' },
]

export const deliveries = [
  { id: 'local', label: '本地 / 嵌入式' },
  { id: 'self-hosted', label: '自托管' },
  { id: 'byoc', label: 'BYOC' },
  { id: 'hosted', label: '厂商托管' },
]

export const capabilities = [
  { id: 'api', label: 'API' }, { id: 'sdk', label: 'SDK' }, { id: 'lifecycle', label: '生命周期' },
  { id: 'scheduler', label: '调度 / 池化' }, { id: 'runtime-agent', label: 'Runtime agent' },
  { id: 'commands', label: '命令执行' }, { id: 'files', label: '文件' }, { id: 'ports', label: '端口 / 预览' },
  { id: 'network-policy', label: '网络策略' }, { id: 'snapshots', label: '快照' },
  { id: 'workspace-image', label: '工作区镜像' }, { id: 'observability', label: '可观测性' },
]

export const ossSurfaces = [
  { id: 'sdk', label: 'SDK' }, { id: 'protocol', label: '协议 / Spec' },
  { id: 'control-plane', label: '控制面' }, { id: 'runtime', label: 'Runtime' },
  { id: 'data-plane-image', label: 'Data plane image' }, { id: 'deployment-stack', label: '部署栈' },
  { id: 'full-platform', label: '完整平台' },
]

const legacyItems = [
  { id: 'docker-sandboxes', name: 'Docker Sandboxes', initials: 'DS', ownership: 'vendor', owner: 'Docker', relation: 'Docker 商业产品；不能因 Docker Engine 开源而判定该产品开源。', license: '产品条款', layer: 'platform', delivery: 'local', isolation: '独立 microVM', selfHosted: '本地产品', status: 'Active', summary: '面向 coding agent 的本机 microVM、网络与凭证代理。默认 direct mount 会写真实工作区。', source: 'https://docs.docker.com/ai/sandboxes/', repo: null },
  { id: 'boxlite', name: 'BoxLite', initials: 'BL', ownership: 'commercial-oss', owner: 'BoxLite 团队', relation: '商业团队支持的 Apache-2.0 开源 runtime。', license: 'Apache-2.0', layer: 'runtime', delivery: 'local', isolation: 'KVM / Hypervisor.framework / WSL2', selfHosted: '是', status: 'Active', summary: '可嵌入应用的跨平台 microVM library，支持 OCI image、snapshot 与 fork。', source: 'https://docs.boxlite.ai/', repo: 'https://github.com/boxlite-ai/boxlite' },
  { id: 'microsandbox', name: 'microsandbox', initials: 'µS', ownership: 'commercial-oss', owner: 'SuperRad GitHub 组织', relation: '组织维护明确；独立法律实体未从治理文件确认。', license: 'Apache-2.0', layer: 'runtime', delivery: 'local', isolation: 'libkrun microVM', selfHosted: '是', status: 'Active', summary: 'local-first 的 SDK/CLI microVM runtime，适合桌面 Agent、CI 与嵌入式场景。', source: 'https://docs.microsandbox.dev/', repo: 'https://github.com/superradcompany/microsandbox' },
  { id: 'quicksand', name: 'Microsoft Quicksand', initials: 'QS', ownership: 'vendor-oss', owner: 'Microsoft', relation: 'Microsoft 维护的开源项目；不是 Azure Dynamic Sessions 的开源实现。', license: 'MIT', layer: 'runtime', delivery: 'local', isolation: 'QEMU VM', selfHosted: '是', status: 'Active', summary: '无 daemon 的跨平台 QEMU VM Python API，支持 snapshot、revert 与 desktop。', source: 'https://github.com/microsoft/quicksand', repo: 'https://github.com/microsoft/quicksand' },
  { id: 'anthropic-srt', name: 'Anthropic SRT', initials: 'SRT', ownership: 'vendor-oss', owner: 'Anthropic experimental', relation: 'Anthropic 实验组织维护的 Beta Research Preview。', license: 'Apache-2.0', layer: 'runtime', delivery: 'local', isolation: 'Seatbelt / bubblewrap / Windows user', selfHosted: '是', status: 'Beta', summary: '约束本地 coding agent 与 MCP 的文件、进程和网络；不是独立 kernel 边界。', source: 'https://docs.claude.com/en/docs/claude-code/sandboxing', repo: 'https://github.com/anthropic-experimental/sandbox-runtime' },
  { id: 'opensandbox', name: 'OpenSandbox', initials: 'OS', ownership: 'community', owner: 'opensandbox-group', origin: 'Alibaba', relation: 'Alibaba 起源；仓库已迁至独立组织并采用公开 maintainer governance，不能简单写成“阿里拥有”。', license: 'Apache-2.0', layer: 'platform', delivery: 'self-hosted', isolation: 'Docker / K8s，可接安全 RuntimeClass', selfHosted: '是', status: 'Active', summary: '完整 API、SDK、生命周期、exec 与 Docker/Kubernetes runtime，是通用自托管 shortlist。', source: 'https://github.com/opensandbox-group/OpenSandbox/blob/main/GOVERNANCE.md', repo: 'https://github.com/opensandbox-group/OpenSandbox' },
  { id: 'cube-sandbox', name: 'CubeSandbox', initials: 'CS', ownership: 'vendor-oss', owner: 'TencentCloud', relation: '腾讯云工程组织直接维护的开源项目。', license: 'Apache-2.0', layer: 'platform', delivery: 'self-hosted', isolation: 'KVM / RustVMM microVM', selfHosted: '是', status: 'Early', summary: 'E2B-compatible 的 microVM 平台，包含 gateway、scheduler 与 compute node。', source: 'https://github.com/TencentCloud/CubeSandbox', repo: 'https://github.com/TencentCloud/CubeSandbox' },
  { id: 'k8s-agent-sandbox', name: 'Kubernetes Agent Sandbox', initials: 'KAS', ownership: 'community', owner: 'Kubernetes SIG Apps', relation: 'Kubernetes 社区 SIG 项目；Google 是重要贡献与产品化方，但不独占上游。', license: 'Apache-2.0', layer: 'control', delivery: 'self-hosted', isolation: '由 RuntimeClass 决定', selfHosted: '是', status: 'Active', summary: '提供 Sandbox CRD、Claim、Template 与 WarmPool；不等于完整命令/文件平台。', source: 'https://agent-sandbox.sigs.k8s.io/', repo: 'https://github.com/kubernetes-sigs/agent-sandbox' },
  { id: 'agent-substrate', name: 'Agent Substrate', initials: 'AS', ownership: 'community', owner: 'agent-substrate org', origin: 'Google 团队发起', relation: 'Google 团队公开发起；README 明确不是官方支持的 Google 产品。', license: 'Apache-2.0', layer: 'control', delivery: 'self-hosted', isolation: 'gVisor / microVM', selfHosted: '是', status: 'Early development', summary: '面向高密度长驻 Agent/RL 的 actor 与 sandbox 调度、挂起恢复和状态迁移。', source: 'https://github.com/agent-substrate/substrate', repo: 'https://github.com/agent-substrate/substrate' },
  { id: 'e2b-infra', name: 'E2B infra', initials: 'E2Bi', ownership: 'vendor-oss', owner: 'E2B', relation: 'E2B Cloud 的厂商维护开源基础设施；自建运维面较重。', license: 'Apache-2.0', layer: 'control', delivery: 'self-hosted', isolation: 'Firecracker microVM', selfHosted: '是', status: 'Active', summary: '可部署 E2B 风格的模板、编排与 Firecracker 执行基础设施。', source: 'https://github.com/e2b-dev/infra/blob/main/self-host.md', repo: 'https://github.com/e2b-dev/infra' },
  { id: 'sandbox0', name: 'Sandbox0', initials: 'S0', ownership: 'commercial-oss', owner: 'Sandbox0', relation: '商业团队维护开源控制面，并提供 Sandbox0 Cloud。', license: 'Apache-2.0', layer: 'control', delivery: 'self-hosted', isolation: 'runc / gVisor，取决于配置', selfHosted: '是', status: 'Early', summary: 'Kubernetes-native control/data plane，强调持久 volume、checkpoint、egress 与 credential 边界。', source: 'https://sandbox0.ai/docs/get-started', repo: 'https://github.com/sandbox0-ai/sandbox0' },
  { id: 'agent-sandbox-org', name: 'Agent-Sandbox', initials: 'AG', ownership: 'community', owner: 'agent-sandbox GitHub org', relation: '仓库组织可确认；背后法律实体未获得一手资料证实。', license: 'Apache-2.0', layer: 'control', delivery: 'self-hosted', isolation: 'Kubernetes workload', selfHosted: '是', status: 'Early', summary: 'E2B-compatible REST/MCP 与 Kubernetes lifecycle，隔离强度取决于 RuntimeClass。', source: 'https://github.com/agent-sandbox/agent-sandbox', repo: 'https://github.com/agent-sandbox/agent-sandbox' },
  { id: 'scitix', name: 'Scitix Agent-Sandbox', initials: 'SX', ownership: 'community', owner: 'Scitix org', relation: '组织维护明确；商业与治理信息有限。', license: 'Apache-2.0', layer: 'control', delivery: 'self-hosted', isolation: 'Container；microVM 尚未落地', selfHosted: '是', status: 'Very early', summary: '多云 K8s CRD、warm pool 与 E2B-compatible API，仍应放在观察轨道。', source: 'https://scitix.github.io/Agent-Sandbox/', repo: 'https://github.com/scitix/Agent-Sandbox' },
  { id: 'aio-sandbox', name: 'AIO Sandbox', initials: 'AIO', ownership: 'community', owner: 'agent-infra org', relation: '仓库组织可确认；企业所有权未被一手资料证实。', license: 'Apache-2.0', layer: 'runtime', delivery: 'self-hosted', isolation: '单 Docker image', selfHosted: '是', status: 'Active', summary: '将 Browser、Shell、File、MCP 与 VS Code 合进 data-plane image；镜像本身不代表强隔离。', source: 'https://github.com/agent-infra/sandbox', repo: 'https://github.com/agent-infra/sandbox' },
  { id: 'runtm', name: 'Runtm', initials: 'RT', ownership: 'commercial-oss', owner: 'Runtm', relation: '商业团队维护的 open-core / split-license 项目。', license: 'Server AGPL-3.0；CLI Apache-2.0', layer: 'control', delivery: 'self-hosted', isolation: '取决于 worker/runtime', selfHosted: '是', status: 'Early', summary: 'coding-agent control plane、worker、预览与部署；需按实际 worker 验证安全边界。', source: 'https://github.com/runtm-ai/runtm/blob/main/LICENSE', repo: 'https://github.com/runtm-ai/runtm' },
  { id: 'openshell', name: 'NVIDIA OpenShell', initials: 'NS', ownership: 'vendor-oss', owner: 'NVIDIA', relation: 'NVIDIA 直接维护的开源 Agent runtime 与 policy engine。', license: 'Apache-2.0', layer: 'runtime', delivery: 'self-hosted', isolation: '多 driver：容器 / microVM / K8s', selfHosted: '是', status: 'Active', summary: 'Gateway + policy engine，覆盖网络、文件、进程与推理策略；driver 隔离强度不相同。', source: 'https://docs.nvidia.com/openshell/latest/', repo: 'https://github.com/NVIDIA/OpenShell' },
  { id: 'e2b', name: 'E2B', initials: 'E2B', ownership: 'vendor', owner: 'E2B', relation: '商业托管平台；底层 infra 另有 Apache-2.0 开源仓库。', license: '平台闭源；infra Apache-2.0', layer: 'platform', delivery: 'saas', isolation: 'Linux VM / Firecracker infra', selfHosted: '可用开源 infra 自建', status: 'GA', summary: '通用 Agent compute，提供模板、命令/文件、Desktop、暂停恢复与网络策略。', source: 'https://docs.e2b.dev/', repo: 'https://github.com/e2b-dev/infra' },
  { id: 'daytona', name: 'Daytona', initials: 'DT', ownership: 'vendor', owner: 'Daytona', relation: '自 2026-06 起核心转入私有仓库；v0.190.0 只是历史 AGPL 版本。', license: '当前核心私有；历史 AGPL-3.0', layer: 'platform', delivery: 'saas', isolation: 'Container / Linux & Windows VM', selfHosted: '历史版本可 fork', status: 'Active / OSS discontinued', summary: '长期工作区、快照、卷、PTY/VNC 与网络限制；当前产品不能继续标作完整开源平台。', source: 'https://github.com/daytonaio/daytona', repo: 'https://github.com/daytonaio/daytona' },
  { id: 'runloop', name: 'Runloop Devboxes', initials: 'RL', ownership: 'vendor', owner: 'Runloop', relation: '商业托管 VM 工作站；未发现完整自建控制面。', license: '托管产品', layer: 'platform', delivery: 'saas', isolation: '隔离 VM', selfHosted: '企业能力需确认', status: 'GA', summary: 'Blueprint、Snapshot、suspend/resume、Network Policy 与 Agent Gateway。', source: 'https://docs.runloop.ai/docs/devboxes/overview', repo: null },
  { id: 'modal', name: 'Modal Sandboxes', initials: 'MD', ownership: 'vendor', owner: 'Modal Labs', relation: 'SDK/client 开源不等于 Modal 执行平台开源。', license: '托管产品', layer: 'platform', delivery: 'saas', isolation: 'gVisor；完整 VM Beta', selfHosted: '否', status: 'GA / VM Beta', summary: 'serverless sandbox，支持文件系统快照、断网或按 CIDR/域名限制。', source: 'https://modal.com/docs/guide/sandboxes', repo: null },
  { id: 'blaxel', name: 'Blaxel Sandboxes', initials: 'BX', ownership: 'vendor', owner: 'Blaxel', relation: 'SDK/示例开源；托管控制面与执行平台未开源。', license: '托管产品', layer: 'platform', delivery: 'saas', isolation: '厂商称轻量 VM', selfHosted: 'BYOC/企业需确认', status: 'GA', summary: 'standby、进程/文件 API、MCP、卷、Firewall 与固定 egress IP。', source: 'https://docs.blaxel.ai/Sandboxes/Overview', repo: 'https://github.com/blaxel-ai/sandbox' },
  { id: 'codesandbox', name: 'CodeSandbox SDK', initials: 'CB', ownership: 'vendor', owner: 'CodeSandbox / Together AI', relation: 'TypeScript SDK 为 MIT；托管 microVM 平台不是因此开源。', license: 'SDK MIT；平台闭源', layer: 'platform', delivery: 'saas', isolation: 'microVM', selfHosted: '否', status: 'Active', summary: '支持 hibernate、fork、memory snapshot、Git 持久化与预览 URL。', source: 'https://codesandbox.io/sdk', repo: 'https://github.com/codesandbox/codesandbox-sdk' },
  { id: 'sprites', name: 'Sprites', initials: 'SP', ownership: 'vendor', owner: 'Fly.io', relation: '托管平台闭源；官方提到未来本地开源 runtime，不等于当前已可自建。', license: '托管产品', layer: 'platform', delivery: 'saas', isolation: '持久 Linux VM', selfHosted: '否', status: 'Active', summary: 'durable rootfs、sleep/wake、checkpoint/restore、drive fork 与 Connectors。', source: 'https://fly.io/sprites/', repo: null },
  { id: 'vercel', name: 'Vercel Sandbox', initials: 'VS', ownership: 'vendor', owner: 'Vercel', relation: 'SDK/CLI Apache-2.0；Vercel fleet 与 control plane 非开源。', license: 'SDK Apache-2.0；平台闭源', layer: 'platform', delivery: 'cloud-native', isolation: 'Firecracker microVM', selfHosted: '否', status: 'GA', summary: '面向 Vercel/Next.js、代码生成与预览，支持快照、egress policy 和凭证注入。', source: 'https://vercel.com/docs/sandbox', repo: 'https://github.com/vercel/sandbox' },
  { id: 'cloudflare', name: 'Cloudflare Sandbox', initials: 'CF', ownership: 'vendor', owner: 'Cloudflare', relation: 'Sandbox SDK Apache-2.0；Cloudflare Containers 平台不可据此自建。', license: 'SDK Apache-2.0；平台闭源', layer: 'platform', delivery: 'cloud-native', isolation: 'Cloudflare Containers', selfHosted: '否', status: 'Preview / stable SDK', summary: 'Workers/Durable Objects 内的 Agent 执行环境，支持对象存储持久化与 egress 拦截。', source: 'https://developers.cloudflare.com/sandbox/', repo: 'https://github.com/cloudflare/sandbox-sdk' },
  { id: 'cloud-run', name: 'Cloud Run Sandboxes', initials: 'CR', ownership: 'vendor', owner: 'Google Cloud', relation: 'Google Cloud 托管能力，非开源产品。', license: '托管产品', layer: 'platform', delivery: 'cloud-native', isolation: '父 workload 内隔离 sandbox', selfHosted: '否', status: 'Preview', summary: 'Cloud Run 服务/Job 内快速执行不可信子任务；默认隔离父 secrets/metadata 并拒绝 egress。', source: 'https://docs.cloud.google.com/run/docs/code-execution', repo: null },
  { id: 'gke', name: 'GKE Agent Sandbox', initials: 'GKE', ownership: 'vendor', owner: 'Google Cloud', relation: 'GKE 托管集成是 Google 产品；上游 Kubernetes Agent Sandbox 属于 SIG 社区。', license: '托管产品 + 社区上游', layer: 'control', delivery: 'cloud-native', isolation: 'gVisor，可接 Kata', selfHosted: '上游可自建', status: 'GA', summary: '面向 GKE 平台团队的 Warm Pool、Pod Snapshot 与 Agent 沙箱生命周期集成。', source: 'https://docs.cloud.google.com/kubernetes-engine/docs/how-to/agent-sandbox', repo: 'https://github.com/kubernetes-sigs/agent-sandbox' },
  { id: 'aws-agentcore', name: 'AgentCore Code Interpreter', initials: 'AWS', ownership: 'vendor', owner: 'AWS', relation: 'Bedrock AgentCore 托管服务；SDK 不代表执行平台开源。', license: '托管产品', layer: 'platform', delivery: 'cloud-native', isolation: '托管 containerized session', selfHosted: '否', status: 'GA', summary: 'Bedrock/Strands 或自定义 Agent 的 Python/code tool，支持网络模式、S3 Files/EFS 与 IAM。', source: 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-create.html', repo: null },
  { id: 'azure-sessions', name: 'Azure Dynamic Sessions', initials: 'AZ', ownership: 'vendor', owner: 'Microsoft Azure', relation: 'Azure 托管服务；不是 Microsoft Quicksand 的托管版本。', license: '托管产品', layer: 'platform', delivery: 'cloud-native', isolation: '每 session Hyper-V 边界', selfHosted: '否', status: 'Active', summary: '通用 code interpreter pool，也可作为 Foundry Agent 内建工具使用。', source: 'https://learn.microsoft.com/azure/container-apps/sessions', repo: null },
  { id: 'agentbay', name: 'AgentBay', initials: 'AB', ownership: 'vendor', owner: 'Alibaba Cloud', relation: 'SDK Apache-2.0；托管执行平台与调度控制面非开源。', license: 'SDK Apache-2.0；平台闭源', layer: 'platform', delivery: 'cloud-native', isolation: '安全容器 / VPC（官方描述）', selfHosted: '否', status: 'Active', summary: '统一 Browser、Computer、Mobile 与 Code Space，支持网络 allowlist 与跨会话持久化。', source: 'https://www.alibabacloud.com/help/en/agentbay/product-overview/what-is-eds-agentbay', repo: 'https://github.com/agentbay-ai/wuying-agentbay-sdk' },
  { id: 'baidu-ax', name: '智能体沙箱 AX', initials: 'AX', ownership: 'vendor', owner: '百度智能云', relation: '百度云商业产品；公开概览尚缺足够底层隔离细节。', license: '托管产品', layer: 'platform', delivery: 'cloud-native', isolation: '公开资料未充分披露', selfHosted: '否', status: 'Active', summary: '提供 Sandbox 资源、模型代理、MCP/Skill 与观测，需在 PoC 补验证隔离和网络。', source: 'https://cloud.baidu.com/doc/AX/index.html', repo: null },
  { id: 'openai-containers', name: 'OpenAI hosted containers', initials: 'OA', ownership: 'vendor', owner: 'OpenAI', relation: '模型、编排、tool 与 runtime 耦合的托管能力，不是中立自建 API。', license: '托管产品', layer: 'platform', delivery: 'cloud-native', isolation: '隔离容器 + sidecar egress proxy', selfHosted: '否', status: 'Active', summary: 'Responses API 内的 shell/filesystem/SQLite 执行环境，支持域名 allowlist 与出站凭证注入。', source: 'https://openai.com/index/equip-responses-api-computer-environment/', repo: null },
  { id: 'firecracker', name: 'Firecracker', initials: 'FC', ownership: 'vendor-oss', owner: 'AWS', relation: 'AWS 维护的开源 microVM VMM；它是底座，不是 Agent Sandbox 平台。', license: 'Apache-2.0', layer: 'substrate', delivery: 'self-hosted', isolation: 'KVM microVM', selfHosted: '是', status: 'Active', summary: '提供 VMM、精简设备模型和 jailer；仍缺 Agent API、镜像服务、调度、策略与回收控制面。', source: 'https://github.com/firecracker-microvm/firecracker', repo: 'https://github.com/firecracker-microvm/firecracker' },
  { id: 'kata', name: 'Kata Containers', initials: 'KC', ownership: 'community', owner: 'OpenInfra / Kata community', relation: '社区开源隔离 runtime；常被上层 Sandbox 通过 Kubernetes RuntimeClass 使用。', license: 'Apache-2.0', layer: 'substrate', delivery: 'self-hosted', isolation: '轻量 VM', selfHosted: '是', status: 'Active', summary: '以轻量 VM 运行 OCI/Kubernetes workload；不含 Agent-facing 命令/文件和 fleet 控制面。', source: 'https://katacontainers.io/', repo: 'https://github.com/kata-containers/kata-containers' },
  { id: 'gvisor', name: 'gVisor', initials: 'gV', ownership: 'vendor-oss', owner: 'Google', relation: 'Google 维护的开源 application kernel；不是完整 VM 或 Agent Sandbox 平台。', license: 'Apache-2.0', layer: 'substrate', delivery: 'self-hosted', isolation: '用户态 application kernel', selfHosted: '是', status: 'Active', summary: '减少 workload 直接接触宿主内核，常用于高密度容器隔离。', source: 'https://gvisor.dev/', repo: 'https://github.com/google/gvisor' },
  { id: 'bubblewrap', name: 'bubblewrap / Seatbelt', initials: 'OS', ownership: 'community', owner: '开源社区 / Apple OS 能力', relation: 'OS 级进程沙箱原语；被 SRT 等上层 runtime 封装。', license: '混合', layer: 'substrate', delivery: 'local', isolation: 'namespace / policy', selfHosted: '本地', status: 'Active', summary: '适合单机进程的文件、syscall 与网络约束；不提供独立 kernel 或多租户 fleet。', source: 'https://github.com/containers/bubblewrap', repo: 'https://github.com/containers/bubblewrap' },
]

const roleDefaults = {
  platform: ['api', 'sdk', 'lifecycle', 'commands', 'files'],
  orchestrator: ['api', 'lifecycle', 'scheduler'],
  runtime: ['runtime-agent', 'commands', 'files'],
  appliance: ['runtime-agent', 'commands', 'files', 'workspace-image'],
  integrated: ['api', 'lifecycle', 'commands', 'files'],
}

const metadata = {
  'docker-sandboxes': { role: 'runtime', governance: 'vendor-controlled', deliveries: ['local'], capabilities: ['lifecycle', 'runtime-agent', 'commands', 'files', 'network-policy'], commercialRelation: 'Docker 本地商业产品', oss: [] },
  boxlite: { role: 'runtime', governance: 'commercial-team', deliveries: ['local', 'self-hosted', 'hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'runtime-agent', 'commands', 'files', 'snapshots'], commercialRelation: '同一团队提供 BoxLite Cloud', oss: ['sdk', 'runtime', 'deployment-stack'] },
  microsandbox: { role: 'runtime', governance: 'commercial-team', deliveries: ['local', 'hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'runtime-agent', 'commands', 'files'], commercialRelation: '同一团队提供 Cloud private beta；BYOC 评估中', oss: ['sdk', 'runtime'] },
  quicksand: { role: 'runtime', governance: 'vendor-controlled', deliveries: ['local'], capabilities: ['sdk', 'lifecycle', 'runtime-agent', 'commands', 'files', 'snapshots'], commercialRelation: 'Microsoft 维护 OSS；不是 Azure Sessions 实现', oss: ['sdk', 'runtime'] },
  'anthropic-srt': { role: 'runtime', governance: 'vendor-controlled', deliveries: ['local'], capabilities: ['runtime-agent', 'commands', 'files', 'network-policy'], commercialRelation: 'Anthropic 实验组织维护', oss: ['runtime'] },
  opensandbox: { role: 'platform', governance: 'project-maintainer', deliveries: ['self-hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'ports', 'network-policy'], commercialRelation: 'Alibaba 起源；当前商业 operator 未确认', oss: ['sdk', 'control-plane', 'runtime', 'deployment-stack', 'full-platform'] },
  'cube-sandbox': { role: 'platform', governance: 'vendor-controlled', deliveries: ['self-hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'network-policy'], commercialRelation: 'TencentCloud 工程组织维护', oss: ['sdk', 'control-plane', 'runtime', 'deployment-stack', 'full-platform'] },
  'k8s-agent-sandbox': { role: 'orchestrator', governance: 'foundation-sig', deliveries: ['self-hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'commands', 'files', 'ports'], commercialRelation: '上游由 Kubernetes SIG Apps 治理；GKE 为独立厂商集成', oss: ['sdk', 'control-plane', 'deployment-stack'] },
  'agent-substrate': { role: 'orchestrator', governance: 'project-maintainer', deliveries: ['self-hosted'], capabilities: ['api', 'lifecycle', 'scheduler', 'snapshots'], commercialRelation: 'Google 团队发起；正式 steward 未确认', oss: ['control-plane', 'deployment-stack'] },
  'e2b-infra': { role: 'orchestrator', governance: 'vendor-controlled', deliveries: ['self-hosted'], capabilities: ['api', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'ports', 'network-policy', 'snapshots'], commercialRelation: 'E2B Cloud 的可部署开源后端栈', oss: ['control-plane', 'runtime', 'deployment-stack'] },
  sandbox0: { role: 'orchestrator', governance: 'commercial-team', deliveries: ['self-hosted', 'hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'network-policy', 'snapshots'], commercialRelation: '同一团队提供 Sandbox0 Cloud', oss: ['sdk', 'control-plane', 'runtime', 'deployment-stack'] },
  'agent-sandbox-org': { role: 'platform', governance: 'unknown', deliveries: ['self-hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'ports'], commercialRelation: '商业运营方与法律主体未确认', oss: ['sdk', 'control-plane', 'runtime', 'deployment-stack', 'full-platform'] },
  scitix: { role: 'platform', governance: 'unknown', deliveries: ['self-hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'commands', 'files'], commercialRelation: 'ScitiX 关联；法律主体与正式治理未确认', oss: ['sdk', 'control-plane', 'deployment-stack'] },
  'aio-sandbox': { role: 'appliance', governance: 'unknown', deliveries: ['self-hosted'], capabilities: ['runtime-agent', 'commands', 'files', 'ports', 'workspace-image'], commercialRelation: '企业或商业关系未确认', oss: ['data-plane-image'] },
  runtm: { role: 'orchestrator', governance: 'commercial-team', deliveries: ['local', 'self-hosted', 'hosted'], capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'ports'], commercialRelation: '同一团队提供 Runtm Cloud', oss: ['sdk', 'control-plane', 'runtime', 'deployment-stack'] },
  openshell: { role: 'runtime', governance: 'vendor-controlled', deliveries: ['local', 'self-hosted'], capabilities: ['sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'network-policy'], commercialRelation: 'NVIDIA 维护 OSS', oss: ['sdk', 'control-plane', 'runtime', 'deployment-stack'] },
  e2b: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted', 'byoc'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'ports', 'network-policy', 'snapshots'], commercialRelation: 'E2B 托管平台；自托管后端另见 E2B infra', oss: ['sdk'] },
  daytona: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted', 'byoc'], commercialRelation: '当前核心闭源；历史 AGPL 版本仍可 fork', oss: ['sdk'] },
  runloop: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted', 'byoc'], commercialRelation: 'Runloop 托管与 BYOC 产品', oss: ['sdk'] },
  modal: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'Modal 托管产品', oss: ['sdk'] },
  blaxel: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'Blaxel 托管产品；BYOC 未确认', oss: ['sdk'] },
  codesandbox: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'CodeSandbox 起源；当前由 Together AI 收购并运营', oss: ['sdk'] },
  sprites: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'Fly.io 托管产品；未来本地开源计划未确认', oss: [] },
  vercel: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Vercel', commercialRelation: 'Vercel 托管产品', oss: ['sdk'] },
  cloudflare: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Cloudflare Workers', commercialRelation: 'Cloudflare 托管产品', oss: ['sdk'] },
  'cloud-run': { role: 'integrated', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Google Cloud', commercialRelation: 'Cloud Run 内嵌执行 runtime', oss: [] },
  gke: { role: 'integrated', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Google Kubernetes Engine', commercialRelation: 'GKE 托管集成；上游 KAS 独立记录', oss: [] },
  'aws-agentcore': { role: 'integrated', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'AWS Bedrock AgentCore', commercialRelation: 'AgentCore 内建 code-interpreter runtime', oss: ['sdk'] },
  'azure-sessions': { role: 'integrated', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Microsoft Azure', commercialRelation: '托管 session pool；与 ACA Sandboxes 分开', oss: ['sdk'] },
  agentbay: { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Alibaba Cloud', commercialRelation: 'Alibaba Cloud 托管产品', oss: ['sdk'] },
  'baidu-ax': { role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Baidu AI Cloud', commercialRelation: '百度智能云托管产品', oss: [] },
  'openai-containers': { role: 'integrated', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'OpenAI Responses API', commercialRelation: 'Responses API 内建 shell/container tool', oss: [] },
}

const addedItems = [
  { id: 'azure-sandboxes', name: 'Azure Container Apps Sandboxes', initials: 'ACA', owner: 'Microsoft Azure', relation: '一等 SandboxGroup 资源；与 Dynamic Sessions 分开记录。', license: '托管产品', status: 'Preview', isolation: '托管隔离环境；精确边界需继续核实', selfHosted: '否', summary: '提供 OCI 镜像、SDK/API 与独立生命周期的 Azure 托管 SandboxGroup。', source: 'https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview', repo: null, role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Microsoft Azure', commercialRelation: 'Azure 托管产品', oss: ['sdk'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'network-policy'] },
  { id: 'langsmith-sandboxes', name: 'LangSmith Sandboxes', initials: 'LS', owner: 'LangChain', relation: '支持托管、BYOC 与 self-hosted offering；自托管不等于完整平台开源。', license: '商业产品；开源表面按组件核验', status: 'Active', isolation: '交付形态相关；需按部署核验', selfHosted: '提供 self-hosted offering', summary: '面向 Agent 评测与执行的 Sandbox 产品族，覆盖托管、客户云与自托管形态。', source: 'https://docs.langchain.com/langsmith/sandboxes', repo: null, role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted', 'byoc', 'self-hosted'], commercialRelation: 'LangChain 商业产品', oss: ['sdk'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'network-policy'] },
  { id: 'deno-sandbox', name: 'Deno Sandbox', initials: 'DN', owner: 'Deno', relation: 'Deno 提供的托管 Linux microVM Sandbox 服务。', license: '托管产品', status: 'Active', isolation: 'Linux microVM', selfHosted: '否', summary: 'API 驱动的 Linux microVM，提供命令执行、文件与生命周期接口。', source: 'https://docs.deno.com/sandbox/', repo: null, role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'Deno 托管产品', oss: ['sdk'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files'] },
  { id: 'northflank', name: 'Northflank Sandboxes', initials: 'NF', owner: 'Northflank', relation: '面向 Agent 与不可信代码的 Northflank Sandbox 产品。', license: '托管产品', status: 'Active', isolation: 'microVM（厂商描述）', selfHosted: 'BYOC/客户云能力按合同核实', summary: '提供面向 Agent 的 Sandbox SDK、生命周期与隔离执行环境。', source: 'https://northflank.com/docs/v1/application/sandboxes/sandboxes-on-northflank', repo: null, role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted', 'byoc'], commercialRelation: 'Northflank 托管 / BYOC 产品', oss: ['sdk'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'ports'] },
  { id: 'beam', name: 'Beam Sandboxes', initials: 'BM', owner: 'Beam', relation: '商业托管 offering；底层开源执行引擎另见 Beta9。', license: '托管产品', status: 'Active', isolation: '托管隔离环境', selfHosted: '使用 Beta9 自托管引擎', summary: '提供文件、网络与生命周期 API 的托管 Sandbox 产品。', source: 'https://docs.beam.cloud/v2/sandbox/filesystem', repo: null, role: 'platform', governance: 'commercial-team', deliveries: ['hosted'], commercialRelation: 'Beam 托管产品', oss: ['sdk'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'network-policy'] },
  { id: 'beta9', name: 'Beta9', initials: 'B9', owner: 'Beam team', relation: '支撑 Beam 的 AGPL 开源后端与执行引擎，可独立自托管。', license: 'AGPL-3.0', status: 'Active', isolation: '取决于自托管 worker 配置', selfHosted: '是', summary: '开源执行引擎与后端，提供 Sandbox 文件、网络和生命周期 API。', source: 'https://github.com/beam-cloud/beta9', repo: 'https://github.com/beam-cloud/beta9', role: 'orchestrator', governance: 'commercial-team', deliveries: ['self-hosted'], commercialRelation: '同一团队运营 Beam Cloud', oss: ['sdk', 'control-plane', 'runtime', 'deployment-stack', 'full-platform'], capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'network-policy'] },
  { id: 'aws-lambda-microvms', name: 'AWS Lambda MicroVMs', initials: 'LVM', owner: 'AWS', relation: '提供镜像、快照与 microVM 生命周期；不是通用 Agent 文件/命令平台。', license: '托管产品', status: 'Preview', isolation: 'microVM', selfHosted: '否', summary: '面向客户 workload 的托管 microVM 生命周期接口，适合作为云厂商内建执行 runtime。', source: 'https://aws.amazon.com/blogs/aws/run-isolated-sandboxes-with-full-lifecycle-control-aws-lambda-introduces-microvms/', repo: null, role: 'integrated', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'AWS Lambda', commercialRelation: 'AWS 托管产品', oss: [], capabilities: ['api', 'lifecycle', 'snapshots', 'workspace-image'] },
  { id: 'gemini-enterprise-sandbox', name: 'Gemini Enterprise Sandbox', initials: 'GE', owner: 'Google Cloud', relation: 'Gemini Enterprise Agent Platform 的内建执行环境。', license: '托管产品', status: 'Active', isolation: '托管隔离环境', selfHosted: '否', summary: '支持代码执行、computer use、自定义容器与快照的平台内建 Sandbox。', source: 'https://docs.cloud.google.com/gemini-enterprise-agent-platform/scale/sandbox', repo: null, role: 'integrated', governance: 'vendor-controlled', deliveries: ['hosted'], ecosystem: 'Gemini Enterprise', commercialRelation: 'Google Cloud 托管产品', oss: [], capabilities: ['api', 'lifecycle', 'commands', 'files', 'snapshots', 'workspace-image'] },
  { id: 'koyeb', name: 'Koyeb Sandboxes', initials: 'KY', owner: 'Koyeb', relation: '具备生命周期、文件、命令与端口接口的托管 Sandbox 产品。', license: '托管产品', status: 'Active', isolation: '托管隔离环境', selfHosted: '否', summary: '通过 SDK/API 管理 Sandbox 生命周期，并提供文件、命令和预览端口。', source: 'https://www.koyeb.com/docs/sandboxes', repo: null, role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'Koyeb 托管产品；公司关系需按正式交割公告复核', oss: ['sdk'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'ports'] },
  { id: 'namespace-devboxes', name: 'Namespace Devboxes', initials: 'NSP', owner: 'Namespace', relation: '面向 Agent 的租约式持久工作站产品。', license: '托管产品', status: 'Active', isolation: '托管 VM / workstation', selfHosted: '否', summary: '提供机器创建、租约、exec、文件、删除与 egress 控制。', source: 'https://namespace.so/docs/devbox/agents', repo: null, role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'Namespace 托管产品', oss: ['sdk'], capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'network-policy'] },
  { id: 'superserve', name: 'Superserve', initials: 'SS', owner: 'Superserve', relation: '托管生命周期与 MCP/API 能力明确；开源和自托管范围未确认。', license: '托管产品；开源表面未确认', status: 'Active', isolation: '未确认', selfHosted: '未确认', summary: '提供创建、命令、文件、暂停恢复、删除和端口等完整生命周期。', source: 'https://docs.superserve.ai/integrations/mcp', repo: null, role: 'platform', governance: 'vendor-controlled', deliveries: ['hosted'], commercialRelation: 'Superserve 托管产品', oss: [], capabilities: ['api', 'lifecycle', 'commands', 'files', 'ports', 'snapshots'] },
]

const backfilledItems = [
  {
    id: 'tencent-ags',
    name: '腾讯云 Agent 沙箱服务（AGS）',
    initials: 'AGS',
    owner: '腾讯云',
    relation: 'AGS 是腾讯云托管服务。腾讯云开源项目 CubeSandbox 单独收录。',
    commercialRelation: '腾讯云自 2026 年 7 月 14 日起对 AGS 商业化计费。',
    license: '托管产品',
    status: 'Active',
    isolation: '厂商托管隔离环境，具体边界随工具类型而异',
    selfHosted: '否',
    summary: '面向 Agent 的代码、浏览器和桌面沙箱。支持自定义镜像、E2B 兼容接口，并提供 Windows 桌面和 GPU 沙箱类型。',
    source: 'https://cloud.tencent.com/document/product/1814/123811',
    repo: null,
    role: 'platform',
    governance: 'vendor-controlled',
    deliveries: ['hosted'],
    ecosystem: 'Tencent Cloud Agent Runtime',
    oss: [],
    capabilities: ['api', 'sdk', 'lifecycle', 'commands', 'files', 'ports', 'network-policy', 'workspace-image'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    id: 'volcengine-vefaas',
    name: '火山引擎 veFaaS 云沙箱',
    initials: 'FaaS',
    owner: '火山引擎',
    relation: 'VCI Agent Sandbox 是火山引擎的 Kubernetes 集成，单独收录。',
    commercialRelation: '由火山引擎函数服务运营的托管产品。',
    license: '托管产品',
    status: 'Active',
    isolation: '厂商托管的隔离容器环境',
    selfHosted: '否',
    summary: '通过 API 按需创建、暂停和恢复沙箱，支持代码、浏览器和自定义镜像。注入 envd 后可通过兼容的 E2B 接口执行命令和读写文件。',
    source: 'https://docs.volcengine.com/docs/vefaas/overview-of-cloud-sandbox?lang=zh',
    repo: null,
    role: 'platform',
    governance: 'vendor-controlled',
    deliveries: ['hosted'],
    ecosystem: 'Volcengine Function as a Service',
    oss: [],
    capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'workspace-image'],
    icon: '/icons/volcengine.png',
    lastVerifiedAt: '2026-11-28',
  },
  {
    id: 'volcengine-vci',
    name: '火山引擎 VCI Agent Sandbox',
    initials: 'VCI',
    owner: '火山引擎',
    relation: '基于 Kubernetes SIG Apps 的 Agent Sandbox 上游项目，加入火山引擎的 VKE 插件和 VCI 执行环境。',
    commercialRelation: '火山引擎 VKE / VCI 托管集成。Kubernetes Agent Sandbox 上游单独收录。',
    license: '云产品条款',
    status: 'Active',
    isolation: 'VCI 使用 Kata Containers 提供虚拟机级隔离',
    selfHosted: '此集成依赖 VKE / VCI',
    summary: '通过 Kubernetes CRD 或兼容的 E2B 接口管理沙箱，支持预热池、快照、暂停与恢复。',
    source: 'https://docs.volcengine.com/docs/vke/vci-agent-sandbox-feature-introduction?lang=zh',
    repo: null,
    role: 'integrated',
    governance: 'vendor-controlled',
    deliveries: ['hosted'],
    ecosystem: 'Volcengine VKE / VCI',
    oss: [],
    capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'ports', 'snapshots', 'workspace-image'],
    icon: '/icons/volcengine.png',
    lastVerifiedAt: '2026-11-28',
  },
  {
    id: 'openkruise-agents',
    name: 'OpenKruise Agents',
    initials: 'OKA',
    owner: 'OpenKruise 维护者',
    relation: '控制面、运行时和 Helm 部署栈可自行部署在 Kubernetes。',
    commercialRelation: 'OpenKruise（CNCF 项目）旗下的开源子项目。',
    license: 'Apache-2.0',
    status: 'Active',
    isolation: '取决于 Kubernetes 集群配置与执行后端',
    selfHosted: '是',
    summary: '在 Kubernetes 上管理沙箱生命周期、预热池、快照和网络策略，提供 CRD 与 E2B 兼容接口。命令和文件操作依赖注入的 agent-runtime。',
    source: 'https://openkruise.io/kruiseagents/architecture',
    repo: 'https://github.com/openkruise/agents',
    role: 'orchestrator',
    governance: 'foundation-sig',
    deliveries: ['self-hosted'],
    ecosystem: 'Kubernetes',
    oss: ['control-plane', 'runtime', 'deployment-stack'],
    capabilities: ['api', 'sdk', 'lifecycle', 'scheduler', 'runtime-agent', 'commands', 'files', 'network-policy', 'snapshots', 'workspace-image'],
    lastVerifiedAt: '2026-11-28',
  },
  {
    id: 'nono',
    name: 'nono',
    initials: 'NN',
    owner: 'nolabs',
    relation: 'CLI 和 SDK 采用 Apache-2.0 许可证。访问策略由本机内核执行。',
    commercialRelation: '由 nolabs 团队和社区维护的开源本地执行 runtime。',
    license: 'Apache-2.0',
    status: 'Active',
    isolation: '进程级隔离，Linux Landlock / macOS Seatbelt',
    selfHosted: '本地运行',
    summary: '用 CLI 或 SDK 在本地运行受限进程，由操作系统内核执行访问规则。支持文件访问策略和出站网络控制。',
    source: 'https://nono.sh/os-sandbox',
    repo: 'https://github.com/nolabs-ai/nono',
    role: 'runtime',
    governance: 'commercial-team',
    deliveries: ['local'],
    oss: ['sdk', 'runtime'],
    capabilities: ['sdk', 'commands', 'network-policy'],
    lastVerifiedAt: '2026-11-28',
  },
]

const legacyRole = { platform: 'platform', control: 'orchestrator', runtime: 'runtime' }
const legacyGovernance = { vendor: 'vendor-controlled', 'vendor-oss': 'vendor-controlled', 'commercial-oss': 'commercial-team', community: 'unknown' }
const legacyDelivery = { local: 'local', 'self-hosted': 'self-hosted', byoc: 'byoc', saas: 'hosted', 'cloud-native': 'hosted' }
const substrateIds = new Set(['firecracker', 'kata', 'gvisor', 'bubblewrap'])

const normalizeItem = (item) => {
  const extra = metadata[item.id] ?? {}
  const role = extra.role ?? item.role ?? legacyRole[item.layer]
  return {
    ...item,
    ...extra,
    role,
    governance: extra.governance ?? item.governance ?? legacyGovernance[item.ownership],
    deliveries: extra.deliveries ?? item.deliveries ?? [legacyDelivery[item.delivery]],
    capabilities: extra.capabilities ?? item.capabilities ?? roleDefaults[role],
    oss: extra.oss ?? item.oss ?? [],
    ecosystem: extra.ecosystem ?? item.ecosystem ?? null,
    commercialRelation: extra.commercialRelation ?? item.commercialRelation ?? item.relation,
    evidenceType: item.repo ? 'official-repository' : 'official-documentation',
    lastVerifiedAt: item.lastVerifiedAt ?? '2026-09-01',
    confidence: extra.confidence ?? 'high',
    icon: item.icon ?? `/icons/${item.id}.png`,
  }
}

export const items = [
  ...legacyItems.filter((item) => !substrateIds.has(item.id)),
  ...addedItems,
  ...backfilledItems,
].map(normalizeItem)

export const latestVerificationDate = items
  .map((item) => item.lastVerifiedAt)
  .sort()
  .at(-1)

export const substrates = [
  ...legacyItems.filter((item) => ['firecracker', 'kata', 'gvisor'].includes(item.id)),
  { id: 'bubblewrap', name: 'bubblewrap', initials: 'bw', owner: 'containers community', license: 'LGPL-2.0-or-later', isolation: 'Linux namespaces / process policy', summary: 'Linux 进程级 namespace sandbox 原语；不提供 Agent lifecycle 或 fleet。', source: 'https://github.com/containers/bubblewrap', repo: 'https://github.com/containers/bubblewrap' },
  { id: 'seatbelt', name: 'Apple Seatbelt', initials: 'SB', owner: 'Apple OS capability', license: '操作系统能力', isolation: 'macOS process sandbox policy', summary: 'macOS 进程策略机制；与 bubblewrap 没有共同仓库、治理或许可证。', source: 'https://developer.apple.com/documentation/security/app-sandbox', repo: null },
].map((item) => ({ ...item, icon: `/icons/${item.id}.png` }))

export const defaultSelectedId = 'opensandbox'
