// Renders the "My stack" section: grouped rows of tech, each item an icon + label.
import {
  SiPython, SiJavascript, SiPhp, SiHtml5, SiCss, SiReact, SiLanggraph, SiMake,
  SiZapier, SiTelegram, SiCalendly, SiGmail, SiGooglesheets, SiMysql, SiPycharm,
} from 'react-icons/si'
import { TbBrandOpenai, TbBrandAzure, TbBrandVscode, TbApi } from 'react-icons/tb'
import { ClipboardList, Clapperboard, FileSearch, Waypoints } from 'lucide-react'
import content from '../content.js'
import useReveal from '../hooks/useReveal.js'
import './Stack.css'

// Icon + brand color for each `icon` key used in content.js.
// color: null means "use the text color" (for black/neutral logos).
const ICONS = {
  python: { Icon: SiPython, color: '#3776AB' },
  javascript: { Icon: SiJavascript, color: '#E3B800' },
  php: { Icon: SiPhp, color: '#777BB4' },
  html: { Icon: SiHtml5, color: '#E34F26' },
  css: { Icon: SiCss, color: '#663399' },
  react: { Icon: SiReact, color: '#4FB6D6' },
  openai: { Icon: TbBrandOpenai, color: null },
  azure: { Icon: TbBrandAzure, color: '#0078D4' },
  langgraph: { Icon: SiLanggraph, color: null },
  api: { Icon: TbApi, color: null },
  rag: { Icon: FileSearch, color: null },
  embeddings: { Icon: Waypoints, color: null },
  make: { Icon: SiMake, color: '#8A2BE2' },
  zapier: { Icon: SiZapier, color: '#FF4F00' },
  telegram: { Icon: SiTelegram, color: '#26A5E4' },
  tally: { Icon: ClipboardList, color: null },
  calendly: { Icon: SiCalendly, color: '#006BFF' },
  gmail: { Icon: SiGmail, color: '#EA4335' },
  sheets: { Icon: SiGooglesheets, color: '#34A853' },
  mysql: { Icon: SiMysql, color: '#4479A1' },
  vscode: { Icon: TbBrandVscode, color: '#007ACC' },
  pycharm: { Icon: SiPycharm, color: '#21D789' },
  remotion: { Icon: Clapperboard, color: null },
}

function StackItem({ label, icon }) {
  const entry = ICONS[icon]
  const Icon = entry ? entry.Icon : null
  return (
    <li className="stack-item">
      {Icon && (
        <Icon
          className="stack-icon"
          size={18}
          aria-hidden="true"
          style={entry.color ? { color: entry.color } : undefined}
        />
      )}
      <span>{label}</span>
    </li>
  )
}

export default function Stack() {
  const { stack } = content
  const revealRef = useReveal()

  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title">
      <div className="container">
        <header className="section-header">
          <h2 id="stack-title" className="section-title">{stack.title}</h2>
          <p className="section-subtitle">{stack.subtitle}</p>
        </header>

        <div ref={revealRef} className="stack-groups reveal">
          {stack.groups.map((group) => (
            <div key={group.name} className="stack-group">
              <h3 className="stack-group-name">{group.name}</h3>
              <ul className="stack-items">
                {group.items.map((item) => (
                  <StackItem key={item.label} label={item.label} icon={item.icon} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
