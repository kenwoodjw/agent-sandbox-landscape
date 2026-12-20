import { useState } from 'react'
import { ArrowRight, CheckCircle2, ChevronDown, CircleAlert, Cpu } from 'lucide-react'
import { viewHref } from '../url-state.js'

const columns = [
  ['coldMs', 'Cold start', '冷启动', 'ms'],
  ['executionMs', 'Task time', '任务执行', 'ms'],
  ['processCpuMs', 'CPU time', 'CPU 时间', 'ms'],
  ['processPeakMiB', 'Peak RSS', '峰值内存', 'MiB'],
]
const tasks = [
  ['arithmeticMs', 'Arithmetic', '整数运算', 'ms'],
  ['jsonMs', 'JSON', 'JSON', 'ms'],
  ['fileMs', 'File I/O', '文件读写', 'ms'],
  ['totalMs', 'End to end', '端到端', 'ms'],
]
const format = n => n == null ? '—' : n.toFixed(2)
const difference = n => Math.abs(n) < 0.05 ? '≈0%' : (n > 0 ? '+' : '') + n.toFixed(1) + '%'
const date = batch => batch.startedAt.slice(0, 19).replace('T', ' ') + ' UTC'

function Samples({ row, zh }) {
  const probe = row.compatibility
  const fields = [...columns, ...tasks]
  return <div className="sample-detail">
    <div className="probe-checks">
      <strong>{probe.framework} {probe.version}</strong>
      {probe.checks.map(check => <span key={check.name}>{check.name} {check.passed ? (zh ? '通过' : 'Pass') : (zh ? '未通过' : 'Failed')}</span>)}
      {probe.error && <span>{probe.error}</span>}
    </div>
    {row.failures.map(failure => <p key={failure.round}>{zh ? '失败轮次' : 'Failed round'} {failure.round} · {failure.error}</p>)}
    {!!row.samples.length && <div className="samples-scroll" tabIndex={0} role="region" aria-label={zh ? '每轮数据' : 'Per-round measurements'}>
      <table>
        <thead><tr><th scope="col">{zh ? '轮次' : 'Round'}</th>{fields.map(([key,en,cn,unit]) =>
          <th scope="col" key={key}>{zh ? cn : en} ({unit})</th>)}</tr></thead>
        <tbody>{row.samples.map(sample => <tr key={sample.round}><th scope="row">{sample.round}</th>
          {fields.map(([key]) => <td key={key}>{format(sample[key])}</td>)}</tr>)}</tbody>
      </table>
    </div>}
  </div>
}

function Measurement({ row, item, Mark, zh, stat, limits, previous, rounds }) {
  const [expanded, setExpanded] = useState(false)
  const probe = row.compatibility
  const passed = probe.status === 'pass'
  const Icon = passed ? CheckCircle2 : CircleAlert
  const status = passed ? (zh ? '通过' : 'Passed') : probe.status === 'fail' ? (zh ? '未通过' : 'Failed') : (zh ? '不可用' : 'Unavailable')
  return <li>
    <button className="measurement-row" type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)}>
      <span className="report-project">
        <Mark item={item} size={38}/>
        <span><strong>{item.name}</strong><small>v{row.version} · {row.samples.length}/{rounds} {zh ? '成功' : 'ok'}</small></span>
      </span>
      {columns.map(([key,en,cn,unit]) => {
        const value = row.summary[key]?.[stat]
        const base = previous?.summary[key]?.[stat]
        const delta = base && value != null ? (value / base - 1) * 100 : null
        return <span className="bench-value" key={key}>
          <small className="mobile-label">{zh ? cn : en}</small>
          <span><strong>{format(value)}</strong> <small>{unit}</small>
            {delta != null && <small className="delta" title={(zh ? '相对 ' : 'vs ') + previous.version}>{difference(delta)}</small>}
          </span>
          <span className="bench-bar"><span style={{ width: limits[key] ? (value ?? 0) * 100 / limits[key] + '%' : '0%' }} /></span>
        </span>
      })}
      <span className="probe-result"><span><Icon size={15} aria-hidden="true"/>{status}</span><small><span className="mobile-label">{probe.framework} </span>{probe.version && 'v' + probe.version}</small></span>
      <ChevronDown size={16} className="bench-chevron" aria-hidden="true"/>
    </button>
    {expanded && <Samples row={row} zh={zh}/>}
  </li>
}

export default function Performance({ history, versions, settings, zh }) {
  const [stat, setStat] = useState('median')
  const [index, setIndex] = useState(history.batches.length - 1)
  const batch = history.batches[index]
  if (!batch) return <p className="report-empty">{zh ? '暂无实测数据。' : 'No measurements available.'}</p>
  const { host, results, rounds } = batch
  const byId = new Map(settings.items.map(item => [item.id, item]))
  const count = new Set(results.filter(row => row.samples.length).map(row => row.id)).size
  const successes = results.reduce((sum,r) => sum + r.samples.length, 0)
  const limits = Object.fromEntries(columns.map(([key]) => [key, Math.max(...results.map(row => row.summary[key]?.[stat] ?? 0))]))
  const ordered = results.slice().sort((a,b) => a.id.localeCompare(b.id) || b.version.localeCompare(a.version, 'en', { numeric: true }))
  return <>
    <div className="report-heading">
      <div>
        <h2>{zh ? '本地沙箱实测' : 'Local sandbox performance'}</h2>
        <p>{zh ? `已测 ${count} / ${versions.projects.length} 个项目 · ${results.length} 个版本 · ${successes} 轮成功 · ${results.length * rounds - successes} 轮失败`
          : `${count} of ${versions.projects.length} projects tested · ${results.length} versions · ${successes} successful runs · ${results.length * rounds - successes} failed`}</p>
      </div>
      <div className="bench-toggle" role="group" aria-label={zh ? '统计口径' : 'Statistic'}>
        <button type="button" aria-pressed={stat === 'median'} onClick={() => setStat('median')}>{zh ? '中位数' : 'Median'}</button>
        <button type="button" aria-pressed={stat === 'p95'} onClick={() => setStat('p95')}>P95</button>
      </div>
    </div>
    <div className="bench-machine">
      <span><Cpu aria-hidden="true" size={16}/>{host.cpu} · {host.os} · {host.arch} · {rounds} {zh ? '轮 / 版本' : 'runs per version'}</span>
      {history.batches.length > 1 ? <select value={index} aria-label={zh ? '选择历史批次' : 'Select a run'} onChange={e => setIndex(Number(e.target.value))}>
        {history.batches.map((b,i) => <option value={i} key={b.startedAt}>{zh ? '批次' : 'Run'} {i + 1}/{history.batches.length} · {date(b)} · {b.host.cpu}</option>).reverse()}
      </select> : <time dateTime={batch.startedAt}>{date(batch)}</time>}
    </div>
    <section className="report-panel">
      <div className="measurement-row report-columns">
        <span>{zh ? '项目与版本' : 'Project and version'}</span>
        {columns.map(([key,en,cn]) => <span key={key}>{zh ? cn : en}</span>)}
        <span>Deep Agents</span>
      </div>
      <ul>{ordered.map((row,i) =>
        <Measurement key={batch.startedAt + row.adapter} item={byId.get(row.id)} Mark={settings.Mark}
          previous={ordered[i+1]?.id === row.id ? ordered[i+1] : null} {...{ row, zh, stat, limits, rounds }}/>)}</ul>
      <p className="bench-caption">{zh ? '各列按本批最大值缩放，百分比表示与同项目下一行旧版的差异。点击行查看每轮数据。' :
        'Bars scale to the largest value in each column. Percentages compare with the older version directly below. Open a row for every sample.'}</p>
    </section>
    <div className="bench-explainer">
      <div><h3>{zh ? '如何读这些数据' : 'Reading the results'}</h3>
        <p>{zh ? '冷启动计时到新进程的 Shell 就绪。任务执行只计整数运算、JSON 和文件读写。CPU 时间和峰值内存取自系统对启动进程的统计。小幅差异可能来自运行波动。' :
          'Cold start ends when the shell responds. Task time covers arithmetic, JSON and file I/O. CPU time and peak RSS use OS accounting for the launched process. Small changes may reflect noise.'}</p>
        <a href={viewHref('methods', settings)}>{zh ? '查看测试方法' : 'See methodology'} <ArrowRight size={15}/></a></div>
      <div><h3>{zh ? 'Deep Agents 兼容范围' : 'Deep Agents coverage'}</h3>
        <p>{zh ? '固定指令驱动框架，在沙箱里实际写文件、读文件和执行命令。通过仅代表这三项工具检查成功，未接入在线模型。其他项目可在版本追踪页查看测试状态。' :
          'Scripted model calls drive real file writes, reads and command execution. A pass covers those three tools. The probe runs without a hosted model. See the tracker for untested projects.'}</p>
        <a href={viewHref('versions', settings)}>{zh ? '查看全部项目版本' : 'Browse all releases'} <ArrowRight size={15}/></a></div>
    </div>
  </>
}
