import { getOpenStatus } from '../openStatus.js'
import { useT } from '../i18n/I18nContext.jsx'

// Ish vaqtiga qarab "Hozir ochiq / Yopiq" belgisini ko'rsatadi.
export default function OpenBadge({ settings = {}, className = '' }) {
  const t = useT()
  const status = getOpenStatus(settings)
  if (!status) return null

  const { open, time } = status
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 px-3 py-1.5 text-[0.82rem] font-bold ${
        open ? 'border-green-300 bg-green-50 text-green-700' : 'border-red-200 bg-red-50 text-red-600'
      } ${className}`}
    >
      <span className={`relative flex h-2.5 w-2.5 ${open ? 'text-green-500' : 'text-red-400'}`}>
        {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${open ? 'bg-green-500' : 'bg-red-400'}`} />
      </span>
      {open ? t('status.open') : t('status.closed')}
      <span className="font-semibold opacity-70">· {open ? '⏰' : '↻'} {time}</span>
    </span>
  )
}
