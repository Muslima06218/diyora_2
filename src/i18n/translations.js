// HiMart 3 tilli tarjimalar: O'zbek (uz), Rus (ru), Ingliz (en).
// Foydalanish: const t = useT();  t('nav.about')

export const LANGUAGES = [
  { code: 'uz', label: "O'zbek", flag: '🇺🇿' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
]

export const translations = {
  uz: {
    nav: { about: 'Biz haqimizda', products: 'Mahsulotlar', gallery: 'Galereya', location: 'Manzil', instagram: 'Instagram' },
    hero: {
      badge: "Toshkent · Koreys ko'cha taomlari",
      title_1: 'Issiq', title_o: 'ramen', title_2: 'koreys snek & ichimliklar 🩷',
      tagline: "Shinam kafe-do'kon · Рамен · Корейские снеки и напитки",
      sub_a: 'HiMart — bu koreys va osiyo mahsulotlari do\'koni hamda kichik kafe. ',
      sub_b: 'Joyida yangi ramen yeysiz', sub_c: ", sevimli sneklaringizni olasiz va do'stlar bilan vaqt o'tkazasiz.",
      cta_products: "Mahsulotlarni ko'rish →", cta_location: '📍 Bizni toping',
      stat1: 'Ramen turlari', stat2: 'Original koreys', stat3_b: 'Kafe', stat3: 'Joyida yeyish',
      float1: 'Yangi pishirilgan', float2: 'Joyida yeyish mumkin',
    },
    about: {
      kicker: '우리는 누구? · Biz kimmiz', title: "Bu yerda nima qilsa bo'ladi?",
      desc: 'HiMart — kichkina koreys olami. Issiq ovqat, mazali snek va iliq muhit — hammasi bir joyda.',
      c1_t: 'Yangi ramen yeng', c1_p: 'Joyida tayyorlangan issiq ramenni shu yerda mazza qilib yeysiz — kimchi, samyang yoki jjajangmyeon.',
      c2_t: 'Snek & ichimlik oling', c2_p: 'Koreys va osiyo snekleri, gazaklar va original ichimliklar — uyga olib ketish uchun ham.',
      c3_t: 'Kafeda dam oling', c3_p: 'Iliq, "vibe\'li" muhitda do\'stlaringiz bilan o\'tiring, suratga tushing va vaqt o\'tkazing.',
    },
    products: {
      kicker: '메뉴 · Katalog', title: 'Bizning mahsulotlar', desc: 'Ramen, ichimlik va sneklar — eng sevimlilarini tanlab oling.',
      all: 'Hammasi', ramen: 'Ramen', drink: 'Ichimliklar', snack: 'Snekler', empty: "Bu kategoriyada hozircha mahsulot yo'q.",
      currency: "so'm", unavailable: 'Mavjud emas', details: 'Batafsil', spicy_label: 'Achchiqlik', order_cta: 'Instagram orqali buyurtma',
    },
    gallery: { title: 'Instagram lavhalari', desc: 'Eng mazali daqiqalarni Instagramda kuzating.', cta: 'Instagramda kuzating' },
    reviews: {
      kicker: '리뷰 · Fikrlar', title: 'Mijozlar nima deydi', desc: "HiMart'ga tashrif buyurganlarning samimiy fikrlari.",
      r1: "Ramen aynan Koreyadagidek! Kichkina, lekin juda shinam joy. Albatta yana kelaman.", r1_n: 'Madina', r1_r: 'Doimiy mijoz',
      r2: "Buldak va Milkis bu yerda eng arzon. Sneklar tanlovi ham keng — zo'r!", r2_n: 'Jasur', r2_r: "Talaba",
      r3: "Do'stlar bilan o'tirish uchun ajoyib vibe. Kimchi ramen tavsiya qilaman 🔥", r3_n: 'Sevinch', r3_r: 'Blogger',
    },
    faq: {
      kicker: 'FAQ · Savollar', title: "Ko'p so'raladigan savollar", desc: 'Eng keng tarqalgan savollarga javoblar.',
      q1: 'Joyida ovqatlanish mumkinmi?', a1: "Ha, bizda kichik kafe bor — ramenni joyida yangi pishirib beramiz va o'tirib yeyishingiz mumkin.",
      q2: 'Mahsulotlar halolmi?', a2: "Ko'pchilik mahsulotlarimiz halol sertifikatiga ega. Har bir mahsulotning tarkibini do'konda aniqlashtirishingiz mumkin.",
      q3: 'Yetkazib berasizmi?', a3: "Hozircha buyurtmalarni Instagram DM orqali qabul qilamiz. Yetkazib berish xizmati tez orada ishga tushadi.",
      q4: "To'lov qanday amalga oshiriladi?", a4: "Naqd, plastik karta va Click/Payme orqali to'lashingiz mumkin.",
    },
    location: {
      kicker: '위치 · Manzil', title: 'Bizni toping', desc: "Toshkent markazida — kelib issiq ramen ustida ko'rishamiz!",
      address_t: 'Manzil', hours_t: 'Ish vaqti', weekday: 'Dushanba–Juma', weekend: 'Shanba–Yakshanba',
      contact_t: 'Aloqa', directions: "🧭 Yo'l ko'rsatish (Yandex Maps)",
    },
    footer: { pages: 'Sahifalar', contact: 'Aloqa', rights: 'Barcha huquqlar himoyalangan', made: "Toshkentda ♥ bilan tayyorlandi", admin: 'Admin' },
    status: { open: 'Hozir ochiq', closed: 'Yopiq', open_until: 'gacha', open_at: "da ochiladi" },
    fab: { title: 'Biz bilan bog\'laning', instagram: 'Instagram', telegram: 'Telegram', phone: "Qo'ng'iroq" },
  },

  ru: {
    nav: { about: 'О нас', products: 'Продукты', gallery: 'Галерея', location: 'Адрес', instagram: 'Instagram' },
    hero: {
      badge: 'Ташкент · Корейская уличная еда',
      title_1: 'Горячий', title_o: 'рамен', title_2: 'корейские снеки и напитки 🩷',
      tagline: 'Уютное кафе-магазин · Рамен · Корейские снеки и напитки',
      sub_a: 'HiMart — это магазин корейских и азиатских продуктов и небольшое кафе. ',
      sub_b: 'Свежий рамен прямо на месте', sub_c: ', любимые снеки и время с друзьями.',
      cta_products: 'Смотреть продукты →', cta_location: '📍 Найти нас',
      stat1: 'Видов рамена', stat2: 'Оригинал из Кореи', stat3_b: 'Кафе', stat3: 'Можно поесть',
      float1: 'Свежеприготовлено', float2: 'Можно поесть на месте',
    },
    about: {
      kicker: '우리는 누구? · Кто мы', title: 'Что здесь можно делать?',
      desc: 'HiMart — маленький корейский мир. Горячая еда, вкусные снеки и тёплая атмосфера — всё в одном месте.',
      c1_t: 'Ешьте свежий рамен', c1_p: 'Горячий рамен, приготовленный на месте — кимчи, самян или чачжанмён.',
      c2_t: 'Берите снеки и напитки', c2_p: 'Корейские и азиатские снеки и оригинальные напитки — можно взять с собой.',
      c3_t: 'Отдыхайте в кафе', c3_p: 'Уютная атмосфера — посидите с друзьями, сделайте фото и проведите время.',
    },
    products: {
      kicker: '메뉴 · Каталог', title: 'Наши продукты', desc: 'Рамен, напитки и снеки — выберите любимые.',
      all: 'Все', ramen: 'Рамен', drink: 'Напитки', snack: 'Снеки', empty: 'В этой категории пока нет продуктов.',
      currency: 'сум', unavailable: 'Нет в наличии', details: 'Подробнее', spicy_label: 'Острота', order_cta: 'Заказать в Instagram',
    },
    gallery: { title: 'Моменты в Instagram', desc: 'Следите за самыми вкусными моментами в Instagram.', cta: 'Подписаться в Instagram' },
    reviews: {
      kicker: '리뷰 · Отзывы', title: 'Что говорят гости', desc: 'Искренние отзывы тех, кто побывал в HiMart.',
      r1: 'Рамен прямо как в Корее! Маленькое, но очень уютное место. Обязательно вернусь.', r1_n: 'Мадина', r1_r: 'Постоянный гость',
      r2: 'Бульдак и Milkis тут дешевле всего. Большой выбор снеков — супер!', r2_n: 'Жасур', r2_r: 'Студент',
      r3: 'Отличная атмосфера, чтобы посидеть с друзьями. Советую кимчи рамен 🔥', r3_n: 'Севинч', r3_r: 'Блогер',
    },
    faq: {
      kicker: 'FAQ · Вопросы', title: 'Частые вопросы', desc: 'Ответы на самые популярные вопросы.',
      q1: 'Можно ли поесть на месте?', a1: 'Да, у нас есть небольшое кафе — рамен готовим свежим, и вы можете поесть у нас.',
      q2: 'Продукты халяльные?', a2: 'Большинство наших продуктов имеют сертификат халяль. Состав каждого можно уточнить в магазине.',
      q3: 'Есть ли доставка?', a3: 'Пока принимаем заказы через Instagram DM. Доставка скоро заработает.',
      q4: 'Как происходит оплата?', a4: 'Можно оплатить наличными, картой, а также через Click/Payme.',
    },
    location: {
      kicker: '위치 · Адрес', title: 'Найти нас', desc: 'В центре Ташкента — приходите за горячим раменом!',
      address_t: 'Адрес', hours_t: 'Время работы', weekday: 'Понедельник–Пятница', weekend: 'Суббота–Воскресенье',
      contact_t: 'Контакты', directions: '🧭 Построить маршрут (Yandex Maps)',
    },
    footer: { pages: 'Страницы', contact: 'Контакты', rights: 'Все права защищены', made: 'Сделано с ♥ в Ташкенте', admin: 'Админ' },
    status: { open: 'Сейчас открыто', closed: 'Закрыто', open_until: 'до', open_at: 'открытие в' },
    fab: { title: 'Свяжитесь с нами', instagram: 'Instagram', telegram: 'Telegram', phone: 'Позвонить' },
  },

  en: {
    nav: { about: 'About', products: 'Products', gallery: 'Gallery', location: 'Location', instagram: 'Instagram' },
    hero: {
      badge: 'Tashkent · Korean street food',
      title_1: 'Hot', title_o: 'ramen', title_2: 'Korean snacks & drinks 🩷',
      tagline: 'Cozy café-shop · Ramen · Korean snacks & drinks',
      sub_a: 'HiMart is a Korean & Asian grocery store and a small café. ',
      sub_b: 'Eat fresh ramen on the spot', sub_c: ', grab your favorite snacks, and hang out with friends.',
      cta_products: 'View products →', cta_location: '📍 Find us',
      stat1: 'Ramen types', stat2: 'Authentic Korean', stat3_b: 'Café', stat3: 'Dine in',
      float1: 'Freshly cooked', float2: 'Dine-in available',
    },
    about: {
      kicker: '우리는 누구? · Who we are', title: 'What you can do here',
      desc: 'HiMart is a little Korean world. Hot food, tasty snacks and a warm vibe — all in one place.',
      c1_t: 'Eat fresh ramen', c1_p: 'Hot ramen made on the spot — kimchi, samyang or jjajangmyeon.',
      c2_t: 'Grab snacks & drinks', c2_p: 'Korean & Asian snacks and original drinks — to take away too.',
      c3_t: 'Chill in the café', c3_p: 'Cozy, vibey space — sit with friends, take photos and hang out.',
    },
    products: {
      kicker: '메뉴 · Catalog', title: 'Our products', desc: 'Ramen, drinks and snacks — pick your favorites.',
      all: 'All', ramen: 'Ramen', drink: 'Drinks', snack: 'Snacks', empty: 'No products in this category yet.',
      currency: 'soum', unavailable: 'Out of stock', details: 'Details', spicy_label: 'Spiciness', order_cta: 'Order via Instagram',
    },
    gallery: { title: 'Instagram moments', desc: 'Follow the tastiest moments on Instagram.', cta: 'Follow on Instagram' },
    reviews: {
      kicker: '리뷰 · Reviews', title: 'What guests say', desc: 'Honest words from those who visited HiMart.',
      r1: 'The ramen tastes just like in Korea! Small but super cozy spot. Will come back for sure.', r1_n: 'Madina', r1_r: 'Regular guest',
      r2: 'Buldak and Milkis are cheapest here. Huge snack selection — awesome!', r2_n: 'Jasur', r2_r: 'Student',
      r3: 'Great vibe to hang out with friends. I recommend the kimchi ramen 🔥', r3_n: 'Sevinch', r3_r: 'Blogger',
    },
    faq: {
      kicker: 'FAQ · Questions', title: 'Frequently asked questions', desc: 'Answers to the most common questions.',
      q1: 'Can I dine in?', a1: 'Yes, we have a small café — we cook ramen fresh and you can eat in.',
      q2: 'Are the products halal?', a2: 'Most of our products are halal-certified. You can check the ingredients of each in the store.',
      q3: 'Do you deliver?', a3: 'For now we take orders via Instagram DM. Delivery is coming soon.',
      q4: 'How can I pay?', a4: 'You can pay by cash, card, or via Click/Payme.',
    },
    location: {
      kicker: '위치 · Location', title: 'Find us', desc: 'In central Tashkent — come over for hot ramen!',
      address_t: 'Address', hours_t: 'Opening hours', weekday: 'Monday–Friday', weekend: 'Saturday–Sunday',
      contact_t: 'Contact', directions: '🧭 Get directions (Yandex Maps)',
    },
    footer: { pages: 'Pages', contact: 'Contact', rights: 'All rights reserved', made: 'Made with ♥ in Tashkent', admin: 'Admin' },
    status: { open: 'Open now', closed: 'Closed', open_until: 'until', open_at: 'opens at' },
    fab: { title: 'Get in touch', instagram: 'Instagram', telegram: 'Telegram', phone: 'Call us' },
  },
}
