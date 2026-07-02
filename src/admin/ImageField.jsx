import { useState } from 'react'
import { api, imgUrl } from '../api.js'

// Rasm tanlash: yuklash YOKI standart nom kiritish (kimchi, samyang ...)
export default function ImageField({ value, onChange }) {
  const [uploading, setUploading] = useState(false)
  const [err, setErr] = useState('')

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setErr('')
    try {
      const { url } = await api.upload(file)
      onChange(url)
    } catch (e) {
      setErr(e.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="h-[60px] w-[60px] flex-none overflow-hidden rounded-xl border-2 border-ink bg-cream-2">
          {value ? <img src={imgUrl(value)} alt="" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center text-2xl">🍜</span>}
        </div>
        <div className="flex-1">
          <input
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="rasm nomi (masalan: kimchi) yoki URL"
            className="mb-1.5 w-full rounded-lg border-2 border-ink bg-cream px-3 py-2 text-sm outline-none focus:border-orange-brand"
          />
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-ink bg-paper px-3 py-1.5 text-xs font-bold hover:bg-cream-2">
            {uploading ? 'Yuklanmoqda...' : '📤 Rasm yuklash'}
            <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
          </label>
        </div>
      </div>
      {err && <p className="mt-1 text-xs font-semibold text-red-600">{err}</p>}
    </div>
  )
}
