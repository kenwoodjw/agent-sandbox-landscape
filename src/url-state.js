import { deliveries, governanceModels, items, roles } from './data.js'
import { comparisonLimit, recordedSurfaces } from './catalog/discovery.js'
import { defaultPalette, palettes } from './theme.js'
import { features } from './catalog/labels.js'

export const reportViews = ['benchmarks', 'versions', 'methods']

export function viewHref(view, { language, palette }, query) {
  const params = new URLSearchParams()
  if (view !== 'grid') params.set('view', view)
  if (language === 'zh') params.set('lang', language)
  if (palette && palette !== defaultPalette) params.set('palette', palette)
  if (query) params.set('q', query)
  return params.size ? '/?' + params : '/'
}

const allowed = {
  view: ['grid', 'card', 'list', ...reportViews],
  group: ['role', 'governance'],
  lang: ['en', 'zh'],
  palette: palettes.map(entry => entry.id),
  governance: governanceModels.map((entry) => entry.id),
  role: roles.map((entry) => entry.id),
  delivery: deliveries.map((entry) => entry.id),
  feature: features.map(entry => entry.id),
  oss: [...recordedSurfaces.map((entry) => entry.id), 'unrecorded'],
}

const itemIds = items.map((item) => item.id)
export const resultsSectionId = 'sandbox-results'

const pick = (params, key, fallback) => {
  const value = params.get(key)
  return value && allowed[key].includes(value) ? value : fallback
}

export function readUrlState(defaults) {
  if (typeof window === 'undefined') return defaults
  const params = new URLSearchParams(window.location.search)
  const hash = window.location.hash.slice(1)
  const requested = (params.get('compare') ?? '').split(',')
  return {
    view: pick(params, 'view', defaults.view),
    groupBy: pick(params, 'group', 'role'),
    language: pick(params, 'lang', defaults.language),
    palette: pick(params, 'palette', defaultPalette),
    governanceFilter: pick(params, 'governance', 'all'),
    roleFilter: pick(params, 'role', 'all'),
    deliveryFilter: pick(params, 'delivery', 'all'),
    featureFilter: pick(params, 'feature', 'all'),
    ossFilter: pick(params, 'oss', 'all'),
    comparisonIds: [...new Set(requested)].filter(id => itemIds.includes(id)).slice(0, comparisonLimit),
    query: params.get('q') ?? '',
    selectedId: itemIds.includes(hash) ? hash : null,
  }
}

export function writeUrlState(state, defaults, extraParams) {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(extraParams)
  if (state.view !== defaults.view) params.set('view', state.view)
  if (state.groupBy === 'governance') params.set('group', state.groupBy)
  if (state.language !== defaults.language) params.set('lang', state.language)
  if (state.palette && state.palette !== defaultPalette) params.set('palette', state.palette)
  if (state.governanceFilter !== 'all') params.set('governance', state.governanceFilter)
  if (state.roleFilter !== 'all') params.set('role', state.roleFilter)
  if (state.deliveryFilter !== 'all') params.set('delivery', state.deliveryFilter)
  if (state.featureFilter && state.featureFilter !== 'all') params.set('feature', state.featureFilter)
  if (state.ossFilter && state.ossFilter !== 'all') params.set('oss', state.ossFilter)
  if (state.comparisonIds?.length) params.set('compare', state.comparisonIds.join(','))
  if (state.query.trim()) params.set('q', state.query.trim())

  const search = params.toString()
  const currentHash = window.location.hash
  const resultsHash = `#${resultsSectionId}`
  const hash = state.selectedId ? `#${state.selectedId}` : currentHash === resultsHash ? resultsHash : ''
  const url = `${window.location.pathname}${search ? `?${search}` : ''}${hash}`
  if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
    window.history.replaceState(null, '', url)
  }
}
