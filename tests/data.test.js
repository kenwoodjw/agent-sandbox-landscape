import test from 'node:test'
import assert from 'node:assert/strict'
import { deliveries, items, layers, ownerships } from '../src/data.js'
import { defaultLanguage, itemCopyEn, localizeItems, localizeTaxonomy, uiCopy } from '../src/i18n.js'

test('landscape entries have valid unique coordinates and source evidence', () => {
  const ids = new Set()
  const ownerIds = new Set(ownerships.map((item) => item.id))
  const layerIds = new Set(layers.map((item) => item.id))
  const deliveryIds = new Set(deliveries.map((item) => item.id))

  for (const item of items) {
    assert.ok(!ids.has(item.id), `duplicate id: ${item.id}`)
    ids.add(item.id)
    assert.ok(ownerIds.has(item.ownership), `invalid ownership: ${item.name}`)
    assert.ok(layerIds.has(item.layer), `invalid layer: ${item.name}`)
    assert.ok(deliveryIds.has(item.delivery), `invalid delivery: ${item.name}`)
    assert.match(item.source, /^https:\/\//)
  }
})

test('ownership classification covers vendor and open-source governance models', () => {
  assert.deepEqual(new Set(items.map((item) => item.ownership)), new Set(ownerships.map((item) => item.id)))
  assert.ok(items.some((item) => item.origin), 'at least one lineage case is required')
})

test('English is the default and every landscape entry has complete English copy', () => {
  assert.equal(defaultLanguage, 'en')
  assert.ok(uiCopy.en.searchPlaceholder)

  const localized = localizeItems(items, 'en')
  assert.equal(localized.length, items.length)

  for (const item of localized) {
    assert.ok(itemCopyEn[item.id], `missing English copy: ${item.id}`)
    for (const field of ['name', 'owner', 'relation', 'license', 'isolation', 'selfHosted', 'summary']) {
      assert.ok(item[field], `missing English ${field}: ${item.id}`)
      assert.doesNotMatch(item[field], /[\u3400-\u9fff]/, `English ${field} contains Chinese text: ${item.id}`)
    }
  }
})

test('taxonomy labels localize to English without changing stable ids', () => {
  for (const [entries, category] of [[ownerships, 'ownerships'], [layers, 'layers'], [deliveries, 'deliveries']]) {
    const localized = localizeTaxonomy(entries, category, 'en')
    assert.deepEqual(localized.map((entry) => entry.id), entries.map((entry) => entry.id))
    assert.ok(localized.every((entry) => entry.label && !/[\u3400-\u9fff]/.test(entry.label)))
  }
})
