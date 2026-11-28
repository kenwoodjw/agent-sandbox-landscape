import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import {
  BoxIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloudCogIcon,
  ExternalLinkIcon,
  FileSearchIcon,
  Grid3X3Icon,
  HardDriveIcon,
  ImageIcon,
  InfoIcon,
  LaptopMinimalIcon,
  Layers3Icon,
  ListIcon,
  MonitorIcon,
  MoonIcon,
  SearchIcon,
  ServerIcon,
  SlidersHorizontalIcon,
  SunIcon,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Field, FieldGroup, FieldLegend, FieldSet } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import { capabilities, deliveries, governanceModels, items, ossSurfaces, roles, substrates } from './data.js'
import LandscapeHero from './LandscapeHero.jsx'
import { defaultLanguage, localizeItems, localizeTaxonomy, uiCopy } from './i18n.js'
import { applyTheme, readTheme } from './theme.js'
import { readUrlState, resultsSectionId, writeUrlState } from './url-state.js'

const roleIcons = { platform: Layers3Icon, orchestrator: SlidersHorizontalIcon, runtime: BoxIcon, appliance: ImageIcon, integrated: CloudCogIcon }
const deliveryIcons = { local: LaptopMinimalIcon, 'self-hosted': ServerIcon, byoc: HardDriveIcon, hosted: CloudCogIcon }
const themeIcons = { light: SunIcon, dark: MoonIcon, system: MonitorIcon }
const nextTheme = { light: 'dark', dark: 'system', system: 'light' }
const defaults = { view: 'grid', language: defaultLanguage }

function BrandMark() {
  return <div className="brand-mark" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <span key={index} />)}</div>
}

function ThemeButton({ copy, theme, setTheme }) {
  const ThemeIcon = themeIcons[theme]
  const themeLabel = { light: copy.themeLight, dark: copy.themeDark, system: copy.themeSystem }[theme]
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon-lg" aria-label={`${copy.themeSwitcher} — ${themeLabel}`} onClick={() => setTheme(nextTheme[theme])}><ThemeIcon /></Button>} />
      <TooltipContent>{themeLabel}</TooltipContent>
    </Tooltip>
  )
}

function Header({ copy, language, setLanguage, query, setQuery, view, setView, theme, setTheme, design }) {
  const isIndex = design === 'index'
  const GridIcon = isIndex ? ListIcon : Grid3X3Icon
  const CardIcon = isIndex ? Grid3X3Icon : ListIcon
  const gridLabel = isIndex ? (language === 'zh' ? '表格' : 'Table') : copy.gridLabel
  return (
    <header className="topbar">
      <div className="brand"><BrandMark /><span>Agent Sandbox</span></div>
      <Field className="search-field">
        <InputGroup>
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput data-search-input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.searchPlaceholder} aria-label={copy.searchLabel} />
          <InputGroupAddon align="inline-end"><InputGroupText><kbd>/</kbd></InputGroupText></InputGroupAddon>
        </InputGroup>
      </Field>
      <div className="header-actions">
        <ToggleGroup aria-label={copy.viewSwitcher} className="view-switch" spacing={0} size="lg" variant="outline" value={[view]} onValueChange={(values) => values[0] && setView(values[0])}>
          <ToggleGroupItem value="grid" aria-label={isIndex ? gridLabel : copy.gridView}><GridIcon data-icon="inline-start" /><span>{gridLabel}</span></ToggleGroupItem>
          <ToggleGroupItem value="card" aria-label={copy.cardView}><CardIcon data-icon="inline-start" /><span>{copy.cardLabel}</span></ToggleGroupItem>
        </ToggleGroup>
        <ToggleGroup aria-label={copy.languageSwitcher} className="language-switch" spacing={0} size="sm" variant="outline" value={[language]} onValueChange={(values) => values[0] && setLanguage(values[0])}>
          <ToggleGroupItem value="en" aria-label="English">EN</ToggleGroupItem>
          <ToggleGroupItem value="zh" aria-label="中文">中文</ToggleGroupItem>
        </ToggleGroup>
        <ThemeButton copy={copy} theme={theme} setTheme={setTheme} />
        <Button variant="outline" size="icon-lg" render={<a href="/agent-sandbox-landscape-2026-09.md" />} nativeButton={false} aria-label={copy.researchReport}><InfoIcon /></Button>
      </div>
    </header>
  )
}

function GovernanceSwatch({ governance }) {
  return <span className="ownership-swatch" data-ownership={governance} aria-hidden="true" />
}

function FilterSet({ children, label }) {
  return <FieldSet><FieldLegend variant="label">{label}</FieldLegend>{children}</FieldSet>
}

function FilterBar({ copy, governanceOptions, roleOptions, deliveryOptions, governanceFilter, setGovernanceFilter, roleFilter, setRoleFilter, deliveryFilter, setDeliveryFilter }) {
  const [expanded, setExpanded] = useState(false)
  const groupId = useId()
  const activeCount = [governanceFilter, roleFilter, deliveryFilter].filter((value) => value !== 'all').length
  const toggleProps = { className: 'filter-options', spacing: 2, size: 'lg', variant: 'outline' }
  return (
    <section className="filters" aria-label={copy.filters}>
      <button className="filter-toggle" type="button" aria-label={activeCount > 0 ? `${copy.filters}, ${copy.activeFilters(activeCount)}` : copy.filters} aria-expanded={expanded} aria-controls={groupId} onClick={() => setExpanded(!expanded)}>
        <span>{copy.filters}{activeCount > 0 && <span className="filter-toggle__count" aria-hidden="true">{activeCount}</span>}</span>
        <ChevronDownIcon aria-hidden="true" />
      </button>
      <FieldGroup className="filter-groups" id={groupId} data-collapsed={!expanded || undefined}>
        <FilterSet label={copy.governance}>
          <ToggleGroup {...toggleProps} aria-label={copy.governanceFilter} value={governanceFilter === 'all' ? [] : [governanceFilter]} onValueChange={(values) => setGovernanceFilter(values[0] ?? 'all')}>
            {governanceOptions.map((entry) => <ToggleGroupItem key={entry.id} value={entry.id}><GovernanceSwatch governance={entry.id} />{entry.label}</ToggleGroupItem>)}
          </ToggleGroup>
        </FilterSet>
        <FilterSet label={copy.role}>
          <ToggleGroup {...toggleProps} aria-label={copy.roleFilter} value={roleFilter === 'all' ? [] : [roleFilter]} onValueChange={(values) => setRoleFilter(values[0] ?? 'all')}>
            {roleOptions.map((role) => { const RoleIcon = roleIcons[role.id]; return <ToggleGroupItem key={role.id} value={role.id}><RoleIcon data-icon="inline-start" />{role.filterLabel}</ToggleGroupItem> })}
          </ToggleGroup>
        </FilterSet>
        <FilterSet label={copy.delivery}>
          <ToggleGroup {...toggleProps} aria-label={copy.deliveryFilter} value={deliveryFilter === 'all' ? [] : [deliveryFilter]} onValueChange={(values) => setDeliveryFilter(values[0] ?? 'all')}>
            {deliveryOptions.map((delivery) => { const DeliveryIcon = deliveryIcons[delivery.id]; return <ToggleGroupItem key={delivery.id} value={delivery.id}><DeliveryIcon data-icon="inline-start" />{delivery.label}</ToggleGroupItem> })}
          </ToggleGroup>
        </FilterSet>
      </FieldGroup>
    </section>
  )
}

function GovernanceBadge({ item, governanceOptions, short = false }) {
  const governance = governanceOptions.find((entry) => entry.id === item.governance)
  return <Badge variant="outline" data-ownership={item.governance}>{short ? governance?.short : governance?.label}</Badge>
}

function ProjectMark({ className, item }) {
  return (
    <span className={cn('project-mark', className)} data-ownership={item.governance} aria-hidden="true">
      <span className="project-mark__fallback">{item.initials}</span>
      <img src={item.icon} alt="" loading="lazy" onLoad={(event) => { event.currentTarget.dataset.loaded = '' }} onError={(event) => { event.currentTarget.hidden = true }} />
    </span>
  )
}

function LogoTile({ copy, item, selected, onSelect, governanceOptions }) {
  return (
    <button type="button" className={cn('logo-tile', selected && 'is-selected')} data-ownership={item.governance} onClick={() => onSelect(item.id)} aria-label={copy.viewDetails(item.name)} aria-pressed={selected}>
      <span className="logo-tile__top"><ProjectMark className="logo-tile__mark" item={item} /><GovernanceSwatch governance={item.governance} /></span>
      <span className="logo-tile__copy"><span className="logo-tile__name">{item.name}</span><small>{item.owner}</small></span>
      {governanceOptions && <GovernanceBadge item={item} governanceOptions={governanceOptions} short />}
    </button>
  )
}

function GridLandscape({ copy, entries, selectedId, onSelect, governanceOptions }) {
  return <div className="flat-logo-grid">{entries.map((item) => <LogoTile key={item.id} copy={copy} item={item} selected={selectedId === item.id} onSelect={onSelect} governanceOptions={governanceOptions} />)}</div>
}

function ComparisonTable({ copy, deliveryById, entries, governanceOptions, language, mobile, onSelect, roleLabel }) {
  return (
    <div className="comparison-scroll" role={mobile ? 'region' : undefined} aria-label={mobile ? roleLabel : undefined} tabIndex={mobile ? 0 : undefined}>
      <table className="comparison-table">
        <thead><tr><th scope="col">{language === 'zh' ? '项目' : 'Project'}</th><th scope="col">{copy.governance}</th><th scope="col">{copy.delivery}</th><th scope="col">{copy.isolation}</th></tr></thead>
        <tbody>
          {entries.map((item) => (
            <tr key={item.id}>
              <th scope="row">
                <button type="button" className="comparison-table__project" onClick={() => onSelect(item.id)} aria-label={copy.viewDetails(item.name)}>
                  <ProjectMark item={item} />
                  <span><strong>{item.name}</strong><small>{item.owner}</small></span>
                </button>
              </th>
              <td><GovernanceBadge item={item} governanceOptions={governanceOptions} short /></td>
              <td><DeliverySummary deliveryById={deliveryById} item={item} /></td>
              <td>{item.isolation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DeliverySummary({ deliveryById, item, limit = 2 }) {
  const shown = item.deliveries.slice(0, limit)
  return <span>{shown.map((id) => deliveryById.get(id)?.label).join(' · ')}{item.deliveries.length > limit ? ` +${item.deliveries.length - limit}` : ''}</span>
}

function CatalogCard({ copy, deliveryById, item, roleLabel, governanceOptions, selected, onSelect }) {
  return (
    <Card className={cn('catalog-card', selected && 'is-selected')} data-ownership={item.governance}>
      <button type="button" className="catalog-card__trigger" onClick={() => onSelect(item.id)} aria-label={copy.viewDetails(item.name)} aria-haspopup="dialog">
        <span className="catalog-card__hero">
          <ProjectMark className="catalog-card__mark" item={item} />
          <span className="catalog-card__identity">
            <strong>{item.name}</strong>
            <small>{item.owner}</small>
            <span className="catalog-card__badges"><GovernanceBadge item={item} governanceOptions={governanceOptions} short /><Badge variant="secondary">{item.status}</Badge></span>
          </span>
        </span>
        <span className="catalog-card__summary">{item.summary}</span>
        <span className="catalog-card__meta">
          {roleLabel && <span>{roleLabel}</span>}
          <DeliverySummary deliveryById={deliveryById} item={item} limit={roleLabel ? 2 : item.deliveries.length} />
          {!roleLabel && <ChevronRightIcon aria-hidden="true" />}
        </span>
      </button>
    </Card>
  )
}

function CardCatalog({ copy, deliveryById, entries, roleById, governanceOptions, selectedId, onSelect }) {
  return <div className="flat-card-grid">{entries.map((item) => <CatalogCard key={item.id} copy={copy} deliveryById={deliveryById} roleLabel={roleById?.get(item.role)?.filterLabel} governanceOptions={governanceOptions} item={item} selected={selectedId === item.id} onSelect={onSelect} />)}</div>
}

function RoleSection({ children, count, role }) {
  const RoleIcon = roleIcons[role.id]
  return <section className="layer-section" data-layer={role.id} aria-label={role.label}><div className="layer-section__head"><span className="layer-section__icon" aria-hidden="true"><RoleIcon /></span><div className="layer-section__title"><h2>{role.label}</h2><p>{role.note}</p></div><span className="layer-section__count">{count}</span></div>{children}</section>
}

function FactList({ facts }) {
  return <dl className="facts">{facts.filter(([, value]) => value).map(([label, value], index, filtered) => <div key={label}><div className="fact-row"><dt>{label}</dt><dd>{value}</dd></div>{index < filtered.length - 1 && <Separator />}</div>)}</dl>
}

function TagList({ title, values, emptyLabel }) {
  return <div className="tag-section"><h3>{title}</h3><div className="detail-tags">{values.length ? values.map((value) => <Badge key={value} variant="secondary">{value}</Badge>) : <span>{emptyLabel}</span>}</div></div>
}

function DetailSheet({ capabilityById, copy, deliveryById, governanceById, item, ossById, roleById, onClose, mobile, governanceOptions, summaryInHeader }) {
  const governance = item ? governanceById.get(item.governance) : null
  const relationDescription = item?.origin ? copy.relationWithOrigin : copy.relationWithoutOrigin
  const facts = item ? [
    [copy.currentGovernance, item.owner],
    [copy.governanceModel, governance?.label],
    ...(item.origin ? [[copy.origin, item.origin]] : []),
    [copy.primaryRole, roleById.get(item.role)?.label],
    [copy.delivery, item.deliveries.map((id) => deliveryById.get(id)?.label).join(' · ')],
    [copy.ecosystem, item.ecosystem],
    [copy.license, item.license],
    [copy.isolation, item.isolation],
    [copy.selfHosted, item.selfHosted],
    [copy.status, item.status],
    [copy.evidence, `${item.evidenceType} · ${item.lastVerifiedAt}`],
    [copy.confidence, item.confidence],
  ] : []

  return (
    <Sheet open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      {item && <SheetContent side={mobile ? 'bottom' : 'right'} className={cn('detail-sheet', summaryInHeader && 'catalog-detail-sheet')}>
        <SheetHeader><div className="detail-title"><ProjectMark className="detail-mark" item={item} /><div><SheetTitle>{item.name}</SheetTitle><GovernanceBadge item={item} governanceOptions={governanceOptions} /></div></div><SheetDescription>{summaryInHeader ? item.summary : governance?.description}</SheetDescription></SheetHeader>
        <ScrollArea className="detail-scroll"><div className="detail-content">
          <FactList facts={facts} />
          {!summaryInHeader && <p className="summary">{item.summary}</p>}
          <TagList title={copy.implementedLayers} values={item.capabilities.map((id) => capabilityById.get(id)?.label).filter(Boolean)} emptyLabel="—" />
          <TagList title={copy.openSourceSurfaces} values={item.oss.map((id) => ossById.get(id)?.label).filter(Boolean)} emptyLabel={copy.noOpenSourceSurface} />
          <Card size="sm"><CardHeader><CardTitle>{copy.relationTitle}</CardTitle><CardDescription>{summaryInHeader ? governance?.description : relationDescription}</CardDescription></CardHeader><CardContent>
            {item.origin ? <div className="lineage"><span className="lineage-node">{item.origin}</span><span className="lineage-arrow"><small>{copy.initiatedEvolved}</small>→</span><span className="lineage-node current">{item.owner}</span></div> : <div className="single-relation"><span className="lineage-node current">{item.owner}</span><span>{copy.maintainsProvides}</span><span className="lineage-node">{item.name}</span></div>}
            <p className="relation-note">{item.commercialRelation}</p>{item.relation !== item.commercialRelation && <p className="relation-note">{item.relation}</p>}
          </CardContent></Card>
        </div></ScrollArea>
        <SheetFooter className={cn('detail-actions', summaryInHeader && !item.repo && 'detail-actions--single')}>{item.repo && <Button render={<a href={item.repo} target="_blank" rel="noreferrer" />} nativeButton={false}>{copy.officialRepo} <ExternalLinkIcon data-icon="inline-end" /></Button>}<Button variant={item.repo ? 'outline' : 'default'} render={<a href={item.source} target="_blank" rel="noreferrer" />} nativeButton={false}>{copy.primarySource} <ExternalLinkIcon data-icon="inline-end" /></Button></SheetFooter>
      </SheetContent>}
    </Sheet>
  )
}

function NoResults({ copy, onClear }) {
  return <Empty className="no-results"><EmptyHeader><EmptyMedia variant="icon"><FileSearchIcon /></EmptyMedia><EmptyTitle>{copy.noResults}</EmptyTitle><EmptyDescription>{copy.noResultsDescription}</EmptyDescription></EmptyHeader><EmptyContent><Button variant="outline" onClick={onClear}>{copy.clearFilters}</Button></EmptyContent></Empty>
}

function SubstrateReference({ copy, entries }) {
  return <section className="substrate-reference"><div><h2>{copy.substratesTitle}</h2><p>{copy.substratesDescription}</p></div><div className="substrate-list">{entries.map((item) => <a key={item.id} href={item.source} target="_blank" rel="noreferrer"><ProjectMark className="substrate-mark" item={item} /><strong>{item.name}</strong><span>{item.isolation}</span><ExternalLinkIcon /></a>)}</div></section>
}

function Legend({ copy, count, governanceOptions }) {
  return <footer className="legend"><div className="legend-count"><Badge variant="secondary">{copy.visible(count)}</Badge><span>{copy.dataAsOf}</span></div><div className="legend-items">{governanceOptions.map((entry) => <div className="legend-item" key={entry.id}><GovernanceSwatch governance={entry.id} /><div><strong>{entry.label}</strong><small>{entry.description}</small></div></div>)}</div><div className="legend-line"><span className="git-line" aria-hidden="true">········→</span><small>{copy.lineageLegend}</small></div></footer>
}

export default function App({ preview }) {
  const design = preview?.id ?? 'atlas'
  const isAtlas = design === 'atlas'
  const [pageDefaults] = useState(() => preview ? { ...defaults, view: preview.view } : defaults)
  const [initialState] = useState(() => readUrlState(pageDefaults))
  const [language, setLanguage] = useState(initialState.language)
  const [query, setQuery] = useState(initialState.query)
  const [view, setView] = useState(initialState.view)
  const [governanceFilter, setGovernanceFilter] = useState(initialState.governanceFilter)
  const [roleFilter, setRoleFilter] = useState(initialState.roleFilter)
  const [deliveryFilter, setDeliveryFilter] = useState(initialState.deliveryFilter)
  const [selectedId, setSelectedId] = useState(initialState.selectedId)
  const [theme, setTheme] = useState(() => preview?.theme ?? readTheme())
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches)
  const copy = uiCopy[language]
  const localizedGovernance = useMemo(() => localizeTaxonomy(governanceModels, 'governanceModels', language), [language])
  const localizedRoles = useMemo(() => localizeTaxonomy(roles, 'roles', language), [language])
  const localizedDeliveries = useMemo(() => localizeTaxonomy(deliveries, 'deliveries', language), [language])
  const localizedCapabilities = useMemo(() => localizeTaxonomy(capabilities, 'capabilities', language), [language])
  const localizedOssSurfaces = useMemo(() => localizeTaxonomy(ossSurfaces, 'ossSurfaces', language), [language])
  const localizedItems = useMemo(() => localizeItems(items, language), [language])
  const localizedSubstrates = useMemo(() => localizeItems(substrates, language), [language])
  const governanceById = useMemo(() => new Map(localizedGovernance.map((entry) => [entry.id, entry])), [localizedGovernance])
  const roleById = useMemo(() => new Map(localizedRoles.map((entry) => [entry.id, entry])), [localizedRoles])
  const deliveryById = useMemo(() => new Map(localizedDeliveries.map((entry) => [entry.id, entry])), [localizedDeliveries])
  const capabilityById = useMemo(() => new Map(localizedCapabilities.map((entry) => [entry.id, entry])), [localizedCapabilities])
  const ossById = useMemo(() => new Map(localizedOssSurfaces.map((entry) => [entry.id, entry])), [localizedOssSurfaces])

  useEffect(() => { document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN'; document.querySelector('meta[name="description"]')?.setAttribute('content', copy.metaDescription) }, [copy.metaDescription, language])
  useEffect(() => { applyTheme(theme, !preview); if (theme !== 'system') return undefined; const media = window.matchMedia('(prefers-color-scheme: dark)'); const sync = () => applyTheme('system', !preview); media.addEventListener('change', sync); return () => media.removeEventListener('change', sync) }, [preview, theme])
  useEffect(() => { const onKeyDown = (event) => { if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) { event.preventDefault(); document.querySelector('[data-search-input]')?.focus() } if (event.key === 'Escape') setSelectedId(null) }; window.addEventListener('keydown', onKeyDown); return () => window.removeEventListener('keydown', onKeyDown) }, [])
  useEffect(() => { const media = window.matchMedia('(max-width: 760px)'); const sync = () => setMobile(media.matches); sync(); media.addEventListener('change', sync); return () => media.removeEventListener('change', sync) }, [])
  useEffect(() => { writeUrlState({ view, language, governanceFilter, roleFilter, deliveryFilter, query, selectedId }, pageDefaults, preview && { design: preview.id }) }, [deliveryFilter, governanceFilter, language, pageDefaults, preview, query, roleFilter, selectedId, view])

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase()
    return localizedItems.filter((item, index) => {
      const source = items[index]
      const matchesGovernance = governanceFilter === 'all' || item.governance === governanceFilter
      const matchesRole = roleFilter === 'all' || item.role === roleFilter
      const matchesDelivery = deliveryFilter === 'all' || item.deliveries.includes(deliveryFilter)
      const haystack = `${item.name} ${item.owner} ${item.summary} ${item.isolation} ${item.ecosystem ?? ''} ${item.commercialRelation} ${source.name} ${source.owner} ${source.summary}`.toLocaleLowerCase()
      return matchesGovernance && matchesRole && matchesDelivery && (!normalized || haystack.includes(normalized))
    })
  }, [deliveryFilter, governanceFilter, localizedItems, query, roleFilter])

  const groups = useMemo(() => localizedRoles.map((role) => ({ role, entries: filteredItems.filter((item) => item.role === role.id) })).filter((group) => group.entries.length), [filteredItems, localizedRoles])
  useEffect(() => { if (selectedId && !filteredItems.some((item) => item.id === selectedId)) setSelectedId(null) }, [filteredItems, selectedId])
  const selected = localizedItems.find((item) => item.id === selectedId) || null
  const clearFilters = useCallback(() => { setQuery(''); setGovernanceFilter('all'); setRoleFilter('all'); setDeliveryFilter('all') }, [])
  const hasFilters = Boolean(query.trim()) || [governanceFilter, roleFilter, deliveryFilter].some((value) => value !== 'all')
  const directoryGovernance = design === 'directory' ? localizedGovernance : undefined
  const overview = isAtlas
    ? localizedRoles.map((role) => ({ role, count: localizedItems.filter((item) => item.role === role.id).length }))
    : []

  return <TooltipProvider><div className="app-shell">
    <Header copy={copy} language={language} setLanguage={setLanguage} query={query} setQuery={setQuery} view={view} setView={setView} theme={theme} setTheme={setTheme} design={design} />
    <LandscapeHero copy={copy} design={design} groups={overview} language={language} roleFilter={roleFilter} roleIcons={roleIcons} setRoleFilter={setRoleFilter} />
    <FilterBar copy={copy} governanceOptions={localizedGovernance} roleOptions={localizedRoles} deliveryOptions={localizedDeliveries} governanceFilter={governanceFilter} setGovernanceFilter={setGovernanceFilter} roleFilter={roleFilter} setRoleFilter={setRoleFilter} deliveryFilter={deliveryFilter} setDeliveryFilter={setDeliveryFilter} />
    <main className="workspace" id={resultsSectionId}><section className="landscape-panel" aria-label="Agent Sandbox landscape">
      <div className="canvas-meta">
        <span role="status">{copy.resultCount(filteredItems.length, items.length)}</span>
        {hasFilters && filteredItems.length > 0 && <button className="reset-filters" type="button" onClick={clearFilters}>{copy.clearFilters}</button>}
      </div>
      {groups.length ? (
        <div className="layer-stack">
          {groups.map(({ role, entries }) => (
            <RoleSection key={role.id} role={role} count={entries.length}>
              {view === 'card' ? (
                <CardCatalog copy={copy} deliveryById={deliveryById} entries={entries} roleById={isAtlas ? undefined : roleById} governanceOptions={localizedGovernance} selectedId={selectedId} onSelect={setSelectedId} />
              ) : design === 'index' ? (
                <ComparisonTable copy={copy} deliveryById={deliveryById} entries={entries} governanceOptions={localizedGovernance} language={language} mobile={mobile} onSelect={setSelectedId} roleLabel={role.label} />
              ) : (
                <GridLandscape copy={copy} entries={entries} selectedId={selectedId} onSelect={setSelectedId} governanceOptions={directoryGovernance} />
              )}
            </RoleSection>
          ))}
        </div>
      ) : <NoResults copy={copy} onClear={clearFilters} />}
      <SubstrateReference copy={copy} entries={localizedSubstrates} />
    </section></main>
    <Legend copy={copy} count={filteredItems.length} governanceOptions={localizedGovernance} />
    <DetailSheet capabilityById={capabilityById} copy={copy} deliveryById={deliveryById} governanceById={governanceById} item={selected} ossById={ossById} roleById={roleById} onClose={() => setSelectedId(null)} mobile={mobile} governanceOptions={localizedGovernance} summaryInHeader={isAtlas} />
  </div></TooltipProvider>
}
