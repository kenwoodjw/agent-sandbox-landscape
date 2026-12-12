// Map captions only. Search, accessible names and details use the full project name.
const captions = {
  'docker-sandboxes': 'Docker',
  quicksand: 'Quicksand',
  'k8s-agent-sandbox': 'K8s Agent Sandbox',
  scitix: 'Scitix Sandbox',
  openshell: 'OpenShell',
  runloop: 'Runloop',
  modal: 'Modal',
  blaxel: 'Blaxel',
  codesandbox: 'CodeSandbox',
  vercel: 'Vercel',
  cloudflare: 'Cloudflare',
  'cloud-run': 'Cloud Run',
  'aws-agentcore': 'AgentCore',
  'azure-sessions': 'Azure Sessions',
  'openai-containers': 'OpenAI Containers',
  'azure-sandboxes': 'Azure Sandboxes',
  'langsmith-sandboxes': 'LangSmith',
  'deno-sandbox': 'Deno',
  northflank: 'Northflank',
  beam: 'Beam',
  'aws-lambda-microvms': 'Lambda MicroVMs',
  'gemini-enterprise-sandbox': 'Gemini Enterprise',
  koyeb: 'Koyeb',
  'namespace-devboxes': 'Namespace',
  'openkruise-agents': 'OpenKruise',
}

const localizedCaptions = {
  'baidu-ax': { zh: '百度 AX', en: 'Baidu AX' },
  'tencent-ags': { zh: '腾讯云 AGS', en: 'Tencent AGS' },
  'volcengine-vefaas': { zh: '火山引擎 veFaaS', en: 'Volcengine veFaaS' },
  'volcengine-vci': { zh: '火山引擎 VCI', en: 'Volcengine VCI' },
}

export function mapName(item, language) {
  return localizedCaptions[item.id]?.[language] ?? captions[item.id] ?? item.name
}
