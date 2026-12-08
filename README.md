# Geo-Market.uz — Geodeziya va Geologiya Uskunalari Sayti + Admin Panel

**Render.com** uchun maxsus tayyorlangan juda yengil (atigi 2 ta npm paket: `express` va `pg`), tezkor va professional boshqaruv panelli veb-sayt.

## Asosiy imkoniyatlar

- **Yengil arxitektura:** Build bosqichisiz toza HTML/CSS/JS va Node.js (~40 MB RAM, Render Free tarifida bemalol ishlaydi).
- **Landing Page & Katalog (`/`):**
  - Kategoriya filtri (`GNSS RTK`, `Taxeometrlar`, `Geologiya`, `UAV LiDAR`, `Nivelirlar`) va real-time qidiruv.
  - USD va avtomatik UZS narx hisoblagich.
  - "Batafsil" texnik xususiyatlar oynasi va **So'rov savati**.
  - Mijozlardan ariza / buyurtma qabul qilish formasi.
- **Professional Admin Panel (`/admin`):**
  - Xavfsiz `scrypt` + HMAC-SHA256 `HttpOnly` cookie autentifikatsiya.
  - **Dashboard:** KPI ko'rsatkichlar, toifalar diagrammasi, oxirgi arizalar.
  - **Uskunalar CRUD:** Qo'shish, tahrirlash, o'chirish, holat va rasm/ikonka boshqaruvi.
  - **Arizalar CRM:** Statusni o'zgartirish (`Yangi` -> `Aloqaga chiqildi` -> `Yakunlandi`), admin izohi va **CSV (Excel) eksport**.
  - **Sayt sozlamalari:** Telefon, manzil, Telegram, USD kursi, Hero matnlari va admin parolini o'zgartirish.
- **Ikki rejimli ma'lumotlar bazasi:**
  - `DATABASE_URL` bo'lsa avtomatik **PostgreSQL** (`pg`) ishlaydi (Render'da ma'lumotlar o'chib ketmasligi uchun).
  - `DATABASE_URL` berilmasa avtomatik `data/db.json` faylidan foydalanadi.

---

## Render.com ga joylash (Deploy)

### 1-usul: Blueprint (`render.yaml`) orqali avtomatik
1. Loyihani GitHub'ga yuklang.
2. [Render.com](https://render.com) dashboard'da **New + → Blueprint** tugmasini bosing.
3. GitHub repozitoriyangizni tanlang — Render `render.yaml` faylini o'qib, Web Service va bepul PostgreSQL bazani avtomatik yaratadi.

### 2-usul: Qo'lda Web Service yaratish
1. Render'da **New + → Web Service** tanlang.
2. Sozlamalar:
   - **Runtime:** `Node`
   - **Build Command:** `npm install --omit=dev`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. **Environment Variables** ga quyidagilarni kiriting:
   - `NODE_ENV` = `production`
   - `SESSION_SECRET` = uzun tasodifiy matn
   - `ADMIN_USER` = `admin`
   - `ADMIN_PASS` = kuchli parolingiz
   - `DATABASE_URL` = *(ixtiyoriy, lekin ma'lumotlar saqlanib qolishi uchun Render PostgreSQL URL qo'yish tavsiya etiladi)*

## Default Admin kirish ma'lumotlari
- **Manzil:** `/admin`
- **Login:** `admin`
- **Parol:** `GeoAdmin2026!` *(ishga tushgandan so'ng Admin panel → Sozlamalar bo'limidan almashtiring)*
