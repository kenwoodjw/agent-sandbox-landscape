import test from 'node:test'
import assert from 'node:assert/strict'
import { governanceModels, items, roles } from '../src/data.js'
import { englishItems, filterCatalog, landscapeGroups, recordedSurfaces, comparisonLimit } from '../src/catalog/discovery.js'
import { mapName } from '../src/catalog/mapNames.js'
import { summaries } from '../src/catalog/summaries.js'
import { categories, locations, features } from '../src/catalog/labels.js'
import { readUrlState, writeUrlState, viewHref } from '../src/url-state.js'

const defaults = { language: 'en', view: 'grid' }
test('report links preserve language and accent, allow project search and return to the map', t => {
  const location = new URL('http://localhost/')
  globalThis.window = { location }
  t.after(() => { delete globalThis.window })
  for (const view of ['benchmarks', 'versions', 'methods', 'grid']) {
    const query = view === 'versions' ? 'nono 0.83.0' : ''
    location.href = new URL(viewHref(view, { language: 'zh', palette: 'iris' }, query), location).href
    const state = readUrlState(defaults)
    assert.equal(state.view, view)
    assert.equal(state.language, 'zh')
    assert.equal(state.palette, 'iris')
    assert.equal(state.query, query)
  }
  assert.equal(viewHref('grid', defaults), '/')
})

const explore = (options = {}, entries = items) => filterCatalog(entries, {
  role: 'all', delivery: 'all', steward: 'all', oss: 'all', query: '', ...options,
})

test('each map places every visible project in exactly one nonempty group', () => {
  for (const field of ['role', 'governance']) {
    for (const visible of [items, englishItems, explore({ delivery: 'local' }).results, []]) {
      const groups = landscapeGroups(visible, field, roles, governanceModels)
      const ids = groups.flatMap(({ group, entries }) => {
        assert.ok(entries.length > 0)
        assert.ok(entries.every(project => project[field] === group.id))
        return entries.map(project => project.id)
      })
      assert.deepEqual(ids.sort(), visible.map(project => project.id).sort())
    }
  }
})

test('overview captions are distinct and searchable across languages', () => {
  for (const [language, projects] of [['zh', items], ['en', englishItems]]) {
    const names = projects.map(project => mapName(project, language))
    assert.equal(new Set(names).size, projects.length)
    names.forEach((query, index) => {
      assert.ok(explore({ query }).results.some(project => project.id === projects[index].id), query)
    })
  }
})

test('map grouping survives a shared link independently of the governance filter', t => {
  const location = new URL('http://localhost/?group=governance&governance=commercial-team&lang=zh')
  globalThis.window = { location, history: { replaceState: (_, title, path) => { location.href = new URL(path, location).href } } }
  t.after(() => { delete globalThis.window })
  const state = readUrlState(defaults)
  assert.equal(state.groupBy, 'governance')
  assert.equal(state.governanceFilter, 'commercial-team')
  writeUrlState(state, defaults)
  assert.deepEqual(readUrlState(defaults), state)
  writeUrlState({ ...state, groupBy: 'role' }, defaults)
  assert.equal(location.searchParams.has('group'), false)
  assert.equal(location.searchParams.get('governance'), 'commercial-team')
  location.searchParams.set('group', 'unrecognized')
  assert.equal(readUrlState(defaults).groupBy, 'role')
})

test('both catalog languages include a compact introduction for every project', () => {
  assert.deepEqual(Object.keys(summaries).sort(), items.map(item => item.id).sort())
  for (const item of items) {
    assert.match(summaries[item.id].zh, /[\u3400-\u9fff]/)
    assert.match(summaries[item.id].en, /[A-Za-z]/)
  }
})

test('feature filters use documented capabilities and consistent results in both languages', () => {
  for (const item of items) {
    assert.ok(categories[item.role])
    assert.ok(item.deliveries.every(id => locations.some(place => place.id === id)))
    assert.ok(features.some(feature => item.capabilities.includes(feature.id)))
  }
  for (const { id: delivery } of locations) {
    const { counts } = explore({ delivery })
    for (const { id: feature } of features) {
      const expected = items.filter(item => item.deliveries.includes(delivery) && item.capabilities.includes(feature))
      assert.equal(counts.feature[feature] ?? 0, expected.length)
      assert.deepEqual(explore({ delivery, feature }).results, expected)
      assert.deepEqual(explore({ delivery, feature }, englishItems).results.map(item => item.id), expected.map(item => item.id))
    }
  }
})

test('changing a feature preserves other selections and counts alternative filters independently', () => {
  const filters = { role: 'platform', feature: 'ports', delivery: 'self-hosted', oss: 'full-platform' }
  const { counts, results } = explore(filters)
  assert.ok(results.some(item => item.id === 'opensandbox'))
  for (const [key, options] of Object.entries(counts)) {
    for (const [id, count] of Object.entries(options)) {
      assert.equal(explore({ ...filters, [key]: id }).results.length, count)
    }
  }
})

test('search ranks names first, handles mixed-language words and keeps the same results when switching language', () => {
  assert.equal(explore({ query: ' E2B ' }).results[0].id, 'e2b')
  const filters = { query: '自托管   e2B' }
  const found = explore(filters).results
  assert.ok(found.some(item => item.id === 'cube-sandbox'))
  assert.ok(found.every(item => item.deliveries.includes('self-hosted')))
  assert.deepEqual(found.map(item => item.id), explore(filters, englishItems).results.map(item => item.id))
  assert.ok(explore({ query: '微虚拟机' }, englishItems).results.some(item => item.id === 'boxlite'))
})

test('open-source scope combines with other filters, and counts exclude the current facet', () => {
  const filters = { role: 'platform', oss: 'full-platform' }
  const { results, counts, roleCandidates } = explore(filters)
  assert.ok(results.some(item => item.id === 'opensandbox'))
  assert.ok(!results.some(item => item.id === 'e2b'))
  assert.ok(roleCandidates.some(item => item.id === 'beta9'))
  assert.equal(counts.oss.sdk, items.filter(item => item.role === 'platform' && item.oss.includes('sdk')).length)
  assert.ok(results.every(item => item.role === 'platform' && item.oss.includes('full-platform')))
  assert.deepEqual(explore({ ...filters, steward: 'vendor-controlled', delivery: 'self-hosted' }).results,
    results.filter(item => item.governance === 'vendor-controlled' && item.deliveries.includes('self-hosted')))
  assert.ok(recordedSurfaces.every(option => items.some(item => item.oss.includes(option.id))))
  assert.deepEqual(explore({ oss: 'unrecorded' }).results, items.filter(item => !item.oss.length))
})

test('links keep the shortlist independent from filters, ignore invalid IDs and cap the number of projects', t => {
  const ids = ['e2b', 'daytona', 'opensandbox', 'boxlite', 'beta9']
  const location = new URL('http://localhost/?role=platform&lang=zh&oss=full-platform&compare=invalid,e2b,' + ids.join(',') + '#opensandbox')
  globalThis.window = { location, history: { replaceState: (_state, _title, path) => { location.href = new URL(path, location).href } } }
  t.after(() => { delete globalThis.window })
  const state = readUrlState(defaults)
  assert.deepEqual(state.comparisonIds, ids.slice(0, comparisonLimit))
  assert.equal(state.ossFilter, 'full-platform')
  writeUrlState(state, defaults)
  assert.deepEqual(readUrlState(defaults), state)
  writeUrlState({ ...state, comparisonIds: [], ossFilter: 'all' }, defaults)
  assert.equal(location.searchParams.has('compare'), false)
  assert.equal(location.searchParams.has('oss'), false)
  assert.equal(location.hash, '#opensandbox')
  location.searchParams.set('oss', 'invalid')
  assert.equal(readUrlState(defaults).ossFilter, 'all')
})

test('palette links preserve catalog state and omit the default color', t => {
  const location = new URL('http://localhost/?lang=zh&role=platform&palette=ember&feature=snapshots&compare=e2b#e2b')
  globalThis.window = { location, history: { replaceState: (_, title, path) => { location.href = new URL(path, location).href } } }
  t.after(() => { delete globalThis.window })
  const state = readUrlState(defaults)
  assert.equal(state.palette, 'ember')
  assert.equal(state.featureFilter, 'snapshots')
  for (const palette of ['iris', 'berry', 'graphite', 'cobalt']) {
    writeUrlState({ ...state, palette }, defaults)
    assert.deepEqual(readUrlState(defaults), { ...state, palette })
  }
  assert.equal(location.searchParams.has('palette'), false)
  location.searchParams.set('palette', 'unknown')
  assert.equal(readUrlState(defaults).palette, 'cobalt')
  location.searchParams.set('feature', 'unknown')
  assert.equal(readUrlState(defaults).featureFilter, 'all')
  writeUrlState({ ...state, featureFilter: 'all' }, defaults)
  assert.equal(location.searchParams.has('feature'), false)
})
