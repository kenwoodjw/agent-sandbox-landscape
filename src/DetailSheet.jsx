import { Check, ChevronDown, ExternalLinkIcon, Minus, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { GovernanceBadge, ProjectMark } from './ProjectIdentity.jsx'
import { cn } from '@/lib/utils'
import { comparisonLimit } from './catalog/discovery.js'
import { categories, features, locationLabel } from './catalog/labels.js'
import { summaries } from './catalog/summaries.js'
import { ProjectLinks } from './catalog/RepositoryLink.jsx'
import { viewHref } from './url-state.js'
import './catalog/ProjectDetails.css'

function FactList({ facts }) {
  return <dl className="facts">{facts.filter(([, value]) => value).map(([label, value], index, filtered) => <div key={label}><div className="fact-row"><dt>{label}</dt><dd>{value}</dd></div>{index < filtered.length - 1 && <Separator />}</div>)}</dl>
}

function TagList({ title, values, emptyLabel }) {
  return <div className="tag-section"><h3>{title}</h3><div className="detail-tags">{values.length ? values.map((value) => <Badge key={value} variant="secondary">{value}</Badge>) : <span>{emptyLabel}</span>}</div></div>
}

function ProjectDetails({ item, language, palette, copy, onClose, comparisonIds, toggleComparison, mobile, roleById, governanceById, capabilityById, ossById }) {
  const zh = language === 'zh'
  const chosen = comparisonIds.includes(item.id)
  const full = !chosen && comparisonIds.length >= comparisonLimit
  const tasks = features.filter(feature => item.capabilities.includes(feature.id))
  const scope = item.oss.map(id => ossById.get(id)?.label).filter(Boolean).join(' · ')
  const category = categories[item.role]
  const facts = [
    [zh ? '在哪运行' : 'Where it runs', item.deliveries.map(id => locationLabel(id, language)).join(' · ')],
    [zh ? '能自己部署吗' : 'Can I host it?', item.selfHosted],
    [copy.openSourceSurfaces, scope || copy.noOpenSourceSurface],
    [copy.license, item.license],
    [zh ? '版本与实测' : 'Benchmarks', <a href={viewHref('versions', { language, palette }, item.id)} className="text-primary underline underline-offset-4">{zh ? '查看版本记录与测试状态' : 'Release history and test status'}</a>],
  ]
  const sources = [
    [copy.currentGovernance, item.owner], [copy.governanceModel, governanceById.get(item.governance)?.label],
    [copy.origin, item.origin], [copy.status, item.status],
    [copy.evidence, `${item.evidenceType} · ${item.lastVerifiedAt}`], [copy.confidence, item.confidence],
  ]
  return (
    <Sheet open onOpenChange={open => { if (!open) onClose() }}>
      <SheetContent side={mobile ? 'bottom' : 'right'} className="detail-sheet catalog-detail-sheet project-details">
        <SheetHeader>
          <div className="detail-title">
            <ProjectMark className="detail-mark" item={item} />
            <div><SheetTitle>{item.name}</SheetTitle><small>{item.owner}</small></div>
          </div>
          <SheetDescription>{summaries[item.id][language]}</SheetDescription>
        </SheetHeader>
        <div className="project-info" tabIndex={0}>
          {tasks.length > 0 && <section>
            <h3>{zh ? '可以做什么' : 'What you can do'}</h3>
            <ul>{tasks.map(entry => <li key={entry.id}><Check size={15} aria-hidden="true" />{entry[language]}</li>)}</ul>
          </section>}
          <FactList facts={facts} />
          <details>
            <summary>{zh ? '技术细节' : 'Technical details'}<ChevronDown size={16}/></summary>
            <p>{item.summary}</p>
            <FactList facts={[[copy.primaryRole, roleById.get(item.role)?.label], [copy.isolation, item.isolation], [copy.ecosystem, item.ecosystem]]} />
            <p>{category[zh ? 'zhHelp' : 'enHelp']}</p>
            <TagList title={copy.implementedLayers} values={item.capabilities.map(id => capabilityById.get(id)?.label).filter(Boolean)} emptyLabel="—" />
          </details>
          <details>
            <summary>{zh ? '维护者与资料核验' : 'Maintainers and evidence'}<ChevronDown size={16}/></summary>
            <FactList facts={sources} />
            <p>{governanceById.get(item.governance)?.description}</p>
            <p>{item.commercialRelation}</p>
            {item.relation !== item.commercialRelation && <p>{item.relation}</p>}
          </details>
        </div>
        <SheetFooter className="project-next">
          <ProjectLinks item={item} language={language} />
          <button type="button" disabled={full} onClick={() => { toggleComparison(item.id); onClose() }}>
            {!full && (chosen ? <Minus size={16} /> : <Plus size={16} />)}
            {full ? (zh ? '已选满 4 个' : '4 selected') : chosen ? (zh ? '移出对比' : 'Remove') : (zh ? '加入对比' : 'Add to compare')}
          </button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export default function DetailSheet(props) {
  if (props.explore) return <ProjectDetails {...props} />
  const { capabilityById, copy, deliveryById, governanceById, item, ossById, roleById, onClose, mobile, governanceOptions, summaryInHeader } = props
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
