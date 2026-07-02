import { useState, useRef, useEffect } from 'react'
import { useI18n } from '../i18n/I18nContext.jsx'

export default function LangSwitcher({ compact = false }) {
  const { lang, setLang, languages } = useI18n()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = languages.find((l) => l.code === lang)

  useEffect(() => {
    const onDoc = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('click', onDoc)
    return () => document.removeEventListener('click', onDoc)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-3 py-2 text-sm font-bold transition hover:bg-cream-2"
        aria-label="Tilni tanlash"
        aria-expanded={open}
      >
        <span>{current?.flag}</span>
        <span className={compact ? 'hidden sm:inline' : ''}>{current?.code.toUpperCase()}</span>
        <span className="text-[0.6rem]">▼</span>
      </button>
      {open && (
        <div className="absolute right-0 z-[120] mt-2 w-[150px] overflow-hidden rounded-xl border-2 border-ink bg-paper shadow-[4px_4px_0_#FF6B1A]">
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLang(l.code)
                setOpen(false)
              }}
              className={`flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm font-semibold transition hover:bg-cream-2 ${
                l.code === lang ? 'bg-cream-2 text-orange-deep' : ''
              }`}
            >
              <span>{l.flag}</span> {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
