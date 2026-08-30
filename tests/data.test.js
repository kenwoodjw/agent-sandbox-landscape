import test from 'node:test'
import assert from 'node:assert/strict'
import { deliveries, items, layers, ownerships } from '../src/data.js'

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
