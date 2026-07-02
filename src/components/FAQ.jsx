import { useState } from 'react'
import { Reveal } from '../useReveal.jsx'
import SectionHead from './SectionHead.jsx'
import { useT } from '../i18n/I18nContext.jsx'

export default function FAQ() {
  const t = useT()
  const [open, setOpen] = useState(0)
  const keys = ['q1', 'q2', 'q3', 'q4']

  return (
    <section id="faq" className="border-t-2 border-ink bg-paper py-[60px] md:py-[80px]">
      <div className="mx-auto max-w-[820px] px-[22px]">
        <SectionHead kicker={t('faq.kicker')} title={t('faq.title')} desc={t('faq.desc')} />
        <div className="space-y-3">
          {keys.map((k, i) => {
            const isOpen = open === i
            return (
              <Reveal key={k} className="overflow-hidden rounded-md-x border-2 border-ink bg-cream">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-extrabold transition hover:bg-cream-2"
                >
                  <span>{t(`faq.${k}`)}</span>
                  <span className={`grid h-7 w-7 flex-none place-items-center rounded-full border-2 border-ink bg-paper text-lg transition-transform ${isOpen ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-[0.96rem] text-ink-soft">{t(`faq.a${k.slice(1)}`)}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
