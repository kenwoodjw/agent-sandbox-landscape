import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, statSync } from 'node:fs'
import { capabilities, deliveries, governanceModels, items, ossSurfaces, roles, substrates } from '../src/data.js'
import { defaultLanguage, itemCopyEn, localizeItems, localizeTaxonomy, uiCopy } from '../src/i18n.js'

test('landscape entries have valid roles, governance, multi-delivery, and evidence', () => {
  const ids = new Set()
  const governanceIds = new Set(governanceModels.map((item) => item.id))
  const roleIds = new Set(roles.map((item) => item.id))
  const deliveryIds = new Set(deliveries.map((item) => item.id))
  const capabilityIds = new Set(capabilities.map((item) => item.id))
  const ossIds = new Set(ossSurfaces.map((item) => item.id))

  for (const item of items) {
    assert.ok(!ids.has(item.id), `duplicate id: ${item.id}`)
    ids.add(item.id)
    assert.ok(governanceIds.has(item.governance), `invalid governance: ${item.name}`)
    assert.ok(roleIds.has(item.role), `invalid role: ${item.name}`)
    assert.ok(item.deliveries.length > 0, `missing delivery: ${item.name}`)
    assert.ok(item.deliveries.every((id) => deliveryIds.has(id)), `invalid delivery: ${item.name}`)
    assert.ok(item.capabilities.every((id) => capabilityIds.has(id)), `invalid capability: ${item.name}`)
    assert.ok(item.oss.every((id) => ossIds.has(id)), `invalid OSS surface: ${item.name}`)
    assert.match(item.source, /^https:\/\//)
    assert.match(item.lastVerifiedAt, /^\d{4}-\d{2}-\d{2}$/)
    const verificationDate = new Date(item.lastVerifiedAt)
    assert.ok(Number.isFinite(verificationDate.getTime()), `invalid verification date: ${item.name}`)
    assert.equal(verificationDate.toISOString().slice(0, 10), item.lastVerifiedAt)
  }
})

test('GitHub shortcuts point to repository roots and retain the same target in both languages', () => {
  const entries = [...items, ...substrates]
  const localized = localizeItems(entries, 'en')
  for (const [index, item] of entries.entries()) {
    assert.equal(localized[index].repo, item.repo)
    if (item.repo) assert.match(item.repo, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/, item.name)
  }
  const repository = id => items.find(item => item.id === id).repo
  assert.equal(repository('e2b'), 'https://github.com/e2b-dev/E2B')
  assert.equal(repository('e2b-infra'), 'https://github.com/e2b-dev/runtime')
})

test('governance does not use unknown as a synonym for community governance', () => {
  assert.deepEqual(new Set(items.map((item) => item.governance)), new Set(governanceModels.map((item) => item.id)))
  assert.ok(items.some((item) => item.origin), 'at least one lineage case is required')
  assert.ok(items.some((item) => item.governance === 'unknown'))
  assert.ok(items.some((item) => item.governance === 'foundation-sig'))
  assert.ok(!items.some((item) => item.role === 'substrate'))
  assert.deepEqual(new Set(substrates.map((item) => item.id)), new Set(['firecracker', 'kata', 'gvisor', 'bubblewrap', 'seatbelt']))
})

test('English is the default and every landscape entry has complete English copy', () => {
  assert.equal(defaultLanguage, 'en')
  assert.ok(uiCopy.en.searchPlaceholder)

  const localized = localizeItems(items, 'en')
  assert.equal(localized.length, items.length)

  for (const item of localized) {
    assert.ok(itemCopyEn[item.id], `missing English copy: ${item.id}`)
    for (const field of ['name', 'owner', 'relation', 'commercialRelation', 'license', 'isolation', 'selfHosted', 'summary']) {
      assert.ok(item[field], `missing English ${field}: ${item.id}`)
      assert.doesNotMatch(item[field], /[\u3400-\u9fff]/, `English ${field} contains Chinese text: ${item.id}`)
    }
  }

  for (const item of localizeItems(substrates, 'en')) {
    for (const field of ['name', 'owner', 'license', 'isolation', 'summary']) {
      assert.ok(item[field], `missing English substrate ${field}: ${item.id}`)
      assert.doesNotMatch(item[field], /[\u3400-\u9fff]/, `English substrate ${field} contains Chinese text: ${item.id}`)
    }
  }
})

test('taxonomy labels localize to English without changing stable ids', () => {
  for (const [entries, category] of [[governanceModels, 'governanceModels'], [roles, 'roles'], [deliveries, 'deliveries'], [capabilities, 'capabilities'], [ossSurfaces, 'ossSurfaces']]) {
    const localized = localizeTaxonomy(entries, category, 'en')
    assert.deepEqual(localized.map((entry) => entry.id), entries.map((entry) => entry.id))
    assert.ok(localized.every((entry) => entry.label && !/[\u3400-\u9fff]/.test(entry.label)))
  }
})

test('every project and substrate has a local icon asset', () => {
  for (const item of [...items, ...substrates]) {
    assert.match(item.icon, /^\/icons\/[a-z0-9-]+\.png$/)
    const icon = new URL(`../public${item.icon}`, import.meta.url)
    assert.ok(existsSync(icon), `missing icon: ${item.id}`)
    assert.ok(statSync(icon).size > 100, `empty icon: ${item.id}`)
  }
})
