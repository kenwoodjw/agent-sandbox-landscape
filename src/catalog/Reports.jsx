import { useEffect, useState } from 'react'
import { Activity, ArrowUpRight, BookOpen, Check, ChevronDown, Copy, Download, History, Search, X } from 'lucide-react'
import { reportViews, viewHref } from '../url-state.js'
import Performance from './Performance.jsx'
import './Reports.css'

const repository = 'https://github.com/kenwoodjw/agent-sandbox-landscape'
const files = { benchmarks: '/benchmarks/history.json', versions: '/benchmarks/versions.json', methods: '/benchmarks/methods.md' }
const titles = {
  benchmarks: ['Performance', '性能实测', Activity],
  versions: ['Version tracker', '版本追踪', History],
  methods: ['Methodology', '复现方法', BookOpen],
}

function VersionRow({ item, entry, zh, Mark, tested, settings }) {
  const [expanded, setExpanded] = useState(false)
  const kinds = zh ? { release: '项目发布', tag: '仓库标签', sdk: 'SDK', upstream: '上游组件', untracked: '暂无版本源' }
    : { release: 'Release', tag: 'Git tag', sdk: 'SDK', upstream: 'Upstream', untracked: 'No version feed' }
  const hint = entry.status === 'error' ? (zh ? '更新失败' : 'Refresh failed')
    : entry.status === 'no-release' ? (zh ? '未发现稳定版' : 'No stable release') : null
  const latestTested = tested.includes(entry.version) && ['tag', 'release'].includes(entry.kind)
  const source = entry.source ?? item.source
  return (
    <li>
      <div className="version-row">
        <div className="report-project"><Mark item={item} size={34} /><strong>{item.name}</strong></div>
        <div className="version-kind">{kinds[entry.kind]}<small><a href={source} target="_blank" rel="noreferrer">
          {entry.component ?? (zh ? '项目资料' : 'Project info')} <ArrowUpRight size={12} aria-hidden="true" /></a></small>
        </div>
        <div className="version-last">
          {entry.url ? <a href={entry.url} target="_blank" rel="noreferrer">v{entry.version} <ArrowUpRight size={13} aria-hidden="true" /></a> : '—'}
          {hint && <small>{hint}</small>}
        </div>
        <time className="version-date">{entry.publishedAt?.slice(0, 10) ?? '—'}</time>
        {tested.length ? <a className="tested" href={viewHref('benchmarks', settings)}>
          {latestTested ? (zh ? '本版已测' : 'Version tested') : (zh ? '仅测过旧版' : 'Earlier tests')} <ArrowUpRight size={14} />
        </a> : <span className="untested">{zh ? '未测' : 'Untested'}</span>}
        <button type="button" className="version-open" aria-expanded={expanded}
          aria-label={(zh ? '版本历史 ' : 'Version history for ') + item.name}
          onClick={() => setExpanded(v => !v)} disabled={!entry.history.length}>
          <History size={15} aria-hidden="true" />{entry.history.length}<ChevronDown size={14} aria-hidden="true" />
        </button>
      </div>
      {expanded && <ol className="version-history">
        {entry.history.slice().reverse().map(release => (
          <li key={release.version}><a href={release.url} target="_blank" rel="noreferrer">v{release.version} <ArrowUpRight size={12} /></a>
            <time>{release.publishedAt?.slice(0, 10) ?? (zh ? '发现于 ' : 'Seen ') + release.observedAt.slice(0, 10)}</time>
            {tested.includes(release.version) && <span>{zh ? '有实测记录' : 'Measured'}</span>}
          </li>
        ))}
      </ol>}
    </li>
  )
}

function Versions({ versions, history, settings, zh }) {
  const [filter, setFilter] = useState('all')
  const { query, setQuery, items, Mark } = settings
  const byId = new Map(items.map(item => [item.id, item]))
  const tracked = versions.projects.filter(entry => entry.status === 'ok').length
  const tests = history.batches.flatMap(batch => batch.results.filter(row => row.samples.length))
  const matches = versions.projects.filter(entry => {
    const { name, owner } = byId.get(entry.id)
    const text = [name, owner, entry.id, entry.component, entry.version, ...entry.history.map(r => r.version)].join(' ').toLowerCase()
    return query.trim().toLowerCase().split(/\s+/).every(word => text.includes(word))
  })
  const filters = [
    ['all', zh ? '全部' : 'All', () => true],
    ['project', zh ? '项目版本' : 'Project', e => ['release', 'tag'].includes(e.kind) && e.status === 'ok'],
    ['sdk', 'SDK', e => e.kind === 'sdk' && e.status === 'ok'],
    ['upstream', zh ? '上游' : 'Upstream', e => e.kind === 'upstream' && e.status === 'ok'],
    ['unknown', zh ? '待确认' : 'Unconfirmed', e => e.status !== 'ok'],
  ]
  const visible = matches.filter(filters.find(([id]) => id === filter)[2])
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
  return <>
    <div className="report-heading">
      <div><h2>{zh ? '项目版本记录' : 'Project releases'}</h2>
        <p>{zh ? `已确认 ${tracked} / ${versions.projects.length} 个版本 · 快照 ` : `${tracked} of ${versions.projects.length} versions confirmed · Snapshot `}{versions.checkedAt.slice(0, 10)} UTC</p>
      </div>
      <div className="catalog-search version-search">
        <Search size={16} aria-hidden="true" />
        <input type="search" data-search-input aria-label={zh ? '搜索版本' : 'Search releases'} placeholder={zh ? '搜索项目、包名或版本…' : 'Search projects, packages, versions…'}
          value={query} onChange={e => setQuery(e.target.value)} />
        {query && <button type="button" onClick={() => setQuery('')} aria-label={zh ? '清空搜索' : 'Clear search'}><X size={16}/></button>}
      </div>
    </div>
    <div className="report-filters" role="group" aria-label={zh ? '按来源筛选' : 'Filter sources'}>
      {filters.map(([id, label, match]) => <button type="button" aria-pressed={filter === id} key={id} onClick={() => setFilter(id)}>{label} <span>{matches.filter(match).length}</span></button>)}
    </div>
    <p className="report-note">{zh ? 'SDK 和上游组件的版本单独标注，云服务本身可能没有公开版本号。点击历史记录可查看每次发布。' :
      'SDK and upstream versions describe their own components. Open the history for release links.'}</p>
    <section className="report-panel">
      <div className="version-row report-columns">{(zh ? ['项目', '跟踪来源', '版本号', '发布日期', '性能实测', '历史'] :
        ['Project', 'Tracked source', 'Version', 'Released', 'Benchmarks', 'History']).map(field => <span key={field}>{field}</span>)}</div>
      <ul>{visible.map(entry => <VersionRow key={entry.id} {...{ settings, entry, zh, Mark }} item={byId.get(entry.id)}
        tested={tests.filter(row => row.id === entry.id).map(row => row.version)} />)}</ul>
      {!visible.length && <div className="report-empty">{zh ? '没有匹配的项目。' : 'No matching projects.'} <button type="button" onClick={() => { setQuery(''); setFilter('all') }}>{zh ? '重置' : 'Reset'}</button></div>}
    </section>
  </>
}

const command = [
  'npm ci --prefix benchmarks --ignore-scripts',
  'sh benchmarks/install-nono.sh',
  'uv sync --project benchmarks --python 3.12 --locked',
  'npm run bench -- --output /tmp/atlas-run.json',
].join('\n')

function Methods({ zh }) {
  const [copy, setCopy] = useState('')
  const steps = zh ? [
    ['冷启动', '每轮新建空工作区并启动沙箱进程，直到收到第一条 Shell 就绪消息。安装、下载与模型调用不计时。系统文件缓存可能已预热。'],
    ['统一任务', '同一 Python 脚本做 120 万次整数运算、4,096 条 JSON 记录往返，以及 4 MiB 文件写入、读取和删除。计时结束后校验结果。'],
    ['资源统计', '通过 wait4 读取沙箱启动进程返回的用户与系统 CPU 时间、峰值常驻内存。峰值不是各进程同时占用内存的总和。原始数据还包含任务进程自身的统计。'],
    ['版本比较', '各版本轮流先运行。每批单独计算成功样本的中位数和 P95，失败次数单列。跨机器、跨任务集的结果分开展示。'],
    ['框架兼容', '用固定的模型指令驱动真实 Deep Agents 工具，在同一工作区写文件、读回内容并执行 Python 命令。只验证这些工具调用，不评价模型效果或安全性。'],
  ] : [
    ['Cold start', 'Start a fresh sandbox process and time its first shell marker. This excludes downloads, installation and model calls. OS caches may be warm.'],
    ['Shared workload', 'Run 1.2 million integer iterations, round-trip 4,096 JSON records and write, read and remove a 4 MiB file. Verify the outputs after timing.'],
    ['Resources', 'wait4 reports user and system CPU time and peak RSS for the launched process. RSS is not a sum across concurrent processes. Guest-only values are also available in the raw data.'],
    ['Version comparison', 'Rotate the starting version each round. Compute median and nearest-rank P95 on successful samples within a batch. Report failures separately.'],
    ['Framework checks', 'Scripted model calls exercise real Deep Agents tools for writing, reading and executing commands. Checks only cover these tools, excluding model quality and isolation guarantees.'],
  ]
  return <div className="report-method">
    <section><h2>{zh ? '测试口径' : 'What we measure'}</h2>
      <ol>{steps.map(([name, body]) => <li key={name}><h3>{name}</h3><p>{body}</p></li>)}</ol>
    </section>
    <section><h2>{zh ? '在本地复现' : 'Reproduce locally'}</h2>
      <p>{zh ? '在 Apple Silicon Mac 上安装 Node、uv、ripgrep 和 Xcode 命令行工具。在仓库根目录执行以下命令，实测两款沙箱的四个版本。' :
        'On an Apple Silicon Mac with Node, uv, ripgrep and Xcode Command Line Tools, run these commands from the repository root.'}</p>
      <div className="report-code"><button type="button" onClick={async () => {
        try { await navigator.clipboard.writeText(command); setCopy('ok') } catch { setCopy('error') }
      }}>{copy === 'ok' ? <Check size={15} /> : <Copy size={15} />}{copy === 'ok' ? (zh ? '已复制' : 'Copied') :
        copy === 'error' ? (zh ? '请手动复制' : 'Copy manually') : (zh ? '复制命令' : 'Copy')}</button>
        <pre><code>{command}</code></pre></div>
      <div className="method-links">
        <a href={repository + '/tree/main/benchmarks'} target="_blank" rel="noreferrer">{zh ? '测试源码和依赖版本' : 'Harness and lockfiles'} <ArrowUpRight size={15}/></a>
        <a href={files.benchmarks} download>{zh ? '每轮原始数据' : 'All samples'} <Download size={15}/></a>
        <a href={files.versions} download>{zh ? '版本历史' : 'Release history'} <Download size={15}/></a>
      </div>
    </section>
  </div>
}

export default function Reports(settings) {
  const { view, language } = settings
  const zh = language === 'zh'
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  useEffect(() => {
    document.title = titles[view][zh ? 1 : 0] + ' · Sandbox Atlas'
  }, [view, zh])
  useEffect(() => {
    if (view === 'methods') return
    const controller = new AbortController()
    async function read(file) {
      const response = await fetch(file, { signal: controller.signal })
      if (!response.ok) throw Error('Report unavailable')
      const payload = await response.json()
      if (payload.schemaVersion !== 1) throw Error('Unsupported report')
      return payload
    }
    Promise.all([read(files.benchmarks), read(files.versions)])
      .then(([history, versions]) => setData({ history, versions }))
      .catch(() => { if (!controller.signal.aborted) setError(true) })
    return () => controller.abort()
  }, [view])
  const Panel = view === 'versions' ? Versions : Performance
  return <main className="reports explore-wrap">
    <div className="report-top">
      <h1>{zh ? '沙箱版本与实测' : 'Sandbox benchmarks'}</h1>
      <a className="report-download" href={files[view]} download><Download size={16} />{view === 'methods' ? (zh ? '下载方法' : 'Methods') : (zh ? '下载数据' : 'Download data')}</a>
    </div>
    <nav className="report-nav" aria-label={zh ? '实测报告' : 'Reports'}>
      {reportViews.map(id => {
        const [en, cn, Icon] = titles[id]
        return <a key={id} href={viewHref(id, settings)} aria-current={id === view ? 'page' : undefined}><Icon size={16} />{zh ? cn : en}</a>
      })}
    </nav>
    {view === 'methods' ? <Methods zh={zh} /> : data ? <Panel {...data} settings={settings} zh={zh} /> :
      <div className="report-empty" role="status">{error ? (zh ? '数据暂不可用，请重新加载。' : 'Report unavailable. Please reload.') : (zh ? '正在读取数据…' : 'Loading data…')}</div>}
  </main>
}
