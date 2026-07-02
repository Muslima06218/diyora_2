import { useEffect, useState } from 'react'
import Site from './Site.jsx'
import AdminApp from './admin/AdminApp.jsx'

// Oddiy hash-router: #/admin → admin panel, aks holda → sayt
export default function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const isAdmin = hash.startsWith('#/admin')
  return isAdmin ? <AdminApp /> : <Site />
}
