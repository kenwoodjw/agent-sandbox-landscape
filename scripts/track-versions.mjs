import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { items } from '../src/data.js'
import { versionSource } from './version-sources.mjs'

const destination = fileURLToPath(new URL('../public/benchmarks/versions.json', import.meta.url))

// Require a whole release number. For example, the OpenSandbox repo also ships
// sdks/sandbox/go/vX.Y.Z, and CubeSandbox ships kernel-release-YYYYMMDD-N.
const stable = value => typeof value === 'string' && /^(?:v|release-)?(\d+(?:\.\d+){1,3})$/.exec(value)?.[1]
const compareVersion = new Intl.Collator('en', { numeric: true }).compare
const byVersion = (a, b) => compareVersion(a.version, b.version)
const iso = value => typeof value === 'string' && Number.isFinite(Date.parse(value)) ? new Date(value).toISOString() : null

async function getJSON(url, request, token) {
  const headers = { Accept: 'application/json' }
  if (new URL(url).origin === 'https://api.github.com' && token) headers.Authorization = 'Bearer ' + token
  const response = await request(url, { headers, redirect: 'error', signal: AbortSignal.timeout(20000) })
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response.json()
}

async function githubVersions({ component, kind }, read) {
  const api = 'https://api.github.com/repos/' + component
  const repo = 'https://github.com/' + component
  const releases = await read(api + '/releases?per_page=50')
  const versions = releases.flatMap(release => {
    const version = stable(release.tag_name)
    if (!version || release.draft || release.prerelease) return []
    return [{ version, kind, url: repo + '/releases/tag/' + release.tag_name, publishedAt: iso(release.published_at) }]
  })
  if (versions.length) return versions

  // Never reintroduce a release explicitly marked as prerelease through its tag.
  const excluded = new Set(releases.map(release => stable(release.tag_name)))
  const tags = await read(api + '/tags?per_page=100')
  return tags.flatMap(tag => {
    const version = stable(tag.name)
    if (!version || excluded.has(version)) return []
    return [{ version, kind: kind === 'release' ? 'tag' : kind, url: repo + '/tree/' + tag.name, publishedAt: null }]
  })
}

async function packageVersions({ registry, component, kind, source }, read) {
  if (registry === 'npm') {
    const pkg = await read('https://registry.npmjs.org/' + component.replace('/', '%2f'))
    const latest = pkg['dist-tags']?.latest
    // Avoid reporting experimental dist-tags as the stable release.
    return Object.keys(pkg.versions).flatMap(version => {
      if (stable(version) !== version || pkg.versions[version].deprecated) return []
      if (stable(latest) && compareVersion(version, latest) > 0) return []
      return [{ version, kind, url: source + '/v/' + version, publishedAt: iso(pkg.time?.[version]) }]
    })
  }
  const pkg = await read('https://pypi.org/pypi/' + component + '/json')
  return Object.entries(pkg.releases).flatMap(([version, files]) => {
    if (stable(version) !== version) return []
    const active = files.filter(file => !file.yanked)
    if (!active.length) return []
    const publishedAt = active.map(file => iso(file.upload_time_iso_8601)).filter(Boolean).sort()[0] ?? null
    return [{ version, kind, url: source + version + '/', publishedAt }]
  })
}

async function observe(item, previous, observedAt, read) {
  const spec = versionSource(item)
  const { registry, component, kind, source } = spec
  const base = { id: item.id, kind, component, source, version: null, url: null, publishedAt: null, history: [] }
  if (!registry) return { ...base, status: 'untracked' }

  // Do not mix an SDK's version series with that of a different component.
  const last = previous?.source === source ? previous : base
  let candidates
  try {
    candidates = await (registry === 'github' ? githubVersions(spec, read) : packageVersions(spec, read))
  } catch (error) {
    // Persist a stable error code, not server payloads, credentials or stack traces.
    const reason = /^HTTP \d{3}$/.test(error.message) ? error.message : 'request-failed'
    return { ...last, status: 'error', error: reason }
  }

  if (!candidates.length) return { ...last, status: 'no-release', error: undefined }
  const sorted = [...new Map(candidates.map(release => [release.version, release])).values()].sort(byVersion)
  const latest = sorted.at(-1)
  const history = [...last.history]
  const seen = new Set(history.map(record => record.version))
  // Start with five catalogued releases. Preserve all subsequently observed
  // versions, even when several were published between two scheduled scans.
  const recent = last.version ? sorted.filter(release => byVersion(release, last) > 0) : sorted.slice(-5)
  for (const release of recent) {
    if (seen.has(release.version)) continue
    history.push({ ...release, observedAt })
    seen.add(release.version)
  }
  return { ...base, ...latest, status: 'ok', history }
}

export async function trackVersions(catalog, previous, { request = fetch, checkedAt = new Date().toISOString(), token } = {}) {
  if (previous && (previous.schemaVersion !== 1 || !Array.isArray(previous.projects))) throw new Error('Unexpected version history schema')
  const prior = new Map(previous?.projects.map(entry => [entry.id, entry]))
  // GitHub responses can be shared by projects referencing the same repo
  // without retaining the large raw package registries for the whole scan.
  const github = new Map()
  const read = url => {
    if (!url.startsWith('https://api.github.com/')) return getJSON(url, request)
    if (!github.has(url)) github.set(url, getJSON(url, request, token))
    return github.get(url)
  }
  const projects = []
  // Bound memory and concurrent requests to shared APIs.
  for (let i = 0; i < catalog.length; i += 3) {
    const batch = catalog.slice(i, i + 3)
    projects.push(...await Promise.all(batch.map(item => observe(item, prior.get(item.id), checkedAt, read))))
  }
  return { schemaVersion: 1, checkedAt, projects }
}

async function main() {
  let previous
  try {
    previous = JSON.parse(await readFile(destination, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  const results = await trackVersions(items, previous, { token: process.env.GITHUB_TOKEN })
  const count = status => results.projects.filter(project => project.status === status).length
  console.log(results.checkedAt, ...['ok', 'no-release', 'untracked', 'error'].map(status => status + '=' + count(status)))
  for (const project of results.projects.filter(p => p.status === 'error')) console.warn(project.id, project.error)
  if (!count('ok')) throw new Error('No stable versions retrieved. Previous file left intact.')
  await mkdir(dirname(destination), { recursive: true })
  const temp = destination + '.' + process.pid + '.tmp'
  await writeFile(temp, JSON.stringify(results, null, 2) + '\n')
  await rename(temp, destination)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
