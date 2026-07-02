import { useRef, useState } from 'react'

// Admin bo'limlari uchun umumiy toast: notify('Saqlandi') yoki notify('Xato', 'error')
export function useNotify() {
  const [toast, setToast] = useState(null) // { text, type } | null
  const timer = useRef(null)
  const notify = (text, type = 'success') => {
    setToast({ text, type })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(null), 2800)
  }
  return { toast, notify }
}

export function Toast({ toast }) {
  if (!toast) return null
  const ok = toast.type !== 'error'
  return (
    <div
      className={`mb-4 rounded-lg px-4 py-2 font-semibold ${ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
      role="status"
    >
      {toast.text}
    </div>
  )
}
