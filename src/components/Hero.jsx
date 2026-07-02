import { Reveal } from '../useReveal.jsx'
import { useT } from '../i18n/I18nContext.jsx'
import CountUp from './CountUp.jsx'
import OpenBadge from './OpenBadge.jsx'

export default function Hero({ settings = {} }) {
  const t = useT()
  return (
    <section id="top" className="relative overflow-hidden py-[60px] md:py-[70px] md:pb-[90px]">
      <span className="pointer-events-none absolute -right-8 -top-2 select-none font-han leading-[0.8] text-[clamp(140px,26vw,360px)] text-orange-deep/[0.06]" aria-hidden="true">
        라면
      </span>
      <span className="pointer-events-none absolute -left-10 bottom-8 select-none font-han leading-[0.8] text-[clamp(90px,15vw,210px)] text-ink/[0.04]" aria-hidden="true">
        스낵
      </span>

      <div className="relative z-[2] mx-auto grid max-w-[1180px] items-center gap-[40px] px-[22px] md:grid-cols-[1.05fr_0.95fr] md:gap-[50px]">
        <div>
          <div className="mb-[22px] flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFB9CE] bg-pink-soft px-[15px] py-[7px] text-[0.82rem] font-bold tracking-wide text-[#C23A66]">
              <span className="h-2 w-2 animate-pulse2 rounded-full bg-pink-brand" />
              {t('hero.badge')}
            </span>
            <OpenBadge settings={settings} />
          </div>

          <h1 className="mb-[18px] font-han text-[clamp(2.7rem,6vw,4.6rem)] leading-[0.98] text-ink">
            {t('hero.title_1')} <span className="hl-word text-orange-deep">{t('hero.title_o')}</span>,<br />
            {t('hero.title_2')}
          </h1>

          <p className="mb-3.5 max-w-[460px] text-[1.12rem] font-medium text-ink-soft">{t('hero.tagline')}</p>
          <p className="mb-7 max-w-[470px] text-[1rem] text-ink-soft">
            {t('hero.sub_a')}
            <b className="text-orange-deep">{t('hero.sub_b')}</b>
            {t('hero.sub_c')}
          </p>

          <div className="flex flex-wrap gap-3.5">
            <a
              href="#products"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-orange-brand bg-orange-brand px-[26px] py-[15px] text-[1rem] font-bold text-white shadow-[0_10px_22px_-10px_#FF6B1A] transition hover:-translate-y-0.5 hover:border-orange-deep hover:bg-orange-deep"
            >
              {t('hero.cta_products')}
            </a>
            <a
              href="#location"
              className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper px-[26px] py-[15px] text-[1rem] font-bold text-ink transition hover:-translate-y-0.5 hover:bg-ink hover:text-white"
            >
              {t('hero.cta_location')}
            </a>
          </div>

          <div className="mt-[34px] flex flex-wrap gap-[26px]">
            <div>
              <CountUp end={20} suffix="+" className="block font-han text-[1.5rem] text-orange-deep" />
              <span className="text-[0.82rem] font-semibold text-ink-soft">{t('hero.stat1')}</span>
            </div>
            <div>
              <CountUp end={100} suffix="%" className="block font-han text-[1.5rem] text-orange-deep" />
              <span className="text-[0.82rem] font-semibold text-ink-soft">{t('hero.stat2')}</span>
            </div>
            <div>
              <b className="block font-han text-[1.5rem] text-orange-deep">{t('hero.stat3_b')}</b>
              <span className="text-[0.82rem] font-semibold text-ink-soft">{t('hero.stat3')}</span>
            </div>
          </div>
        </div>

        <Reveal className="relative mx-auto aspect-[4/4.4] w-full max-w-[420px] overflow-hidden rounded-lg-x border-[3px] border-ink shadow-[10px_10px_0_#FF6B1A] md:max-w-none md:shadow-[14px_14px_0_#FF6B1A]">
          <img src="assets/hero-ramen.jpg" alt="Korean ramen" className="h-full w-full object-cover" />
          <span className="absolute -left-3.5 top-[18px] flex animate-bob items-center gap-2 rounded-2xl border-2 border-ink bg-white px-3.5 py-2.5 text-[0.88rem] font-bold shadow-soft">
            <span className="text-[1.2rem]">🍜</span> {t('hero.float1')}
          </span>
          <span className="absolute -right-3 bottom-6 flex animate-bob-delay items-center gap-2 rounded-2xl border-2 border-ink bg-white px-3.5 py-2.5 text-[0.88rem] font-bold shadow-soft">
            <span className="text-[1.2rem]">🩷</span> {t('hero.float2')}
          </span>
        </Reveal>
      </div>
    </section>
  )
}
