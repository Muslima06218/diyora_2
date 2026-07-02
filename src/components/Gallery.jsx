import { Reveal } from '../useReveal.jsx'
import SectionHead from './SectionHead.jsx'
import { imgUrl } from '../api.js'
import { useT } from '../i18n/I18nContext.jsx'

export default function Gallery({ gallery = [], settings = {} }) {
  const t = useT()
  const igUrl = settings.instagram || 'https://instagram.com/himart.uz'
  const handle = settings.instagram_handle || '@himart.uz'
  return (
    <section id="gallery" className="border-y-2 border-ink bg-cream-2 py-[60px] md:py-[80px]">
      <div className="mx-auto max-w-[1180px] px-[22px]">
        <SectionHead kicker={handle} title={t('gallery.title')} desc={t('gallery.desc')} />

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
          {gallery.map((g) => (
            <a
              key={g.id ?? g.img}
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-[14px] border-2 border-ink"
            >
              <img src={imgUrl(g.img)} alt={g.caption || 'HiMart'} loading="lazy" className="h-full w-full object-cover transition duration-[400ms] group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-orange-brand/[0.78] text-[1.8rem] text-white opacity-0 transition group-hover:opacity-100">
                ♥
              </span>
            </a>
          ))}
        </div>

        <Reveal className="mt-[38px] text-center">
          <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border-2 border-orange-brand bg-orange-brand px-[26px] py-[15px] text-[1rem] font-bold text-white shadow-[0_10px_22px_-10px_#FF6B1A] transition hover:-translate-y-0.5 hover:border-orange-deep hover:bg-orange-deep"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2" />
              <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1.3" fill="#fff" />
            </svg>
            {t('gallery.cta')} · {handle}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
