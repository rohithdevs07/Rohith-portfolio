import { useRef } from 'react'
import SectionHeader from './SectionHeader.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { skillCategories, currentlyLearning } from '../data/skills.js'

export default function Skills() {
  const ref = useRef(null)
  useReveal(ref, '.skill-card')

  return (
    <section id="skills" className="section" ref={ref} aria-labelledby="skills-title">
      <SectionHeader id="skills-title" comment="02 · skills.json" title="Technical skills" />

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article className="skill-card" key={category.id}>
            <header className="skill-card__head">
              <h3>{category.title}</h3>
              <span className="skill-card__file">{category.file}</span>
            </header>
            <ul className="chip-list">
              {category.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}

        <article className="skill-card skill-card--learning">
          <header className="skill-card__head">
            <h3>Currently Learning</h3>
            <span className="skill-card__file">in-progress.json</span>
          </header>
          <ul className="chip-list">
            {currentlyLearning.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
          <p className="skill-card__note">Still learning these. Not presented as professional expertise.</p>
        </article>
      </div>
    </section>
  )
}
