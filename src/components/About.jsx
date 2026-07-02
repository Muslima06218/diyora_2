import { Reveal } from '../useReveal.jsx'
import SectionHead from './SectionHead.jsx'
import { useT } from '../i18n/I18nContext.jsx'

export default function About() {
  const t = useT()
  const cards = [
    { n: '01', ic: '🍜', icBg: 'bg-pink-soft', kr: '신선한 라면', title: t('about.c1_t'), text: t('about.c1_p') },
    { n: '02', ic: '🛒', icBg: 'bg-cream-2', kr: '스낵 & 음료', title: t('about.c2_t'), text: t('about.c2_p') },
    { n: '03', ic: '☕', icBg: 'bg-[#DFF3E4]', kr: '아늑한 카페', title: t('about.c3_t'), text: t('about.c3_p') },
  ]
  return (
    <section id="about" className="border-y-2 border-ink bg-paper py-[60px] md:py-[80px]">
      <div className="mx-auto max-w-[1180px] px-[22px]">
        <SectionHead kicker={t('about.kicker')} title={t('about.title')} desc={t('about.desc')} />
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <Reveal
              key={c.n}
              className="group relative overflow-hidden rounded-md-x border-2 border-ink bg-cream p-7 transition hover:-translate-y-1.5 hover:shadow-[10px_12px_0_#FF6B1A]"
            >
              <span className="absolute -right-3 -top-[18px] font-han text-[3.4rem] text-ink/[0.05]">{c.n}</span>
              <div className={`mb-4 grid h-[58px] w-[58px] place-items-center rounded-2xl border-2 border-ink text-[1.7rem] ${c.icBg}`}>{c.ic}</div>
              <span className="font-han text-[0.95rem] text-orange-deep">{c.kr}</span>
              <h3 className="mb-2 text-[1.25rem] font-extrabold">{c.title}</h3>
              <p className="mt-1.5 text-[0.96rem] text-ink-soft">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
