# HiMart — Sayt + Admin panel

Koreys & Osiyo do'koni va kafe sayti (Toshkent). To'liq stack:
**Frontend** (React + Vite + Tailwind) va **Backend** (Node + Express + JWT + JSON ombor).

```
himart-react/
├─ src/                 # FRONTEND (React)
│  ├─ Site.jsx          # ommaviy sayt (asosiy)
│  ├─ App.jsx           # router: #/admin → admin, aks holda → sayt
│  ├─ api.js            # backend bilan ishlovchi klient
│  ├─ useSiteData.js    # saytni backenddan to'ldiradi (fallback bilan)
│  ├─ components/       # Navbar, Hero, About, Products, Gallery, Location, Footer ...
│  └─ admin/            # ADMIN PANEL
│     ├─ AdminApp.jsx       # auth + tablar
│     ├─ AdminLogin.jsx     # parol bilan kirish
│     ├─ ProductsAdmin.jsx  # mahsulotlar CRUD
│     ├─ GalleryAdmin.jsx   # galereya CRUD
│     ├─ SettingsAdmin.jsx  # sayt sozlamalari
│     └─ ImageField.jsx     # rasm yuklash / tanlash
├─ public/assets/       # rasmlar
└─ server/              # BACKEND
   ├─ index.js          # Express API
   ├─ db.js             # JSON-fayl ombor (kompilyatsiyasiz)
   ├─ seed.js           # boshlang'ich ma'lumotlar
   ├─ .env.example      # sozlamalar (parol, port, JWT)
   ├─ data/             # himart.json (avtomatik yaratiladi)
   └─ uploads/          # yuklangan rasmlar
```

## 1. Backendni ishga tushirish

```bash
cd server
cp .env.example .env        # sozlamalarni moslang (parolni o'zgartiring!)
npm install
npm run seed                # boshlang'ich ma'lumotlarni yuklash (faqat 1-marta)
npm start                   # http://localhost:4000
```

## 2. Frontendni ishga tushirish (yangi terminal)

```bash
# loyiha ildizida (himart-react/)
cp .env.example .env        # VITE_API_URL=http://localhost:4000
npm install
npm run dev                 # http://localhost:5173
```

## 3. Foydalanish

- **Sayt:**  http://localhost:5173
- **Admin:** http://localhost:5173/#/admin  (yoki footerdagi "Admin" havolasi)
- **Login:** `admin` / `himart2026`  (server/.env dan o'zgartiriladi)

Admin panelda:
- **Boshqaruv** — umumiy statistika (mahsulot soni, o'rtacha narx, galereya/sozlama soni), diqqat talab qiladigan holatlar (rasmsiz / narxsiz / sotuvda yo'q), kategoriyalar taqsimoti, so'nggi mahsulotlar va tezkor amallar
- **Mahsulotlar** — qo'shish / tahrirlash / o'chirish, kategoriya bo'yicha filter va qidiruv, rasm yuklash, **narx**, **achchiqlik (🌶️)**, **sotuvda mavjudligi**, qisqa + batafsil tavsif, badge, Hangul nomi
- **Galereya** — Instagram rasmlarini boshqarish
- **Sozlamalar** — manzil, ish vaqti, Instagram, telefon, xarita havolalari (jonli xarita preview bilan)

Saytdagi imkoniyatlar:
- Mahsulot kartasida **narx**, achchiqlik (🌶️) va "mavjud emas" belgisi
- Mahsulotga bosilganda **batafsil modal** (katta rasm, tavsif, narx, Instagram orqali buyurtma)
- **Mijozlar fikrlari** (Reviews) va **FAQ** (akkordeon) bo'limlari — uchala tilda
- **"Hozir ochiq / yopiq"** jonli indikator (ish vaqtiga qarab) — Hero va Location'da
- **Suzuvchi aloqa tugmasi** (Instagram / Telegram / telefon) — pastki burchakda
- Hero statistikasi **skroll'da sanaladi** (count-up) + yuklanishda skeleton animatsiya

O'zgarishlar darhol ommaviy saytda ko'rinadi (sayt ma'lumotni backenddan oladi).

## Muhim eslatmalar

- **Parolni o'zgartiring:** `server/.env` ichidagi `ADMIN_PASSWORD` va `JWT_SECRET`.
- **Backend ishlamasa:** sayt baribir standart (fallback) ma'lumotlar bilan ko'rinadi.
- **Ma'lumotlar** `server/data/himart.json` faylida saqlanadi — zaxira nusxa shu faylni nusxalash bilan.
- **Production build:** `npm run build` → `dist/` papkasi (statik hosting uchun).
- Xarita (Yandex iframe) faqat haqiqiy brauzerda yuklanadi.

## Texnologiyalar

React 18 · Vite · Tailwind CSS · Express · JWT · Multer (rasm yuklash) · JSON ombor
(SQLite o'rniga JSON ishlatilgan — hech qanday native kompilyatsiya talab qilmaydi).

## Tillar (i18n) — O'zbek / Rus / Ingliz

Sayt 3 tilni qo'llab-quvvatlaydi. Tilni navbar'dagi til tugmasi (🇺🇿 / 🇷🇺 / 🇬🇧)
orqali almashtirasiz. Tanlangan til brauzerda (localStorage) saqlanadi va keyingi
kirishda eslab qolinadi. Birinchi marta brauzer tiliga qarab avtomatik tanlanadi.

Tarjimalarni tahrirlash / yangi til qo'shish:
- `src/i18n/translations.js` — barcha matnlar shu yerda (uz, ru, en bo'limlari).
- Yangi til qo'shish: `LANGUAGES` ro'yxatiga til qo'shing va `translations` ga
  o'sha kalit bilan yangi blok yarating (mavjud blokdan nusxa olib tarjima qiling).
- Komponentlarda matn `t('bo\'lim.kalit')` orqali chaqiriladi (`useT()` hook).

Eslatma: mahsulot nomlari va tavsiflari admin paneldan kiritiladi, shuning uchun
ular bitta tilda saqlanadi (siz kiritgan tilda). Interfeys matnlari esa 3 tilli.
