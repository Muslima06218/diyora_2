// HiMart API client — barcha backend so'rovlari shu yerdan o'tadi.
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

const tokenKey = 'himart_token'
export const getToken = () => localStorage.getItem(tokenKey)
export const setToken = (t) => localStorage.setItem(tokenKey, t)
export const clearToken = () => localStorage.removeItem(tokenKey)

async function req(path, { method = 'GET', body, auth = false, isForm = false } = {}) {
  const headers = {}
  if (!isForm) headers['Content-Type'] = 'application/json'
  if (auth) headers['Authorization'] = `Bearer ${getToken()}`

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    // Token tugagan/yaroqsiz bo'lsa — admin panelni logout qilishga signal beramiz
    if (res.status === 401 && auth) {
      clearToken()
      window.dispatchEvent(new Event('himart:auth-expired'))
    }
    throw new Error(data.error || `Xatolik (${res.status})`)
  }
  return data
}

// Rasm URL'ini to'liq manzilga aylantiradi (yuklangan rasmlar uchun)
export function imgUrl(img) {
  if (!img) return ''
  if (img.startsWith('http')) return img
  if (img.startsWith('/uploads')) return `${BASE}${img}`
  return `assets/${img}.jpg` // public/assets ichidagi standart rasmlar
}

// Narxni "22 000" ko'rinishida formatlaydi (0/bo'sh bo'lsa bo'sh qaytaradi)
export function formatPrice(n) {
  const v = Number(n)
  return v > 0 ? v.toLocaleString('ru-RU') : ''
}

export const api = {
  base: BASE,
  // auth
  login: (username, password) => req('/api/login', { method: 'POST', body: { username, password } }),
  me: () => req('/api/me', { auth: true }),
  // products
  getProducts: () => req('/api/products'),
  addProduct: (p) => req('/api/products', { method: 'POST', body: p, auth: true }),
  updateProduct: (id, p) => req(`/api/products/${id}`, { method: 'PUT', body: p, auth: true }),
  deleteProduct: (id) => req(`/api/products/${id}`, { method: 'DELETE', auth: true }),
  // gallery
  getGallery: () => req('/api/gallery'),
  addGallery: (g) => req('/api/gallery', { method: 'POST', body: g, auth: true }),
  deleteGallery: (id) => req(`/api/gallery/${id}`, { method: 'DELETE', auth: true }),
  // settings
  getSettings: () => req('/api/settings'),
  updateSettings: (s) => req('/api/settings', { method: 'PUT', body: s, auth: true }),
  // upload
  upload: (file) => {
    const fd = new FormData()
    fd.append('image', file)
    return req('/api/upload', { method: 'POST', body: fd, auth: true, isForm: true })
  },
}
