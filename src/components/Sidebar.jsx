import { ChevronDown } from 'lucide-react'
import { projects } from '../data/projects.js'

// Explorer tree. Clicking any file or folder jumps to its section.
const rootFiles = [
  { id: 'about', name: 'about.tsx' },
  { id: 'skills', name: 'skills.json' },
  { id: 'certifications', name: 'certifications.json' },
]

const bottomFiles = [
  { id: 'learning', name: 'learning.md' },
  { id: 'contact', name: 'contact.tsx' },
]

export default function Sidebar({ activeId, onNavigate }) {
  const fileClass = (id) => `sidebar__file ${activeId === id ? 'is-active' : ''}`

  return (
    <aside className="sidebar" aria-label="File explorer">
      <p className="sidebar__title">Explorer</p>
      <p className="sidebar__root">
        <ChevronDown size={14} aria-hidden="true" /> ROHITH.DEV
      </p>

      <ul className="sidebar__tree">
        {rootFiles.map((file) => (
          <li key={file.id}>
            <button type="button" className={fileClass(file.id)} onClick={() => onNavigate(file.id)}>
              {file.name}
            </button>
          </li>
        ))}

        <li>
          <button
            type="button"
            className={`sidebar__file sidebar__folder ${activeId === 'projects' ? 'is-active' : ''}`}
            onClick={() => onNavigate('projects')}
          >
            <ChevronDown size={14} aria-hidden="true" /> projects/
          </button>
          <ul className="sidebar__children">
            {projects.map((project) => (
              <li key={project.id}>
                <button type="button" className={fileClass('projects')} onClick={() => onNavigate('projects')}>
                  {project.id}.tsx
                </button>
              </li>
            ))}
          </ul>
        </li>

        {bottomFiles.map((file) => (
          <li key={file.id}>
            <button type="button" className={fileClass(file.id)} onClick={() => onNavigate(file.id)}>
              {file.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  )
}
