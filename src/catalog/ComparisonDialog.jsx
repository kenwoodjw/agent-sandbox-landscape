import { useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowLeftRight, X } from 'lucide-react'
import { ProjectLinks } from './RepositoryLink.jsx'
import { locationLabel } from './labels.js'
import { summaries } from './summaries.js'
import './ComparisonDialog.css'

// Taxonomy order keeps equivalent sets comparable regardless of their source order.
function labels(options, ids, format = option => option.label) {
  return options.filter(option => ids.includes(option.id)).map(format).join(' · ')
}

export default function ComparisonDialog({ projects, copy, language, roles, governance, deliveries, ossSurfaces, onClose, Mark }) {
  const [differencesOnly, setDifferencesOnly] = useState(false)
  const zh = language === 'zh'
  const title = zh ? '项目对比' : 'Compare projects'
  const rows = [
    [zh ? '主要用途' : 'What it does', item => summaries[item.id]?.[language] ?? item.summary],
    [zh ? '在哪运行' : 'Where it runs', item => labels(deliveries, item.deliveries, option => locationLabel(option.id, language))],
    [copy.isolation, item => item.isolation],
    [zh ? '开源范围' : 'Open source', item => labels(ossSurfaces, item.oss) || (zh ? '未记录' : 'Not recorded')],
    [copy.license, item => item.license],
    [zh ? '能自己部署吗' : 'Can I host it?', item => item.selfHosted],
    [copy.role, item => roles.find(role => role.id === item.role)?.filterLabel],
    [zh ? '维护者' : 'Maintainer', item => item.owner],
    [copy.governance, item => governance.find(model => model.id === item.governance)?.label],
  ].map(([label, getValue]) => ({ label, values: projects.map(getValue) }))

  return (
    <Dialog.Root defaultOpen onOpenChange={open => { if (!open) onClose() }}>
      <Dialog.Portal>
        <Dialog.Backdrop className="compare-backdrop" />
        <Dialog.Popup className="compare-dialog" data-count={projects.length} style={{ '--projects': projects.length }}>
          <header className="compare-header">
            <div className="compare-heading">
              <Dialog.Title>{zh ? title : <>Compare<span> projects</span></>}</Dialog.Title>
              {projects.length > 2 && <small>
                <ArrowLeftRight size={13} aria-hidden="true" />
                {zh ? `左右滑动查看 ${projects.length} 个项目` : `Swipe to see all ${projects.length}`}
              </small>}
            </div>
            <label>
              <input type="checkbox" checked={differencesOnly} onChange={event => setDifferencesOnly(event.target.checked)} />
              {zh ? '只看差异' : 'Differences only'}
            </label>
            <Dialog.Close aria-label={zh ? '关闭对比' : 'Close comparison'}><X size={19} /></Dialog.Close>
          </header>
          <div className="compare-scroll" role="region" tabIndex={0} aria-label={title}>
            <table aria-label={title}>
              <colgroup>
                <col className="compare-stub" />
                <col span={projects.length} />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">{zh ? '对比项' : 'Attribute'}</th>
                  {projects.map(item => (
                    <th key={item.id} scope="col">
                      <div className="compare-name"><Mark item={item} size={32} />{item.name}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(({ label, values }) => {
                  if (differencesOnly && values.every(value => value === values[0])) return null
                  return (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {values.map((value, i) => <td key={projects[i].id}>{value}</td>)}
                    </tr>
                  )
                })}
                <tr>
                  <th scope="row">{zh ? '来源' : 'Source'}</th>
                  {projects.map(item => (
                    <td key={item.id}>
                      <ProjectLinks item={item} language={language} />
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
