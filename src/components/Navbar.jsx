import { useState } from 'react'
import Logo from './Logo.jsx'
import LangSwitcher from './LangSwitcher.jsx'
import { IG_URL } from '../data/content.js'
import { useT } from '../i18n/I18nContext.jsx'

export default function Navbar({ settings = {} }) {
  const [open, setOpen] = useState(false)
  const t = useT()
  const igUrl = settings.instagram || IG_URL

  const links = [
    { href: '#about', label: t('nav.about') },
    { href: '#products', label: t('nav.products') },
    { href: '#gallery', label: t('nav.gallery') },
    { href: '#location', label: t('nav.location') },
  ]

  return (
    <header className="sticky top-0 z-[100] border-b-2 border-ink bg-cream/80 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-[1180px] items-center justify-between px-[22px]">
        <Logo />

        <nav className="hidden items-center gap-1.5 md:flex">
          {links.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-4 py-2.5 text-[0.95rem] font-semibold text-ink-soft transition hover:bg-cream-2 hover:text-ink"
            >
              {n.label}
            </a>
          ))}
          <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-orange-brand px-4 py-2.5 text-[0.95rem] font-bold text-white shadow-[0_6px_16px_-6px_#FF6B1A] transition hover:-translate-y-0.5 hover:bg-orange-deep"
          >
            {t('nav.instagram')}
          </a>
          <LangSwitcher compact />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <LangSwitcher compact />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menyu"
            aria-expanded={open}
            className="grid h-[46px] w-[46px] place-items-center rounded-xl bg-ink"
          >
            <span className="space-y-1">
              <span className="block h-0.5 w-5 rounded bg-white" />
              <span className="block h-0.5 w-5 rounded bg-white" />
              <span className="block h-0.5 w-5 rounded bg-white" />
            </span>
          </button>
        </div>
      </div>

      <nav
        className={`flex flex-col items-stretch gap-2 border-b-2 border-ink bg-cream px-[22px] pb-6 pt-4 transition-transform duration-300 md:hidden ${
          open ? 'translate-y-0' : 'pointer-events-none -translate-y-[130%]'
        } absolute inset-x-0`}
      >
        {links.map((n) => (
          <a
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className="rounded-full px-4 py-3 text-[1.05rem] font-semibold text-ink-soft hover:bg-cream-2"
          >
            {n.label}
          </a>
        ))}
        <a
          href={igUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className="rounded-full bg-orange-brand px-4 py-3 text-center text-[1.05rem] font-bold text-white"
        >
          {t('nav.instagram')}
        </a>
      </nav>
    </header>
  )
}
