import { useState } from 'react'
import { IG_URL } from '../data/content.js'
import { useT } from '../i18n/I18nContext.jsx'

// Pastki burchakdagi doimiy aloqa tugmasi (Instagram / Telegram / telefon).
export default function ContactFab({ settings = {} }) {
  const [open, setOpen] = useState(false)
  const t = useT()

  const actions = [
    settings.phone && {
      label: t('fab.phone'),
      href: `tel:${String(settings.phone).replace(/[^\d+]/g, '')}`,
      bg: 'bg-green-500',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M4 5c0 8.3 6.7 15 15 15a1.7 1.7 0 0 0 1.7-1.7v-2.3a1 1 0 0 0-.8-1l-3-.6a1 1 0 0 0-1 .3l-1 1a12 12 0 0 1-5-5l1-1a1 1 0 0 0 .3-1l-.6-3a1 1 0 0 0-1-.8H5.7A1.7 1.7 0 0 0 4 5Z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      ),
    },
    settings.telegram && {
      label: t('fab.telegram'),
      href: settings.telegram,
      bg: 'bg-[#229ED9]',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="m21 4-3 16-5-4-3 3-.6-4.5L18 7l-9 5-5-1.6L21 4Z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      label: t('fab.instagram'),
      href: settings.instagram || IG_URL,
      bg: 'bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="2" />
          <circle cx="17.5" cy="6.5" r="1.3" fill="#fff" />
        </svg>
      ),
    },
  ].filter(Boolean)

  return (
    <div className="fixed bottom-5 right-5 z-[150] flex flex-col items-end gap-3">
      {/* amallar ro'yxati */}
      <div className={`flex flex-col items-end gap-2.5 transition-all duration-300 ${open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}>
        {actions.map((a) => (
          <a
            key={a.label}
            href={a.href}
            target={a.href.startsWith('tel:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper py-1.5 pl-3.5 pr-1.5 font-bold shadow-[3px_3px_0_#1A1410] transition hover:-translate-x-0.5"
          >
            <span className="text-[0.9rem]">{a.label}</span>
            <span className={`grid h-9 w-9 place-items-center rounded-full ${a.bg}`}>{a.icon}</span>
          </a>
        ))}
      </div>

      {/* asosiy tugma */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t('fab.title')}
        aria-expanded={open}
        className="grid h-14 w-14 place-items-center rounded-full border-2 border-ink bg-orange-brand text-white shadow-[4px_4px_0_#1A1410] transition hover:bg-orange-deep"
      >
        <span className={`text-2xl transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>{open ? '+' : '💬'}</span>
      </button>
    </div>
  )
}
