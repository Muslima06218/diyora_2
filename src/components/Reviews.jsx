import { Reveal } from '../useReveal.jsx'
import SectionHead from './SectionHead.jsx'
import { useT } from '../i18n/I18nContext.jsx'

export default function Reviews() {
  const t = useT()
  const items = [
    { key: 'r1', ic: '🍜', bg: 'bg-pink-soft' },
    { key: 'r2', ic: '🥤', bg: 'bg-cream-2' },
    { key: 'r3', ic: '🩷', bg: 'bg-[#DFF3E4]' },
  ]
  return (
    <section id="reviews" className="bg-cream py-[60px] md:py-[80px]">
      <div className="mx-auto max-w-[1180px] px-[22px]">
        <SectionHead kicker={t('reviews.kicker')} title={t('reviews.title')} desc={t('reviews.desc')} />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <Reveal
              key={it.key}
              className="relative flex flex-col rounded-md-x border-2 border-ink bg-paper p-6 transition hover:-translate-y-1.5 hover:shadow-[10px_12px_0_#FF6B1A]"
            >
              <span className="mb-3 text-[1.3rem] text-orange-brand">★★★★★</span>
              <p className="flex-1 text-[0.98rem] text-ink-soft">“{t(`reviews.${it.key}`)}”</p>
              <div className="mt-5 flex items-center gap-3">
                <span className={`grid h-11 w-11 flex-none place-items-center rounded-full border-2 border-ink text-[1.3rem] ${it.bg}`}>{it.ic}</span>
                <div>
                  <b className="block text-[0.95rem]">{t(`reviews.${it.key}_n`)}</b>
                  <span className="text-[0.82rem] text-ink-soft">{t(`reviews.${it.key}_r`)}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
