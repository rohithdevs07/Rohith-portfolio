import { useEffect, useRef } from 'react'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons.jsx'
import { gsap } from 'gsap'
import { profile, heroCode } from '../data/profile.js'
import { prefersReducedMotion } from '../utils/motion.js'
import TypedCode from './TypedCode.jsx'

export default function Hero({ onNavigate }) {
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap.from('.hero__anim', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
      })
      gsap.from('.hero__window', {
        x: 40,
        opacity: 0,
        duration: 1,
        delay: 0.25,
        ease: 'power3.out',
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section id="home" className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero__text">
        <p className="hero__anim hero__eyebrow">
          <span className="tok tok-comment">// hello, world</span>
        </p>
        <h1 id="hero-title" className="hero__anim hero__title">
          Hello, World! I'm <span className="hero__accent">Rohith.</span>
        </h1>
        <p className="hero__anim hero__subtitle">Aspiring IT Professional &amp; Frontend Developer</p>
        <p className="hero__anim hero__lead">
          Passionate about building modern web experiences, understanding computer networks, solving technical
          problems and exploring cybersecurity.
        </p>

        <div className="hero__anim hero__actions">
          <button type="button" className="btn btn--primary" onClick={() => onNavigate('projects')}>
            View My Projects <ArrowRight size={16} aria-hidden="true" />
          </button>
          <a className="btn btn--ghost" href={profile.resumeUrl} download>
            Download Resume <Download size={16} aria-hidden="true" />
          </a>
          <button type="button" className="btn btn--ghost" onClick={() => onNavigate('contact')}>
            Contact Me <Mail size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="hero__anim hero__social">
          <a className="social-link" href={profile.github} target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" /> GitHub
          </a>
          <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </div>

      <div className="code-window hero__window">
        <div className="window-bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="window-tab">developer.ts</span>
        </div>
        <TypedCode lines={heroCode} />
      </div>
    </section>
  )
}
