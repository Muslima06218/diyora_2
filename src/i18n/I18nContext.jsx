import { createContext, useContext, useEffect, useState } from 'react'
import { translations, LANGUAGES } from './translations.js'

const I18nContext = createContext(null)
const STORAGE_KEY = 'himart_lang'

function detectInitial() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved && translations[saved]) return saved
  const nav = (navigator.language || 'uz').slice(0, 2)
  return translations[nav] ? nav : 'uz'
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(detectInitial)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  // t('hero.title_o') → ichma-ich kalitlardan matnni oladi
  const t = (path) => {
    const val = path.split('.').reduce((o, k) => (o ? o[k] : undefined), translations[lang])
    return val ?? path
  }

  return <I18nContext.Provider value={{ lang, setLang, t, languages: LANGUAGES }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}

export function useT() {
  return useI18n().t
}
