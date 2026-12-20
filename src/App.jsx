import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { capabilities, deliveries, governanceModels, items, ossSurfaces, roles, substrates } from './data.js'
import CatalogPage from './catalog/CatalogPage.jsx'
import { comparisonLimit, englishItems, filterCatalog } from './catalog/discovery.js'
import { defaultLanguage, localizeItems, localizeTaxonomy, uiCopy } from './i18n.js'
import { applyTheme, readTheme } from './theme.js'
import { readUrlState, writeUrlState } from './url-state.js'

const defaults = { view: 'grid', language: defaultLanguage }

const DetailSheet = lazy(() => import('./DetailSheet.jsx'))

export default function App({ preview }) {
  const design = preview?.id ?? 'explore'
  const Page = preview?.Page ?? CatalogPage
  const [pageDefaults] = useState(() => preview ? { ...defaults, view: preview.view } : defaults)
  const [initialState] = useState(() => readUrlState(pageDefaults))
  const [language, setLanguage] = useState(initialState.language)
  const [palette, setPalette] = useState(design === 'explore' ? initialState.palette : undefined)
  useLayoutEffect(() => {
    if (palette) document.documentElement.dataset.palette = palette
  }, [palette])
  const [query, setQuery] = useState(initialState.query)
  const [view, setView] = useState(initialState.view)
  const [groupBy, setGroupBy] = useState(design === 'explore' ? initialState.groupBy : 'role')
  const [governanceFilter, setGovernanceFilter] = useState(initialState.governanceFilter)
  const [roleFilter, setRoleFilter] = useState(initialState.roleFilter)
  const [deliveryFilter, setDeliveryFilter] = useState(initialState.deliveryFilter)
  const [featureFilter, setFeatureFilter] = useState(design === 'explore' ? initialState.featureFilter : 'all')
  const [ossFilter, setOssFilter] = useState(design === 'explore' ? initialState.ossFilter : 'all')
  const [comparisonIds, setComparisonIds] = useState(() => design === 'explore' ? initialState.comparisonIds : [])
  const [selectedId, setSelectedId] = useState(initialState.selectedId)
  const [theme, setTheme] = useState(() => preview?.theme ?? readTheme())
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches)
  const copy = uiCopy[language]
  const localizedGovernance = useMemo(() => localizeTaxonomy(governanceModels, 'governanceModels', language), [language])
  const localizedRoles = useMemo(() => localizeTaxonomy(roles, 'roles', language), [language])
  const localizedDeliveries = useMemo(() => localizeTaxonomy(deliveries, 'deliveries', language), [language])
  const localizedCapabilities = useMemo(() => localizeTaxonomy(capabilities, 'capabilities', language), [language])
  const localizedOssSurfaces = useMemo(() => localizeTaxonomy(ossSurfaces, 'ossSurfaces', language), [language])
  const localizedItems = language === 'zh' ? items : englishItems
  const localizedSubstrates = useMemo(() => localizeItems(substrates, language), [language])
  const governanceById = useMemo(() => new Map(localizedGovernance.map((entry) => [entry.id, entry])), [localizedGovernance])
  const roleById = useMemo(() => new Map(localizedRoles.map((entry) => [entry.id, entry])), [localizedRoles])
  const deliveryById = useMemo(() => new Map(localizedDeliveries.map((entry) => [entry.id, entry])), [localizedDeliveries])
  const capabilityById = useMemo(() => new Map(localizedCapabilities.map((entry) => [entry.id, entry])), [localizedCapabilities])
  const ossById = useMemo(() => new Map(localizedOssSurfaces.map((entry) => [entry.id, entry])), [localizedOssSurfaces])

  useEffect(() => { document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN'; document.querySelector('meta[name="description"]')?.setAttribute('content', copy.metaDescription) }, [copy.metaDescription, language])
  useEffect(() => { applyTheme(theme, !preview); if (theme !== 'system') return undefined; const media = window.matchMedia('(prefers-color-scheme: dark)'); const sync = () => applyTheme('system', !preview); media.addEventListener('change', sync); return () => media.removeEventListener('change', sync) }, [preview, theme])
  useEffect(() => {
    const onKeyDown = event => {
      if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey || event.key !== '/') return
      if (document.activeElement?.matches('input, textarea, select, [contenteditable]') || document.querySelector('[role="dialog"]')) return
      event.preventDefault()
      document.querySelector('[data-search-input]')?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
  useEffect(() => { const media = window.matchMedia('(max-width: 760px)'); const sync = () => setMobile(media.matches); sync(); media.addEventListener('change', sync); return () => media.removeEventListener('change', sync) }, [])
  useEffect(() => {
    writeUrlState({
      view, groupBy, language, palette, governanceFilter, roleFilter, deliveryFilter, featureFilter, ossFilter, comparisonIds, query, selectedId,
    }, pageDefaults, preview && { design: preview.id })
  }, [deliveryFilter, featureFilter, governanceFilter, groupBy, ossFilter, comparisonIds, language, palette, pageDefaults, preview, query, roleFilter, selectedId, view])

  const { roleCandidates, results: filteredItems, counts } = useMemo(() => filterCatalog(localizedItems, {
    query, role: roleFilter, delivery: deliveryFilter, steward: governanceFilter, oss: ossFilter, feature: featureFilter,
  }), [deliveryFilter, featureFilter, governanceFilter, localizedItems, ossFilter, query, roleFilter])

  useEffect(() => { if (selectedId && !filteredItems.some((item) => item.id === selectedId)) setSelectedId(null) }, [filteredItems, selectedId])
  const selected = localizedItems.find((item) => item.id === selectedId) || null
  const clearFilters = useCallback(() => {
    setQuery('')
    setGovernanceFilter('all')
    setRoleFilter('all')
    setDeliveryFilter('all')
    setFeatureFilter('all')
    setOssFilter('all')
  }, [])
  const hasFilters = Boolean(query.trim()) || [governanceFilter, roleFilter, deliveryFilter, featureFilter, ossFilter].some(value => value !== 'all')
  function toggleComparison(id) {
    setComparisonIds(ids => {
      if (ids.includes(id)) return ids.filter(entry => entry !== id)
      return ids.length < comparisonLimit ? [...ids, id] : ids
    })
  }

  return (
    <TooltipProvider>
      <Page
        design={design} copy={copy} language={language} setLanguage={setLanguage}
        view={view} setView={setView}
        groupBy={groupBy} setGroupBy={setGroupBy}
        palette={palette} setPalette={setPalette}
        theme={theme} setTheme={setTheme} items={localizedItems} results={filteredItems} roleCandidates={roleCandidates}
        roles={localizedRoles} governance={localizedGovernance} deliveries={localizedDeliveries}
        capabilities={localizedCapabilities} substrates={localizedSubstrates}
        query={query} setQuery={setQuery} role={roleFilter} setRole={setRoleFilter}
        delivery={deliveryFilter} setDelivery={setDeliveryFilter}
        feature={featureFilter} setFeature={setFeatureFilter}
        steward={governanceFilter} setSteward={setGovernanceFilter}
        ossSurfaces={localizedOssSurfaces} oss={ossFilter} setOss={setOssFilter} counts={counts}
        comparisonIds={comparisonIds} setComparisonIds={setComparisonIds} toggleComparison={toggleComparison}
        openProject={setSelectedId} clearFilters={clearFilters} hasFilters={hasFilters}
        mobile={mobile} selectedId={selectedId}
      />
      {selected && <Suspense fallback={null}>
        <DetailSheet
          language={language}
          palette={palette}
          explore={design === 'explore'}
          comparisonIds={comparisonIds}
          toggleComparison={toggleComparison}
          capabilityById={capabilityById}
          copy={copy}
          deliveryById={deliveryById}
          governanceById={governanceById}
          item={selected}
          ossById={ossById}
          roleById={roleById}
          onClose={() => setSelectedId(null)}
          mobile={mobile}
          governanceOptions={localizedGovernance}
          summaryInHeader={design === 'atlas' || !preview?.legacy}
        />
      </Suspense>}
    </TooltipProvider>
  )
}
