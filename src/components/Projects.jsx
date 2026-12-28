import { useRef } from 'react'
import { ExternalLink } from 'lucide-react'
import { GithubIcon as Github } from './BrandIcons.jsx'
import SectionHeader from './SectionHeader.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { projects } from '../data/projects.js'

export default function Projects() {
  const ref = useRef(null)
  useReveal(ref, '.project-card')

  return (
    <section id="projects" className="section" ref={ref} aria-labelledby="projects-title">
      <SectionHeader id="projects-title" comment="03 · projects/" title="Frontend projects" />
      <p className="section-intro">Frontend projects for now. Backend projects will be added later.</p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-card__shot">
              {project.screenshot ? (
                <img src={project.screenshot} alt={`Screenshot of ${project.title}`} loading="lazy" />
              ) : (
                <span>screenshot placeholder</span>
              )}
            </div>

            <div className="project-card__body">
              <div className="project-card__top">
                <h3>{project.title}</h3>
                {project.featured && <span className="badge">Featured</span>}
              </div>
              <p>{project.description}</p>

              <ul className="chip-list">
                {project.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="project-card__links">
                <a className="btn btn--ghost btn--sm" href={project.github} target="_blank" rel="noreferrer">
                  <Github size={14} aria-hidden="true" /> GitHub
                </a>
                <a className="btn btn--primary btn--sm" href={project.liveDemo} target="_blank" rel="noreferrer">
                  <ExternalLink size={14} aria-hidden="true" /> Live demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
