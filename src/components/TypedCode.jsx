import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../utils/motion.js'

// Types out a token-based code snippet one character at a time, keeping each token's colour.
export default function TypedCode({ lines, speed = 22, startDelay = 700 }) {
  const total = lines.reduce(
    (sum, line) => sum + line.reduce((lineSum, token) => lineSum + token.t.length, 0),
    0,
  )
  const [count, setCount] = useState(() => (prefersReducedMotion() ? total : 0))

  useEffect(() => {
    if (prefersReducedMotion()) return undefined

    let current = 0
    let interval
    const timer = setTimeout(() => {
      interval = setInterval(() => {
        current += 1
        setCount(current)
        if (current >= total) clearInterval(interval)
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [total, speed, startDelay])

  // Characters still to reveal. Tokens are cut off once this runs out.
  let remaining = count

  return (
    <pre className="typed-code" aria-label="Code snippet describing Rohith Kanagaraj">
      <code>
        {lines.map((line, lineIndex) => (
          <div className="code-line" key={lineIndex}>
            {line.map((token, tokenIndex) => {
              if (remaining <= 0) return null
              const visible = token.t.slice(0, remaining)
              remaining -= token.t.length
              return (
                <span key={tokenIndex} className={`tok tok-${token.c}`}>
                  {visible}
                </span>
              )
            })}
          </div>
        ))}
        {count < total && <span className="cursor" aria-hidden="true" />}
      </code>
    </pre>
  )
}
