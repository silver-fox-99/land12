import { useEffect, useState } from 'react'

export function AnimatedCounter({ from = 0, to, duration = 1200, decimals = 0, suffix = '' }) {
  const [value, setValue] = useState(from)

  useEffect(() => {
    let frameId
    let intervalId
    const start = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now()

    const formatValue = (v) => {
      const fixed = v.toFixed(decimals)
      return decimals ? Number(fixed) : Math.round(Number(fixed))
    }

    const step = (nowInput) => {
      const now = typeof nowInput === 'number' ? nowInput : Date.now()
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = from + (to - from) * eased
      setValue(formatValue(next))

      if (progress < 1) {
        frameId = typeof requestAnimationFrame === 'function' ? requestAnimationFrame(step) : null
      }
    }

    if (typeof requestAnimationFrame === 'function') {
      frameId = requestAnimationFrame(step)
    } else {
      intervalId = setInterval(() => {
        step()
      }, 16)
    }

    return () => {
      if (frameId && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(frameId)
      }
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [from, to, duration, decimals])

  return <span>{`${value.toLocaleString()}${suffix}`}</span>
}
