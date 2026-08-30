export const defaultLanguage = 'en'

export const uiCopy = {
  en: {
    tagline: 'Commercial products, open source projects, and who really governs them.',
    metaDescription: 'An interactive landscape of commercial and open-source Agent Sandbox infrastructure and governance.',
    searchPlaceholder: 'Search names, vendors, or isolation…',
    searchLabel: 'Search sandboxes',
    viewSwitcher: 'Switch view',
    gridView: 'Grid view',
    cardView: 'Card view',
    languageSwitcher: 'Switch language',
    researchReport: 'View research report',
    filters: 'Landscape filters',
    ownership: 'Ownership',
    layer: 'Layer',
    ownershipFilter: 'Filter by ownership',
    layerFilter: 'Filter by technical layer',
    viewDetails: (name) => `View ${name} details`,
    currentGovernance: 'Current governance / vendor',
    origin: 'Origin',
    technicalLayer: 'Technical layer',
    delivery: 'Delivery model',
    isolation: 'Isolation',
    selfHosted: 'Self-hostable',
    status: 'Status',
    relationTitle: 'How to read ownership',
    relationWithOrigin: 'Record origin separately from current governance',
    relationWithoutOrigin: 'Repository stewardship and commercial product relationship',
    initiatedEvolved: 'initiated / evolved',
    maintainsProvides: 'maintains / provides',
    officialRepo: 'Official repository',
    primarySource: 'Primary source',
    noResults: 'No matching sandbox',
    noResultsDescription: 'Try a shorter query or clear the ownership and layer filters.',
    clearFilters: 'Clear all filters',
    visible: (count) => `${count} visible`,
    dataAsOf: 'Data as of 2026-08-30',
    lineageLegend: 'Origin / evolution does not imply current ownership',
    entries: 'ENTRIES',
  },
  zh: {
    tagline: '厂商产品、开源项目与真实归属，一图看清',
    metaDescription: 'Agent Sandbox 厂商产品、开源项目与治理关系交互式 landscape。',
    searchPlaceholder: '搜索名称、厂商、隔离方式…',
    searchLabel: '搜索 Sandbox',
    viewSwitcher: '视图切换',
    gridView: 'Grid 视图',
    cardView: 'Card 视图',
    languageSwitcher: '切换语言',
    researchReport: '查看研究报告',
    filters: 'Landscape 筛选器',
    ownership: '归属',
    layer: '层级',
    ownershipFilter: '按归属筛选',
    layerFilter: '按技术层级筛选',
    viewDetails: (name) => `查看 ${name} 详情`,
    currentGovernance: '当前治理 / 厂商',
    origin: '起源',
    technicalLayer: '技术层级',
    delivery: '交付方式',
    isolation: '隔离',
    selfHosted: '可自托管',
    status: '状态',
    relationTitle: '归属关系怎么读',
    relationWithOrigin: '起源与当前治理需要分开记录',
    relationWithoutOrigin: '仓库维护与商业产品关系',
    initiatedEvolved: '发起 / 演化',
    maintainsProvides: '维护 / 提供',
    officialRepo: '官方仓库',
    primarySource: '一手来源',
    noResults: '没有匹配的 Sandbox',
    noResultsDescription: '尝试缩短关键词，或清除归属与层级筛选。',
    clearFilters: '清除全部筛选',
    visible: (count) => `${count} 个可见`,
    dataAsOf: '数据截至 2026-08-30',
    lineageLegend: '起源 / 演化，不代表当前归属',
    entries: '条目',
  },
}

export const taxonomyCopy = {
  en: {
    ownerships: {
      vendor: { label: 'Vendor product', short: 'Commercial', description: 'Managed product or closed control plane; an open-source SDK does not make the platform open source.' },
      'vendor-oss': { label: 'Vendor-maintained OSS', short: 'Vendor OSS', description: 'The code is open source, while the repository and primary maintenance remain with a vendor engineering organization.' },
      'commercial-oss': { label: 'Commercial-team OSS', short: 'Team OSS', description: 'A commercial team offers cloud services, enterprise features, or support around the open-source project.' },
      community: { label: 'Community / independent', short: 'Community', description: 'Governed by a foundation, SIG, independent organization, or an entity not verified by primary sources.' },
    },
    layers: {
      platform: { label: 'Agent-facing platform', filterLabel: 'Full platform', note: 'Commands, files, ports, snapshots, and Agent SDKs' },
      control: { label: 'Lifecycle control plane', filterLabel: 'Control plane', note: 'Creation, scheduling, pooling, policy, and reclamation' },
      runtime: { label: 'Execution runtime', filterLabel: 'Runtime / SDK', note: 'Local or embedded execution environment and policy layer' },
      substrate: { label: 'Isolation substrate', filterLabel: 'Isolation substrate', note: 'A lower-level boundary rather than a complete sandbox platform' },
    },
    deliveries: {
      local: { label: 'Local / embedded' },
      'self-hosted': { label: 'Self-hosted' },
      byoc: { label: 'BYOC' },
      saas: { label: 'Managed SaaS' },
      'cloud-native': { label: 'Cloud-native' },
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
    owner: 'BoxLite team', relation: 'An Apache-2.0 open-source runtime backed by a commercial team.', selfHosted: 'Yes',
    summary: 'An embeddable, cross-platform microVM library with OCI images, snapshots, and forks.',
  },
  microsandbox: {
    owner: 'SuperRad GitHub organization', relation: 'The maintaining organization is clear; an independent legal entity is not confirmed by governance documents.', selfHosted: 'Yes',
    summary: 'A local-first SDK/CLI microVM runtime for desktop agents, CI, and embedded use cases.',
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
    summary: 'Provides Sandbox CRDs, Claims, Templates, and WarmPools; it is not a complete command-and-file platform.',
  },
  'agent-substrate': {
    origin: 'Initiated by a Google team', relation: 'Publicly initiated by a Google team; the README explicitly says it is not an officially supported Google product.', selfHosted: 'Yes',
    summary: 'Actor and sandbox scheduling, suspend/resume, and state migration for high-density, long-lived agents and RL workloads.',
  },
  'e2b-infra': {
    relation: 'Vendor-maintained open-source infrastructure for E2B Cloud; self-hosting carries a substantial operations burden.', selfHosted: 'Yes',
    summary: 'Deployable E2B-style templates, orchestration, and Firecracker execution infrastructure.',
  },
  sandbox0: {
    relation: 'A commercial team maintains the open-source control plane and also offers Sandbox0 Cloud.', isolation: 'runc / gVisor, depending on configuration', selfHosted: 'Yes',
    summary: 'A Kubernetes-native control and data plane focused on persistent volumes, checkpoints, egress, and credential boundaries.',
  },
  'agent-sandbox-org': {
    relation: 'The repository organization is verifiable; the legal entity behind it is not confirmed by primary sources.', selfHosted: 'Yes',
    summary: 'E2B-compatible REST/MCP APIs and a Kubernetes lifecycle; isolation strength depends on RuntimeClass.',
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
    summary: 'A gateway and policy engine covering network, file, process, and inference policies; driver isolation strength varies.',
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
    relation: 'The TypeScript SDK is MIT licensed; that does not make the managed microVM platform open source.', license: 'MIT SDK; closed platform', selfHosted: 'No',
    summary: 'Supports hibernation, forks, memory snapshots, Git persistence, and preview URLs.',
  },
  sprites: {
    relation: 'The managed platform is closed source. A future local open-source runtime has been mentioned, but is not currently self-hostable.', license: 'Managed product', isolation: 'Persistent Linux VM', selfHosted: 'No',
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
    owner: 'Open-source community / Apple OS capabilities', relation: 'OS-level process sandbox primitives wrapped by higher-level runtimes such as SRT.', license: 'Mixed', selfHosted: 'Local',
    summary: 'Local process controls for files, syscalls, and networking; no independent kernel or multi-tenant fleet.',
  },
}

export function localizeTaxonomy(entries, category, language) {
  if (language === 'zh') return entries
  return entries.map((entry) => ({ ...entry, ...taxonomyCopy.en[category][entry.id] }))
}

export function localizeItems(items, language) {
  if (language === 'zh') return items
  return items.map((item) => ({ ...item, ...itemCopyEn[item.id] }))
}
