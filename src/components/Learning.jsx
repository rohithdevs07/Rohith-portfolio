import { useRef } from 'react'
import SectionHeader from './SectionHeader.jsx'
import { useReveal } from '../hooks/useReveal.js'
import { learningRoadmap } from '../data/learning.js'

export default function Learning() {
  const ref = useRef(null)
  useReveal(ref, '.roadmap__item')

  return (
    <section id="learning" className="section" ref={ref} aria-labelledby="learning-title">
      <SectionHeader id="learning-title" comment="05 · learning.md" title="Currently learning" />

      <div className="code-window">
        <div className="window-bar">
          <span className="window-tab">learning.md</span>
        </div>
        <div className="code-window__body learning">
          <p className="learning__heading">
            <span className="tok tok-punc"># </span>
            <span className="tok tok-kw">Currently Learning</span>
          </p>
          <ol className="roadmap">
            {learningRoadmap.map((item, index) => (
              <li className="roadmap__item" key={item.title}>
                <span className="roadmap__dot" aria-hidden="true" />
                <p className="roadmap__step">
                  {String(index + 1).padStart(2, '0')} · in progress
                </p>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
