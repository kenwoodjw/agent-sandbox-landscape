import { Popover } from '@base-ui/react/popover'
import { Check, ChevronDown, Monitor, Moon, Palette, Sun } from 'lucide-react'
import { palettes } from '../theme.js'
import './Appearance.css'

export default function Appearance({ language, copy, palette, setPalette, theme, setTheme, allowSystem = true }) {
  const zh = language === 'zh'
  const title = zh ? '外观' : 'Appearance'
  const modes = [['light', Sun, copy.themeLight], ['dark', Moon, copy.themeDark]]
  if (allowSystem) modes.push(['system', Monitor, copy.themeSystem])

  return (
    <Popover.Root>
      <Popover.Trigger className="appearance-trigger" aria-label={title} title={title}>
        <Palette aria-hidden="true" /><span>{title}</span><ChevronDown aria-hidden="true" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner align="end" sideOffset={8} collisionPadding={10} className="appearance-positioner">
          <Popover.Popup className="appearance-popup">
            <Popover.Title>{title}</Popover.Title>
            <div className="appearance-modes" role="group" aria-label={copy.themeSwitcher}>
              {modes.map(([id, Icon, label]) => (
                <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)}>
                  <Icon size={15} aria-hidden="true" />{label}
                </button>
              ))}
            </div>
            <h3>{zh ? '强调色' : 'Accent color'}</h3>
            <div role="group" aria-label={zh ? '强调色' : 'Accent color'} className="appearance-colors">
              {palettes.map(entry => (
                <button type="button" key={entry.id} aria-pressed={entry.id === palette} onClick={() => setPalette(entry.id)}>
                  <span data-palette={entry.id} aria-hidden="true" />
                  {entry[language]}
                  {entry.id === palette && <Check size={16} aria-hidden="true" />}
                </button>
              ))}
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
