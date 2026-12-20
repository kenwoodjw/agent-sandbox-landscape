import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { items } from '../src/data.js'
import { trackVersions } from '../scripts/track-versions.mjs'
import { versionSource } from '../scripts/version-sources.mjs'

const find = id => items.find(item => item.id === id)
const projects = (...ids) => ids.map(find)
const response = body => Response.json(body)
const releases = (...versions) => versions.map(tag_name => ({ tag_name, published_at: '2026-01-02T00:00:00Z' }))
const scan = (values, previous, checkedAt) => trackVersions(projects('opensandbox'), previous, {
  request: async () => response(releases(...values)), checkedAt,
})

test('the published snapshot covers the current catalog with unique, source-linked observations', async () => {
  const url = new URL('../public/benchmarks/versions.json', import.meta.url)
  const snapshot = JSON.parse(await readFile(url, 'utf8'))
  assert.equal(snapshot.schemaVersion, 1)
  assert.deepEqual(snapshot.projects.map(row => row.id).sort(), items.map(item => item.id).sort())
  for (const row of snapshot.projects) {
    assert.equal(row.source, versionSource(find(row.id)).source)
    assert.equal(new Set(row.history.map(entry => entry.version)).size, row.history.length)
    if (row.status === 'ok') assert.ok(row.history.some(entry => entry.version === row.version))
    for (const record of row.history) {
      assert.equal(new URL(record.url).protocol, 'https:')
      assert.ok(Date.parse(record.observedAt) <= Date.parse(snapshot.checkedAt))
    }
  }
})

test('the tracked component corresponds to the tested runtime or an explicitly scoped SDK or upstream', () => {
  assert.equal(versionSource(find('anthropic-srt')).component, '@anthropic-ai/sandbox-runtime')
  assert.equal(versionSource(find('nono')).component, 'nolabs-ai/nono')
  assert.equal(versionSource(find('e2b')).kind, 'sdk')
  assert.equal(versionSource(find('gke')).kind, 'upstream')
  assert.equal(versionSource(find('cloud-run')).kind, 'untracked')
})

test('stable versions are compared numerically, exclude mixed components and retain a deduplicated history', async () => {
  const first = await scan(['v1.0.1', '1.0.2', 'release-1.0.3', '1.0.4', 'v1.0.5', '1.0.9', '1.0.10', 'v1.0.10',
    'release-2.0.1-rc.1', 'sdks/sandbox/go/v5.0.0', 'kernel-release-20261216-1'], null, '2026-01-03T00:00:00Z')
  assert.equal(first.projects[0].version, '1.0.10')
  assert.deepEqual(first.projects[0].history.map(release => release.version), ['1.0.3', '1.0.4', '1.0.5', '1.0.9', '1.0.10'])
  const previous = structuredClone(first)
  const second = await scan(['release-1.0.10', 'v1.0.12', '1.0.11'], first, '2026-01-04T00:00:00Z')
  assert.deepEqual(first, previous)
  assert.equal(second.projects[0].history.length, first.projects[0].history.length + 2)
  assert.equal(second.projects[0].history[0].observedAt, first.checkedAt)
  assert.deepEqual(second.projects[0].history.slice(-2).map(v => v.version), ['1.0.11', '1.0.12'])
  assert.equal(second.projects[0].url, 'https://github.com/opensandbox-group/OpenSandbox/releases/tag/v1.0.12')
  assert.equal(second.projects[0].publishedAt, '2026-01-02T00:00:00.000Z')
  const third = await scan(['v1.0.12'], second)
  assert.deepEqual(third.projects[0].history, second.projects[0].history)
})

test('rate limits, temporary outages and invalid responses cannot clear past measurements or expose secrets', async () => {
  const baseline = await scan(['v2.1.0'])
  for (const request of [
    async () => new Response('private response', { status: 429 }),
    async () => { throw new Error('private error') },
    async () => response({ private: true }),
  ]) {
    const { projects: [result] } = await trackVersions(projects('opensandbox'), baseline, { request })
    assert.equal(result.status, 'error')
    assert.equal(result.version, '2.1.0')
    assert.deepEqual(result.history, baseline.projects[0].history)
    assert.ok(!JSON.stringify(result).includes('private'))
  }
  await assert.rejects(trackVersions([], { schemaVersion: 2 }), /schema/)
})

test('GitHub tag fallback excludes draft and pre-release tags, caches shared sources and preserves scope', async () => {
  const urls = []
  const request = async (url, options) => {
    urls.push(url)
    assert.equal(options.headers.Authorization, 'Bearer test')
    assert.equal(options.redirect, 'error')
    if (url.includes('/releases?')) return response([{ tag_name: 'v9.0.0', draft: true }, { tag_name: 'v2.0.0', prerelease: true }])
    return response(['v9.0.0', 'v2.0.0', 'v2.0.1-alpha', 'v1.7.0'].map(name => ({ name })))
  }
  const { projects: [upstream, gke, untracked] } = await trackVersions(projects('k8s-agent-sandbox', 'gke', 'cloud-run'), null,
    { request, token: 'test' })
  assert.equal(urls.length, 2)
  assert.equal(upstream.kind, 'tag')
  assert.equal(upstream.version, '1.7.0')
  assert.equal(upstream.publishedAt, null)
  assert.equal(gke.kind, 'upstream')
  assert.equal(gke.url, upstream.url)
  assert.equal(untracked.status, 'untracked')
})

test('registry requests omit GitHub credentials and ignore prereleases and yanked files', async () => {
  const request = async (url, options) => {
    assert.equal(options.headers.Authorization, undefined)
    if (url.includes('npmjs.org')) return response({
      'dist-tags': { latest: '0.10.1' },
      versions: { '0.10.2': {}, '0.10.1': {}, '0.9.2': { deprecated: 'old' } },
      time: { '0.10.1': '2026-01-01T00:00:00Z' },
    })
    return response({ releases: { '1.0.0b3': [{}], '1.1.0': [{ yanked: true }], '0.3.1': [{ upload_time_iso_8601: '2026-01-03T00:00:00Z' }] } })
  }
  const { projects: [srt, e2b] } = await trackVersions(projects('anthropic-srt', 'e2b'), null, { request, token: 'test' })
  assert.equal(srt.version, '0.10.1')
  assert.equal(srt.url, 'https://www.npmjs.com/package/@anthropic-ai/sandbox-runtime/v/0.10.1')
  assert.equal(srt.history.length, 1)
  assert.equal(e2b.version, '0.3.1')
  assert.equal(e2b.publishedAt, '2026-01-03T00:00:00.000Z')
  const empty = await trackVersions(projects('e2b'), null, { request: async () => response({ releases: { '1.0.0b3': [{}] } }) })
  assert.equal(empty.projects[0].status, 'no-release')
  assert.equal(empty.projects[0].version, null)
})
