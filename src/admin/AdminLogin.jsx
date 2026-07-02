import { useState } from 'react'
import { api, setToken } from '../api.js'

export default function AdminLogin({ onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      const { token } = await api.login(username, password)
      setToken(token)
      onSuccess()
    } catch (e) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-cream px-5">
      <div className="w-full max-w-[400px]">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-3 grid h-[56px] w-[56px] place-items-center rounded-[14px] bg-ink" style={{ boxShadow: '4px 4px 0 #FF6B1A' }}>
            <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8">
              <path d="M2 4h2.2l1.2 9.2A2 2 0 0 0 7.4 15H17a2 2 0 0 0 2-1.7l1-5.8H6" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.6" fill="#FF6B1A" />
              <circle cx="17" cy="20" r="1.6" fill="#FF6B1A" />
            </svg>
          </span>
          <h1 className="font-han text-[2rem] text-ink">HiMart Admin</h1>
          <p className="text-ink-soft">Boshqaruv paneliga kirish</p>
        </div>

        <form onSubmit={submit} className="rounded-md-x border-2 border-ink bg-paper p-6 shadow-[8px_8px_0_#FF6B1A]">
          <label className="mb-1 block text-sm font-bold text-ink-soft">Login</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mb-4 w-full rounded-xl border-2 border-ink bg-cream px-4 py-3 outline-none focus:border-orange-brand"
            placeholder="admin"
            autoFocus
          />
          <label className="mb-1 block text-sm font-bold text-ink-soft">Parol</label>
          <div className="relative mb-4">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border-2 border-ink bg-cream px-4 py-3 pr-12 outline-none focus:border-orange-brand"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
              aria-label={show ? 'Parolni yashirish' : "Parolni ko'rsatish"}
            >
              {show ? '🙈' : '👁'}
            </button>
          </div>
          {err && <p className="mb-4 rounded-lg bg-red-100 px-3 py-2 text-sm font-semibold text-red-700">{err}</p>}
          <button
            disabled={loading}
            className="w-full rounded-full border-2 border-orange-brand bg-orange-brand py-3 font-bold text-white transition hover:bg-orange-deep disabled:opacity-60"
          >
            {loading ? 'Kirilmoqda...' : 'Kirish'}
          </button>
          <a href="#/" className="mt-4 block text-center text-sm font-semibold text-ink-soft hover:text-orange-deep">
            ← Saytga qaytish
          </a>
        </form>
      </div>
    </div>
  )
}
