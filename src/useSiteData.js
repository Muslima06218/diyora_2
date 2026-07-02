import { useEffect, useState } from 'react'
import { api } from './api.js'
import { products as fallbackProducts, galleryImages as fallbackGallery } from './data/content.js'

const fallbackSettings = {
  brand_name: 'HiMart',
  tagline: "Shinam kafe-do'kon · Рамен · Корейские снеки и напитки",
  address: "Abdulla Qodiriy ko'chasi 21, Toshkent, O'zbekiston 100128",
  hours_weekday: '10:00 – 22:00',
  hours_weekend: '11:00 – 23:00',
  instagram: 'https://instagram.com/himart.uz',
  instagram_handle: '@himart.uz',
  phone: '+998 90 123 45 67',
  telegram: 'https://t.me/himart',
  website: 'https://himart.uz',
  map_embed: 'https://yandex.com/map-widget/v1/?ll=69.279700%2C41.311200&z=15&text=Abdulla%20Qodiriy%2021%2C%20Tashkent',
  map_directions: 'https://yandex.com/maps/?text=Abdulla%20Qodiriy%2021%2C%20Tashkent',
}

// Saytni backenddan to'ldiradi. Backend ishlamasa — standart ma'lumotlar bilan ishlaydi.
export function useSiteData() {
  const [data, setData] = useState({
    products: fallbackProducts,
    gallery: fallbackGallery.map((img, i) => ({ id: i, img })),
    settings: fallbackSettings,
    loading: true,
    online: false,
  })

  useEffect(() => {
    let alive = true
    Promise.all([api.getProducts(), api.getGallery(), api.getSettings()])
      .then(([products, gallery, settings]) => {
        if (!alive) return
        setData({
          products: products.length ? products : fallbackProducts,
          gallery: gallery.length ? gallery : fallbackGallery.map((img, i) => ({ id: i, img })),
          settings: { ...fallbackSettings, ...settings },
          loading: false,
          online: true,
        })
      })
      .catch(() => {
        if (!alive) return
        setData((d) => ({ ...d, loading: false, online: false }))
      })
    return () => {
      alive = false
    }
  }, [])

  return data
}
