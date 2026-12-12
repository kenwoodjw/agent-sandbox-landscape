import { Building2, Check, CircleHelp, Landmark, Maximize2, Minimize2, Users, UsersRound } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { roleIcons } from './Facets.jsx'
import { categories } from './labels.js'
import { mapName } from './mapNames.js'
import { summaries } from './summaries.js'
import { landscapeGroups } from './discovery.js'
import Architecture from './Architecture.jsx'
import RepositoryLink from './RepositoryLink.jsx'
import './LandscapeMap.css'

const groupIcons = {
  ...roleIcons,
  'vendor-controlled': Building2,
  'commercial-team': UsersRound,
  'project-maintainer': Users,
  'foundation-sig': Landmark,
  unknown: CircleHelp,
}

function MapProject({ item, Mark, language, copy, openProject, picked, expanded, mobile }) {
  const zh = language === 'zh'
  const caption = expanded ? item.name : mapName(item, language)
  return (
    <Tooltip disabled={mobile} disableHoverablePopup>
      <TooltipTrigger delay={260} render={
        <button type="button" className="map-project" data-picked={picked} aria-haspopup="dialog"
          aria-label={copy.viewDetails(item.name)} onClick={() => openProject(item.id)}>
          <Mark item={item} size={38} />
          <span className="map-label">{caption}{expanded && <small>{item.owner}</small>}</span>
          {picked && <span className="map-picked"><Check size={11} aria-hidden="true"/><span className="sr-only">{zh ? '已加入对比' : 'Added to comparison'}</span></span>}
        </button>
      } />
      <TooltipContent className="map-tip" sideOffset={6}>
        <strong>{item.name}</strong>
        <span>{item.owner}</span>
        <p>{summaries[item.id][language]}</p>
      </TooltipContent>
    </Tooltip>
  )
}

export default function LandscapeMap(props) {
  const { language, roles, governance, groupBy, results, comparisonIds, role, steward, hasFilters, onFocusGroup } = props
  const zh = language === 'zh'
  const byRole = groupBy === 'role'
  const groups = landscapeGroups(results, groupBy, roles, governance)
  const active = byRole ? role : steward
  return (
    <div className="landscape-map" data-group={groupBy} data-overview={!hasFilters} data-names={props.showNames}>
      {groups.map(({ group, entries }) => {
        const Icon = groupIcons[group.id]
        const title = byRole ? categories[group.id][language] : group.label
        const description = byRole && categories[group.id][zh ? 'zhHelp' : 'enHelp']
        const focused = active === group.id
        const action = focused ? (zh ? '取消分类筛选' : 'Clear category') : (zh ? '单独查看' : 'Focus on')
        const single = group.id === 'appliance' && entries.length === 1
        return (
          <section className="map-region" data-category={group.id} key={group.id} aria-label={title}>
            <h2>
              <button type="button" className="map-heading" aria-pressed={focused}
                aria-label={action + ' ' + title} title={action + ' ' + title}
                onClick={() => onFocusGroup(byRole ? 'role' : 'steward', focused ? 'all' : group.id)}>
                <Icon aria-hidden="true" size={18} />
                {title}
                <span className="map-count">{entries.length}</span>
                {description && <span className="map-description">{description}</span>}
                {focused ? <Minimize2 size={15} aria-hidden="true" /> : <Maximize2 size={15} aria-hidden="true" />}
              </button>
            </h2>
            <div className="map-logos" data-expanded={hasFilters || single}>
              {entries.map(item =>
                <div className="map-entry" key={item.id}>
                  <MapProject item={item} {...props} picked={comparisonIds.includes(item.id)} expanded={hasFilters || single} />
                  <RepositoryLink item={item} language={language} />
                </div>
              )}
              {single && !hasFilters && <Architecture />}
            </div>
          </section>
        )
      })}
    </div>
  )
}
