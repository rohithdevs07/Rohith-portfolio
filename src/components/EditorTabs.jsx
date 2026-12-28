import { sections } from '../data/navigation.js'

// Editor-style tab strip and breadcrumb. Tabs follow the section you are viewing.
export default function EditorTabs({ activeId, onNavigate }) {
  const current = sections.find((section) => section.id === activeId) ?? sections[0]

  return (
    <div className="editor-tabs">
      <div className="editor-tabs__strip">
        {sections.map((section) => (
          <button
            key={section.id}
            type="button"
            className={`editor-tab ${section.id === activeId ? 'is-active' : ''}`}
            onClick={() => onNavigate(section.id)}
          >
            {section.file}
          </button>
        ))}
      </div>
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <span>rohith.dev</span>
        <span className="breadcrumb__sep" aria-hidden="true">
          ›
        </span>
        <span>{current.file}</span>
      </nav>
    </div>
  )
}
