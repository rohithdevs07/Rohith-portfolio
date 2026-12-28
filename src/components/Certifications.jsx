import { useRef } from 'react'
import { Award, ExternalLink } from 'lucide-react'
import SectionHeader from './SectionHeader.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { certifications } from '../data/certifications.js'

export default function Certifications() {
  const ref = useRef(null)
  useReveal(ref, '.cert-card')

  return (
    <section id="certifications" className="section" ref={ref} aria-labelledby="certifications-title">
      <SectionHeader id="certifications-title" comment="04 · certifications.json" title="Certifications" />

      <div className="cert-grid">
        {certifications.map((cert) => (
          <article className="cert-card" key={cert.id}>
            <div className="cert-card__icon" aria-hidden="true">
              <Award size={22} />
            </div>
            <p className="cert-card__issuer">{cert.issuer}</p>
            <h3>{cert.title}</h3>
            <p className="cert-card__date">Issued {cert.issued}</p>
            <p>{cert.description}</p>

            <ul className="chip-list">
              {cert.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>

            <a className="btn btn--ghost btn--sm" href={cert.credentialUrl} target="_blank" rel="noreferrer">
              View credential <ExternalLink size={14} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
