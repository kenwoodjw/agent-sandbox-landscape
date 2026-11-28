import { latestVerificationDate } from './data.js'

export const defaultLanguage = 'en'

export const uiCopy = {
  en: {
    tagline: 'Commercial products, open source projects, and who really governs them.',
    metaDescription: 'An interactive landscape of commercial and open-source Agent Sandbox infrastructure and governance.',
    searchPlaceholder: 'Search names, vendors, or isolation…',
    searchLabel: 'Search sandboxes',
    viewSwitcher: 'Switch view',
    gridLabel: 'Grid',
    cardLabel: 'Card',
    gridView: 'Grid view',
    cardView: 'Card view',
    languageSwitcher: 'Switch language',
    researchReport: 'View research report',
    filters: 'Landscape filters',
    activeFilters: (count) => `${count} active ${count === 1 ? 'filter' : 'filters'}`,
    governance: 'Governance',
    role: 'Primary role',
    governanceFilter: 'Filter by governance model',
    roleFilter: 'Filter by primary role',
    deliveryFilter: 'Filter by delivery model',
    themeSwitcher: 'Switch theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'Follow system',
    viewDetails: (name) => `View ${name} details`,
    currentGovernance: 'Current steward / vendor',
    governanceModel: 'Governance model',
    origin: 'Origin',
    primaryRole: 'Primary role',
    implementedLayers: 'Implemented capabilities',
    delivery: 'Delivery model',
    ecosystem: 'Ecosystem',
    commercialRelation: 'Commercial relationship',
    openSourceSurfaces: 'Open-source surfaces',
    noOpenSourceSurface: 'No verified open-source platform surface',
    evidence: 'Evidence',
    confidence: 'Confidence',
    isolation: 'Isolation',
    license: 'License',
    selfHosted: 'Self-hostable',
    status: 'Status',
    relationTitle: 'How to read governance',
    relationWithOrigin: 'Record origin separately from current governance',
    relationWithoutOrigin: 'Repository stewardship and commercial product relationship',
    initiatedEvolved: 'initiated / evolved',
    maintainsProvides: 'maintains / provides',
    officialRepo: 'Official repository',
    primarySource: 'Primary source',
    noResults: 'No matching sandbox',
    noResultsDescription: 'Try a shorter query or clear the governance and role filters.',
    clearFilters: 'Clear all filters',
    visible: (count) => `${count} visible`,
    resultCount: (count, total) => count === total ? `${total} sandboxes` : `${count} of ${total} sandboxes`,
    dataAsOf: `Latest entry verified ${latestVerificationDate}`,
    lineageLegend: 'Origin / evolution does not imply current ownership',
    substratesTitle: 'Isolation substrates / reference',
    substratesDescription: 'Dependencies used by sandboxes, not Agent-facing providers.',
  },
  zh: {
    tagline: '厂商产品、开源项目与真实归属，一图看清',
    metaDescription: 'Agent Sandbox 厂商产品、开源项目与治理关系交互式 landscape。',
    searchPlaceholder: '搜索名称、厂商、隔离方式…',
    searchLabel: '搜索 Sandbox',
    viewSwitcher: '视图切换',
    gridLabel: '网格',
    cardLabel: '卡片',
    gridView: '网格视图',
    cardView: '卡片视图',
    languageSwitcher: '切换语言',
    researchReport: '查看研究报告',
    filters: 'Landscape 筛选器',
    activeFilters: (count) => `已启用 ${count} 项筛选`,
    governance: '治理',
    role: '主要角色',
    governanceFilter: '按治理模型筛选',
    roleFilter: '按主要角色筛选',
    deliveryFilter: '按交付方式筛选',
    themeSwitcher: '切换主题',
    themeLight: '浅色',
    themeDark: '深色',
    themeSystem: '跟随系统',
    viewDetails: (name) => `查看 ${name} 详情`,
    currentGovernance: '当前维护者 / 厂商',
    governanceModel: '治理模型',
    origin: '起源',
    primaryRole: '主要角色',
    implementedLayers: '实现能力',
    delivery: '交付方式',
    ecosystem: '生态',
    commercialRelation: '商业关系',
    openSourceSurfaces: '开源表面',
    noOpenSourceSurface: '没有已确认的开源平台表面',
    evidence: '证据',
    confidence: '置信度',
    isolation: '隔离',
    license: '许可证',
    selfHosted: '可自托管',
    status: '状态',
    relationTitle: '治理关系怎么读',
    relationWithOrigin: '起源与当前治理需要分开记录',
    relationWithoutOrigin: '仓库维护与商业产品关系',
    initiatedEvolved: '发起 / 演化',
    maintainsProvides: '维护 / 提供',
    officialRepo: '官方仓库',
    primarySource: '一手来源',
    noResults: '没有匹配的 Sandbox',
    noResultsDescription: '尝试缩短关键词，或清除治理与主要角色筛选。',
    clearFilters: '清除全部筛选',
    visible: (count) => `${count} 个可见`,
    resultCount: (count, total) => count === total ? `共 ${total} 个项目` : `显示 ${count} 个项目，共 ${total} 个`,
    dataAsOf: `条目最近核验于 ${latestVerificationDate}`,
    lineageLegend: '起源 / 演化，不代表当前归属',
    substratesTitle: '隔离底座 / 参考',
    substratesDescription: '被 Sandbox 使用的依赖，不是面向 Agent 的 provider。',
  },
}

export const taxonomyCopy = {
  en: {
    governanceModels: {
      'vendor-controlled': { label: 'Vendor-controlled', short: 'Vendor', description: 'A vendor controls the product or project direction; an open-source SDK does not make the full platform open source.' },
      'commercial-team': { label: 'Commercial-team governed', short: 'Team', description: 'A commercial team maintains the project and may offer hosting, enterprise features, or support.' },
      'project-maintainer': { label: 'Project-maintainer governed', short: 'Maintainers', description: 'Public maintainer rules govern technical decisions without implying a neutral foundation or known legal owner.' },
      'foundation-sig': { label: 'Foundation / SIG', short: 'Foundation', description: 'Governed by a public foundation, SIG, or formal community body.' },
      unknown: { label: 'Unverified', short: 'Unverified', description: 'The repository or brand is known, but formal governance, legal ownership, or control lacks primary evidence.' },
    },
    roles: {
      platform: { label: 'Agent-facing platform', filterLabel: 'Platform', note: 'User-facing lifecycle and programmable execution environment' },
      orchestrator: { label: 'Lifecycle orchestrator / control plane', filterLabel: 'Orchestrator', note: 'Scheduling, pooling, routing, policy, and lifecycle control' },
      runtime: { label: 'Execution runtime', filterLabel: 'Runtime', note: 'Process, command, file, and network execution inside one environment' },
      appliance: { label: 'Data-plane image', filterLabel: 'Image', note: 'Preassembled workspace image or sidecars; not automatically a security boundary' },
      integrated: { label: 'Integrated vendor execution', filterLabel: 'Integrated', note: 'Managed execution embedded in a model, Agent, or cloud platform' },
    },
    deliveries: {
      local: { label: 'Local / embedded' },
      'self-hosted': { label: 'Self-hosted' },
      byoc: { label: 'BYOC' },
      hosted: { label: 'Vendor-hosted' },
    },
    capabilities: {
      api: { label: 'API' }, sdk: { label: 'SDK' }, lifecycle: { label: 'Lifecycle' }, scheduler: { label: 'Scheduling / pooling' },
      'runtime-agent': { label: 'Runtime agent' }, commands: { label: 'Commands' }, files: { label: 'Files' }, ports: { label: 'Ports / previews' },
      'network-policy': { label: 'Network policy' }, snapshots: { label: 'Snapshots' }, 'workspace-image': { label: 'Workspace image' }, observability: { label: 'Observability' },
    },
    ossSurfaces: {
      sdk: { label: 'SDK' }, protocol: { label: 'Protocol / spec' }, 'control-plane': { label: 'Control plane' }, runtime: { label: 'Runtime' },
      'data-plane-image': { label: 'Data-plane image' }, 'deployment-stack': { label: 'Deployment stack' }, 'full-platform': { label: 'Full platform' },
    },
  },
}

export const itemCopyEn = {
  'docker-sandboxes': {
    relation: 'A Docker commercial product; Docker Engine being open source does not make this product open source.',
    license: 'Product terms', isolation: 'Dedicated microVM', selfHosted: 'Local product',
    summary: 'Local microVMs, networking, and credential brokering for coding agents. Direct mounts write to the real workspace by default.',
  },
  boxlite: {
    owner: 'BoxLite team', relation: 'The open-source runtime/server/deployment stack is paired with BoxLite Cloud.', selfHosted: 'Local, customer-operated, and hosted options',
    summary: 'An embeddable cross-platform microVM runtime with a REST server, OCI images, snapshots, forks, and a hosted Cloud offering.',
  },
  microsandbox: {
    owner: 'SuperRad GitHub organization', relation: 'The open-source runtime is paired with a Cloud private beta; BYOC is under evaluation.', selfHosted: 'Local; Cloud private beta',
    summary: 'A local-first SDK/CLI microVM runtime for desktop agents, CI, embedded use, and an emerging hosted product.',
  },
  quicksand: {
    relation: 'An open-source project maintained by Microsoft; it is not the open-source implementation of Azure Dynamic Sessions.', selfHosted: 'Yes',
    summary: 'A daemonless, cross-platform Python API for QEMU VMs with snapshot, revert, and desktop support.',
  },
  'anthropic-srt': {
    relation: 'A Beta Research Preview maintained by Anthropic’s experimental organization.', selfHosted: 'Yes',
    summary: 'Constrains files, processes, and networking for local coding agents and MCP; it is not an independent kernel boundary.',
  },
  opensandbox: {
    relation: 'Originated at Alibaba; the repository moved to an independent organization with public maintainer governance, so it should not simply be described as Alibaba-owned.',
    isolation: 'Docker / Kubernetes, with secure RuntimeClass support', selfHosted: 'Yes',
    summary: 'A complete API, SDK, lifecycle, exec, and Docker/Kubernetes runtime stack for a general self-hosted shortlist.',
  },
  'cube-sandbox': {
    relation: 'An open-source project directly maintained by the Tencent Cloud engineering organization.', selfHosted: 'Yes',
    summary: 'An E2B-compatible microVM platform with a gateway, scheduler, and compute nodes.',
  },
  'k8s-agent-sandbox': {
    relation: 'A Kubernetes community SIG project. Google is a major contributor and productization partner but does not exclusively own upstream.',
    isolation: 'Determined by RuntimeClass', selfHosted: 'Yes',
    summary: 'An upstream lifecycle orchestrator with CRDs, pools, routing, Python/Go SDKs, commands, files, and MCP; isolation remains delegated to RuntimeClass.',
  },
  'agent-substrate': {
    origin: 'Initiated by a Google team', relation: 'Publicly initiated by a Google team; the README explicitly says it is not an officially supported Google product.', selfHosted: 'Yes',
    summary: 'Actor and sandbox scheduling, suspend/resume, and state migration for high-density, long-lived agents and RL workloads.',
  },
  'e2b-infra': {
    relation: 'Vendor-maintained open-source infrastructure for E2B Cloud; self-hosting carries a substantial operations burden.', selfHosted: 'Yes',
    summary: 'A deployable open backend spanning API, control plane, workers/runtime, templates, and Firecracker data plane.',
  },
  sandbox0: {
    relation: 'A commercial team maintains the open-source control plane and also offers Sandbox0 Cloud.', isolation: 'runc / gVisor, depending on configuration', selfHosted: 'Yes',
    summary: 'A Kubernetes-native control and data plane focused on persistent volumes, checkpoints, egress, and credential boundaries.',
  },
  'agent-sandbox-org': {
    relation: 'The repository organization is verifiable; the legal entity behind it is not confirmed by primary sources.', selfHosted: 'Yes',
    summary: 'A self-hosted platform with E2B-compatible APIs/SDKs, code, browser, desktop, shell, lifecycle, and UI; governance remains unverified.',
  },
  scitix: {
    relation: 'The maintaining organization is clear, while commercial and governance information remains limited.', isolation: 'Container; microVM not yet implemented', selfHosted: 'Yes',
    summary: 'Multi-cloud Kubernetes CRDs, warm pools, and an E2B-compatible API; still best treated as a watch-list project.',
  },
  'aio-sandbox': {
    relation: 'The repository organization is verifiable; corporate ownership is not confirmed by primary sources.', isolation: 'Single Docker image', selfHosted: 'Yes',
    summary: 'Combines Browser, Shell, File, MCP, and VS Code in a data-plane image; the image alone does not provide strong isolation.',
  },
  runtm: {
    relation: 'An open-core, split-license project maintained by a commercial team.', license: 'Server AGPL-3.0; CLI Apache-2.0', isolation: 'Depends on worker/runtime', selfHosted: 'Yes',
    summary: 'A coding-agent control plane with workers, previews, and deployment; validate the security boundary of the actual worker.',
  },
  openshell: {
    relation: 'An open-source Agent runtime and policy engine maintained directly by NVIDIA.', isolation: 'Multiple drivers: container / microVM / Kubernetes', selfHosted: 'Yes',
    summary: 'A cross-layer stack with CLI/SDK, Gateway control plane, Supervisor runtime, and local or Kubernetes delivery.',
  },
  e2b: {
    relation: 'A commercial managed platform with a separate Apache-2.0 infrastructure repository.', license: 'Closed platform; Apache-2.0 infrastructure', selfHosted: 'Possible with the open-source infrastructure',
    summary: 'General-purpose Agent compute with templates, command/file APIs, Desktop, pause/resume, and network policies.',
  },
  daytona: {
    relation: 'The core moved to a private repository in June 2026; v0.190.0 is only the historical AGPL release.', license: 'Current core private; historical AGPL-3.0', selfHosted: 'Historical version can be forked',
    summary: 'Long-lived workspaces, snapshots, volumes, PTY/VNC, and network controls; the current product is no longer a fully open-source platform.',
  },
  runloop: {
    relation: 'A commercial managed VM workstation; no complete self-hosted control plane was found.', license: 'Managed product', isolation: 'Isolated VM', selfHosted: 'Enterprise capability needs confirmation',
    summary: 'Blueprints, snapshots, suspend/resume, network policies, and an Agent Gateway.',
  },
  modal: {
    relation: 'An open-source SDK/client does not make the Modal execution platform open source.', license: 'Managed product', isolation: 'gVisor; full VM in Beta', selfHosted: 'No',
    summary: 'A serverless sandbox with filesystem snapshots and egress controls ranging from fully offline to CIDR/domain allowlists.',
  },
  blaxel: {
    relation: 'The SDK and examples are open source; the managed control plane and execution platform are not.', license: 'Managed product', isolation: 'Vendor-described lightweight VM', selfHosted: 'BYOC/enterprise needs confirmation',
    summary: 'Standby, process/file APIs, MCP, volumes, firewall controls, and fixed egress IPs.',
  },
  codesandbox: {
    relation: 'Originated at CodeSandbox and now owned/operated by Together AI; the MIT SDK is distinct from the closed hosted platform.', license: 'MIT SDK; closed platform', selfHosted: 'No',
    summary: 'Supports hibernation, forks, memory snapshots, Git persistence, and preview URLs.',
  },
  sprites: {
    relation: 'A closed managed platform. The previous claim about a future local open-source runtime is now marked unverified.', license: 'Managed product', isolation: 'Persistent Linux VM', selfHosted: 'No',
    summary: 'Durable root filesystems, sleep/wake, checkpoint/restore, drive forks, and Connectors.',
  },
  vercel: {
    relation: 'The SDK/CLI is Apache-2.0; the Vercel fleet and control plane are not open source.', license: 'Apache-2.0 SDK; closed platform', selfHosted: 'No',
    summary: 'Built for Vercel/Next.js, code generation, and previews, with snapshots, egress policies, and credential injection.',
  },
  cloudflare: {
    relation: 'The Sandbox SDK is Apache-2.0; that does not make the Cloudflare Containers platform self-hostable.', license: 'Apache-2.0 SDK; closed platform', selfHosted: 'No',
    summary: 'An Agent execution environment inside Workers and Durable Objects with object-storage persistence and egress interception.',
  },
  'cloud-run': {
    relation: 'A managed Google Cloud capability rather than an open-source product.', license: 'Managed product', isolation: 'Sandbox isolated within the parent workload', selfHosted: 'No',
    summary: 'Runs untrusted subtasks quickly inside Cloud Run services or jobs; isolates parent secrets/metadata and denies egress by default.',
  },
  gke: {
    relation: 'The managed GKE integration is a Google product; upstream Kubernetes Agent Sandbox belongs to the SIG community.', license: 'Managed product + community upstream', isolation: 'gVisor, with Kata support', selfHosted: 'Upstream is self-hostable',
    summary: 'Warm Pools, Pod Snapshots, and Agent sandbox lifecycle integration for GKE platform teams.',
  },
  'aws-agentcore': {
    relation: 'A managed Bedrock AgentCore service; its SDK does not make the execution platform open source.', license: 'Managed product', isolation: 'Managed containerized session', selfHosted: 'No',
    summary: 'A Python/code tool for Bedrock, Strands, or custom agents with network modes, S3 Files/EFS, and IAM.',
  },
  'azure-sessions': {
    relation: 'A managed Azure service; it is not a hosted version of Microsoft Quicksand.', license: 'Managed product', isolation: 'Per-session Hyper-V boundary', selfHosted: 'No',
    summary: 'A general code-interpreter pool that can also be used as a built-in Foundry Agent tool.',
  },
  agentbay: {
    relation: 'The SDK is Apache-2.0; the managed execution platform and scheduling control plane are not open source.', license: 'Apache-2.0 SDK; closed platform', isolation: 'Secure container / VPC (vendor description)', selfHosted: 'No',
    summary: 'Unifies Browser, Computer, Mobile, and Code Space with network allowlists and cross-session persistence.',
  },
  'baidu-ax': {
    name: 'Agent Sandbox AX', owner: 'Baidu AI Cloud', relation: 'A Baidu AI Cloud commercial product; public overviews still lack sufficient low-level isolation detail.', license: 'Managed product', isolation: 'Not sufficiently disclosed in public material', selfHosted: 'No',
    summary: 'Provides sandbox resources, model proxying, MCP/Skills, and observability; isolation and networking still need PoC validation.',
  },
  'openai-containers': {
    relation: 'A managed capability coupling models, orchestration, tools, and runtime rather than a neutral self-hosted API.', license: 'Managed product', isolation: 'Isolated container + sidecar egress proxy', selfHosted: 'No',
    summary: 'A shell/filesystem/SQLite environment inside the Responses API with domain allowlists and outbound credential injection.',
  },
  'azure-sandboxes': {
    relation: 'A first-class SandboxGroup resource recorded separately from Dynamic Sessions.', license: 'Managed product', isolation: 'Managed isolation; exact boundary needs further verification', selfHosted: 'No',
    summary: 'An Azure-managed SandboxGroup with OCI images, SDK/API access, and an independent lifecycle.',
  },
  'langsmith-sandboxes': {
    relation: 'Available as managed, BYOC, and self-hosted offerings; self-hosted does not imply that the full platform is open source.', license: 'Commercial product; verify licenses by component', isolation: 'Depends on delivery; verify per deployment', selfHosted: 'Self-hosted offering available',
    summary: 'A sandbox product family for Agent evaluation and execution across hosted, customer-cloud, and self-hosted delivery.',
  },
  'deno-sandbox': {
    relation: 'A managed Linux microVM sandbox service operated by Deno.', license: 'Managed product', selfHosted: 'No',
    summary: 'API-driven Linux microVMs with command, file, and lifecycle interfaces.',
  },
  northflank: {
    relation: 'A Northflank sandbox product for Agents and untrusted code.', license: 'Managed product', isolation: 'microVM (vendor description)', selfHosted: 'Verify BYOC/customer-cloud terms',
    summary: 'An Agent-oriented sandbox SDK with lifecycle management and isolated execution.',
  },
  beam: {
    relation: 'The commercial hosted offering; its open-source execution engine is recorded separately as Beta9.', license: 'Managed product', isolation: 'Managed isolated environment', selfHosted: 'Use the Beta9 self-hosted engine',
    summary: 'A managed sandbox with filesystem, networking, and lifecycle APIs.',
  },
  beta9: {
    owner: 'Beam team', relation: 'The AGPL open-source backend and execution engine behind Beam, available for self-hosting.', isolation: 'Depends on self-hosted worker configuration', selfHosted: 'Yes',
    summary: 'An open execution engine and backend with sandbox filesystem, networking, and lifecycle APIs.',
  },
  'aws-lambda-microvms': {
    relation: 'Provides image, snapshot, and microVM lifecycle APIs rather than a general Agent command-and-file platform.', license: 'Managed product', selfHosted: 'No',
    summary: 'A managed microVM lifecycle runtime for customer workloads, grouped with integrated cloud execution environments.',
  },
  'gemini-enterprise-sandbox': {
    relation: 'An integrated execution environment inside Gemini Enterprise Agent Platform.', license: 'Managed product', isolation: 'Managed isolated environment', selfHosted: 'No',
    summary: 'Integrated code execution, computer use, custom containers, and snapshots.',
  },
  koyeb: {
    relation: 'A managed sandbox with lifecycle, file, command, and port interfaces.', license: 'Managed product', isolation: 'Managed isolated environment', selfHosted: 'No',
    summary: 'SDK/API-driven sandbox lifecycle with files, commands, and preview ports.',
  },
  'namespace-devboxes': {
    relation: 'A leased, persistent Agent workstation product.', license: 'Managed product', isolation: 'Managed VM / workstation', selfHosted: 'No',
    summary: 'Machine creation, leases, exec, files, deletion, and egress controls for Agents.',
  },
  superserve: {
    relation: 'Managed lifecycle and MCP/API capabilities are verified; open-source and self-hosted scope remain unverified.', license: 'Managed product; open-source surfaces unverified', isolation: 'Unverified', selfHosted: 'Unverified',
    summary: 'Creation, commands, files, pause/resume, deletion, and ports across a full managed lifecycle.',
  },
  'tencent-ags': {
    name: 'Tencent Cloud Agent Sandbox (AGS)',
    owner: 'Tencent Cloud',
    relation: 'AGS is a Tencent Cloud managed service. The Tencent Cloud open-source project CubeSandbox is listed separately.',
    commercialRelation: 'Tencent Cloud started commercial billing for AGS on July 14, 2026.',
    license: 'Managed product',
    isolation: 'Vendor-managed isolation varies by sandbox type',
    selfHosted: 'No',
    summary: 'Managed code, browser, and desktop sandboxes with custom images and E2B-compatible interfaces. Windows desktop and GPU sandbox types are available.',
  },
  'volcengine-vefaas': {
    name: 'Volcengine veFaaS Cloud Sandbox',
    owner: 'Volcengine',
    relation: 'VCI Agent Sandbox is Volcengine’s Kubernetes integration and is listed separately.',
    commercialRelation: 'Managed product operated by Volcengine Function as a Service.',
    license: 'Managed product',
    isolation: 'Vendor-managed isolated container environment',
    selfHosted: 'No',
    summary: 'An on-demand API for creating, pausing, and resuming code, browser, and custom-image sandboxes. The envd integration adds E2B-compatible command and file access.',
  },
  'volcengine-vci': {
    name: 'Volcengine VCI Agent Sandbox',
    owner: 'Volcengine',
    relation: 'Builds on the Kubernetes SIG Apps Agent Sandbox project with a VKE add-on and the VCI execution environment.',
    commercialRelation: 'Managed VKE and VCI integration. The upstream Kubernetes Agent Sandbox project is listed separately.',
    license: 'Cloud product terms',
    isolation: 'VCI uses Kata Containers for VM-level isolation',
    selfHosted: 'This integration requires VKE and VCI',
    summary: 'Kubernetes CRDs and E2B-compatible APIs manage sandbox warm pools, snapshots, pause, and resume.',
  },
  'openkruise-agents': {
    owner: 'OpenKruise maintainers',
    relation: 'The control plane, runtime, and Helm deployment stack can be self-hosted on Kubernetes.',
    commercialRelation: 'Open-source subproject of OpenKruise, a CNCF project.',
    isolation: 'Depends on the Kubernetes configuration and execution backend',
    selfHosted: 'Yes',
    summary: 'Manages sandbox lifecycle, warm pools, snapshots, and network policy on Kubernetes through CRDs and E2B-compatible APIs. Command and file access require the agent-runtime component.',
  },
  nono: {
    relation: 'The CLI and SDK are Apache-2.0 licensed. The local OS kernel enforces access policies.',
    commercialRelation: 'Open-source local execution runtime maintained by nolabs and community contributors.',
    isolation: 'Process-level isolation with Linux Landlock or macOS Seatbelt',
    selfHosted: 'Runs locally',
    summary: 'A CLI and SDK for locally restricting processes. It provides filesystem access policies and outbound network controls.',
  },
  firecracker: {
    relation: 'An open-source microVM VMM maintained by AWS; it is an isolation substrate, not an Agent Sandbox platform.', selfHosted: 'Yes',
    summary: 'Provides a VMM, minimal device model, and jailer, but no Agent API, image service, scheduler, policy, or reclamation control plane.',
  },
  kata: {
    relation: 'A community open-source isolation runtime commonly consumed by higher-level sandboxes through Kubernetes RuntimeClass.', isolation: 'Lightweight VM', selfHosted: 'Yes',
    summary: 'Runs OCI/Kubernetes workloads inside lightweight VMs; it does not include Agent-facing command/file APIs or a fleet control plane.',
  },
  gvisor: {
    relation: 'An open-source application kernel maintained by Google; it is not a complete VM or Agent Sandbox platform.', isolation: 'User-space application kernel', selfHosted: 'Yes',
    summary: 'Reduces direct workload contact with the host kernel and is often used for high-density container isolation.',
  },
  bubblewrap: {
    owner: 'containers community', relation: 'A Linux process sandbox primitive wrapped by higher-level runtimes such as SRT.', license: 'LGPL-2.0-or-later', isolation: 'Linux namespaces / process policy', selfHosted: 'Local',
    summary: 'A Linux namespace sandbox primitive with no Agent lifecycle, independent kernel, or multi-tenant fleet.',
  },
  seatbelt: {
    owner: 'Apple OS capability', relation: 'A macOS process-policy mechanism with no shared repository, governance, or license relationship to bubblewrap.', license: 'Operating-system capability', isolation: 'macOS process sandbox policy',
    summary: 'A macOS process sandbox mechanism consumed by higher-level runtimes; it is not an Agent-facing provider.',
  },
}

export function localizeTaxonomy(entries, category, language) {
  if (language === 'zh') return entries
  return entries.map((entry) => ({ ...entry, ...taxonomyCopy.en[category][entry.id] }))
}

export function localizeItems(items, language) {
  if (language === 'zh') return items
  return items.map((item) => {
    const translated = itemCopyEn[item.id] ?? {}
    return { ...item, ...translated, commercialRelation: translated.commercialRelation ?? translated.relation ?? item.commercialRelation }
  })
}
