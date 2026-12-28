import { GitBranch } from 'lucide-react'
import { sections } from '../data/navigation.js'

export default function StatusBar({ activeId }) {
  const current = sections.find((section) => section.id === activeId) ?? sections[0]

  return (
    <div className="status-bar" role="contentinfo" aria-label="Status bar">
      <div className="status-bar__group">
        <span className="status-bar__item">
          <GitBranch size={12} aria-hidden="true" /> main
        </span>
        <span className="status-bar__item">Ready</span>
      </div>
      <div className="status-bar__group">
        <span className="status-bar__item">{current.file}</span>
        <span className="status-bar__item status-bar__item--wide">UTF-8</span>
        <span className="status-bar__item status-bar__item--wide">Spaces: 2</span>
        <span className="status-bar__item status-bar__item--wide">React · JavaScript</span>
      </div>
    </div>
  )
}
