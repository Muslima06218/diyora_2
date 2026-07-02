import { useEffect, useRef, useState } from 'react'

// Adds the `in` class when the element scrolls into view.
export function useReveal() {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || shown) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true)
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shown])

  return { ref, className: `reveal${shown ? ' in' : ''}` }
}

// Wrapper component for convenience.
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const r = useReveal()
  return (
    <Tag ref={r.ref} className={`${r.className} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
