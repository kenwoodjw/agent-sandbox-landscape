import { useState } from 'react'
import { Columns2, X } from 'lucide-react'
import { comparisonLimit } from './discovery.js'
import ComparisonDialog from './ComparisonDialog.jsx'
import './CompareBar.css'

export default function CompareBar({ comparisonIds, setComparisonIds, items, toggleComparison, ...props }) {
  const [open, setOpen] = useState(false)
  const { Mark, language } = props
  const zh = language === 'zh'
  const projects = comparisonIds.map(id => items.find(item => item.id === id))
  const count = projects.length
  const label = zh ? '项目对比' : 'Compare projects'
  const status = count === 1
    ? (zh ? '再选 1 个即可对比' : 'Pick 1 more')
    : count === comparisonLimit ? (zh ? '已达上限' : 'Limit reached') : (zh ? '已选项目' : 'Selected')
  return (
    <>
      <aside className="shortlist" aria-label={label} data-count={count}>
        <div className="shortlist-projects">
          {projects.map(item => {
            const removeLabel = zh ? `移除 ${item.name}` : `Remove ${item.name}`
            return (
              <div className="shortlist-item" key={item.id}>
                <Mark item={item} size={23} />
                <span className="shortlist-name" title={item.name}>{item.name}</span>
                <button type="button" title={removeLabel} aria-label={removeLabel}
                  onClick={() => toggleComparison(item.id)}>
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            )
          })}
        </div>
        <span className="shortlist-status" role="status" aria-atomic="true">
          <span>{status}</span> {count}/{comparisonLimit}
        </span>
        <button type="button" className="shortlist-clear" onClick={() => setComparisonIds([])}>
          {zh ? '清空' : 'Clear'}
        </button>
        <button type="button" className="shortlist-open" aria-haspopup="dialog"
          disabled={count < 2} onClick={() => setOpen(true)}>
          <Columns2 size={16} aria-hidden="true" />
          {zh ? '对比' : 'Compare'}{count > 1 && (zh ? ` ${count} 个项目` : ` ${count}`)}
        </button>
      </aside>
      {open && <ComparisonDialog {...props} projects={projects} onClose={() => setOpen(false)} />}
    </>
  )
}
