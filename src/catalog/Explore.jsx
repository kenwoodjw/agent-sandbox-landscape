import { useRef, useState } from 'react'
import { ArrowUpRight, Grid2X2, Layers, LayoutDashboard, List, ShieldCheck, Tags, UsersRound, X } from 'lucide-react'
import { resultsSectionId } from '../url-state.js'
import { latestVerificationDate } from '../data.js'
import { EmptyResults } from './Facets.jsx'
import CompareBar from './CompareBar.jsx'
import { comparisonLimit } from './discovery.js'
import MapFilters, { filterGroups } from './MapFilters.jsx'
import Project from './Project.jsx'
import LandscapeMap from './LandscapeMap.jsx'
import RepositoryLink from './RepositoryLink.jsx'
import { AtlasMark } from './Architecture.jsx'
import './Explore.css'

function ViewControls({ view, setView, groupBy, setGroupBy, language, copy, children }) {
  const zh = language === 'zh'
  const modes = [
    ['grid', LayoutDashboard, zh ? '图谱' : 'Map'],
    ['card', Grid2X2, zh ? '卡片' : 'Cards'],
    ['list', List, zh ? '列表' : 'List'],
  ]
  return (
    <>
      {view === 'grid' && (
        <div className="explore-group" role="group" aria-label={zh ? '图谱分组' : 'Map grouping'}>
          <button type="button" aria-pressed={groupBy === 'role'} onClick={() => setGroupBy('role')}>
            <Layers size={16} aria-hidden="true" />{zh ? '架构角色' : 'Architecture'}
          </button>
          <button type="button" aria-pressed={groupBy === 'governance'} onClick={() => setGroupBy('governance')}>
            <UsersRound size={16} aria-hidden="true" />{zh ? '治理方式' : 'Governance'}
          </button>
        </div>
      )}
      {children}
      <div className="explore-mode" role="group" aria-label={copy.viewSwitcher}>
        {modes.map(([id, Icon, label]) =>
          <button key={id} type="button" title={label} aria-label={label} aria-pressed={view === id} onClick={() => setView(id)}>
            <Icon size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </>
  )
}

function Foundations({ language, substrates, Mark }) {
  const zh = language === 'zh'
  return (
    <footer className="map-foundations">
      <h2><ShieldCheck size={17} aria-hidden="true" />{zh ? '底层隔离技术' : 'Isolation technologies'}</h2>
      <div>
        {substrates.map(item => {
          const name = <><Mark item={item} size={24} />{item.name}</>
          return (
            <div className="foundation" key={item.id}>
              {item.source !== item.repo && <a href={item.source} target="_blank" rel="noreferrer">
                {name}<ArrowUpRight size={13} aria-hidden="true" />
              </a>}
              <RepositoryLink item={item} language={language}>{item.source === item.repo && name}</RepositoryLink>
            </div>
          )
        })}
      </div>
    </footer>
  )
}

export default function Explore(props) {
  const { results, items, language, controls, Search, hasFilters, clearFilters, query } = props
  const { view, setView, comparisonIds, role, delivery, feature, steward, oss, setGroupBy } = props
  const zh = language === 'zh'
  const headingRef = useRef(null)
  const [showNames, setShowNames] = useState(false)
  const current = { role, delivery, feature, steward, oss }
  const setters = { role: props.setRole, delivery: props.setDelivery, feature: props.setFeature, steward: props.setSteward, oss: props.setOss }
  const groups = filterGroups(props)
  const active = groups.filter(group => current[group.key] !== 'all')

  function showTop() {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  function focusResults() {
    headingRef.current?.focus({ preventScroll: true })
    showTop()
  }
  function applyFilters(draft) {
    for (const [key, value] of Object.entries(draft)) setters[key](value)
  }
  function focusGroup(key, id) {
    setters[key](id)
    focusResults()
  }

  return (
    <div className="explore-view">
      <header>
        <div className="explore-wrap">
          <a href="/" className="explore-logo" onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            clearFilters()
            setView('grid')
            setGroupBy('role')
            showTop()
          }}><AtlasMark /> Sandbox Atlas</a>
          <div className="explore-searchbar" onInput={showTop}>
            <Search className="explore-search" onClear={showTop} />
          </div>
          {controls}
        </div>
      </header>
      <main className="explore-wrap" id={resultsSectionId}>
        <div className="explore-navigation">
          <div className="explore-title">
            <h1 tabIndex={-1} ref={headingRef}>Agent Sandbox Landscape</h1>
            <div className="explore-meta">
              {zh && <span>智能体沙箱生态图谱</span>}
              <span role="status" aria-atomic="true">
                {hasFilters ? (zh ? `显示 ${results.length} / ${items.length} 个项目` : `${results.length} of ${items.length} projects`)
                  : (zh ? `${items.length} 个项目` : `${items.length} projects`)}
              </span>
              <span className="map-date">{zh ? '最近核验' : 'Last verified'} <time>{latestVerificationDate}</time></span>
              {view === 'grid' && !hasFilters && (
                <button type="button" className="map-names" aria-pressed={showNames} onClick={() => setShowNames(value => !value)}>
                  <Tags size={14} aria-hidden="true" />
                  {zh ? (showNames ? '隐藏名称' : '显示名称') : (showNames ? 'Hide names' : 'Show names')}
                </button>
              )}
            </div>
          </div>
          <div className="explore-tools">
            <ViewControls {...props}>
              <MapFilters {...{ groups, current, applyFilters, focusResults, items, language, query }} />
            </ViewControls>
          </div>
        </div>
        {hasFilters && <div className="explore-chips">
          {active.map(group => {
            const label = group.choices.find(entry => entry.id === current[group.key])?.label
            return <button type="button" key={group.key} onClick={() => focusGroup(group.key, 'all')}
              aria-label={zh ? `移除筛选 ${label}` : `Remove filter ${label}`}>
              {label}<X size={13} aria-hidden="true" />
            </button>
          })}
          <button type="button" className="explore-clear" onClick={() => { clearFilters(); focusResults() }}>
            {view === 'grid' ? (zh ? '返回全图' : 'Show full map') : (zh ? '清除筛选' : 'Clear filters')}
          </button>
        </div>}
        {!results.length ? <EmptyResults {...props} /> : view === 'grid' ? (
          <LandscapeMap {...props} showNames={showNames} onFocusGroup={focusGroup} />
        ) : (
          <div className="explore-projects" data-compact={view === 'list'}>
            {results.map(item => (
              <Project {...props} item={item} key={item.id} picked={comparisonIds.includes(item.id)}
                atLimit={comparisonIds.length >= comparisonLimit} />
            ))}
          </div>
        )}
        <Foundations {...props} />
      </main>
      {comparisonIds.length > 0 && <CompareBar {...props} />}
    </div>
  )
}
