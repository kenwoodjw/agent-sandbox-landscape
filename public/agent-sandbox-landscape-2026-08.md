# Agent Sandbox Landscape

> 截止日期：2026-08-30
> 范围：为 AI Agent 提供不可信代码、Shell、文件、依赖、长进程或完整工作站执行环境的产品与项目。纯浏览器自动化、Prompt 防护、通用容器云、普通在线 IDE，以及只有隔离 runtime 而没有 Agent-facing 生命周期/API 的组件不进入主表。
> 证据口径：优先使用官方产品文档、官方 GitHub 仓库、LICENSE、治理文件和厂商公告。厂商的性能与安全表述按“官方声明”理解，不等同于独立审计结论。

交互版：[`agent-sandbox-landscape/`](../agent-sandbox-landscape/)——支持地图/清单切换、全文搜索、归属与技术层级筛选，以及逐项目归属关系说明。

## 一页结论

1. **“开源 Sandbox”和“厂商 Sandbox”不是互斥分类。** E2B infra、CubeSandbox、NVIDIA OpenShell、Microsoft Quicksand、Anthropic Sandbox Runtime 都是厂商直接维护的开源项目；BoxLite、microsandbox、Sandbox0、Runtm 则是商业团队围绕开源项目提供产品或云服务。
2. **真正由基金会/开放社区治理的完整候选很少。** 最明确的是 Kubernetes SIG Apps 下的 `kubernetes-sigs/agent-sandbox`。OpenSandbox 起源于 Alibaba，仓库后来迁到 `opensandbox-group`，当前有公开治理文件，不能再简单写成“阿里拥有”，也不应抹去其 Alibaba 起源和仍保留的包坐标。
3. **“SDK 开源”不等于“平台开源”。** Vercel、Cloudflare、CodeSandbox、Blaxel 和 AgentBay 都公开了 SDK 或客户端源码，但其托管控制面、调度和执行基础设施不能据此认定为可自建的开源平台。
4. **Daytona 是最需要纠正的案例。** `daytonaio/daytona` 的当前 README 明确：自 2026 年 6 月起核心开发转入私有代码库，公开仓库不再维护。旧版 `v0.190.0` 仍按 AGPL-3.0 使用，但**当前 Daytona 产品不能继续标为完整开源平台**。
5. **开源许可证不代表强隔离。** OpenSandbox 的本地 Docker、AIO Sandbox 的单容器镜像、Anthropic SRT 的 OS 原语都开源，但威胁模型明显不同于 Firecracker/KVM、Kata 或独立 Linux VM。

## 怎么读这张 landscape

需要同时看两个轴：

- **交付/治理轴**：闭源托管产品、厂商维护 OSS、商业团队支持的 OSS、基金会/社区项目、归属未证实项目。
- **技术层级轴**：完整 Sandbox 平台、生命周期控制面、嵌入式 runtime、data-plane 镜像、底层隔离组件。

```mermaid
flowchart LR
    A[Agent / Agent Framework] --> B[Agent-facing Sandbox API / SDK]
    B --> C[生命周期与调度控制面]
    C --> D[命令/文件/端口/快照 Data Plane]
    D --> E[容器 / gVisor / OS sandbox / microVM]
    E --> F[KVM / Hypervisor / Host Kernel]

    E2B[E2B / Runloop / Vercel / Blaxel] -. 托管整栈 .-> B
    OS[OpenSandbox / CubeSandbox / Sandbox0] -. 开源整栈或主要控制面 .-> B
    KAS[Kubernetes Agent Sandbox] -. 生命周期 CRD .-> C
    AIO[AIO Sandbox] -. 工具环境镜像 .-> D
    RT[BoxLite / microsandbox / Quicksand / SRT] -. 本地或嵌入式 runtime .-> E
    BASE[gVisor / Kata / Firecracker / bubblewrap] -. 底层组件 .-> E
```

## 厂商与托管产品 landscape

### 中立 Sandbox API / Agent compute

| 产品 | 厂商 | 执行与隔离 | 状态、持久化与网络 | 开源关系 | 商业模式 | 一手来源 |
|---|---|---|---|---|---|---|
| E2B | E2B | 按需 Linux VM；开源 infra 使用 Firecracker | 模板、命令/文件、Desktop、暂停/恢复和网络策略 | **基础设施开源**：`e2b-dev/infra` Apache-2.0；托管服务仍是商业产品 | 用量计费 + 套餐/BYOC | [产品文档](https://docs.e2b.dev/)、[infra](https://github.com/e2b-dev/infra)、[计费](https://e2b.dev/docs/billing) |
| Daytona | Daytona | 默认 Linux container；另有 Linux/Windows VM 和 GPU sandbox | 快照、卷、进程、PTY/VNC、网络限制、Secret Proxy | **历史版本开源，当前核心私有**；公开仓库自 2026-06 停止维护，`v0.190.0` 为 AGPL-3.0 | 托管用量 + 企业/BYOC | [Sandboxes](https://www.daytona.io/docs/en/sandboxes/)、[仓库状态声明](https://github.com/daytonaio/daytona)、[旧版 LICENSE](https://github.com/daytonaio/daytona/blob/v0.190.0/LICENSE) |
| Runloop Devboxes | Runloop | 隔离 VM 工作站 | Blueprint、Snapshot、suspend/resume、Network Policy、Agent Gateway/MCP Hub | 客户端可见；未发现可自行部署的完整控制面 | 用量 + 企业 | [Devbox Overview](https://docs.runloop.ai/docs/devboxes/overview)、[Pricing](https://www.runloop.ai/pricing) |
| Modal Sandboxes | Modal Labs | 默认 gVisor；完整 VM runtime 仍为 Beta | 文件系统/目录快照；内存快照 Alpha；可断网或按 CIDR/域名限制；最长运行时受限 | SDK/client 开源不等于 Modal 执行平台开源 | Serverless 用量计费 | [Sandboxes](https://modal.com/docs/guide/sandboxes)、[Networking](https://modal.com/docs/guide/sandbox-networking)、[VM Sandboxes](https://modal.com/docs/guide/vm-sandboxes) |
| Blaxel Sandboxes | Blaxel | 厂商称为轻量 VM | standby/恢复、进程与文件 API、MCP、卷、Firewall、固定 egress IP | SDK/示例开源；托管平台未开源 | 用量 + 企业 | [Sandbox Overview](https://docs.blaxel.ai/Sandboxes/Overview)、[SDK repo](https://github.com/blaxel-ai/sandbox) |
| CodeSandbox SDK | CodeSandbox / Together AI | microVM 开发环境 | hibernate、fork、memory snapshot、Git 持久化、预览 URL | TypeScript SDK 为 MIT；托管 VM 平台不可据此视为开源 | 托管套餐/用量 | [产品页与 Together AI 关系](https://codesandbox.io/sdk)、[SDK](https://github.com/codesandbox/codesandbox-sdk) |
| Sprites | Fly.io | 持久 Linux VM | 100 GB durable rootfs、sleep/wake、checkpoint/restore、drive fork、Connectors | 当前托管平台闭源；官方提到在开发本地开源 runtime，但不等于已可自建 | CPU/内存/存储用量 | [产品页](https://fly.io/sprites/)、[设计](https://fly.io/blog/design-and-implementation/) |

### 应用平台、本地工具与云厂商原生能力

| 产品 | 厂商 | 适用边界 | 隔离与控制 | 开源关系 | 状态/计费 | 一手来源 |
|---|---|---|---|---|---|---|
| Vercel Sandbox | Vercel | Vercel/Next.js、代码生成与预览 | Firecracker microVM；快照；动态 egress policy 与出站凭证注入 | SDK/CLI 仓库 Apache-2.0；Vercel fleet/control plane 非开源 | 正式产品；套餐 + 用量 | [产品文档](https://vercel.com/docs/sandbox)、[产品与网络策略](https://vercel.com/sandbox)、[SDK](https://github.com/vercel/sandbox) |
| Cloudflare Sandbox SDK | Cloudflare | Workers/Durable Objects 内的 Agent、边缘代码执行 | Cloudflare Containers 上的隔离容器；R2/对象存储持久化；可拦截 egress 并在 Worker 注入凭证 | `cloudflare/sandbox-sdk` Apache-2.0；Cloudflare 平台非自建 OSS | Workers Paid；1.0 Preview 与 stable 并行 | [文档](https://developers.cloudflare.com/sandbox/)、[架构](https://developers.cloudflare.com/sandbox/concepts/architecture/)、[SDK](https://github.com/cloudflare/sandbox-sdk) |
| Docker Sandboxes | Docker | 开发者本机运行 coding agents | 每 Sandbox 独立 microVM、Docker Engine、网络代理与凭证代理；默认 direct workspace mount 可写，`--clone` 才隔离工作树 | 不能因 Docker Engine 开源而认定 Sandboxes 产品/控制面开源 | `sbx` CLI 可免费商用；组织治理另付费 | [产品](https://docs.docker.com/ai/sandboxes/)、[安全模型](https://docs.docker.com/ai/sandboxes/security/) |
| Google Cloud Run Sandboxes | Google Cloud | Cloud Run 服务/Job 内快速执行子任务与不可信代码 | Preview；宿主 workload 内启动隔离 sandbox；默认不能读父 workload secrets/metadata，默认拒绝 egress；支持 snapshot/tar 和挂载 | Google 托管能力，非开源产品 | Preview；随 Cloud Run 资源计费 | [官方文档](https://docs.cloud.google.com/run/docs/code-execution)、[发布公告](https://cloud.google.com/blog/topics/developers-practitioners/google-cloud-run-sandboxes-are-in-public-preview/) |
| GKE Agent Sandbox | Google Cloud | 已在 GKE 上的平台团队与大规模 Agent/RL | GA；基于 GKE、gVisor、Warm Pool、Pod Snapshots；可接 Kata | 上游 `kubernetes-sigs/agent-sandbox` 为 Apache-2.0 社区项目；GKE 托管集成是 Google 产品 | GA；按 GKE/compute 计费 | [GA 公告](https://cloud.google.com/blog/products/containers-kubernetes/bringing-you-agent-sandbox-on-gke-and-agent-substrate)、[GKE 指南](https://docs.cloud.google.com/kubernetes-engine/docs/how-to/agent-sandbox) |
| Bedrock AgentCore Code Interpreter | AWS | Bedrock/Strands 或自定义 Agent 的 Python/code tool | 托管 containerized session；Sandbox/Public network mode；支持 S3 Files/EFS 挂载和 IAM role | AWS 托管服务；SDK 不代表执行平台开源 | AWS 用量计费 | [创建与网络模式](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-create.html)、[文件系统](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/code-interpreter-filesystem-configurations.html) |
| Azure Container Apps Dynamic Sessions / Foundry Code Interpreter | Microsoft Azure | 通用 code interpreter pool 或 Foundry Agent 内建工具 | 每 session Hyper-V 边界；Foundry 内建 code interpreter 无出站；同一 agent session 内文件/变量可持续 | Azure 托管服务；不是 Quicksand 的托管版本 | Azure 用量计费；部分集成随产品阶段变化 | [Dynamic Sessions](https://learn.microsoft.com/azure/container-apps/sessions)、[Foundry Code Interpreter](https://learn.microsoft.com/azure/ai-foundry/agents/how-to/tools/code-interpreter) |
| AgentBay | Alibaba Cloud | Browser、Computer、Mobile、Code Space 的统一 Agent runtime | session 隔离；官方文档描述安全容器/VPC、网络与应用 allowlist、跨会话持久化 | SDK Apache-2.0；托管执行平台非开源 | 订阅权益 + 按量 | [产品概览](https://www.alibabacloud.com/help/en/agentbay/product-overview/what-is-eds-agentbay)、[SDK](https://github.com/agentbay-ai/wuying-agentbay-sdk)、[安全白皮书](https://help.aliyun.com/en/agentbay/agentbay-security-white-paper) |
| 智能体沙箱 AX | 百度智能云 | AI 应用托管、在线执行、训练场景 | 官方提供 Sandbox 资源、模型代理、MCP/Skill 与观测；公开概览未给出足够底层隔离细节 | 百度云商业产品 | 以控制台/云资源计费为准 | [官方文档](https://cloud.baidu.com/doc/AX/index.html) |
| OpenAI hosted containers + shell | OpenAI | Responses API 内由模型使用的托管执行环境 | 隔离容器、文件系统/SQLite、sidecar egress proxy、域名 allowlist 与出站凭证注入 | 模型、编排、tool 和 runtime 耦合；不是中立自建 Sandbox API | 随 API/tool 使用计费 | [官方架构说明](https://openai.com/index/equip-responses-api-computer-environment/)、[API reference](https://developers.openai.com/api/reference/) |

### 厂商产品怎么分组

- **模型/框架中立**：E2B、Daytona、Runloop、Modal、Blaxel、CodeSandbox SDK、Sprites。
- **平台原生**：Vercel、Cloudflare、Google Cloud Run/GKE、AWS AgentCore、Azure Dynamic Sessions、AgentBay、百度 AX。
- **开发者本机**：Docker Sandboxes。
- **模型 API 内建工具**：OpenAI hosted containers；AWS/Azure 的 Code Interpreter 也可以按此方式使用。

## 开源 Agent Sandbox landscape

### 主平台、控制面与集群方案

| 项目 | 层级 | License | 默认/可选隔离 | 厂商或治理关系 | 当前判断 | 一手来源 |
|---|---|---|---|---|---|---|
| OpenSandbox | 完整 API、SDK、lifecycle、exec、K8s/Docker runtime | Apache-2.0 | Docker；K8s 可接 gVisor、Kata、Firecracker | **Alibaba 起源；当前仓库属于 `opensandbox-group` 并采用公开 maintainer governance**。包坐标仍保留 Alibaba 历史 | 开源全栈 shortlist；部署时必须明确选择实际 secure runtime | [repo](https://github.com/opensandbox-group/OpenSandbox)、[governance](https://github.com/opensandbox-group/OpenSandbox/blob/main/GOVERNANCE.md)、[architecture](https://github.com/opensandbox-group/OpenSandbox/blob/main/docs/architecture.md) |
| CubeSandbox | E2B-compatible microVM 平台、API gateway、scheduler、compute node | Apache-2.0（LICENSE 明示，GitHub 元数据未正确识别） | KVM/RustVMM microVM、独立 guest kernel、eBPF network | **Tencent/TencentCloud 厂商维护 OSS** | 硬隔离与 E2B 兼容 shortlist；项目较新，生产升级与恢复需 PoC | [repo](https://github.com/TencentCloud/CubeSandbox)、[LICENSE](https://github.com/TencentCloud/CubeSandbox/blob/main/LICENSE) |
| Kubernetes SIG Agent Sandbox | Kubernetes CRD/controller、Claim、Template、WarmPool | Apache-2.0 | 由 RuntimeClass 决定；常用 gVisor/Kata | **Kubernetes SIG Apps 社区项目**，不是 Google 独占项目；Google GKE 是重要产品化方和贡献方 | 最清晰的社区治理候选；不是完整命令/文件/凭证平台 | [repo](https://github.com/kubernetes-sigs/agent-sandbox)、[docs](https://agent-sandbox.sigs.k8s.io/) |
| Agent Substrate | 高密度 actor/sandbox 调度、suspend/resume、状态迁移 | Apache-2.0 | gVisor 与 microVM | **由 Google 团队公开发起，但 README 明确“不是官方支持的 Google 产品”**；独立 org + 社区会议 | early development，API 几乎必变；观察高密度长驻 Agent/RL | [repo/status](https://github.com/agent-substrate/substrate)、[Google 公告](https://cloud.google.com/blog/products/containers-kubernetes/bringing-you-agent-sandbox-on-gke-and-agent-substrate) |
| E2B infra | E2B Cloud 的可部署基础设施 | Apache-2.0 | Firecracker microVM | **E2B 厂商维护 OSS**，与 E2B Cloud 同一商业主体 | 能自建但依赖和运维面较重；不是轻量单机包 | [repo](https://github.com/e2b-dev/infra)、[self-hosting docs](https://github.com/e2b-dev/infra/blob/main/self-host.md) |
| Sandbox0 | K8s-native control/data plane、API、operator、storage/network | Apache-2.0 | runc/gVisor；隔离强度取决于部署配置 | **Sandbox0 商业团队支持的 OSS + Sandbox0 Cloud** | 持久 volume、checkpoint、egress/credential 边界突出；仍属新项目 | [repo](https://github.com/sandbox0-ai/sandbox0)、[docs](https://sandbox0.ai/docs/get-started) |
| Agent-Sandbox | E2B-compatible REST/MCP + Kubernetes lifecycle | Apache-2.0 | Kubernetes workload，常配 AIO Sandbox；最终隔离取决于 RuntimeClass | `agent-sandbox` GitHub 组织；**未找到足够一手资料确认背后法律实体** | 适合 K8s PoC；不要把普通容器自动理解为强隔离 | [repo](https://github.com/agent-sandbox/agent-sandbox) |
| Scitix Agent-Sandbox | 多云 K8s CRD、warm pool、E2B-compatible API | Apache-2.0 | 当前以 container 为主；README 将 microVM 标为 coming soon | Scitix 组织维护；商业/治理信息有限 | 很早期观察项，不应采用其自报延迟作为选型事实 | [repo](https://github.com/scitix/Agent-Sandbox)、[docs](https://scitix.github.io/Agent-Sandbox/) |
| Runtm | Coding agent control plane、worker、preview/deploy | Server AGPL-3.0；CLI/shared Apache-2.0；templates MIT | 当前部署文档所选 runtime；需单独核对生产隔离 | **Runtm 商业团队维护的 open-core/split-license 项目** | 对 coding-agent + live URL 有特色；安全边界需按实际 worker 验证 | [repo](https://github.com/runtm-ai/runtm)、[split LICENSE](https://github.com/runtm-ai/runtm/blob/main/LICENSE) |

### 本地/嵌入式 runtime 与安全工具

| 项目 | License | 技术 | 厂商或治理关系 | 适合 | 不应误解为 | 一手来源 |
|---|---|---|---|---|---|---|
| BoxLite | Apache-2.0 | 嵌入式 microVM library；Linux KVM、macOS Hypervisor.framework、Windows WSL2；OCI image、snapshot/fork | **BoxLite 团队/品牌支持的 OSS** | 桌面 Agent、本地开发、应用内嵌和自建 runtime | 开箱即用的多租户全球调度控制面 | [repo](https://github.com/boxlite-ai/boxlite)、[docs](https://docs.boxlite.ai/) |
| microsandbox | Apache-2.0 | libkrun microVM；SDK/CLI；Linux KVM、macOS Apple Silicon | **SuperRad GitHub 组织维护**；是否存在独立于该组织的法律实体未从公开治理文件确认 | local-first、CI、嵌入式 VM | 成熟的多节点企业控制面 | [repo](https://github.com/superradcompany/microsandbox)、[docs](https://docs.microsandbox.dev/) |
| NVIDIA OpenShell | Apache-2.0 | Gateway + policy engine；Docker/Podman/microVM/K8s drivers；网络、文件、进程、推理策略 | **NVIDIA 厂商维护 OSS** | 私有 Agent runtime、凭证/egress policy、coding-agent 封装 | 所有 driver 都天然具有 microVM 强度；K8s/GPU 路径仍实验性 | [repo](https://github.com/NVIDIA/OpenShell)、[docs](https://docs.nvidia.com/openshell/latest/) |
| Microsoft Quicksand | MIT | 无 daemon 的 QEMU VM Python API；跨 macOS/Linux/Windows；snapshot/revert、desktop | **Microsoft 厂商维护 OSS** | 本地/CI、跨平台 VM、研究与原型 | Azure Dynamic Sessions 的开源实现或大规模控制面 | [repo](https://github.com/microsoft/quicksand) |
| Anthropic Sandbox Runtime (`srt`) | Apache-2.0 | macOS Seatbelt、Linux bubblewrap、Windows dedicated user/WFP + host proxy | **Anthropic experimental 组织维护；Beta Research Preview** | 本地 coding agent、MCP server、命令的文件/网络约束 | 独立 kernel 或敌对多租户 VM 边界 | [repo](https://github.com/anthropic-experimental/sandbox-runtime)、[Claude sandbox docs](https://docs.claude.com/en/docs/claude-code/sandboxing) |
| AIO Sandbox | Apache-2.0 | Browser、Shell、File、MCP、VS Code 合并进单 Docker image | `agent-infra` 组织；**未找到足够一手资料确认企业所有权** | 作为功能齐全的 data-plane image | 强安全边界或完整 fleet control plane | [repo](https://github.com/agent-infra/sandbox) |

### 已退出主表或只保留历史价值

| 项目 | 原因 | 结论 |
|---|---|---|
| Daytona OSS `v0.190.0` | 旧版 AGPL-3.0 仍可 fork；当前主仓明确停止维护，产品核心已转私有 | 只能写“历史开源版本”，不能写“当前完整平台开源” |
| `langchain-ai/langchain-sandbox` | GitHub 仓库已 archived | 可以研究 Pyodide/进程内隔离思路，不应进入活跃 shortlist |

## 开源项目到底属于谁

这里的“属于”拆成三件事：代码仓库控制权、日常维护/治理、商业产品关系。除非有公司注册或收购的一手文件，本报告不把 GitHub org 名称直接升级成法律所有权。

| 关系类型 | 项目 | 结论 |
|---|---|---|
| 厂商直接维护 OSS | E2B infra、CubeSandbox、NVIDIA OpenShell、Microsoft Quicksand、Anthropic SRT | 是开源，也明确属于厂商工程/实验组织的项目；商业路线和开源路线可能同时存在 |
| 商业团队围绕 OSS 提供产品 | BoxLite、Sandbox0、Runtm；microsandbox 具有 SuperRad 组织品牌 | 不是纯志愿社区项目；仍需分别查看治理和 license，不能仅凭开源断言厂商无法改变方向 |
| 基金会/SIG/社区治理 | Kubernetes SIG Agent Sandbox | 最清楚的社区归属；Google GKE 的产品化不改变上游项目归属 |
| 厂商起源后迁移到独立组织 | OpenSandbox | Alibaba 起源明确；当前 repo 与治理在 `opensandbox-group`。应记录“起源”和“当前治理”两列，而不是给一个永久不变的 owner 标签 |
| 组织存在但商业主体未证实 | AIO Sandbox、Agent-Sandbox、Scitix Agent-Sandbox | 可以确认仓库 owner，不能从现有一手资料确认最终法律所有者或收购关系 |
| 当前产品闭源、仅旧版开源 | Daytona | 旧代码的 AGPL 权利仍在；当前产品开发已不是公开仓库中的同一开源交付物 |
| 仅 SDK/客户端开源 | Vercel、Cloudflare、CodeSandbox、Blaxel、AgentBay | 只能修改客户端；不能自行重建厂商的调度、镜像、网络和多租户执行平台 |

## Runtime 不是完整 Agent Sandbox 平台

| 组件 | 它提供什么 | 仍缺什么 |
|---|---|---|
| [Firecracker](https://github.com/firecracker-microvm/firecracker) | KVM microVM VMM、精简设备模型、jailer | Agent API、镜像服务、网络策略、调度、Warm Pool、凭证和回收控制面 |
| [Kata Containers](https://katacontainers.io/) | 以轻量 VM 运行 OCI/Kubernetes workload | Agent 命令/文件 SDK、租户 API、快照池、应用级审计 |
| [gVisor](https://gvisor.dev/) | 用户态 application kernel，减少 workload 直接接触宿主内核 | 完整 VM 独立 kernel、Agent lifecycle/API、持久化和凭证治理 |
| bubblewrap / nsjail / Seatbelt | 单机进程的 namespace/syscall/filesystem policy | 多租户 fleet、独立 kernel、镜像/快照、调度和产品控制面 |
| 普通 Docker/OCI image | 可移植工具环境和资源限制 | 默认仍共享宿主 kernel；镜像本身不证明 egress、密钥与宿主挂载安全 |

## 选型建议

### 想最快接入通用托管 Sandbox

- 首轮 PoC：**E2B、Runloop、Blaxel**。
- 高并发、RL、GPU 或 serverless 数据处理：增加 **Modal**。
- coding agent 需要长期工作区：比较 **Runloop、Daytona、CodeSandbox SDK、Sprites**，重点测暂停/恢复、缓存和凭证代理。

### 已绑定应用/云平台

- Vercel/Next.js：Vercel Sandbox。
- Workers/边缘 TypeScript：Cloudflare Sandbox SDK。
- GKE/Kubernetes 团队：GKE Agent Sandbox 或上游 Kubernetes Agent Sandbox。
- Cloud Run 服务内的快速子执行：Cloud Run Sandboxes Preview。
- AWS AgentCore、Microsoft Foundry、OpenAI Responses API：优先各自内建 code/shell container；若要求模型供应商中立，再外接独立 Sandbox。
- 中国云与 browser/computer/mobile 一体化：AgentBay；百度 AX 需在 PoC 中补验证公开文档没有说明的隔离、网络与可移植性细节。

### 要完整开源、自托管

1. **通用 API/控制面**：OpenSandbox。
2. **Kubernetes 生命周期与社区治理**：Kubernetes SIG Agent Sandbox；执行真正敌对的代码时配 Kata/VM，密度优先时评估 gVisor。
3. **E2B-compatible 硬件 microVM**：CubeSandbox。
4. **已有 E2B 且能承担复杂云基础设施**：E2B infra。
5. **持久 Agent 工作区/存储优先的新方案**：Sandbox0。
6. **高密度长驻 Agent/RL 实验**：Agent Substrate，目前只进入实验轨道。

### 要本地或嵌入式

- 硬件隔离、库式集成：BoxLite 或 microsandbox。
- 跨平台 QEMU VM、checkpoint/desktop：Microsoft Quicksand。
- 只需约束本地 coding agent/MCP 的文件与网络：Anthropic SRT；不要把它当成 KVM 级多租户边界。
- 本地完整 coding-agent 产品体验：Docker Sandboxes；默认 direct mount 会修改真实工作区，高风险任务使用 `--clone`。

## 生产准入检查

不论选择哪个项目，都应通过同一组实测，而不是只比较“冷启动毫秒数”：

1. 每租户/任务独立实例，不跨租户复用可写 rootfs、home 或带秘密的 memory snapshot。
2. 默认 deny egress；覆盖 DNS rebinding、HTTP redirect、IPv6、云 metadata、私网和跨 Sandbox 通信。
3. 真密钥不进入模型可读的文件或环境变量；优先使用 egress 注入、短期 token 或 workload identity。
4. 禁止宿主 Docker socket、宿主 home、宽泛 bind mount 和高权限 service-account token。
5. 配置 CPU、内存、PID、磁盘、文件描述符、端口、执行时间和并发上限，并验证 OOM/超时后的强制回收。
6. 用恶意依赖、Git hook、fork bomb、磁盘填满、符号链接、网络外传和节点失联做红队与故障恢复。
7. 记录 p50/p95/p99 启动、暂停/恢复、任务成功率和**每个成功任务总成本**，不要只看 vCPU 单价或厂商实验室数据。

## 覆盖与排除说明

- 这是“代表性产品 + 活跃开源平台”的 landscape，不是把所有名字包含 `sandbox` 的 GitHub 小项目全部列出。
- Browserbase 等纯 browser automation 平台不进入主表；AgentBay 因同时提供 code/computer/mobile runtime 而保留。
- Firecracker、Kata、gVisor、bubblewrap、nsjail 单列为 substrate，不与拥有 Agent-facing API/lifecycle 的平台横向排名。
- GitHub Codespaces、通用 Kubernetes、普通 Cloud VM、Fly Machines 等通用 compute 不进入主表；Sprites、Cloud Run Sandboxes、GKE Agent Sandbox 因官方明确针对 Agent/untrusted execution 而纳入。
- 性能、隔离和“安全”结论在投入生产前仍需要针对目标版本、区域、套餐和实际配置做运行时验证。
