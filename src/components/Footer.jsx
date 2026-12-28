import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile.js'

export default function Footer({ onBackToTop }) {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <span className="tok tok-kw">rohith</span>
        <span className="tok tok-punc">.</span>
        <span className="tok tok-fn">dev</span>
      </div>

      <nav className="footer__links" aria-label="Footer">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </nav>

      <p className="footer__copy">
        © {new Date().getFullYear()} {profile.name}
      </p>

      <button type="button" className="btn btn--ghost btn--sm" onClick={onBackToTop}>
        <ArrowUp size={14} aria-hidden="true" /> Back to top
      </button>
    </footer>
  )
}
