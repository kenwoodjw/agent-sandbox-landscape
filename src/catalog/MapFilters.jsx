import { useRef, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { SlidersHorizontal, X } from 'lucide-react'
import { categories, features, locations } from './labels.js'
import { filterCatalog, recordedSurfaces } from './discovery.js'
import './MapFilters.css'

const reset = { role: 'all', delivery: 'all', feature: 'all', steward: 'all', oss: 'all' }
const viewLabel = (zh, n) => zh ? `查看 ${n} 个项目` : `Show ${n} ${n === 1 ? 'project' : 'projects'}`

export function filterGroups({ language, roles, governance, ossSurfaces }) {
  const zh = language === 'zh'
  const options = entries => entries.map(entry => ({ id: entry.id, label: entry[language] }))
  const surfaces = ossSurfaces.filter(entry => recordedSurfaces.some(record => record.id === entry.id))
  return [
    { key: 'role', title: zh ? '架构角色' : 'Architecture role', choices: roles.map(entry => ({ id: entry.id, label: categories[entry.id][language] })) },
    { key: 'delivery', title: zh ? '运行位置' : 'Runs on', choices: options(locations) },
    { key: 'feature', title: zh ? '功能' : 'Feature', choices: options(features) },
    { key: 'oss', title: zh ? '开源范围' : 'Open source', choices: [...surfaces, { id: 'unrecorded', label: zh ? '未记录' : 'Not recorded' }] },
    { key: 'steward', title: zh ? '治理方式' : 'Governance', choices: governance },
  ]
}

function Filters({ language, items, query, groups, current, apply }) {
  const zh = language === 'zh'
  const [draft, setDraft] = useState(current)
  const { counts, results, roleCandidates } = filterCatalog(items, { ...draft, query })
  const countFor = (key, id) => key === 'role' ? roleCandidates.filter(item => item.role === id).length : counts[key][id] ?? 0
  return (
    <>
      <div className="chooser-body">
        <Dialog.Title>{zh ? '筛选项目' : 'Filter projects'}</Dialog.Title>
        {query.trim() && <p className="chooser-note">{zh ? '在搜索结果中筛选' : 'Filter search results for'} “{query.trim()}”</p>}
        <div className="chooser-fields">
          {groups.map(({ key, title, choices }) => (
            <label key={key}>
              <span>{title}</span>
              <select value={draft[key]} onChange={event => setDraft({ ...draft, [key]: event.target.value })}>
                <option value="all">{zh ? '不限' : 'Any'}</option>
                {choices.map(({ id, label }) => {
                  const count = countFor(key, id)
                  return <option value={id} key={id} disabled={!count && id !== draft[key]}>{label} ({count})</option>
                })}
              </select>
            </label>
          ))}
        </div>
      </div>
      <footer>
        <button type="button" onClick={() => setDraft(reset)}>{zh ? '重置筛选' : 'Reset filters'}</button>
        <button type="button" className="chooser-apply" onClick={() => apply(draft)}>{viewLabel(zh, results.length)}</button>
      </footer>
    </>
  )
}

export default function MapFilters({ groups, current, applyFilters, focusResults, language, items, query }) {
  const zh = language === 'zh'
  const [open, setOpen] = useState(false)
  const submitted = useRef(false)
  function apply(draft) {
    submitted.current = true
    applyFilters(draft)
    setOpen(false)
  }

  return (
    <Dialog.Root open={open} onOpenChangeComplete={next => {
      if (!next && submitted.current) focusResults()
    }} onOpenChange={next => {
      if (next) submitted.current = false
      setOpen(next)
    }}>
      <Dialog.Trigger className="filters-trigger" aria-label={zh ? '筛选项目' : 'Filter projects'}><SlidersHorizontal size={16} aria-hidden="true" />{zh ? '筛选' : 'Filters'}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="chooser-backdrop" />
        <Dialog.Popup className="chooser" finalFocus={() => !submitted.current}>
          <Dialog.Close className="chooser-close" aria-label={zh ? '关闭' : 'Close'}><X size={19} /></Dialog.Close>
          <Filters {...{ language, items, query, groups, current, apply }} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
