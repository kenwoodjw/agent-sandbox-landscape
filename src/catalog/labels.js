export const locations = [
  { id: 'hosted', zh: '厂商云服务', en: 'Hosted service' },
  { id: 'local', zh: '本地运行', en: 'Local' },
  { id: 'self-hosted', zh: '自托管', en: 'Self-hosted' },
  { id: 'byoc', zh: '自有云账号', en: 'Bring your own cloud' },
]
export const locationLabel = (id, lang) => locations.find(item => item.id === id)?.[lang] ?? id

export const features = [
  { id: 'commands', zh: '运行代码和命令', en: 'Run code and commands' },
  { id: 'files', zh: '读取和修改文件', en: 'Read and edit files' },
  { id: 'ports', zh: '访问端口或预览应用', en: 'Access ports or preview apps' },
  { id: 'snapshots', zh: '保存环境快照', en: 'Save a snapshot' },
  { id: 'network-policy', zh: '限制网络访问', en: 'Restrict network access' },
]

export const categories = {
  platform: { zh: '沙箱平台', en: 'Sandbox platforms', zhHelp: '创建和管理可编程沙箱', enHelp: 'Create and manage programmable sandboxes' },
  orchestrator: { zh: '沙箱编排', en: 'Orchestrators', zhHelp: '调度、分配与回收沙箱', enHelp: 'Schedule, allocate, and recycle sandboxes' },
  runtime: { zh: '执行运行时', en: 'Runtimes', zhHelp: '在独立环境中运行程序', enHelp: 'Run programs inside a sandbox' },
  integrated: { zh: '内建执行环境', en: 'Built-in environments', zhHelp: '模型或云平台内置的执行工具', enHelp: 'Execution built into AI and cloud services' },
  appliance: { zh: '工作区镜像', en: 'Workspace images', zhHelp: '预装工具的工作环境', enHelp: 'Preconfigured workspaces' },
}
