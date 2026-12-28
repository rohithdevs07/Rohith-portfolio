import { Award, Braces, Files, LayoutGrid, Mail } from 'lucide-react'

const shortcuts = [
  { id: 'skills', label: 'Skills', Icon: Braces },
  { id: 'projects', label: 'Projects', Icon: LayoutGrid },
  { id: 'certifications', label: 'Certifications', Icon: Award },
  { id: 'contact', label: 'Contact', Icon: Mail },
]

export default function ActivityBar({ explorerOpen, onToggleExplorer, activeId, onNavigate }) {
  return (
    <nav className="activity-bar" aria-label="Workspace shortcuts">
      <button
        type="button"
        className={`activity-bar__btn ${explorerOpen ? 'is-active' : ''}`}
        onClick={onToggleExplorer}
        aria-pressed={explorerOpen}
        aria-label="Toggle explorer"
        title="Explorer"
      >
        <Files size={22} />
      </button>
      {shortcuts.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          className={`activity-bar__btn ${activeId === id ? 'is-active' : ''}`}
          onClick={() => onNavigate(id)}
          aria-label={label}
          title={label}
        >
          <Icon size={22} />
        </button>
      ))}
    </nav>
  )
}
