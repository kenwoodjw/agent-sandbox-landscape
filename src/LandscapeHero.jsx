import { ArrowDownRightIcon, ArrowUpRightIcon, BookOpenIcon } from 'lucide-react'
import { resultsSectionId } from './url-state.js'

const reportPath = '/agent-sandbox-landscape-2026-09.md'

export default function LandscapeHero({ copy, design, groups, language, roleFilter, roleIcons, setRoleFilter }) {
  const isAtlas = design === 'atlas'
  const isGuide = design === 'field-guide'
  const largestRole = Math.max(1, ...groups.map(({ count }) => count))

  return (
    <section className="landscape-hero">
      <div className="landscape-hero__intro">
        <h1>Agent Sandbox Landscape</h1>
        <p>{copy.tagline}</p>
        {isAtlas && <a href={`#${resultsSectionId}`} className="landscape-hero__link">{language === 'zh' ? '浏览项目' : 'Browse sandboxes'} <ArrowDownRightIcon aria-hidden="true" /></a>}
      </div>
      {isAtlas && (
        <div className="atlas-roles" role="group" aria-labelledby="atlas-role-title">
          <h2 id="atlas-role-title">{language === 'zh' ? '项目角色分布' : 'Projects by role'}</h2>
          {groups.map(({ role, count }) => {
            const Icon = roleIcons[role.id]
            return (
              <button key={role.id} type="button" aria-pressed={roleFilter === role.id} onClick={() => setRoleFilter(roleFilter === role.id ? 'all' : role.id)}>
                <Icon aria-hidden="true" />
                <span>{role.filterLabel}</span>
                <span className="atlas-roles__track" aria-hidden="true">
                  <span style={{ width: `${count / largestRole * 100}%` }} />
                </span>
                <strong>{count}</strong>
              </button>
            )
          })}
        </div>
      )}
      {isGuide && (
        <aside className="guide-source">
          <BookOpenIcon aria-hidden="true" />
          <div>
            <p>{copy.dataAsOf}</p>
            <a href={reportPath}>{copy.researchReport} <ArrowUpRightIcon aria-hidden="true" /></a>
          </div>
        </aside>
      )}
      {!isAtlas && !isGuide && <p className="landscape-hero__date">{copy.dataAsOf}</p>}
    </section>
  )
}
