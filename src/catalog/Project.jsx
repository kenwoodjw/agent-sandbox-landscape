import { Check, ChevronRight, Plus } from 'lucide-react'
import { summaries } from './summaries.js'
import { categories, locationLabel } from './labels.js'
import RepositoryLink from './RepositoryLink.jsx'

const shortDelivery = {
  zh: { local: '本地', 'self-hosted': '自托管', hosted: '云托管', byoc: '自有云' },
  en: { local: 'Local', 'self-hosted': 'Self-hosted', hosted: 'Hosted', byoc: 'BYOC' },
}

// Show one documented component in the tag. The full list remains in the details.
const surfaceLabels = [
  ['full-platform', '完整平台开源', 'Open platform'],
  ['control-plane', '控制面开源', 'Open control plane'],
  ['runtime', '运行时开源', 'Open runtime'],
  ['data-plane-image', '镜像开源', 'Open image'],
  ['deployment-stack', '部署栈开源', 'Open stack'],
  ['sdk', 'SDK 开源', 'Open SDK'],
]

function ProjectTag({ item, role, language, oss, ossSurfaces }) {
  const zh = language === 'zh'
  if (role === 'all') {
    const category = categories[item.role]
    return <span className="explore-role" title={category[zh ? 'zhHelp' : 'enHelp']}>{category[language]}</span>
  }
  const surface = surfaceLabels.find(([id]) => oss === 'all' ? item.oss.includes(id) : oss === id)
  const label = surface ? surface[zh ? 1 : 2] : (zh ? '开源情况未记录' : 'OSS unknown')
  const title = ossSurfaces.filter(option => item.oss.includes(option.id)).map(option => option.label).join(' · ')
  return <span className="explore-role" data-unknown={!surface} title={title || label}>{label}</span>
}

export default function Project(props) {
  const { item, copy, Mark, language, openProject, toggleComparison, picked, atLimit } = props
  const zh = language === 'zh'
  const deliveryIds = item.deliveries.includes(props.delivery)
    ? [props.delivery, ...item.deliveries.filter(id => id !== props.delivery)]
    : item.deliveries
  const deliveryTitle = deliveryIds.map(id => locationLabel(id, language)).join(' · ')
  const compareLabel = zh ? `对比 ${item.name}` : `Compare ${item.name}`
  const disabled = atLimit && !picked
  const compareHint = disabled ? (zh ? '最多对比 4 个项目' : 'Compare up to 4 projects')
    : (picked ? (zh ? '移出对比' : 'Remove from comparison') : (zh ? '加入对比' : 'Add to comparison'))
  const CompareIcon = picked ? Check : Plus
  return (
    <article className="explore-project" data-picked={picked}>
      <div className="explore-identity">
        <Mark item={item} size={42} />
        <div className="explore-project-name">
          <h2>
            <button type="button" className="explore-details" aria-haspopup="dialog"
              onClick={() => openProject(item.id)} aria-label={copy.viewDetails(item.name)}>
              {item.name}
            </button>
          </h2>
          <small title={item.owner}>{item.owner}</small>
        </div>
        <ChevronRight size={17} aria-hidden="true" />
      </div>
      <p className="explore-summary">{summaries[item.id]?.[language] ?? item.summary}</p>
      <footer className="explore-project-footer">
        <div className="explore-facts">
          <ProjectTag {...props} />
          <span className="explore-deliveries" title={deliveryTitle}>
            {deliveryIds.map(id => shortDelivery[language][id]).join(' · ')}
          </span>
        </div>
        <RepositoryLink item={item} language={language} />
        <button className="explore-compare" type="button" aria-pressed={picked}
          title={compareHint} aria-label={compareLabel} disabled={disabled}
          onClick={() => toggleComparison(item.id)}>
          <CompareIcon size={14} aria-hidden="true" strokeWidth={2.2} />
          {picked ? (zh ? '已选' : 'Added') : (zh ? '对比' : 'Compare')}
        </button>
      </footer>
    </article>
  )
}
