import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../utils/motion.js'

gsap.registerPlugin(ScrollTrigger)

// Fades and lifts the matching children of scopeRef in a staggered wave when the section scrolls into view.
// Everything is reverted on unmount, so no ScrollTrigger instances leak.
export function useReveal(scopeRef, selector) {
  useEffect(() => {
    const scope = scopeRef.current
    if (!scope || prefersReducedMotion()) return undefined

    const ctx = gsap.context(() => {
      gsap.from(scope.querySelectorAll(selector), {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: scope, start: 'top 80%', once: true },
      })
    }, scope)

    return () => ctx.revert()
  }, [scopeRef, selector])
}
