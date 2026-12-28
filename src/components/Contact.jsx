import { useRef, useState } from 'react'
import { Mail } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons.jsx'
import SectionHeader from './SectionHeader.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { profile } from '../data/profile.js'

export default function Contact() {
  const ref = useRef(null)
  const [notice, setNotice] = useState('')
  useReveal(ref, '.contact__reveal')

  // The form is UI only. Connect a real service (Formspree, EmailJS or your own backend) before using it.
  const handleSubmit = (event) => {
    event.preventDefault()
    setNotice(
      'Form UI only. Connect a backend or email service (for example Formspree or EmailJS) to receive messages.',
    )
  }

  return (
    <section id="contact" className="section" ref={ref} aria-labelledby="contact-title">
      <SectionHeader id="contact-title" comment="06 · contact.tsx" title="Let's connect" />

      <div className="contact-grid">
        <div className="code-window contact__reveal">
          <div className="window-bar">
            <span className="window-tab">contact.tsx</span>
          </div>
          <pre className="code-window__body contact__code">
            <code className="code-line">
              <span className="tok tok-fn">console</span>
              <span className="tok tok-punc">.</span>
              <span className="tok tok-fn">log</span>
              <span className="tok tok-punc">(</span>
              <span className="tok tok-str">"Let's build something together!"</span>
              <span className="tok tok-punc">);</span>
            </code>
          </pre>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <Mail size={18} aria-hidden="true" /> Gmail: {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} aria-hidden="true" /> LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} aria-hidden="true" /> GitHub
              </a>
            </li>
          </ul>
        </div>

        <form className="contact-form contact__reveal" onSubmit={handleSubmit} aria-describedby="contact-notice">
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required />
          </label>
          <button type="submit" className="btn btn--primary">
            Send message
          </button>
          <p id="contact-notice" className="contact-form__notice" role="status">
            {notice}
          </p>
        </form>
      </div>
    </section>
  )
}
