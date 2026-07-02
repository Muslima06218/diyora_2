import { useEffect, useState } from 'react'
import { api, imgUrl } from '../api.js'
import ImageField from './ImageField.jsx'
import { useNotify, Toast } from './useNotify.jsx'

const CATS = [
  { id: 'ramen', label: 'Ramen' },
  { id: 'drink', label: 'Ichimlik' },
  { id: 'snack', label: 'Snek' },
]
const FILTERS = [{ id: 'all', label: 'Hammasi' }, ...CATS]
const TONES = [
  { id: '', label: '— (oddiy)' },
  { id: 'spicy', label: 'Spicy (achchiq)' },
  { id: 'drink', label: 'Drink (ichimlik)' },
  { id: 'snack', label: 'Snack (snek)' },
]
const SPICY = [
  { id: 0, label: '— (achchiq emas)' },
  { id: 1, label: '🌶️ Yengil' },
  { id: 2, label: '🌶️🌶️ O\'rtacha' },
  { id: 3, label: '🌶️🌶️🌶️ Juda achchiq' },
]
const empty = { cat: 'ramen', kr: '', name: '', label: '', desc: '', badge: 'Ramen', tone: '', img: '', price: 0, spicy: 0, available: true, sort: 0 }
const fmtPrice = (n) => (Number(n) ? `${Number(n).toLocaleString('ru-RU')} so'm` : '—')

export default function ProductsAdmin() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null) // null | product object
  const [loading, setLoading] = useState(true)
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const { toast, notify } = useNotify()

  const load = () => api.getProducts().then(setItems).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  async function save(form) {
    try {
      if (form.id) await api.updateProduct(form.id, form)
      else await api.addProduct(form)
      setEditing(null)
      await load()
      notify('Saqlandi ✓')
    } catch (e) {
      notify(e.message, 'error')
      throw e // formani ochiq qoldiramiz, foydalanuvchi qayta urinishi mumkin
    }
  }

  async function remove(id) {
    if (!confirm("Mahsulotni o'chirishni tasdiqlaysizmi?")) return
    try {
      await api.deleteProduct(id)
      await load()
      notify("O'chirildi")
    } catch (e) {
      notify(e.message, 'error')
    }
  }

  const query = q.trim().toLowerCase()
  const filtered = items.filter(
    (p) =>
      (cat === 'all' || p.cat === cat) &&
      (!query || `${p.name} ${p.label} ${p.kr}`.toLowerCase().includes(query))
  )

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-han text-2xl text-ink">Mahsulotlar</h2>
          <p className="text-sm text-ink-soft">
            {filtered.length === items.length ? `${items.length} ta mahsulot` : `${filtered.length} / ${items.length} ta`}
          </p>
        </div>
        <button
          onClick={() => setEditing({ ...empty })}
          className="rounded-full border-2 border-orange-brand bg-orange-brand px-5 py-2.5 font-bold text-white transition hover:bg-orange-deep"
        >
          + Yangi mahsulot
        </button>
      </div>

      <Toast toast={toast} />

      {/* filter + qidiruv */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={`rounded-full border-2 px-3 py-1.5 text-sm font-bold transition ${
              cat === c.id ? 'border-orange-brand bg-orange-brand text-white' : 'border-ink bg-paper hover:bg-cream-2'
            }`}
          >
            {c.label}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="🔍 Qidirish..."
          className="input ml-auto max-w-[220px]"
        />
      </div>

      {loading ? (
        <p className="text-ink-soft">Yuklanmoqda...</p>
      ) : filtered.length === 0 ? (
        <p className="rounded-md-x border-2 border-dashed border-ink/30 bg-paper p-6 text-center text-ink-soft">
          {items.length === 0 ? "Hozircha mahsulot yo'q. Yangi mahsulot qo'shing." : 'Mos mahsulot topilmadi.'}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className={`flex gap-3 rounded-md-x border-2 border-ink bg-paper p-3 ${p.available === false ? 'opacity-60' : ''}`}>
              <div className="relative h-[64px] w-[64px] flex-none">
                {p.img
                  ? <img src={imgUrl(p.img)} alt={p.name} className="h-full w-full rounded-lg border border-ink object-cover" />
                  : <span className="grid h-full w-full place-items-center rounded-lg border border-dashed border-ink/40 bg-cream-2 text-lg" title="Rasm yo'q">🖼️</span>}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-ink px-2 py-0.5 text-[0.65rem] font-bold uppercase text-white">{p.cat}</span>
                  {p.available === false && <span className="rounded-full bg-red-100 px-2 py-0.5 text-[0.6rem] font-bold uppercase text-red-700">Mavjud emas</span>}
                  {!p.img && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[0.6rem] font-bold uppercase text-amber-700">Rasmsiz</span>}
                </div>
                <h4 className="truncate font-extrabold">{p.name}</h4>
                <p className="truncate text-xs text-ink-soft">{p.label}</p>
                <p className="text-xs font-bold text-orange-deep">{fmtPrice(p.price)}</p>
                <div className="mt-1.5 flex gap-2">
                  <button onClick={() => setEditing(p)} className="rounded-md border border-ink px-2 py-1 text-xs font-bold hover:bg-cream-2">✎ Tahrir</button>
                  <button onClick={() => remove(p.id)} className="rounded-md border border-red-400 px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50">🗑 O'chir</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && <ProductForm initial={editing} onSave={save} onClose={() => setEditing(null)} />}
    </div>
  )
}

function ProductForm({ initial, onSave, onClose }) {
  const [f, setF] = useState(initial)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    try { await onSave(f) } catch { /* onSave toast ko'rsatadi */ } finally { setBusy(false) }
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-black/50 p-4" onClick={onClose}>
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        className="my-8 w-full max-w-[520px] rounded-lg-x border-2 border-ink bg-cream p-6 shadow-[10px_10px_0_#FF6B1A]"
      >
        <h3 className="mb-4 font-han text-xl">{f.id ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot'}</h3>

        <Label>Rasm</Label>
        <ImageField value={f.img} onChange={(img) => setF({ ...f, img })} />

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <Label>Kategoriya</Label>
            <select value={f.cat} onChange={set('cat')} className="input">
              {CATS.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <Label>Tone (rang)</Label>
            <select value={f.tone} onChange={set('tone')} className="input">
              {TONES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </div>
        </div>

        <Label className="mt-3">Nomi *</Label>
        <input required value={f.name} onChange={set('name')} className="input" placeholder="Kimchi Ramen" />

        <Label className="mt-3">Koreyscha (Hangul)</Label>
        <input value={f.kr} onChange={set('kr')} className="input" placeholder="김치 라면" />

        <Label className="mt-3">Qisqa tavsif</Label>
        <input value={f.label} onChange={set('label')} className="input" placeholder="Achchiq-nordon kimchi ta'mi" />

        <Label className="mt-3">Batafsil tavsif (modal uchun)</Label>
        <textarea value={f.desc || ''} onChange={set('desc')} rows={2} className="input resize-none" placeholder="Mahsulot haqida to'liqroq ma'lumot..." />

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <Label>Narx (so'm)</Label>
            <input type="number" min="0" step="1000" value={f.price ?? 0} onChange={set('price')} className="input" placeholder="22000" />
          </div>
          <div>
            <Label>Achchiqlik</Label>
            <select value={f.spicy ?? 0} onChange={set('spicy')} className="input">
              {SPICY.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <Label>Badge (yorliq)</Label>
            <input value={f.badge} onChange={set('badge')} className="input" placeholder="Ramen / 🔥 Spicy" />
          </div>
          <div>
            <Label>Tartib (sort)</Label>
            <input type="number" value={f.sort} onChange={set('sort')} className="input" />
          </div>
        </div>

        <label className="mt-4 flex cursor-pointer items-center gap-2.5 rounded-lg border-2 border-ink bg-paper px-3 py-2.5">
          <input type="checkbox" checked={f.available !== false} onChange={(e) => setF({ ...f, available: e.target.checked })} className="h-4 w-4 accent-orange-brand" />
          <span className="text-sm font-bold">Sotuvda mavjud</span>
          <span className="text-xs text-ink-soft">(belgilanmasa saytda "mavjud emas" deb ko'rsatiladi)</span>
        </label>

        <div className="mt-6 flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 rounded-full border-2 border-ink bg-paper py-2.5 font-bold hover:bg-cream-2">Bekor</button>
          <button disabled={busy} className="flex-1 rounded-full border-2 border-orange-brand bg-orange-brand py-2.5 font-bold text-white hover:bg-orange-deep disabled:opacity-60">
            {busy ? 'Saqlanmoqda...' : 'Saqlash'}
          </button>
        </div>
      </form>
    </div>
  )
}

function Label({ children, className = '' }) {
  return <label className={`mb-1 block text-sm font-bold text-ink-soft ${className}`}>{children}</label>
}
