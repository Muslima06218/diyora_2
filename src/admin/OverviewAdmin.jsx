import { useEffect, useState } from 'react'
import { api, imgUrl } from '../api.js'

const SETTING_KEYS = [
  'brand_name', 'tagline', 'address', 'hours_weekday', 'hours_weekend',
  'instagram', 'instagram_handle', 'phone', 'telegram', 'website', 'map_embed', 'map_directions',
]

const CAT_LABELS = { ramen: 'Ramen', drink: 'Ichimlik', snack: 'Snek' }

export default function OverviewAdmin({ onNavigate }) {
  const [data, setData] = useState({ products: [], gallery: [], settings: {} })
  const [loading, setLoading] = useState(true)
  const [online, setOnline] = useState(true)

  useEffect(() => {
    Promise.all([api.getProducts(), api.getGallery(), api.getSettings()])
      .then(([products, gallery, settings]) => {
        setData({ products, gallery, settings })
        setOnline(true)
      })
      .catch(() => setOnline(false))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-ink-soft">Yuklanmoqda...</p>

  const { products, gallery, settings } = data
  const filled = SETTING_KEYS.filter((k) => settings[k]).length
  const cats = Object.keys(CAT_LABELS).map((id) => ({
    id, label: CAT_LABELS[id], count: products.filter((p) => p.cat === id).length,
  }))

  const prices = products.map((p) => Number(p.price)).filter((n) => n > 0)
  const avgPrice = prices.length ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0
  const fmt = (n) => Number(n).toLocaleString('ru-RU')

  // Diqqat talab qiladigan holatlar
  const noImg = products.filter((p) => !p.img)
  const noPrice = products.filter((p) => !(Number(p.price) > 0))
  const unavailable = products.filter((p) => p.available === false)
  const warnings = [
    { id: 'img', label: 'Rasmsiz mahsulot', count: noImg.length, icon: '🖼️' },
    { id: 'price', label: 'Narxi kiritilmagan', count: noPrice.length, icon: '💸' },
    { id: 'avail', label: 'Sotuvda yo\'q', count: unavailable.length, icon: '🚫' },
  ].filter((w) => w.count > 0)

  const stats = [
    { label: 'Mahsulotlar', value: products.length, icon: '🍜', tab: 'products' },
    { label: "O'rtacha narx", value: avgPrice ? `${fmt(avgPrice)}` : '—', icon: '💰', tab: 'products' },
    { label: 'Galereya rasmlari', value: gallery.length, icon: '🖼️', tab: 'gallery' },
    { label: 'Sozlamalar', value: `${filled}/${SETTING_KEYS.length}`, icon: '⚙️', tab: 'settings' },
  ]
  const recent = [...products].sort((a, b) => (b.id || 0) - (a.id || 0)).slice(0, 5)

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-han text-2xl text-ink">Boshqaruv paneli</h2>
        <p className="text-sm text-ink-soft">Saytning umumiy holati va statistika</p>
      </div>

      {!online && (
        <div className="mb-4 rounded-lg bg-red-100 px-4 py-2 font-semibold text-red-700">
          Backend bilan aloqa yo'q — ma'lumotlar yangilanmagan bo'lishi mumkin.
        </div>
      )}

      {/* stat kartalar */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <button
            key={s.label}
            onClick={() => onNavigate(s.tab)}
            className="flex items-center gap-4 rounded-md-x border-2 border-ink bg-paper p-4 text-left transition hover:bg-cream-2"
          >
            <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-cream-2 text-2xl">{s.icon}</span>
            <span className="min-w-0">
              <span className="block font-han text-3xl leading-none text-ink">{s.value}</span>
              <span className="text-sm text-ink-soft">{s.label}</span>
            </span>
          </button>
        ))}
      </div>

      {/* diqqat talab qiladigan holatlar */}
      {warnings.length > 0 && (
        <div className="mt-6 rounded-md-x border-2 border-amber-400 bg-amber-50 p-5">
          <h3 className="mb-3 flex items-center gap-2 font-bold text-amber-800">⚠️ Diqqat talab qiladi</h3>
          <div className="flex flex-wrap gap-2.5">
            {warnings.map((w) => (
              <button
                key={w.id}
                onClick={() => onNavigate('products')}
                className="flex items-center gap-2 rounded-full border-2 border-amber-400 bg-paper px-4 py-2 text-sm font-bold text-amber-800 transition hover:bg-amber-100"
              >
                <span>{w.icon}</span> {w.label}
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1.5 text-xs text-white">{w.count}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* kategoriyalar bo'yicha */}
      <div className="mt-6 rounded-md-x border-2 border-ink bg-paper p-5">
        <h3 className="mb-3 font-bold">Kategoriyalar bo'yicha</h3>
        <div className="space-y-2.5">
          {cats.map((c) => {
            const pct = products.length ? Math.round((c.count / products.length) * 100) : 0
            return (
              <div key={c.id} className="flex items-center gap-3">
                <span className="w-20 flex-none text-sm font-semibold text-ink-soft">{c.label}</span>
                <span className="h-3 flex-1 overflow-hidden rounded-full bg-cream-2">
                  <span className="block h-full rounded-full bg-orange-brand" style={{ width: `${pct}%` }} />
                </span>
                <span className="w-8 flex-none text-right text-sm font-bold">{c.count}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* oxirgi qo'shilganlar */}
      <div className="mt-6 rounded-md-x border-2 border-ink bg-paper p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-bold">So'nggi mahsulotlar</h3>
          <button onClick={() => onNavigate('products')} className="text-sm font-bold text-orange-deep hover:underline">
            Barchasi →
          </button>
        </div>
        {recent.length ? (
          <ul className="divide-y divide-cream-2">
            {recent.map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-2">
                <img src={imgUrl(p.img)} alt="" className="h-10 w-10 flex-none rounded-lg border border-ink object-cover" />
                <span className="min-w-0 flex-1 truncate font-semibold">{p.name}</span>
                <span className="rounded-full bg-ink px-2 py-0.5 text-[0.65rem] font-bold uppercase text-white">{p.cat}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-ink-soft">Hozircha mahsulot yo'q.</p>
        )}
      </div>

      {/* tezkor amallar */}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          onClick={() => onNavigate('products')}
          className="rounded-full border-2 border-orange-brand bg-orange-brand px-5 py-2.5 font-bold text-white transition hover:bg-orange-deep"
        >
          + Mahsulot qo'shish
        </button>
        <a
          href="#/"
          className="rounded-full border-2 border-ink bg-paper px-5 py-2.5 font-bold transition hover:bg-cream-2"
        >
          Saytni ko'rish ↗
        </a>
      </div>
    </div>
  )
}
