import Logo from './Logo.jsx'
import { IG_URL } from '../data/content.js'
import { useT } from '../i18n/I18nContext.jsx'

export default function Footer({ settings = {} }) {
  const t = useT()
  const igUrl = settings.instagram || IG_URL
  const handle = settings.instagram_handle || '@himart.uz'
  const website = settings.website || 'https://himart.uz'
  const address = settings.address || 'Abdulla Qodiriy 21, Toshkent 100128'

  const links = [
    { href: '#about', label: t('nav.about') },
    { href: '#products', label: t('nav.products') },
    { href: '#gallery', label: t('nav.gallery') },
    { href: '#location', label: t('nav.location') },
  ]

  return (
    <footer className="relative overflow-hidden bg-ink px-0 pb-7 pt-[60px] text-cream">
      <span className="pointer-events-none absolute -bottom-10 -right-5 font-han text-[clamp(120px,20vw,260px)] text-orange-brand/[0.07]" aria-hidden="true">
        라면
      </span>

      <div className="mx-auto max-w-[1180px] px-[22px]">
        <div className="relative z-[2] grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo dark className="mb-3.5 !text-[1.5rem]" />
            <p className="max-w-[300px] text-[0.95rem] text-cream/60">{t('hero.tagline')}</p>
          </div>

          <div>
            <h5 className="mb-3.5 font-han text-[1rem] text-orange-brand">{t('footer.pages')}</h5>
            {links.map((n) => (
              <a key={n.href} href={n.href} className="mb-2.5 block text-[0.94rem] text-cream/[0.72] transition hover:text-orange-brand">
                {n.label}
              </a>
            ))}
          </div>

          <div>
            <h5 className="mb-3.5 font-han text-[1rem] text-orange-brand">{t('footer.contact')}</h5>
            <p className="mb-2.5 text-[0.94rem] text-cream/[0.72]">{address}</p>
            <a href={igUrl} target="_blank" rel="noopener noreferrer" className="mb-2.5 block text-[0.94rem] text-cream/[0.72] transition hover:text-orange-brand">
              Instagram · {handle}
            </a>
            <a href={website} className="mb-2.5 block text-[0.94rem] text-cream/[0.72] transition hover:text-orange-brand">
              {website.replace(/^https?:\/\//, '')}
            </a>
          </div>
        </div>

        <div className="relative z-[2] mt-[46px] flex flex-wrap justify-between gap-3 border-t border-cream/15 pt-[22px] text-[0.85rem] text-cream/50">
          <span>© 2026 HiMart · {t('footer.rights')}</span>
          <span>
            {t('footer.made')} · <a href="#/admin" className="hover:text-orange-brand">{t('footer.admin')}</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
