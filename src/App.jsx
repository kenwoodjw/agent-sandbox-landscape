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

const layerIcons = [Layers3Icon, SlidersHorizontalIcon, BoxIcon, CpuIcon]
const layerById = new Map(layers.map((layer) => [layer.id, layer]))
const deliveryById = new Map(deliveries.map((delivery) => [delivery.id, delivery]))

function BrandMark() {
  return <div className="brand-mark" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <span key={index} />)}</div>
}

function Header({ query, setQuery, view, setView }) {
  return (
    <header className="topbar">
      <div className="brand">
        <BrandMark />
        <div>
          <h1>Agent Sandbox Landscape</h1>
          <p>厂商产品、开源项目与真实归属，一图看清</p>
        </div>
      </div>

      <Field className="search-field">
        <InputGroup>
          <InputGroupAddon><SearchIcon /></InputGroupAddon>
          <InputGroupInput value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索名称、厂商、隔离方式…" aria-label="搜索 Sandbox" />
          <InputGroupAddon align="inline-end"><InputGroupText><kbd>/</kbd></InputGroupText></InputGroupAddon>
        </InputGroup>
      </Field>

      <ToggleGroup
        aria-label="视图切换"
        className="view-switch"
        spacing={0}
        size="lg"
        variant="outline"
        value={[view]}
        onValueChange={(values) => values[0] && setView(values[0])}
      >
        <ToggleGroupItem value="grid" aria-label="Grid 视图"><Grid3X3Icon data-icon="inline-start" /><span>Grid</span></ToggleGroupItem>
        <ToggleGroupItem value="card" aria-label="Card 视图"><ListIcon data-icon="inline-start" /><span>Card</span></ToggleGroupItem>
      </ToggleGroup>

      <Button variant="outline" size="icon-lg" render={<a href="/agent-sandbox-landscape-2026-08.md" />} nativeButton={false} aria-label="查看研究报告">
        <InfoIcon />
      </Button>
    </header>
  )
}

function OwnershipSwatch({ ownership }) {
  return <span className="ownership-swatch" data-ownership={ownership} aria-hidden="true" />
}

function FilterBar({ ownerFilter, setOwnerFilter, layerFilter, setLayerFilter }) {
  return (
    <section className="filters" aria-label="Landscape 筛选器">
      <FieldGroup className="filter-groups">
        <FieldSet>
          <FieldLegend variant="label">归属 <span>(Ownership)</span></FieldLegend>
          <ToggleGroup
            aria-label="按归属筛选"
            className="filter-options"
            spacing={2}
            size="lg"
            variant="outline"
            value={ownerFilter === 'all' ? [] : [ownerFilter]}
            onValueChange={(values) => setOwnerFilter(values[0] ?? 'all')}
          >
            {ownerships.map((ownership) => (
              <ToggleGroupItem key={ownership.id} value={ownership.id}>
                <OwnershipSwatch ownership={ownership.id} />
                {ownership.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend variant="label">层级 <span>(Layer)</span></FieldLegend>
          <ToggleGroup
            aria-label="按技术层级筛选"
            className="filter-options"
            spacing={2}
            size="lg"
            variant="outline"
            value={layerFilter === 'all' ? [] : [layerFilter]}
            onValueChange={(values) => setLayerFilter(values[0] ?? 'all')}
          >
            {layers.map((layer, index) => {
              const LayerIcon = layerIcons[index]
              return <ToggleGroupItem key={layer.id} value={layer.id}><LayerIcon data-icon="inline-start" />{layer.filterLabel}</ToggleGroupItem>
            })}
          </ToggleGroup>
        </FieldSet>
      </FieldGroup>
    </section>
  )
}

function OwnershipBadge({ item, short = false }) {
  const ownership = ownerships.find((entry) => entry.id === item.ownership)
  return <Badge variant="outline" data-ownership={item.ownership}>{short ? ownership.short : ownership.label}</Badge>
}

function LogoTile({ item, selected, onSelect }) {
  return (
    <button
      type="button"
      className={cn('logo-tile', selected && 'is-selected')}
      data-ownership={item.ownership}
      onClick={() => onSelect(item.id)}
      aria-label={`查看 ${item.name} 详情`}
    >
      <span className="logo-tile__mark" aria-hidden="true">{item.initials}</span>
      <span className="logo-tile__copy"><span className="logo-tile__name">{item.name}</span><small>{item.owner}</small></span>
    </button>
  )
}

function GridLandscape({ filteredItems, selectedId, onSelect }) {
  return (
    <div className="flat-logo-grid" aria-label="Sandbox Grid">
      {filteredItems.map((item) => <LogoTile key={item.id} item={item} selected={selectedId === item.id} onSelect={onSelect} />)}
    </div>
  )
}

function CatalogCard({ item, selected, onSelect }) {
  return (
    <Card className={cn('catalog-card', selected && 'is-selected')} data-ownership={item.ownership}>
      <button type="button" className="catalog-card__trigger" onClick={() => onSelect(item.id)} aria-label={`查看 ${item.name} 详情`}>
        <div className="catalog-card__hero">
          <span className="catalog-card__mark" aria-hidden="true">{item.initials}</span>
          <div className="catalog-card__identity">
            <strong>{item.name}</strong>
            <small>{item.owner}</small>
            <div className="catalog-card__badges"><OwnershipBadge item={item} short /><Badge variant="secondary">{item.status}</Badge></div>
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

function CardCatalog({ filteredItems, selectedId, onSelect }) {
  return (
    <div className="flat-card-grid" aria-label="Sandbox Card">
      {filteredItems.map((item) => <CatalogCard key={item.id} item={item} selected={selectedId === item.id} onSelect={onSelect} />)}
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

function DetailSheet({ item, onClose, mobile }) {
  const ownership = item ? ownerships.find((entry) => entry.id === item.ownership) : null
  const facts = item ? [
    ['当前治理 / 厂商', item.owner],
    ...(item.origin ? [['起源', item.origin]] : []),
    ['技术层级', layerById.get(item.layer)?.label],
    ['交付方式', deliveryById.get(item.delivery)?.label],
    ['License', item.license],
    ['隔离', item.isolation],
    ['可自托管', item.selfHosted],
    ['状态', item.status],
  ] : []

  return (
    <Sheet open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      {item && (
        <SheetContent side={mobile ? 'bottom' : 'right'} className="detail-sheet">
          <SheetHeader>
            <div className="detail-title">
              <span className="detail-mark" data-ownership={item.ownership}>{item.initials}</span>
              <div><SheetTitle>{item.name}</SheetTitle><OwnershipBadge item={item} /></div>
            </div>
            <SheetDescription>{ownership.description}</SheetDescription>
          </SheetHeader>

          <ScrollArea className="detail-scroll">
            <div className="detail-content">
              <FactList facts={facts} />
              <p className="summary">{item.summary}</p>
              <Card size="sm">
                <CardHeader>
                  <CardTitle>归属关系怎么读</CardTitle>
                  <CardDescription>{item.origin ? '起源与当前治理需要分开记录' : '仓库维护与商业产品关系'}</CardDescription>
                </CardHeader>
                <CardContent>
                  {item.origin ? (
                    <div className="lineage"><span className="lineage-node">{item.origin}</span><span className="lineage-arrow"><small>发起 / 演化</small>→</span><span className="lineage-node current">{item.owner}</span></div>
                  ) : (
                    <div className="single-relation"><span className="lineage-node current">{item.owner}</span><span>维护 / 提供</span><span className="lineage-node">{item.name}</span></div>
                  )}
                  <p className="relation-note">{item.relation}</p>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>

          <SheetFooter className="detail-actions">
            {item.repo && <Button render={<a href={item.repo} target="_blank" rel="noreferrer" />} nativeButton={false}>官方仓库 <ExternalLinkIcon data-icon="inline-end" /></Button>}
            <Button variant={item.repo ? 'outline' : 'default'} render={<a href={item.source} target="_blank" rel="noreferrer" />} nativeButton={false}>一手来源 <ExternalLinkIcon data-icon="inline-end" /></Button>
          </SheetFooter>
        </SheetContent>
      )}
    </Sheet>
  )
}

function NoResults({ onClear }) {
  return (
    <Empty className="no-results">
      <EmptyHeader>
        <EmptyMedia variant="icon"><FileSearchIcon /></EmptyMedia>
        <EmptyTitle>没有匹配的 Sandbox</EmptyTitle>
        <EmptyDescription>尝试缩短关键词，或清除归属与层级筛选。</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button variant="outline" onClick={onClear}>清除全部筛选</Button></EmptyContent>
    </Empty>
  )
}

function Legend({ count }) {
  return (
    <footer className="legend">
      <div className="legend-count"><Badge variant="secondary">{count} 个可见</Badge><span>数据截至 2026-08-30</span></div>
      <div className="legend-items">
        {ownerships.map((ownership) => <div className="legend-item" key={ownership.id}><OwnershipSwatch ownership={ownership.id} /><div><strong>{ownership.label}</strong><small>{ownership.description}</small></div></div>)}
      </div>
      <div className="legend-line"><span className="git-line" aria-hidden="true">········→</span><small>起源 / 演化，不代表当前归属</small></div>
    </footer>
  )
}

export default function App() {
  const [query, setQuery] = useState('')
  const [view, setView] = useState('grid')
  const [ownerFilter, setOwnerFilter] = useState('all')
  const [layerFilter, setLayerFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 760px)').matches)

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
        event.preventDefault()
        document.querySelector('[aria-label="搜索 Sandbox"]')?.focus()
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
    return items.filter((item) => {
      const matchesOwner = ownerFilter === 'all' || item.ownership === ownerFilter
      const matchesLayer = layerFilter === 'all' || item.layer === layerFilter
      const haystack = `${item.name} ${item.owner} ${item.summary} ${item.isolation}`.toLocaleLowerCase()
      return matchesOwner && matchesLayer && (!normalized || haystack.includes(normalized))
    })
  }, [query, ownerFilter, layerFilter])

  useEffect(() => {
    if (selectedId && !filteredItems.some((item) => item.id === selectedId)) setSelectedId(null)
  }, [filteredItems, selectedId])

  const selected = items.find((item) => item.id === selectedId) || null
  const clearFilters = () => {
    setQuery('')
    setOwnerFilter('all')
    setLayerFilter('all')
  }

  return (
    <TooltipProvider>
      <div className="app-shell">
        <Header query={query} setQuery={setQuery} view={view} setView={setView} />
        <FilterBar ownerFilter={ownerFilter} setOwnerFilter={setOwnerFilter} layerFilter={layerFilter} setLayerFilter={setLayerFilter} />
        <main className="workspace">
          <section className="landscape-panel" aria-label="Agent Sandbox landscape">
            <div className="canvas-meta">
              <span>{view === 'grid' ? 'GRID / 01' : 'CARD / 02'}</span>
              <div><Badge variant="secondary">{filteredItems.length} / {items.length}</Badge><span>ENTRIES</span></div>
            </div>
            {filteredItems.length ? (view === 'grid' ? <GridLandscape filteredItems={filteredItems} selectedId={selectedId} onSelect={setSelectedId} /> : <CardCatalog filteredItems={filteredItems} selectedId={selectedId} onSelect={setSelectedId} />) : <NoResults onClear={clearFilters} />}
          </section>
        </main>
        <Legend count={filteredItems.length} />
        <DetailSheet item={selected} onClose={() => setSelectedId(null)} mobile={mobile} />
      </div>
    </TooltipProvider>
  )
}
