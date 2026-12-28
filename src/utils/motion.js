// True when the visitor asked the OS for less motion. Animations are skipped in that case.
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
