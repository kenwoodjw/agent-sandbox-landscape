// A package release belongs to that package, never to the provider's hosted service.
// Pin a specific package for monorepos whose releases mix unrelated components.
const packages = {
  quicksand: ['pypi', 'quick-sandbox', 'release'],
  'anthropic-srt': ['npm', '@anthropic-ai/sandbox-runtime', 'release'],
  e2b: ['pypi', 'e2b'],
  daytona: ['pypi', 'daytona'],
  runloop: ['pypi', 'runloop-api-client'],
  modal: ['pypi', 'modal'],
  blaxel: ['npm', '@blaxel/core'],
  sprites: ['npm', '@fly/sprites'],
  vercel: ['npm', '@vercel/sandbox'],
  cloudflare: ['npm', '@cloudflare/sandbox'],
  'aws-agentcore': ['pypi', 'bedrock-agentcore'],
  'azure-sandboxes': ['pypi', 'azure-containerapps-sandbox'],
  'langsmith-sandboxes': ['pypi', 'langsmith'],
  'deno-sandbox': ['npm', '@deno/sandbox'],
  northflank: ['pypi', 'northflank'],
  beam: ['pypi', 'beam-client'],
  beta9: ['pypi', 'beta9'],
  koyeb: ['pypi', 'koyeb-sdk'],
  'namespace-devboxes': ['npm', '@namespacelabs/sdk'],
  superserve: ['npm', '@superserve/sdk'],
}

export function versionSource(item) {
  const pkg = packages[item.id]
  if (pkg) {
    const [registry, component, kind = 'sdk'] = pkg
    const source = registry === 'npm'
      ? 'https://www.npmjs.com/package/' + component
      : 'https://pypi.org/project/' + component + '/'
    return { registry, component, kind, source }
  }
  const repo = item.id === 'docker-sandboxes' ? 'https://github.com/docker/sbx-releases' : item.repo
  const component = repo?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/?$/)?.[1]
  if (!component) return { registry: null, component: null, kind: 'untracked', source: null }

  // GKE integrates the upstream Kubernetes project. Its releases do not version GKE.
  const kind = item.id === 'gke' ? 'upstream' : ['codesandbox', 'agentbay'].includes(item.id) ? 'sdk' : 'release'
  return { registry: 'github', component, kind, source: 'https://github.com/' + component + '/releases' }
}
