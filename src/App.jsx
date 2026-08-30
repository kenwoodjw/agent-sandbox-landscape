import { useEffect, useMemo, useState } from 'react'
import {
  BoxIcon,
  CpuIcon,
  ExternalLinkIcon,
  FileSearchIcon,
  Grid3X3Icon,
  InfoIcon,
  Layers3Icon,
  ListIcon,
  SearchIcon,
  SlidersHorizontalIcon,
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
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { TooltipProvider } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { deliveries, items, layers, ownerships } from './data.js'
import { defaultLanguage, localizeItems, localizeTaxonomy, uiCopy } from './i18n.js'

const layerIcons = [Layers3Icon, SlidersHorizontalIcon, BoxIcon, CpuIcon]

function BrandMark() {
  return <div className="brand-mark" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <span key={index} />)}</div>
}

function Header({ copy, language, setLanguage, query, setQuery, view, setView }) {
  return (
    <header className="topbar">
      <div className="brand">
        <BrandMark />
        <div>
          <h1>Agent Sandbox Landscape</h1>
          <p>{copy.tagline}</p>
        </div>
      </div>

      <Field className="search-field">
        <InputGroup>
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput data-search-input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.searchPlaceholder} aria-label={copy.searchLabel} />
          <InputGroupAddon align="inline-end"><InputGroupText><kbd>/</kbd></InputGroupText></InputGroupAddon>
        </InputGroup>
      </Field>

      <div className="header-actions">
        <ToggleGroup
          aria-label={copy.viewSwitcher}
          className="view-switch"
          spacing={0}
          size="lg"
          variant="outline"
          value={[view]}
          onValueChange={(values) => values[0] && setView(values[0])}
        >
          <ToggleGroupItem value="grid" aria-label={copy.gridView}><Grid3X3Icon data-icon="inline-start" /><span>Grid</span></ToggleGroupItem>
          <ToggleGroupItem value="card" aria-label={copy.cardView}><ListIcon data-icon="inline-start" /><span>Card</span></ToggleGroupItem>
        </ToggleGroup>

        <ToggleGroup
          aria-label={copy.languageSwitcher}
          className="language-switch"
          spacing={0}
          size="sm"
          variant="outline"
          value={[language]}
          onValueChange={(values) => values[0] && setLanguage(values[0])}
        >
          <ToggleGroupItem value="en" aria-label="English">EN</ToggleGroupItem>
          <ToggleGroupItem value="zh" aria-label="中文">中文</ToggleGroupItem>
        </ToggleGroup>

        <Button variant="outline" size="icon-lg" render={<a href="/agent-sandbox-landscape-2026-08.md" />} nativeButton={false} aria-label={copy.researchReport}>
          <InfoIcon />
        </Button>
      </div>
    </header>
  )
}

function OwnershipSwatch({ ownership }) {
  return <span className="ownership-swatch" data-ownership={ownership} aria-hidden="true" />
}

function FilterBar({ copy, ownershipOptions, layerOptions, ownerFilter, setOwnerFilter, layerFilter, setLayerFilter }) {
  return (
    <section className="filters" aria-label={copy.filters}>
      <FieldGroup className="filter-groups">
        <FieldSet>
          <FieldLegend variant="label">{copy.ownership}</FieldLegend>
          <ToggleGroup
            aria-label={copy.ownershipFilter}
            className="filter-options"
            spacing={2}
            size="lg"
            variant="outline"
            value={ownerFilter === 'all' ? [] : [ownerFilter]}
            onValueChange={(values) => setOwnerFilter(values[0] ?? 'all')}
          >
            {ownershipOptions.map((ownership) => (
              <ToggleGroupItem key={ownership.id} value={ownership.id}>
                <OwnershipSwatch ownership={ownership.id} />
                {ownership.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend variant="label">{copy.layer}</FieldLegend>
          <ToggleGroup
            aria-label={copy.layerFilter}
            className="filter-options"
            spacing={2}
            size="lg"
            variant="outline"
            value={layerFilter === 'all' ? [] : [layerFilter]}
            onValueChange={(values) => setLayerFilter(values[0] ?? 'all')}
          >
            {layerOptions.map((layer, index) => {
              const LayerIcon = layerIcons[index]
              return <ToggleGroupItem key={layer.id} value={layer.id}><LayerIcon data-icon="inline-start" />{layer.filterLabel}</ToggleGroupItem>
            })}
          </ToggleGroup>
        </FieldSet>
      </FieldGroup>
    </section>
  )
}

function OwnershipBadge({ item, ownershipOptions, short = false }) {
  const ownership = ownershipOptions.find((entry) => entry.id === item.ownership)
  return <Badge variant="outline" data-ownership={item.ownership}>{short ? ownership.short : ownership.label}</Badge>
}

function LogoTile({ copy, item, selected, onSelect }) {
  return (
    <button
      type="button"
      className={cn('logo-tile', selected && 'is-selected')}
      data-ownership={item.ownership}
      onClick={() => onSelect(item.id)}
      aria-label={copy.viewDetails(item.name)}
    >
      <span className="logo-tile__mark" aria-hidden="true">{item.initials}</span>
      <span className="logo-tile__copy"><span className="logo-tile__name">{item.name}</span><small>{item.owner}</small></span>
    </button>
  )
}

function GridLandscape({ copy, filteredItems, selectedId, onSelect }) {
  return (
    <div className="flat-logo-grid" aria-label="Sandbox Grid">
      {filteredItems.map((item) => <LogoTile key={item.id} copy={copy} item={item} selected={selectedId === item.id} onSelect={onSelect} />)}
    </div>
  )
}

function CatalogCard({ copy, deliveryById, item, layerById, ownershipOptions, selected, onSelect }) {
  return (
    <Card className={cn('catalog-card', selected && 'is-selected')} data-ownership={item.ownership}>
      <button type="button" className="catalog-card__trigger" onClick={() => onSelect(item.id)} aria-label={copy.viewDetails(item.name)}>
        <div className="catalog-card__hero">
          <span className="catalog-card__mark" aria-hidden="true">{item.initials}</span>
          <div className="catalog-card__identity">
            <strong>{item.name}</strong>
            <small>{item.owner}</small>
            <div className="catalog-card__badges"><OwnershipBadge item={item} ownershipOptions={ownershipOptions} short /><Badge variant="secondary">{item.status}</Badge></div>
          </div>
        </div>
        <p>{item.summary}</p>
        <div className="catalog-card__meta">
          <span>{layerById.get(item.layer)?.filterLabel}</span>
          <span>{deliveryById.get(item.delivery)?.label}</span>
        </div>
      </button>
    </Card>
  )
}

function CardCatalog({ copy, deliveryById, filteredItems, layerById, ownershipOptions, selectedId, onSelect }) {
  return (
    <div className="flat-card-grid" aria-label="Sandbox Card">
      {filteredItems.map((item) => <CatalogCard key={item.id} copy={copy} deliveryById={deliveryById} layerById={layerById} ownershipOptions={ownershipOptions} item={item} selected={selectedId === item.id} onSelect={onSelect} />)}
    </div>
  )
}

function FactList({ facts }) {
  return (
    <dl className="facts">
      {facts.map(([label, value], index) => (
        <div key={label}>
          <div className="fact-row"><dt>{label}</dt><dd>{value}</dd></div>
          {index < facts.length - 1 && <Separator />}
        </div>
      ))}
    </dl>
  )
}

function DetailSheet({ copy, deliveryById, item, layerById, onClose, mobile, ownershipOptions }) {
  const ownership = item ? ownershipOptions.find((entry) => entry.id === item.ownership) : null
  const facts = item ? [
    [copy.currentGovernance, item.owner],
    ...(item.origin ? [[copy.origin, item.origin]] : []),
    [copy.technicalLayer, layerById.get(item.layer)?.label],
    [copy.delivery, deliveryById.get(item.delivery)?.label],
    ['License', item.license],
    [copy.isolation, item.isolation],
    [copy.selfHosted, item.selfHosted],
    [copy.status, item.status],
  ] : []

  return (
    <Sheet open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      {item && (
        <SheetContent side={mobile ? 'bottom' : 'right'} className="detail-sheet">
          <SheetHeader>
            <div className="detail-title">
              <span className="detail-mark" data-ownership={item.ownership}>{item.initials}</span>
              <div><SheetTitle>{item.name}</SheetTitle><OwnershipBadge item={item} ownershipOptions={ownershipOptions} /></div>
            </div>
            <SheetDescription>{ownership.description}</SheetDescription>
          </SheetHeader>

          <ScrollArea className="detail-scroll">
            <div className="detail-content">
              <FactList facts={facts} />
              <p className="summary">{item.summary}</p>
              <Card size="sm">
                <CardHeader>
                  <CardTitle>{copy.relationTitle}</CardTitle>
                  <CardDescription>{item.origin ? copy.relationWithOrigin : copy.relationWithoutOrigin}</CardDescription>
                </CardHeader>
                <CardContent>
                  {item.origin ? (
                    <div className="lineage"><span className="lineage-node">{item.origin}</span><span className="lineage-arrow"><small>{copy.initiatedEvolved}</small>→</span><span className="lineage-node current">{item.owner}</span></div>
                  ) : (
                    <div className="single-relation"><span className="lineage-node current">{item.owner}</span><span>{copy.maintainsProvides}</span><span className="lineage-node">{item.name}</span></div>
                  )}
                  <p className="relation-note">{item.relation}</p>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>

          <SheetFooter className="detail-actions">
            {item.repo && <Button render={<a href={item.repo} target="_blank" rel="noreferrer" />} nativeButton={false}>{copy.officialRepo} <ExternalLinkIcon data-icon="inline-end" /></Button>}
            <Button variant={item.repo ? 'outline' : 'default'} render={<a href={item.source} target="_blank" rel="noreferrer" />} nativeButton={false}>{copy.primarySource} <ExternalLinkIcon data-icon="inline-end" /></Button>
          </SheetFooter>
        </SheetContent>
      )}
    </Sheet>
  )
}

function NoResults({ copy, onClear }) {
  return (
    <Empty className="no-results">
      <EmptyHeader>
        <EmptyMedia variant="icon"><FileSearchIcon /></EmptyMedia>
        <EmptyTitle>{copy.noResults}</EmptyTitle>
        <EmptyDescription>{copy.noResultsDescription}</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button variant="outline" onClick={onClear}>{copy.clearFilters}</Button></EmptyContent>
    </Empty>
  )
}

function Legend({ copy, count, ownershipOptions }) {
  return (
    <footer className="legend">
      <div className="legend-count"><Badge variant="secondary">{copy.visible(count)}</Badge><span>{copy.dataAsOf}</span></div>
      <div className="legend-items">
        {ownershipOptions.map((ownership) => <div className="legend-item" key={ownership.id}><OwnershipSwatch ownership={ownership.id} /><div><strong>{ownership.label}</strong><small>{ownership.description}</small></div></div>)}
      </div>
      <div className="legend-line"><span className="git-line" aria-hidden="true">········→</span><small>{copy.lineageLegend}</small></div>
    </footer>
  )
}

export default function App() {
  const [language, setLanguage] = useState(defaultLanguage)
  const [query, setQuery] = useState('')
  const [view, setView] = useState('grid')
  const [ownerFilter, setOwnerFilter] = useState('all')
  const [layerFilter, setLayerFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches)
  const copy = uiCopy[language]
  const localizedOwnerships = useMemo(() => localizeTaxonomy(ownerships, 'ownerships', language), [language])
  const localizedLayers = useMemo(() => localizeTaxonomy(layers, 'layers', language), [language])
  const localizedDeliveries = useMemo(() => localizeTaxonomy(deliveries, 'deliveries', language), [language])
  const localizedItems = useMemo(() => localizeItems(items, language), [language])
  const layerById = useMemo(() => new Map(localizedLayers.map((layer) => [layer.id, layer])), [localizedLayers])
  const deliveryById = useMemo(() => new Map(localizedDeliveries.map((delivery) => [delivery.id, delivery])), [localizedDeliveries])

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN'
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.metaDescription)
  }, [copy.metaDescription, language])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        event.preventDefault()
        document.querySelector('[data-search-input]')?.focus()
      }
      if (event.key === 'Escape') setSelectedId(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 760px)')
    const syncMobile = () => {
      setMobile(mobileQuery.matches)
      if (mobileQuery.matches) setView('card')
    }
    syncMobile()
    mobileQuery.addEventListener('change', syncMobile)
    return () => mobileQuery.removeEventListener('change', syncMobile)
  }, [])

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase()
    return localizedItems.filter((item, index) => {
      const matchesOwner = ownerFilter === 'all' || item.ownership === ownerFilter
      const matchesLayer = layerFilter === 'all' || item.layer === layerFilter
      const sourceItem = items[index]
      const haystack = `${item.name} ${item.owner} ${item.summary} ${item.isolation} ${sourceItem.name} ${sourceItem.owner} ${sourceItem.summary} ${sourceItem.isolation}`.toLocaleLowerCase()
      return matchesOwner && matchesLayer && (!normalized || haystack.includes(normalized))
    })
  }, [language, layerFilter, localizedItems, ownerFilter, query])

  useEffect(() => {
    if (selectedId && !filteredItems.some((item) => item.id === selectedId)) setSelectedId(null)
  }, [filteredItems, selectedId])

  const selected = localizedItems.find((item) => item.id === selectedId) || null
  const clearFilters = () => {
    setQuery('')
    setOwnerFilter('all')
    setLayerFilter('all')
  }

  return (
    <TooltipProvider>
      <div className="app-shell">
        <Header copy={copy} language={language} setLanguage={setLanguage} query={query} setQuery={setQuery} view={view} setView={setView} />
        <FilterBar copy={copy} ownershipOptions={localizedOwnerships} layerOptions={localizedLayers} ownerFilter={ownerFilter} setOwnerFilter={setOwnerFilter} layerFilter={layerFilter} setLayerFilter={setLayerFilter} />
        <main className="workspace">
          <section className="landscape-panel" aria-label="Agent Sandbox landscape">
            <div className="canvas-meta">
              <span>{view === 'grid' ? 'GRID / 01' : 'CARD / 02'}</span>
              <div><Badge variant="secondary">{filteredItems.length} / {items.length}</Badge><span>{copy.entries}</span></div>
            </div>
            {filteredItems.length ? (view === 'grid' ? <GridLandscape copy={copy} filteredItems={filteredItems} selectedId={selectedId} onSelect={setSelectedId} /> : <CardCatalog copy={copy} deliveryById={deliveryById} filteredItems={filteredItems} layerById={layerById} ownershipOptions={localizedOwnerships} selectedId={selectedId} onSelect={setSelectedId} />) : <NoResults copy={copy} onClear={clearFilters} />}
          </section>
        </main>
        <Legend copy={copy} count={filteredItems.length} ownershipOptions={localizedOwnerships} />
        <DetailSheet copy={copy} deliveryById={deliveryById} item={selected} layerById={layerById} onClose={() => setSelectedId(null)} mobile={mobile} ownershipOptions={localizedOwnerships} />
      </div>
    </TooltipProvider>
  )
}
