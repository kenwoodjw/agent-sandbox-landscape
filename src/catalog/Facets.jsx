import { Box, Boxes, ChevronDown, Cloud, CodeXml, FileBox, Layers, Network, SearchX, SlidersHorizontal } from 'lucide-react'
import { recordedSurfaces } from './discovery.js'

export const roleIcons = { all: Boxes, platform: Layers, orchestrator: Network, runtime: Box, appliance: FileBox, integrated: Cloud }

function Filter({ label, allLabel, narrowLabel, value, setValue, choices, counts, icon: Icon }) {
  const selected = choices.find(choice => choice.id === value)
  const caption = selected?.short ?? selected?.label ?? label
  return (
    <label className="catalog-facet" data-active={Boolean(selected)} title={selected?.label ?? label}>
      <Icon size={15} aria-hidden="true" />
      <span>{!selected && narrowLabel
        ? <><span className="facet-regular">{caption}</span><span className="facet-short">{narrowLabel}</span></>
        : caption}</span>
      <ChevronDown size={14} aria-hidden="true" />
      <select aria-label={label} value={value} onChange={event => setValue(event.target.value)}>
        <option value="all">{selected ? `${label} · ${allLabel}` : label}</option>
        {choices.map(choice => (
          <option key={choice.id} value={choice.id} disabled={Boolean(counts) && !counts[choice.id] && choice.id !== value}>
            {choice.label}{counts && ` (${counts[choice.id] || 0})`}
          </option>
        ))}
      </select>
    </label>
  )
}

export function Facets({
  copy, language, delivery, setDelivery, steward, setSteward, deliveries, governance,
  design, ossSurfaces, oss, setOss, counts,
}) {
  const zh = language === 'zh'
  const explore = design === 'explore'
  const allLabel = zh ? '全部' : 'All'
  const scopes = explore && [
    ...ossSurfaces.filter(option => recordedSurfaces.some(surface => surface.id === option.id)),
    { id: 'unrecorded', label: zh ? '未记录' : 'Not recorded' },
  ]
  return (
    <div className="catalog-facets">
      <Filter icon={SlidersHorizontal} label={copy.governance} allLabel={allLabel} value={steward} setValue={setSteward}
        choices={governance} counts={counts?.steward} />
      <Filter icon={Cloud} label={zh || !explore ? copy.delivery : 'Delivery'} allLabel={allLabel} value={delivery} setValue={setDelivery}
        choices={deliveries} counts={counts?.delivery} />
      {explore && <Filter icon={CodeXml} label={zh ? '开源范围' : 'Open source'} allLabel={allLabel} narrowLabel={!zh && 'OSS'} value={oss} setValue={setOss}
        choices={scopes} counts={counts.oss} />}
    </div>
  )
}

export function EmptyResults({ copy, clearFilters, roleCandidates, role, setRole, language, design }) {
  const count = roleCandidates?.length ?? 0
  const zh = language === 'zh'
  const otherRoles = design === 'explore' && role !== 'all' && count > 0
  return (
    <section className="catalog-none">
      <SearchX size={28} aria-hidden="true" />
      <h2>{copy.noResults}</h2>
      {otherRoles && <button type="button" onClick={() => setRole('all')}>
        {zh ? `查看其他分类中的 ${count} 个匹配项目` : `Show matches in other roles (${count})`}
      </button>}
      <button type="button" onClick={clearFilters}>{copy.clearFilters}</button>
    </section>
  )
}
