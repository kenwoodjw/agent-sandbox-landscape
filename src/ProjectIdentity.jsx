import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export function GovernanceBadge({ item, governanceOptions, short = false }) {
  const governance = governanceOptions.find((entry) => entry.id === item.governance)
  return <Badge variant="outline" data-ownership={item.governance}>{short ? governance?.short : governance?.label}</Badge>
}

export function ProjectMark({ className, item }) {
  return (
    <span className={cn('project-mark', className)} data-ownership={item.governance} aria-hidden="true">
      <span className="project-mark__fallback">{item.initials}</span>
      <img src={item.icon} alt="" loading="lazy" onLoad={(event) => { event.currentTarget.dataset.loaded = '' }} onError={(event) => { event.currentTarget.hidden = true }} />
    </span>
  )
}
