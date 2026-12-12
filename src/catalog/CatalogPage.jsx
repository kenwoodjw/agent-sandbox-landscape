import { createContext, useContext } from 'react'
import { ArrowUpRight, BookOpen, ChevronRight, Languages, Monitor, Moon, SearchIcon, Sun, X } from 'lucide-react'
import { GitHubMark } from './RepositoryLink.jsx'
import { latestVerificationDate } from '../data.js'
import { ProjectMark } from '../ProjectIdentity.jsx'
import Appearance from './Appearance.jsx'
import './catalog.css'
import Explore from './Explore.jsx'

const Catalog = createContext(null)

function Search({ className = '', style, onClear }) {
  const { query, setQuery, copy, language, mobile, design } = useContext(Catalog)
  const placeholder = mobile && design === 'explore'
    ? (language === 'en' ? 'Search sandboxes…' : '搜索项目或厂商…')
    : copy.searchPlaceholder
  return (
    <div role="search" className={`catalog-search ${className}`} style={style}>
      <SearchIcon size={17} aria-hidden="true" />
      <input data-search-input value={query} placeholder={placeholder} autoComplete="off"
        aria-label={copy.searchLabel} onChange={event => setQuery(event.target.value)}
        onKeyDown={event => {
          if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
            setQuery('')
            onClear?.()
          }
        }} />
      {query
        ? <button type="button" onClick={event => {
            event.currentTarget.previousElementSibling.focus()
            setQuery('')
            onClear?.()
          }} aria-label={language === 'zh' ? '清空搜索' : 'Clear search'}><X size={16}/></button>
        : <kbd>/</kbd>}
    </div>
  )
}

function Mark({ item, size = 32 }) {
  return (
    <span className="catalog-mark" style={{ width: size, height: size }}>
      <ProjectMark item={item} />
    </span>
  )
}

function Controls(props) {
  const { language, setLanguage, copy, theme, setTheme, design } = props
  const isEn = language === 'en'
  const showLabels = design === 'explore'
  const ThemeIcon = { system: Monitor, light: Sun, dark: Moon }[theme]
  const label = { system: copy.themeSystem, light: copy.themeLight, dark: copy.themeDark }[theme]
  return (
    <div className="catalog-controls">
      <a aria-label={copy.researchReport} title={copy.researchReport} href="/agent-sandbox-landscape-2026-09.md" target="_blank" rel="noreferrer">
        <BookOpen />{showLabels && <span>{isEn ? 'Research' : '研究报告'}</span>}
      </a>
      <a aria-label="GitHub" title="GitHub" href="https://github.com/kenwoodjw/agent-sandbox-landscape" target="_blank" rel="noreferrer">
        <GitHubMark />{showLabels && <span>GitHub</span>}
      </a>
      <button type="button" title={copy.languageSwitcher} aria-label={copy.languageSwitcher} onClick={() => setLanguage(isEn ? 'zh' : 'en')}>
        {showLabels && <Languages />}{isEn ? '中文' : 'EN'}
      </button>
      {showLabels ? <Appearance {...props} /> :
        <button type="button" aria-label={`${copy.themeSwitcher} — ${label}`} title={label}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}><ThemeIcon /></button>}
    </div>
  )
}

function References({ copy, substrates, language }) {
  return (
    <footer className="catalog-references">
      <details>
        <summary>{copy.substratesTitle}<ChevronRight size={15} /></summary>
        <p>{copy.substratesDescription}</p>
        <div>{substrates.map(item =>
          <a key={item.id} href={item.source} target="_blank" rel="noreferrer">
            <Mark item={item} size={26} /> {item.name} <ArrowUpRight size={14} />
          </a>
        )}</div>
      </details>
      <small>{language === 'zh' ? '最近核验' : 'Last verified'} <time>{latestVerificationDate}</time></small>
    </footer>
  )
}

export default function CatalogPage({ View = Explore, ...props }) {
  return (
    <Catalog.Provider value={props}>
      <View {...props} Search={Search} Mark={Mark} controls={<Controls {...props} />} />
      {props.design !== 'explore' && <References {...props} />}
    </Catalog.Provider>
  )
}
