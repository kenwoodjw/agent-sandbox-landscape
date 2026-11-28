import { deliveries, governanceModels, items, roles } from './data.js'

const allowed = {
  view: ['grid', 'card'],
  lang: ['en', 'zh'],
  governance: governanceModels.map((entry) => entry.id),
  role: roles.map((entry) => entry.id),
  delivery: deliveries.map((entry) => entry.id),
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
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''))
  return {
    view: pick(params, 'view', defaults.view),
    language: pick(params, 'lang', defaults.language),
    governanceFilter: pick(params, 'governance', 'all'),
    roleFilter: pick(params, 'role', 'all'),
    deliveryFilter: pick(params, 'delivery', 'all'),
    query: params.get('q') ?? '',
    selectedId: itemIds.includes(hash) ? hash : null,
  }
}

export function writeUrlState(state, defaults, extraParams) {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(extraParams)
  if (state.view !== defaults.view) params.set('view', state.view)
  if (state.language !== defaults.language) params.set('lang', state.language)
  if (state.governanceFilter !== 'all') params.set('governance', state.governanceFilter)
  if (state.roleFilter !== 'all') params.set('role', state.roleFilter)
  if (state.deliveryFilter !== 'all') params.set('delivery', state.deliveryFilter)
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
