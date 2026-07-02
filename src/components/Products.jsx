import { useState } from 'react'
import SectionHead from './SectionHead.jsx'
import ProductModal from './ProductModal.jsx'
import { imgUrl, formatPrice } from '../api.js'
import { IG_URL } from '../data/content.js'
import { useT } from '../i18n/I18nContext.jsx'

const toneClass = { spicy: 'bg-orange-deep', drink: 'bg-[#2C6BD4]', snack: 'bg-[#1F9D55]' }

export default function Products({ products = [], loading = false, settings = {} }) {
  const [active, setActive] = useState('all')
  const [selected, setSelected] = useState(null)
  const t = useT()
  const igUrl = settings.instagram || IG_URL
  const list = products.filter((p) => active === 'all' || p.cat === active)

  const cats = [
    { id: 'all', label: t('products.all'), kr: '' },
    { id: 'ramen', label: t('products.ramen'), kr: '라면' },
    { id: 'drink', label: t('products.drink'), kr: '음료' },
    { id: 'snack', label: t('products.snack'), kr: '스낵' },
  ]

  return (
    <section id="products" className="bg-cream py-[60px] md:py-[80px]">
      <div className="mx-auto max-w-[1180px] px-[22px]">
        <SectionHead kicker={t('products.kicker')} title={t('products.title')} desc={t('products.desc')} />

        <div className="mb-[38px] flex flex-wrap justify-center gap-2.5">
          {cats.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`rounded-full border-2 border-ink px-[22px] py-[11px] text-[0.95rem] font-bold transition ${
                active === c.id
                  ? 'border-orange-brand bg-orange-brand text-white shadow-[0_8px_18px_-8px_#FF6B1A]'
                  : 'bg-paper hover:bg-cream-2'
              }`}
            >
              {c.label}
              {c.kr && <span className="ml-1.5 font-han text-[0.78rem] opacity-70">{c.kr}</span>}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-[22px] lg:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="overflow-hidden rounded-md-x border-2 border-ink bg-paper">
                  <div className="skeleton aspect-square" />
                  <div className="space-y-2 px-4 pb-[18px] pt-[15px]">
                    <div className="skeleton h-3 w-1/3 rounded" />
                    <div className="skeleton h-4 w-3/4 rounded" />
                    <div className="skeleton h-3 w-1/2 rounded" />
                  </div>
                </div>
              ))
            : list.map((p) => {
                const price = formatPrice(p.price)
                const available = p.available !== false
                return (
                  <article
                    key={p.id ?? p.name}
                    onClick={() => setSelected(p)}
                    className="group cursor-pointer overflow-hidden rounded-md-x border-2 border-ink bg-paper transition hover:-translate-y-1.5 hover:-rotate-[0.6deg] hover:shadow-[8px_10px_0_#1A1410]"
                  >
                    <div className="relative aspect-square overflow-hidden bg-cream-2">
                      {p.badge && (
                        <span className={`absolute left-2.5 top-2.5 z-[2] rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-white ${toneClass[p.tone] || 'bg-ink'}`}>
                          {p.badge}
                        </span>
                      )}
                      {p.spicy > 0 && (
                        <span className="absolute right-2.5 top-2.5 z-[2] rounded-full bg-white/90 px-2 py-0.5 text-[0.7rem] font-bold tracking-tight shadow-soft">
                          {'🌶️'.repeat(Math.min(p.spicy, 3))}
                        </span>
                      )}
                      <img
                        src={imgUrl(p.img)}
                        alt={p.name}
                        loading="lazy"
                        className={`h-full w-full object-cover transition duration-[400ms] group-hover:scale-[1.07] ${available ? '' : 'grayscale'}`}
                      />
                      {!available && (
                        <span className="absolute inset-0 z-[2] grid place-items-center bg-ink/45">
                          <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                            {t('products.unavailable')}
                          </span>
                        </span>
                      )}
                    </div>
                    <div className="px-4 pb-[18px] pt-[15px]">
                      {p.kr && <span className="font-han text-[0.82rem] text-orange-deep">{p.kr}</span>}
                      <h4 className="my-0.5 text-[1.05rem] font-extrabold">{p.name}</h4>
                      <p className="truncate text-[0.85rem] text-ink-soft">{p.label}</p>
                      <div className="mt-1.5 flex items-center justify-between">
                        {price ? (
                          <b className="font-han text-[1.05rem] text-orange-deep">
                            {price} <span className="text-[0.72rem] font-semibold text-ink-soft">{t('products.currency')}</span>
                          </b>
                        ) : <span />}
                        <span className="text-[0.78rem] font-bold text-orange-deep opacity-0 transition group-hover:opacity-100">
                          {t('products.details')} →
                        </span>
                      </div>
                    </div>
                  </article>
                )
              })}
          {!loading && list.length === 0 && (
            <p className="col-span-full py-10 text-center text-ink-soft">{t('products.empty')}</p>
          )}
        </div>
      </div>

      {selected && <ProductModal product={selected} igUrl={igUrl} onClose={() => setSelected(null)} />}
    </section>
  )
}
