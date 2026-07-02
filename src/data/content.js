// Fallback ma'lumot — backend o'chiq bo'lganda ishlatiladi.
// server/seed.js bilan bir xil tuzilishda (toza, takrorsiz).
export const products = [
  { cat: 'ramen', kr: '김치 라면', name: 'Kimchi Ramen', label: "Achchiq-nordon kimchi ta'mi", desc: "Yangi pishirilgan kimchi ramen — achchiq-nordon bulonda, joyida tayyorlanadi.", badge: 'Ramen', tone: '', img: 'kimchi', price: 22000, spicy: 2, available: true },
  { cat: 'ramen', kr: '삼양 불닭', name: 'Samyang Buldak', label: 'Super achchiq olovli tovuq', desc: 'Mashhur Samyang Buldak — olovli tovuq ta\'mi, haqiqiy achchiq sevuvchilar uchun.', badge: '🔥 Spicy', tone: 'spicy', img: 'samyang', price: 26000, spicy: 3, available: true },
  { cat: 'ramen', kr: '짜장면', name: 'Jjajangmyeon', label: 'Qora loviya sousli noodle', desc: "Koreyaning sevimli qora loviya sousli noodle taomi — yumshoq va to'yimli.", badge: 'Ramen', tone: '', img: 'jjajang', price: 24000, spicy: 0, available: true },
  { cat: 'ramen', kr: '차파게티', name: 'Chapagetti', label: 'Klassik chapagetti', desc: "Klassik koreys jjajang noodle'i — uyda tez tayyorlanadi.", badge: 'Ramen', tone: '', img: 'chapagetti', price: 18000, spicy: 0, available: true },
  { cat: 'ramen', kr: '신라면', name: 'Shin Ramyun', label: 'Eng mashhur achchiq ramen', desc: "Dunyodagi eng mashhur koreys rameni — boy, achchiq mol go'shti bulonida.", badge: '🔥 Spicy', tone: 'spicy', img: 'shin', price: 20000, spicy: 2, available: true },
  { cat: 'ramen', kr: '짜짜로니', name: 'Chacharoni', label: "Qora loviya, yumshoq ta'm", desc: "Yumshoq qora loviya sousli noodle — bolalar ham yoqtiradi.", badge: 'Ramen', tone: '', img: 'chacharoni', price: 18000, spicy: 0, available: true },
  { cat: 'drink', kr: '웰치스', name: "Welch's", label: 'Uzum & meva gazaklari', desc: "Uzum va mevali gazli ichimlik — salqin va tetiklantiruvchi.", badge: 'Ichimlik', tone: 'drink', img: 'welchs', price: 14000, spicy: 0, available: true },
  { cat: 'drink', kr: '블루베리', name: 'Lead Blueberry', label: "Koreys ko'k mevali ichimlik", desc: "Ko'k mevali (blueberry) koreys ichimligi — shirin va xushbo'y.", badge: 'Ichimlik', tone: 'drink', img: 'blueberry', price: 15000, spicy: 0, available: true },
  { cat: 'drink', kr: '밀키스', name: 'Milkis Soda', label: 'Sutli gazli ichimlik', desc: "Sutli-gazli noyob koreys ichimligi Milkis — yengil va mazali.", badge: 'Ichimlik', tone: 'drink', img: 'milkis', price: 13000, spicy: 0, available: true },
  { cat: 'drink', kr: '알로에', name: 'Aloe Vera', label: 'Salqin aloe ichimligi', desc: "Aloe bo'laklari bilan salqin ichimlik — chanqoqni bosadi.", badge: 'Ichimlik', tone: 'drink', img: 'aloe', price: 15000, spicy: 0, available: true },
  { cat: 'snack', kr: '스낵', name: 'Korean Snacks', label: 'Choco Pie, Pepero & boshqalar', desc: "Choco Pie, Pepero va boshqa sevimli koreys snekleri — to'plam.", badge: 'Snek', tone: 'snack', img: 'snacks', price: 12000, spicy: 0, available: true },
  { cat: 'snack', kr: '과자', name: 'Asian Chips', label: 'Achchiq va shirin chiplar', desc: "Turli xil osiyo chiplari — achchiq, shirin va pishloqli ta'mlarda.", badge: 'Snek', tone: 'snack', img: 'chips', price: 16000, spicy: 1, available: true },
]

export const categories = [
  { id: 'all', label: 'Hammasi', kr: '' },
  { id: 'ramen', label: 'Ramen', kr: '라면' },
  { id: 'drink', label: 'Ichimliklar', kr: '음료' },
  { id: 'snack', label: 'Snekler', kr: '스낵' },
]

export const galleryImages = ['ig1', 'ig2', 'ig3', 'ig4', 'ig5', 'ig6', 'ig7', 'ig8']

export const navItems = [
  { href: '#about', label: 'Biz haqimizda' },
  { href: '#products', label: 'Mahsulotlar' },
  { href: '#gallery', label: 'Galereya' },
  { href: '#location', label: 'Manzil' },
]

export const IG_URL = 'https://instagram.com/himart.uz'
