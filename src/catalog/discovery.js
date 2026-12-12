import { items, deliveries, roles, ossSurfaces } from '../data.js'
import { localizeItems, localizeTaxonomy } from '../i18n.js'
import { summaries } from './summaries.js'
import { mapName } from './mapNames.js'
import { categories } from './labels.js'

export const comparisonLimit = 4
export const recordedSurfaces = ossSurfaces.filter(surface => items.some(item => item.oss.includes(surface.id)))
export const englishItems = localizeItems(items, 'en')

// Keep one position per project, even when multiple capabilities or delivery models apply.
export function landscapeGroups(entries, groupBy, roleOptions, governanceOptions) {
  const byRole = groupBy === 'role'
  const options = byRole ? [...roleOptions].sort((a, b) => Number(a.id === 'appliance') - Number(b.id === 'appliance')) : governanceOptions
  const sections = options.map(group => ({
    group,
    entries: entries.filter(item => (byRole ? item.role : item.governance) === group.id),
  }))
  return sections.filter(section => section.entries.length)
}

const terms = value => value.normalize('NFKC').toLowerCase().trim()
const labels = (entries, category) => new Map(localizeTaxonomy(entries, category, 'en').map((entry, index) =>
  [entry.id, [entry.label, entry.filterLabel, entries[index].label, entries[index].filterLabel].join(' ')]
))
const roleNames = labels(roles, 'roles')
const deliveryNames = labels(deliveries, 'deliveries')
const exactDelivery = new Map([
  ['自托管', 'self-hosted'], ['self-hosted', 'self-hosted'],
  ['本地', 'local'], ['local', 'local'], ['byoc', 'byoc'],
  ['云托管', 'hosted'], ['厂商托管', 'hosted'], ['hosted', 'hosted'], ['vendor-hosted', 'hosted'],
])

// Include both languages so that changing the interface keeps the same results.
const searchIndex = new Map(items.map((item, index) => {
  const records = [item, englishItems[index]]
  const fields = records.flatMap(entry => [
    entry.name, entry.owner, entry.summary, entry.isolation, entry.ecosystem, entry.commercialRelation,
  ])
  fields.push(mapName(item, 'zh'), mapName(englishItems[index], 'en'), categories[item.role].zh, categories[item.role].en,
    ...Object.values(summaries[item.id] ?? {}), roleNames.get(item.role),
    ...item.deliveries.map(id => deliveryNames.get(id)))
  return [item.id, { names: records.map(entry => terms(entry.name)), text: terms(fields.join(' ')) }]
}))

function rank(item, query) {
  const names = searchIndex.get(item.id).names
  if (names.includes(query)) return 0
  if (names.some(name => name.startsWith(query))) return 1
  return names.some(name => name.includes(query)) ? 2 : 3
}

export function filterCatalog(entries, { query = '', role = 'all', delivery = 'all', steward = 'all', oss = 'all', feature = 'all' }) {
  const normalized = terms(query)
  const words = normalized.split(/\s+/)
  const candidates = entries.filter(item => words.every(word => {
    const deliveryId = exactDelivery.get(word)
    return deliveryId ? item.deliveries.includes(deliveryId) : searchIndex.get(item.id).text.includes(word)
  }))
  if (normalized) candidates.sort((a, b) => rank(a, normalized) - rank(b, normalized))

  const byRole = item => role === 'all' || role === item.role
  const bySteward = item => steward === 'all' || steward === item.governance
  const byDelivery = item => delivery === 'all' || item.deliveries.includes(delivery)
  const byOss = item => oss === 'all' || (oss === 'unrecorded' ? !item.oss.length : item.oss.includes(oss))
  const byFeature = item => feature === 'all' || item.capabilities.includes(feature)
  const roleCandidates = candidates.filter(item => bySteward(item) && byDelivery(item) && byOss(item) && byFeature(item))

  // Each menu counts the results of changing that menu alone.
  const counts = { steward: {}, delivery: {}, oss: {}, feature: {} }
  function increment(set, id) {
    set[id] = (set[id] ?? 0) + 1
  }
  for (const item of candidates.filter(byRole)) {
    if (byDelivery(item) && bySteward(item) && byOss(item)) {
      item.capabilities.forEach(id => increment(counts.feature, id))
    }
    if (!byFeature(item)) continue
    if (byDelivery(item) && byOss(item)) increment(counts.steward, item.governance)
    if (bySteward(item) && byOss(item)) item.deliveries.forEach(id => increment(counts.delivery, id))
    if (bySteward(item) && byDelivery(item)) {
      if (!item.oss.length) increment(counts.oss, 'unrecorded')
      item.oss.forEach(id => increment(counts.oss, id))
    }
  }
  return { roleCandidates, results: roleCandidates.filter(byRole), counts }
}
