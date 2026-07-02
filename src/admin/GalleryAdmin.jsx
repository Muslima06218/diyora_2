import { useEffect, useState } from 'react'
import { api, imgUrl } from '../api.js'
import ImageField from './ImageField.jsx'
import { useNotify, Toast } from './useNotify.jsx'

export default function GalleryAdmin() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [newImg, setNewImg] = useState('')
  const [caption, setCaption] = useState('')
  const [busy, setBusy] = useState(false)
  const { toast, notify } = useNotify()

  const load = () => api.getGallery().then(setItems).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  async function add() {
    if (!newImg) return
    setBusy(true)
    try {
      await api.addGallery({ img: newImg, caption, sort: items.length })
      setNewImg(''); setCaption('')
      await load(); notify("Qo'shildi ✓")
    } catch (e) {
      notify(e.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  async function remove(id) {
    if (!confirm("Rasmni o'chirishni tasdiqlaysizmi?")) return
    try {
      await api.deleteGallery(id)
      await load(); notify("O'chirildi")
    } catch (e) {
      notify(e.message, 'error')
    }
  }

  return (
    <div>
      <div className="mb-5">
        <h2 className="font-han text-2xl text-ink">Galereya</h2>
        <p className="text-sm text-ink-soft">{items.length} ta rasm · Instagram lavhalari</p>
      </div>

      <Toast toast={toast} />

      {/* add new */}
      <div className="mb-6 rounded-md-x border-2 border-ink bg-paper p-4">
        <h4 className="mb-3 font-bold">Yangi rasm qo'shish</h4>
        <ImageField value={newImg} onChange={setNewImg} />
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Izoh (ixtiyoriy)"
          className="input mt-3"
        />
        <button onClick={add} disabled={!newImg || busy} className="mt-3 rounded-full border-2 border-orange-brand bg-orange-brand px-5 py-2 font-bold text-white hover:bg-orange-deep disabled:opacity-50">
          {busy ? 'Qo\'shilmoqda...' : "+ Galereyaga qo'shish"}
        </button>
      </div>

      {loading ? (
        <p className="text-ink-soft">Yuklanmoqda...</p>
      ) : items.length === 0 ? (
        <p className="rounded-md-x border-2 border-dashed border-ink/30 bg-paper p-6 text-center text-ink-soft">
          Galereya bo'sh. Yuqoridan rasm qo'shing.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {items.map((g) => (
            <div key={g.id} className="group relative aspect-square overflow-hidden rounded-xl border-2 border-ink">
              <img src={imgUrl(g.img)} alt={g.caption} className="h-full w-full object-cover" />
              {g.caption && (
                <span className="absolute inset-x-0 bottom-0 truncate bg-black/55 px-2 py-1 text-xs font-semibold text-white">
                  {g.caption}
                </span>
              )}
              <button
                onClick={() => remove(g.id)}
                className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-lg bg-red-600 text-white opacity-0 transition group-hover:opacity-100"
                aria-label="O'chirish"
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
