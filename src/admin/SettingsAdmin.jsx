import { useEffect, useState } from 'react'
import { api } from '../api.js'
import { useNotify, Toast } from './useNotify.jsx'

const GROUPS = [
  {
    title: 'Brend',
    fields: [
      { key: 'brand_name', label: 'Brend nomi' },
      { key: 'tagline', label: 'Tagline (shior)', wide: true },
    ],
  },
  {
    title: 'Manzil & ish vaqti',
    fields: [
      { key: 'address', label: 'Manzil', wide: true },
      { key: 'hours_weekday', label: 'Ish vaqti (Du–Ju)' },
      { key: 'hours_weekend', label: 'Ish vaqti (Sh–Ya)' },
    ],
  },
  {
    title: 'Aloqa',
    fields: [
      { key: 'instagram', label: 'Instagram URL' },
      { key: 'instagram_handle', label: 'Instagram @handle' },
      { key: 'phone', label: 'Telefon (masalan +998 90 123 45 67)' },
      { key: 'telegram', label: 'Telegram URL (masalan https://t.me/himart)' },
      { key: 'website', label: 'Veb-sayt' },
    ],
  },
  {
    title: 'Xarita',
    fields: [
      { key: 'map_embed', label: 'Xarita embed URL (iframe)', wide: true },
      { key: 'map_directions', label: "Yo'l ko'rsatish URL", wide: true },
    ],
  },
]

export default function SettingsAdmin() {
  const [s, setS] = useState({})
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const { toast, notify } = useNotify()

  useEffect(() => { api.getSettings().then(setS).finally(() => setLoading(false)) }, [])

  async function save() {
    setBusy(true)
    try {
      const updated = await api.updateSettings(s)
      setS(updated)
      notify('Sozlamalar saqlandi ✓')
    } catch (e) {
      notify(e.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  if (loading) return <p className="text-ink-soft">Yuklanmoqda...</p>

  return (
    <div className="max-w-[640px]">
      <div className="mb-5">
        <h2 className="font-han text-2xl text-ink">Sayt sozlamalari</h2>
        <p className="text-sm text-ink-soft">Manzil, ish vaqti, kontakt va xarita</p>
      </div>

      <Toast toast={toast} />

      <div className="space-y-6">
        {GROUPS.map((g) => (
          <section key={g.title} className="rounded-md-x border-2 border-ink bg-paper p-4">
            <h3 className="mb-3 font-bold">{g.title}</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {g.fields.map((f) => (
                <div key={f.key} className={f.wide ? 'sm:col-span-2' : ''}>
                  <label className="mb-1 block text-sm font-bold text-ink-soft">{f.label}</label>
                  <input
                    value={s[f.key] || ''}
                    onChange={(e) => setS({ ...s, [f.key]: e.target.value })}
                    className="input"
                  />
                </div>
              ))}
            </div>
            {g.title === 'Xarita' && s.map_embed && (
              <iframe
                title="Xarita preview"
                src={s.map_embed}
                className="mt-3 h-[220px] w-full rounded-xl border-2 border-ink"
                loading="lazy"
              />
            )}
          </section>
        ))}
      </div>

      <button
        onClick={save}
        disabled={busy}
        className="mt-6 rounded-full border-2 border-orange-brand bg-orange-brand px-6 py-3 font-bold text-white hover:bg-orange-deep disabled:opacity-60"
      >
        {busy ? 'Saqlanmoqda...' : 'Saqlash'}
      </button>
    </div>
  )
}
