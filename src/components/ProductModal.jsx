import { useEffect } from 'react'
import { imgUrl, formatPrice } from '../api.js'
import { useT } from '../i18n/I18nContext.jsx'

export default function ProductModal({ product, igUrl, onClose }) {
  const t = useT()

  // Esc bilan yopish + body scroll'ni to'xtatish
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!product) return null
  const p = product
  const price = formatPrice(p.price)
  const available = p.available !== false

  return (
    <div
      className="fixed inset-0 z-[300] flex items-end justify-center bg-black/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-[modalIn_.25s_ease] flex max-h-[92vh] w-full max-w-[760px] flex-col overflow-hidden rounded-t-lg-x border-2 border-ink bg-cream shadow-[10px_10px_0_#FF6B1A] sm:flex-row sm:rounded-lg-x"
      >
        {/* rasm */}
        <div className="relative aspect-[4/3] w-full flex-none overflow-hidden bg-cream-2 sm:aspect-auto sm:w-[45%]">
          {p.img ? (
            <img src={imgUrl(p.img)} alt={p.name} className={`h-full w-full object-cover ${available ? '' : 'grayscale'}`} />
          ) : (
            <span className="grid h-full min-h-[220px] w-full place-items-center text-5xl">🍜</span>
          )}
          {!available && (
            <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase text-white">
              {t('products.unavailable')}
            </span>
          )}
        </div>

        {/* matn */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-6">
          <div className="mb-1 flex items-start justify-between gap-3">
            <div>
              {p.kr && <span className="font-han text-[0.95rem] text-orange-deep">{p.kr}</span>}
              <h3 className="font-han text-[1.7rem] leading-tight text-ink">{p.name}</h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Yopish"
              className="grid h-9 w-9 flex-none place-items-center rounded-full border-2 border-ink bg-paper text-lg font-bold hover:bg-cream-2"
            >
              ✕
            </button>
          </div>

          {p.badge && (
            <span className="mb-3 inline-flex w-fit rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wide text-white">
              {p.badge}
            </span>
          )}

          <p className="text-[1rem] text-ink-soft">{p.desc || p.label}</p>

          {p.spicy > 0 && (
            <div className="mt-4 flex items-center gap-2 text-sm font-bold">
              <span className="text-ink-soft">{t('products.spicy_label')}:</span>
              <span className="tracking-tight">{'🌶️'.repeat(Math.min(p.spicy, 3))}</span>
            </div>
          )}

          <div className="mt-auto pt-5">
            {price && (
              <div className="mb-3 font-han text-[1.9rem] text-orange-deep">
                {price} <span className="text-[1rem] text-ink-soft">{t('products.currency')}</span>
              </div>
            )}
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-orange-brand bg-orange-brand px-6 py-3.5 font-bold text-white shadow-[0_10px_22px_-10px_#FF6B1A] transition hover:-translate-y-0.5 hover:border-orange-deep hover:bg-orange-deep"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.3" fill="#fff" />
              </svg>
              {t('products.order_cta')}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
