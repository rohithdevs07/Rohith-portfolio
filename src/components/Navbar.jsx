import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons.jsx'
import { profile } from '../data/profile.js'
import { sections } from '../data/navigation.js'

export default function Navbar({ activeId, onNavigate, theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNavigate = (id) => {
    setMenuOpen(false)
    onNavigate(id)
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <button
          type="button"
          className="navbar__logo"
          onClick={() => handleNavigate('home')}
          aria-label="rohith.dev, back to top"
        >
          <span className="tok tok-kw">rohith</span>
          <span className="tok tok-punc">.</span>
          <span className="tok tok-fn">dev</span>
        </button>

        <nav
          id="site-nav"
          className={`navbar__links ${menuOpen ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          {sections.map((section) => {
            const isActive = section.id === activeId
            return (
              <button
                key={section.id}
                type="button"
                className={`navbar__link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => handleNavigate(section.id)}
              >
                {section.label}
              </button>
            )
          })}
        </nav>

        <div className="navbar__actions">
          <a
            className="icon-btn navbar__social"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            className="icon-btn navbar__social"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="icon-btn navbar__menu"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}
