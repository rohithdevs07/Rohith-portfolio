import { useRef } from 'react'
import SectionHeader from './SectionHeader.jsx'
import { useReveal } from '../hooks/useReveal.js'

const paragraphs = [
  "I'm an aspiring IT professional with an interest in frontend development, computer networking and cybersecurity. I enjoy understanding how technology works, building web applications and solving technical problems.",
  "My networking foundation includes IP addressing, subnetting, network protocols, Cisco networking fundamentals and connectivity troubleshooting. I've completed multiple Cisco Networking Academy learning credentials and continue expanding my technical knowledge.",
  "I'm currently exploring Java, Python, backend development and Linux to develop a broader understanding of software engineering and system security.",
]

export default function About() {
  const ref = useRef(null)
  useReveal(ref, '.about__line')

  return (
    <section id="about" className="section" ref={ref} aria-labelledby="about-title">
      <SectionHeader id="about-title" comment="01 · about.tsx" title="About me" />

      <div className="code-window about">
        <div className="window-bar">
          <span className="window-tab">about.tsx</span>
        </div>
        <div className="code-window__body">
          {paragraphs.map((text, index) => (
            <div className="about__line code-row" key={index}>
              <span className="gutter" aria-hidden="true">
                {index + 1}
              </span>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
