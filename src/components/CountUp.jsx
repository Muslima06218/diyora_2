import { useEffect, useRef, useState } from 'react'

// Element ko'rinishga kirganda 0 dan `end` gacha sanaydigan raqam.
export default function CountUp({ end = 0, suffix = '', duration = 1200, className = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setVal(end); return }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !done.current) {
          done.current = true
          const t0 = performance.now()
          const tick = (t) => {
            const p = Math.min((t - t0) / duration, 1)
            const eased = 1 - Math.pow(1 - p, 3) // easeOutCubic
            setVal(Math.round(eased * end))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [end, duration])

  return <b ref={ref} className={className}>{val}{suffix}</b>
}
