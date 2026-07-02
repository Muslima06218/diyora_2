import { useEffect, useState } from 'react'
import { api, getToken, clearToken } from '../api.js'
import AdminLogin from './AdminLogin.jsx'
import OverviewAdmin from './OverviewAdmin.jsx'
import ProductsAdmin from './ProductsAdmin.jsx'
import GalleryAdmin from './GalleryAdmin.jsx'
import SettingsAdmin from './SettingsAdmin.jsx'

const TABS = [
  { id: 'overview', label: 'Boshqaruv', icon: '📊' },
  { id: 'products', label: 'Mahsulotlar', icon: '🍜' },
  { id: 'gallery', label: 'Galereya', icon: '🖼️' },
  { id: 'settings', label: 'Sozlamalar', icon: '⚙️' },
]

export default function AdminApp() {
  const [authed, setAuthed] = useState(false)
  const [checking, setChecking] = useState(true)
  const [tab, setTab] = useState('overview')

  useEffect(() => {
    if (!getToken()) { setChecking(false); return }
    api.me().then(() => setAuthed(true)).catch(() => clearToken()).finally(() => setChecking(false))
  }, [])

  // Token tugaganda (401) — api.js hodisa yuboradi, biz login ekraniga qaytamiz
  useEffect(() => {
    const onExpired = () => setAuthed(false)
    window.addEventListener('himart:auth-expired', onExpired)
    return () => window.removeEventListener('himart:auth-expired', onExpired)
  }, [])

  if (checking) return <div className="grid min-h-screen place-items-center bg-cream text-ink-soft">Tekshirilmoqda...</div>
  if (!authed) return <AdminLogin onSuccess={() => setAuthed(true)} />

  function logout() {
    clearToken()
    setAuthed(false)
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* top bar */}
      <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
        <div className="mx-auto flex h-[64px] max-w-[1100px] items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-ink" style={{ boxShadow: '2px 2px 0 #FF6B1A' }}>
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M2 4h2.2l1.2 9.2A2 2 0 0 0 7.4 15H17a2 2 0 0 0 2-1.7l1-5.8H6" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9" cy="20" r="1.6" fill="#FF6B1A" /><circle cx="17" cy="20" r="1.6" fill="#FF6B1A" />
              </svg>
            </span>
            <b className="text-lg">HiMart <span className="text-orange-deep">Admin</span></b>
          </div>
          <div className="flex items-center gap-2">
            <a href="#/" className="rounded-full border-2 border-ink px-4 py-2 text-sm font-bold hover:bg-cream-2">Saytni ko'rish ↗</a>
            <button onClick={logout} className="rounded-full border-2 border-ink bg-ink px-4 py-2 text-sm font-bold text-white hover:bg-ink-soft">Chiqish</button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1100px] flex-col gap-6 px-4 py-6 md:flex-row">
        {/* sidebar */}
        <aside className="md:w-[200px] md:flex-none">
          <nav className="flex gap-2 overflow-x-auto md:flex-col">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 whitespace-nowrap rounded-xl border-2 px-4 py-3 text-left font-bold transition ${
                  tab === t.id ? 'border-orange-brand bg-orange-brand text-white' : 'border-ink bg-paper hover:bg-cream-2'
                }`}
              >
                <span>{t.icon}</span> {t.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* content */}
        <main className="min-w-0 flex-1 rounded-lg-x border-2 border-ink bg-cream p-5 md:p-6">
          {tab === 'overview' && <OverviewAdmin onNavigate={setTab} />}
          {tab === 'products' && <ProductsAdmin />}
          {tab === 'gallery' && <GalleryAdmin />}
          {tab === 'settings' && <SettingsAdmin />}
        </main>
      </div>
    </div>
  )
}
