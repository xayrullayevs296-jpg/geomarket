const DEFAULT_SETTINGS = {
  brandName: "GEO-MARKET.UZ",
  tagline: "Geodezik va o'lchov uskunalari rasmiy do'koni",
  phone: "+998 94 973-12-29",
  telegram: "https://t.me/Salohiddingeo1",
  botUrl: "https://t.me/geomarketuz_bot",
  email: "",
  address: "O'zbekiston bo'ylab yetkazib berish • 24/7 aloqa",
  usdRate: 12850,
  heroBadge: "GEO-MARKET.UZ • RASMIY KATALOG & 24/7 SERVIS",
  heroTitle: "Zamonaviy, yuqori aniqlikdagi geodezik va o'lchov uskunalari",
  heroSubtitle:
    "APEKS GNSS RTK tizimlari, Android taxeometrlar, Ascan X1 3D SLAM skanerlar, optik nivelirlar, eholotlar va Leica/Topcon aksessuarlari eng qulay shartlarda."
};

const DEFAULT_PRODUCTS = [
  // -------------------- TAXEOMETRLAR --------------------
  {
    id: "tax_am02",
    name: "APEKS AM02",
    brand: "APEKS",
    category: "Taxeometrlar",
    priceUsd: 0,
    status: "in_stock",
    featured: true,
    icon: "total_station",
    imageUrl: "/images/bot/apeks_am02.jpg",
    shortDesc: "Dala sharoiti uchun kuchaytirilgan 2\" topo-geodezik elektron taxeometr (1000m prizmasiz).",
    specs: [
      "Burchak aniqligi: 2\" (Absolute Encoding, 1\"/5\"/10\" diskretlik)",
      "Prizmasiz masofa: 1 000 metr (±3mm + 2ppm, ~1.5 s)",
      "Prizmaga masofa: 5 000 metr (±2mm + 2ppm)",
      "Kuzatuv trubasi: 30x kattalashtirish, min fokus 1.5 m, lazer sentrir",
      "Displey va kompensator: Ikki tomonlama 2.8\" TFT, Dual-Axis ±3\"",
      "Xotira va aloqa: ~20 000 nuqta, SD, RS232, Micro USB / 8 GB OTG, Bluetooth",
      "Akkumulyator: 2x 7.4V 3000 mA·soat (16 soat ish), IP55, 5.6 kg"
    ],
    meta: {
      nameRu: "APEKS AM02",
      categoryRu: "Тахеометры",
      shortDescRu: "Профессиональный электронный тахеометр 2\" с безотражательной дальностью 1 000 м.",
      specsRu: [
        "Угловая точность: 2\" (абсолютное кодирование, 1\"/5\"/10\")",
        "Без отражателя: 1 000 м (±3 мм + 2 ppm, ~1.5 с)",
        "На призму: до 5 000 м (±2 мм + 2 ppm)",
        "Зрительная труба: 30x увеличение, мин. фокус 1.5 м, лазерный отвес",
        "Дисплей и компенсатор: Двусторонний TFT 2.8\", Dual-Axis ±3\"",
        "Интерфейсы: ~20 000 точек, SD, RS232, Micro USB / 8 ГБ OTG, Bluetooth",
        "Питание: 2 АКБ 7.4В 3000 мА·ч (до 16 ч), IP55, 5.6 кг"
      ],
      analysisUz: "Prizma qo'yib bo'lmaydigan nuqtalarni 1000 metrgacha ~1.5 soniyada olish va ApekSurv orqali DXF/DWG loyihalar bilan bevosita razbivka qilish imkonini beradi.",
      analysisRu: "Идеальный баланс между безотражательной дальностью 1000 м и автономностью. Поддержка DXF/DWG чертежей через ApekSurv исключает ручные ошибки.",
      gallery: ["/images/bot/apeks_am02.jpg"]
    }
  },
  {
    id: "tax_am02i",
    name: "APEKS AM02i Android",
    brand: "APEKS",
    category: "Taxeometrlar",
    priceUsd: 0,
    status: "in_stock",
    featured: true,
    icon: "total_station",
    imageUrl: "/images/bot/apeks_am02i_android.jpg",
    shortDesc: "Android 14 OS, 8 MP vizual kamera va ikki tomonlama 6\" sensorli CAD ekranga ega Smart-taxeometr.",
    specs: [
      "Platforma: Android 14 OS (MT6769, 4 GB RAM + 64 GB ROM), 8 MP kamera",
      "Displey: Ikki tomonlama 6\" (1280×720) sensorli ekran",
      "Burchak aniqligi: 2\" (Absolute Encoding, 1\" diskretlik), Dual-Axis ±4'",
      "Masofa: Prizmasiz 1 000 m (±3mm+2ppm) • Plenka 2 000 m • Prizma 4 000 m",
      "Aloqa: 4G Nano-SIM, Dual-Band Wi-Fi (2.4/5 GHz), Bluetooth 5.0 BLE, Type-C",
      "Quvvat & Himoya: 2x 7.2V 7000 mA·soat (10 soat), IP55, 5.86 kg (-20°C..+50°C)"
    ],
    meta: {
      nameRu: "APEKS AM02i Android",
      categoryRu: "Тахеометры",
      shortDescRu: "Интеллектуальный тахеометр на Android 14 с камерой 8 МП и двумя сенсорными экранами 6\".",
      specsRu: [
        "Платформа: Android 14 OS (MT6769, 4/64 ГБ), камера 8 МП",
        "Дисплей: Двусторонний сенсорный 6\" (1280×720)",
        "Угловая точность: 2\" (дискретность 1\"), компенсатор Dual-Axis ±4'",
        "Дальность: Без отражателя 1 000 м • Пленка 2 000 м • Призма 4 000 м",
        "Связь: 4G Nano-SIM, Wi-Fi 2.4/5 ГГц, Bluetooth 5.0 BLE, Type-C, USB 2.0",
        "Питание и защита: 2x 7.2В 7000 мА·ч (10 ч), IP55, 5.86 кг (-20°C..+50°C)"
      ],
      analysisUz: "Loyiha chizmasi to'g'ridan-to'g'ri taxeometrning 6\" ekranida ochiladi, 8 MP vizual kamera esa mo'ljalga olish va nazoratni keskin tezlashtiradi.",
      analysisRu: "Исключает цепочку «прибор — кабель — контроллер». Чертеж открывается на 6\" экране, а 8 МП камера ускоряет наведение.",
      gallery: [
        "/images/bot/apeks_am02i_android.jpg",
        "/images/bot/apeks_am02i_2.jpg",
        "/images/bot/apeks_am02i_3.jpg"
      ]
    }
  },

  // -------------------- NIVELIRLAR --------------------
  {
    id: "niv_apl32",
    name: "APEKS APL32 Optik Nivelir",
    brand: "APEKS",
    category: "Nivelirlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "level",
    imageUrl: "/images/bot/apeks_apl32.jpg",
    shortDesc: "32x kattalashtirish va Air-Damping vibratsiyaga chidamli kompensatorli pretsizion optik nivelir.",
    specs: [
      "Aniqlik (1 km ikki yo'nalishda): 1.0 mm (mikrometr bilan 0.5 mm)",
      "Kattalashtirish: 32x, ob'ektiv diametri 38 mm",
      "Minimal fokus: 1.0 metr",
      "Kompensator: Air-Damping havo-magnitli (±0.3\" aniqlik)",
      "Himoya: IP66 germetik metall korpus, 1.4 kg"
    ],
    meta: {
      nameRu: "Оптический нивелир APEKS APL32",
      categoryRu: "Нивелиры",
      shortDescRu: "Высокоточный автоматический оптический нивелир 32x с воздушным демпфером.",
      specsRu: [
        "Точность (1 км двойного хода): 1.0 мм",
        "Увеличение: 32x, апертура 38 мм",
        "Минимальное визирование: 1.0 м",
        "Компенсатор: Воздушный демпфер (±0.3\")",
        "Защита: Металлический корпус IP66, 1.4 кг"
      ],
      analysisUz: "Og'ir texnika ishlayotgan maydonda havoli kompensator tebranishlarni 0.3 soniyada so'ndirib, 100 metrgacha aniq o'lchash imkonini beradi.",
      analysisRu: "Пневматический демпфер мгновенно гасит вибрации от тяжелой строительной техники на площадке.",
      gallery: ["/images/bot/apeks_apl32.jpg"]
    }
  },

  // -------------------- GNSS USKUNALARI --------------------
  {
    id: "gnss_max5_ap40",
    name: "APEKS MAX5 + AP40 (Baza + Rover)",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: true,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_max5.png",
    shortDesc: "25 km radio (5W UHF + LoRa) baza MAX5 va 120m yashil lazer + AR kamerali AP40 Laser+ rover komplekti.",
    specs: [
      "Kanallar: 1408 kanal (Full GNSS + L-Band B2B-PPP/E6-HAS)",
      "MAX5 Baza: 5W UHF + LoRa (25 km gacha), 13 200 mA·soat (Baza 8 soat / CORS 36 soat), OLED 1.39\"",
      "AP40 Laser+ Rover: 120m yashil lazer, 2x 5 MP AR kamera, 120° IMU, 750g, IP68",
      "Kontroller: CS3i Android 12 (5.5\" 1080×1920 Full HD, 9000 mA·soat, 24 soat) + ApekSurv",
      "To'liq komplekt: 1 ta umumiy qulay transport keysida"
    ],
    meta: {
      nameRu: "APEKS MAX5 + AP40 (База + Ровер)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Автономный комплект: База MAX5 (радио до 25 км) + Ровер AP40 Laser+ (зеленый лазер 120 м и AR) + контроллер CS3i.",
      specsRu: [
        "Каналы: 1408 каналов (GPS, ГЛОНАСС, BDS, Galileo, L-Band PPP)",
        "База MAX5: 5 Вт UHF + LoRa (до 25 км), АКБ 13 200 мА·ч (База 8 ч / CORS 36 ч), OLED 1.39\"",
        "Ровер AP40: Зеленый лазер 120 м, 2x 5 МП AR камеры, IMU 120°, 750 г, IP68",
        "Контроллер: CS3i (Android 12, 5.5\" FHD 1080×1920, АКБ 9000 мА·ч, 24 ч) + ApekSurv",
        "Комплектация: Всё в одном компактном кейсе со штативом и вехой"
      ],
      analysisUz: "Tashqi akkumulyator va alohida ratsiya muammosini butunlay hal qiluvchi, lazer va AR kamerali eng to'liq RTK komplekti.",
      analysisRu: "Полностью избавляет бригаду от внешних аккумуляторов, тяжелых раций и проводов.",
      gallery: ["/images/bot/gnss_apeks_max5.png", "/images/bot/gnss_apeks_ap40.png"]
    }
  },
  {
    id: "gnss_ap80_pro",
    name: "APEKS AP80 Pro (Laser + AR + Vision)",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: true,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap80_banner.jpg",
    shortDesc: "120m yashil lazer, ikki kamerali Vision + AR razbivka, 3D modellashtirish va 120° IMU flagman roveri.",
    specs: [
      "Yashil lazer: 120 m Class 3.0 (±8 mm + 5 mm/m, 30° qiyalikda)",
      "Kameralar: Old 2 MP Visual 3D (2–4 sm @ 2–15 m) + Pastki 5 MP AR (8 mm)",
      "Kanallar: 1408 kanal (RTK 8/15 mm, PPP 5/10 sm) + 0.96\" OLED ekran",
      "IMU va Radio: 120° kalibrlashsiz IMU • 2W UHF (450–470 MHz, 8–15 km)",
      "Batareya & Himoya: 7000 mA·soat (Rover 18h / Baza 7h / Statik 20h), IP67, 750 g"
    ],
    meta: {
      nameRu: "APEKS AP80 Pro (Лазер + AR + Видео)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Абсолютный флагман (750 г): зеленый лазер 120 м, 2 камеры для AR-выноса и 3D-моделирования, 120° IMU.",
      specsRu: [
        "Лазерный дальномер: Зеленый Class 3.0 до 120 м (±8 мм + 5 мм/м)",
        "Две камеры: Фронтальная 2 МП (2–4 см) + нижняя 5 МП AR-разбивка (8 мм)",
        "Каналы: 1408 каналов (PPP 5/10 см) + цветной OLED экран 0.96\"",
        "IMU и радио: 120° без калибровки • 2 Вт UHF (450–470 МГц, 8–15 км)",
        "Питание и защита: 7000 мА·ч (Ровер 18 ч / База 7 ч / Статика 20 ч), IP67, 750 г"
      ],
      analysisUz: "Ochiq dalada — RTK, xandaqda — 120m lazer, fasadlarda — 3D fotogrammetriya, razbivkada — AR video: barcha vazifalar bitta 750g asbobda.",
      analysisRu: "Универсальный инструмент для любых задач — от межевания полей до 3D-моделирования фасадов и видеоразбивки.",
      gallery: [
        "/images/bot/gnss_apeks_ap80_banner.jpg",
        "/images/bot/gnss_apeks_ap80_features.jpg",
        "/images/bot/gnss_apeks_ap80_camera.jpg",
        "/images/bot/gnss_apeks_ap80_laser.jpg",
        "/images/bot/gnss_apeks_ap80_stakeout.jpg",
        "/images/bot/gnss_apeks_ap80_3d.jpg"
      ]
    }
  },
  {
    id: "gnss_ap60",
    name: "APEKS AP60 Vision (Ikki Kamerali)",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: true,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap60_banner.jpg",
    shortDesc: "Old Visual 3D kamera va pastki AR razbivka kamerasiga ega professional Vision RTK.",
    specs: [
      "Old kamera (2 MP Visual): 2–15 m masofada 2–4 sm aniqlik, 3D modellashtirish",
      "Pastki kamera (5 MP AR): 8 mm aniqlikda video-razbivka (Global Shutter, 84°)",
      "Kanallar: 1408 kanal, 2W UHF (410–470 MHz, 8–15 km), 0.96\" OLED ekran",
      "IMU & Batareya: 120° IMU • 7.4V 7000 mA·soat (Rover 18 soat / Baza 7 soat / Statik 20 soat)",
      "Korpus: IP67, IK08, <800 g (125×88 mm), -45°C dan +75°C"
    ],
    meta: {
      nameRu: "APEKS AP60 Vision (Две Камеры)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Профессиональный визуальный RTK приемник с двумя камерами для 3D-съемки фасадов и AR-выноса.",
      specsRu: [
        "Фронтальная камера (2 МП): 2–15 м (точность 2–4 см), 3D-моделирование",
        "Нижняя камера (5 МП): AR-вынос с точностью 8 мм (Global Shutter, 84°)",
        "Каналы и радио: 1408 каналов, 2 Вт UHF (410–470 МГц, 8–15 км), OLED 0.96\"",
        "IMU и АКБ: До 120° • 7.4В 7000 мА·ч (Ровер 18 ч / База 7 ч / Статика 20 ч)",
        "Защита и вес: IP67, IK08, <800 г (125×88 мм)"
      ],
      analysisUz: "Bino fasadlari va kirish cheklangan sanoat hududlarini tashqaridan video orqali 3D planini olish uchun eng optimal yechim.",
      analysisRu: "Идеален для исполнительной съемки фасадов и инфраструктурных объектов без подъемников и лестниц.",
      gallery: [
        "/images/bot/gnss_apeks_ap60_banner.jpg",
        "/images/bot/gnss_apeks_ap60_camera.png",
        "/images/bot/gnss_apeks_ap60_3d.jpg",
        "/images/bot/gnss_apeks_ap60_stakeout.jpg",
        "/images/bot/gnss_apeks_ap60_imu.jpg"
      ]
    }
  },
  {
    id: "gnss_ap50",
    name: "APEKS AP50 Vision IMU-RTK",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap50_banner.jpg",
    shortDesc: "Fotogrammetrik vizual o'lchov (2–15m masofada 2–4 sm) va 120° IMU li GNSS priyomnik.",
    specs: [
      "Kameralar: Old 2 MP Visual (2–15 m da 2–4 sm) + Pastki 5 MP AR (8 mm)",
      "Kanallar: 1408 kanal (Full GNSS + B2B-PPP/E6-HAS), PPK 2.5/5 mm",
      "IMU va Radio: 120° IMU • 2W UHF (410–470 MHz, 8–15 km), 4 LED indikator",
      "Batareya & Himoya: 7000 mA·soat (Rover 18 soat / Statik 20 soat), IP67, <800 g"
    ],
    meta: {
      nameRu: "APEKS AP50 Vision IMU-RTK",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Визуальный фотограмметрический RTK приемник с двумя камерами (2 МП + 5 МП) и IMU 120°.",
      specsRu: [
        "Камеры: Фронтальная 2 МП (2–4 см на 2–15 м) + нижняя 5 МП AR (8 мм)",
        "Каналы: 1408 каналов (B2B-PPP/E6-HAS), PPK 2.5/5 мм",
        "IMU и радио: 120° IMU • 2 Вт UHF (410–470 МГц, 8–15 км), 4 LED",
        "АКБ и защита: 7000 мА·ч (Ровер 18 ч / Статика 20 ч), IP67, <800 г"
      ],
      analysisUz: "Obyekt atrofida video-kadr olish orqali ofisda istalgan nuqta koordinatasini chiqarish mumkin — qayta borish xavfi yo'qoladi.",
      analysisRu: "Снимает риск повторных выездов на объект — видеоряд фиксирует всю обстановку в координатах.",
      gallery: ["/images/bot/gnss_apeks_ap50_banner.jpg", "/images/bot/gnss_apeks_ap50_camera.png"]
    }
  },
  {
    id: "gnss_ap40",
    name: "APEKS AP40 Laser+ Rover",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: true,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap40.png",
    shortDesc: "120 metrli yashil lazer, ikki 5 MP AR kamera va 750 gramm vaznli eng xaridorgir lazerli rover.",
    specs: [
      "Yashil lazer: 120 m Class 3.0 (±8 mm + 5 mm/m, quyoshda ham ko'rinadi)",
      "Kameralar: 5 MP + 5 MP Global Shutter (30 fps, 84°) AR vizual razbivka",
      "Kanallar: 1408 kanal, 120° IMU, 2W UHF (410–470 MHz, 8–15 km)",
      "Avtonomlik & Himoya: 7000 mA·soat (Rover 18h / Baza 7h / Statik 20h), IP68, 750 g"
    ],
    meta: {
      nameRu: "APEKS AP40 Laser+ Ровер",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Флагманский лазерный RTK ровер с зеленым лазером 120 м, двумя камерами 5 МП и весом 750 г.",
      specsRu: [
        "Лазерный модуль: Зеленый Class 3.0 до 120 м (±8 мм + 5 мм/м)",
        "Камеры: Две камеры 5 МП Global Shutter (30 fps, 84°) для AR-разбивки",
        "Каналы: 1408 каналов, IMU 120°, 2 Вт UHF (410–470 МГц, 8–15 км)",
        "Автономность и защита: 7000 мА·ч (Ровер 18 ч / База 7 ч / Статика 20 ч), IP68, 750 г"
      ],
      analysisUz: "Bitta nuqtada turib ko'cha fasadlari, simyog'ochlar va burchaklarni joydan qimirlamay lazer bilan xaritalash mumkin.",
      analysisRu: "Один геодезист с AP40 Laser+ заменяет бригаду с тахеометром на объектах со сложной застройкой.",
      gallery: [
        "/images/bot/gnss_apeks_ap40.png",
        "/images/bot/gnss_apeks_ap40_2.jpg",
        "/images/bot/gnss_apeks_ap40_3.jpg"
      ]
    }
  },
  {
    id: "gnss_ap30",
    name: "APEKS AP30 Laser & AR Cameras",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap30.jpg",
    shortDesc: "10 m gacha Class 3.0 yashil lazerli va ikki 5 MP kamerali multifunksional GNSS roveri.",
    specs: [
      "Yashil lazer: 10 m gacha (Class 3.0), ±8 mm + 5 mm/m (30° qiyalikda)",
      "Kameralar: Dual 5 MP Global Shutter (old lazer yo'naltirish + pastki AR razbivka)",
      "Kanallar: 1408 kanal, 120° IMU, 2W UHF (410–470 MHz, 8–15 km)",
      "Batareya & Himoya: 7000 mA·soat (Rover 18h / Statik 20h), IP67, <800 g"
    ],
    meta: {
      nameRu: "APEKS AP30 Laser & AR Камеры",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Универсальный GNSS приемник с зеленым лазером до 10 м и двумя камерами 5 МП.",
      specsRu: [
        "Зеленый лазер: до 10 м (Class 3.0, ±8 мм + 5 мм/м при наклоне до 30°)",
        "Две камеры 5 МП: Фронтальная (наведение лазера) и нижняя (AR-вынос)",
        "Каналы: 1408 каналов, IMU 120°, 2 Вт UHF (410–470 МГц, 8–15 км)",
        "АКБ и защита: 7000 мА·ч (Ровер 18 ч / Статика 20 ч), IP67, <800 г"
      ],
      analysisUz: "Yo'l chetidagi lyuk, ariq yoki elektr tayanch nuqtalarini 10 metrgacha yaqinlashmasdan yashil lazer va AR kamera orqali xavfsiz o'lchaydi.",
      analysisRu: "Позволяет снимать труднодоступные точки на дистанции до 10 м без захода на опасный участок.",
      gallery: [
        "/images/bot/gnss_apeks_ap30.jpg",
        "/images/bot/gnss_apeks_ap30_2.jpg"
      ]
    }
  },
  {
    id: "gnss_ap20ar",
    name: "APEKS AP20AR (AR Visual Stakeout)",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap20ar_banner.jpg",
    shortDesc: "Pastga qaragan 5 MP HD AR kamerali va 0.96\" OLED ekranli vizual razbivka roveri.",
    specs: [
      "AR kamera: 5 MP Global Shutter (ekranda real yer sathida 8 mm aniqlikda belgi)",
      "Displey: 0.96\" rangli OLED ekran + 2 ta LED jismoniy tugma",
      "Kanallar: 1408 kanal (PPP 10/20 sm) • 120° kalibrlashsiz IMU",
      "Batareya & Radio: 7000 mA·soat (Rover 18h / Baza 7h / Statik 20h) • 2W UHF (8–15 km)",
      "Korpus: IP67, IK08, <800 g (125×88 mm)"
    ],
    meta: {
      nameRu: "APEKS AP20AR (AR Видео-вынос)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "GNSS приемник с нижней 5 МП AR камерой для скоростного визуального выноса точек.",
      specsRu: [
        "AR-камера: 5 МП Global Shutter (точность выноса 8 мм)",
        "Дисплей: Цветной OLED 0.96\" + 2 физические кнопки",
        "Каналы: 1408 каналов (PPP 10/20 см) • IMU 120°",
        "АКБ и радио: 7000 мА·ч (Ровер 18 ч / База 7 ч / Статика 20 ч) • 2 Вт UHF",
        "Корпус: IP67, IK08, <800 г (125×88 мм)"
      ],
      analysisUz: "Raqamlarga qarab vexani surish o'rniga ekrandagi yerga tushirilgan qizil doira ustiga vexani qo'yib razbivkani 2–3x tezlashtiradi.",
      analysisRu: "Вместо числовых подсказок инженер видит землю под ногами с наложенной виртуальной меткой.",
      gallery: [
        "/images/bot/gnss_apeks_ap20ar_banner.jpg",
        "/images/bot/gnss_apeks_ap20ar_stakeout.jpg",
        "/images/bot/gnss_apeks_ap20ar_imu.jpg"
      ]
    }
  },
  {
    id: "gnss_ap20",
    name: "APEKS AP20 IMU-RTK",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap20_banner.jpg",
    shortDesc: "1408 kanal, 120° IMU va 0.96\" OLED ekranli klassik ishonchli RTK GNSS roveri.",
    specs: [
      "Kanallar: 1408 kanal (Full GNSS + L-Band PPP)",
      "RTK aniqlik: 8 mm + 1 ppm (H) / 15 mm + 1 ppm (V), fiks < 5 s",
      "IMU: 120° kalibrlashsiz (60° og'ishda ≤ 2 sm)",
      "Portlar: Bluetooth 5.2, Wi-Fi, NFC, RS232, Type-C, SIM, 2W UHF (8–15 km)",
      "Batareya: 7000 mA·soat (Rover 18h / Baza 7h / Statik 20h), IP67, <800 g"
    ],
    meta: {
      nameRu: "APEKS AP20 IMU-RTK",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Классический компактный IMU-RTK приемник с OLED-экраном и автономностью до 18 часов.",
      specsRu: [
        "Каналы: 1408 каналов (Full GNSS + L-Band)",
        "Точность RTK: 8 мм + 1 ppm (H) / 15 мм + 1 ppm (V), фикс < 5 с",
        "IMU: До 120° без калибровки",
        "Связь: Bluetooth 5.2, Wi-Fi, NFC, RS232, Type-C, SIM, 2 Вт UHF (8–15 км)",
        "АКБ 7000 мА·ч (Ровер 18 ч / База 7 ч / Статика 20 ч), IP67, <800 г"
      ],
      analysisUz: "Daraxtlar ostida va to'siqlar yonida vexani 120° gacha egib 1 soniyada fiks olish kunlik unumdorlikni 40% ga oshiradi.",
      analysisRu: "Надежный «рабочий конь» для кадастра и стройки, исключающий необходимость центрировать веху по уровню.",
      gallery: [
        "/images/bot/gnss_apeks_ap20_banner.jpg",
        "/images/bot/gnss_apeks_ap20_ports.jpg",
        "/images/bot/gnss_apeks_ap20_imu.jpg"
      ]
    }
  },
  {
    id: "gnss_ap10",
    name: "APEKS AP10 Ixcham Rover",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_ap10_main.jpg",
    shortDesc: "CORS tarmoqlari va kadastr ishlari uchun ultra-yengil cho'ntakbop RTK roveri.",
    specs: [
      "Kanallar: 1408 kanal, ko'p tizimli GNSS platasi",
      "RTK aniqlik: 8 mm + 1 ppm (H) / 15 mm + 1 ppm (V)",
      "IMU & Radio: 120° kalibrlashsiz IMU • 2W UHF (410–470 MHz, 8–15 km)",
      "Aloqa: 4G SIM karta, Bluetooth 5.2, Wi-Fi, NFC, Type-C, 32 GB xotira",
      "Batareya & Himoya: 7000 mA·soat (Rover 18h / Statik 20h), IP67, IK08, <800 g"
    ],
    meta: {
      nameRu: "APEKS AP10 Компактный Ровер",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Ультракомпактный сетевой RTK ровер для ежедневной кадастровой съемки в сетях CORS.",
      specsRu: [
        "Каналы: 1408 каналов (PPK 2.5/5 мм, PPP 10/20 см)",
        "Точность RTK: 8 мм в плане, 15 мм по высоте",
        "IMU и радио: 120° IMU • 2 Вт UHF (410–470 МГц, 8–15 км)",
        "Связь: 4G SIM, Bluetooth 5.2, Wi-Fi, NFC, Type-C, 32 ГБ",
        "АКБ и защита: 7000 мА·ч (Ровер 18 ч / Статика 20 ч), IP67, <800 г"
      ],
      analysisUz: "Har kuni kilometrlab piyoda yurib chegara xaritalaydigan kadastr muhandislari uchun jismoniy charchoqni yo'qotadi.",
      analysisRu: "Снижает физическую нагрузку на инженера при многочасовых пеших переходах.",
      gallery: ["/images/bot/gnss_apeks_ap10_main.jpg", "/images/bot/gnss_apeks_ap10_ports.png"]
    }
  },
  {
    id: "gnss_aps1",
    name: "APEKS APS1 Portativ Qo'l RTK",
    brand: "APEKS",
    category: "GNSS uskunalari",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/gnss_apeks_aps1_main.jpg",
    shortDesc: "Vexa va shtativsiz, smartfon bilan qo'lda tutib santimetrli GIS syomka qiluvchi 210g portativ RTK moduli.",
    specs: [
      "Kanallar: 1408 kanal (GPS, GLONASS, Galileo, BeiDou, QZSS, SBAS) + IMU 60°",
      "RTK aniqlik: Gorizontal 2 sm + 1 ppm, Vertikal 3 sm + 1 ppm (≤5 s)",
      "Initsializatsiya: Issiq start ≤ 3 s, Sovuq start ≤ 30 s",
      "Batareya: 7.4V 1800 mA·soat (≥10 soat), Type-C (5V/2A)",
      "Vazni & Himoya: ≤210 g (118×52×36 mm), Bluetooth, IP67, 1.6 m tushish"
    ],
    meta: {
      nameRu: "APEKS APS1 Портативный Ручной RTK",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Высокоточный ручной RTK модуль (≤210 г) для ГИС-съемки со смартфоном без вехи и штатива.",
      specsRu: [
        "Каналы: 1408 каналов (GPS, ГЛОНАСС, Galileo, BeiDou, QZSS) + IMU 60°",
        "Точность RTK: 2 см в плане, 3 см по высоте (фикс ≤5 с)",
        "Батарея: 7.4В 1800 мА·ч (≥10 часов), порт Type-C",
        "Вес и защита: ≤210 г (118×52×36 мм), Bluetooth, IP67, 1.6 м падение"
      ],
      analysisUz: "Gaz quvurlari, suv tarmoqlari, elektr simyog'ochlari va o'rmon xo'jaligi obyektlarini soniyalar ichida santimetr aniqlikda xaritaga tushiradi.",
      analysisRu: "Идеален для коммунальных служб, лесного фонда и сельского хозяйства для быстрой привязки объектов.",
      gallery: [
        "/images/bot/gnss_apeks_aps1_main.jpg",
        "/images/bot/gnss_apeks_aps1_2.jpg",
        "/images/bot/gnss_apeks_aps1_3.jpg"
      ]
    }
  },

  // -------------------- KONTROLLER VA PLANSHETLAR --------------------
  {
    id: "ctrl_cs3i",
    name: "Apeks CS3i Dala Kontrolleri",
    brand: "APEKS",
    category: "Kontroller va planshetlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/ctrl_cs3i_main.jpg",
    shortDesc: "Android 12 OS, Full HD 5.5\" ekran, fizik QWERTY klaviatura va 24 soatlik 9000 mA·soat batareyali IP68 kontroller.",
    specs: [
      "Ekran: 5.5\" IPS Full HD (1080×1920), quyosh va qo'lqopda ishlaydi",
      "Klaviatura: To'liq fizik QWERTY + raqamli tugmalar",
      "Xotira va OS: 8 yadroli 2.0 GHz, 4 GB RAM + 64 GB ROM (SD 512 GB), Android 12",
      "Batareya: 9 000 mA·soat (24 soat ish, ≤4 soat tezkor zaryad)",
      "Aloqa & Himoya: Dual-SIM 4G, Wi-Fi 2.4/5G, BT 5.0 BLE, NFC, 13 MP, IP68, 410 g"
    ],
    meta: {
      nameRu: "Полевой контроллер Apeks CS3i",
      categoryRu: "Контроллеры и планшеты",
      shortDescRu: "Ударопрочный полевой контроллер на Android 12 с экраном 1080×1920 и АКБ 9000 мА·ч (24 ч, IP68).",
      specsRu: [
        "Дисплей: 5.5\" IPS Full HD (1080×1920), работа в перчатках",
        "Клавиатура: Аппаратная QWERTY клавиатура",
        "Память и ОС: 8 ядер 2.0 ГГц, 4/64 ГБ (SD до 512 ГБ), Android 12",
        "Батарея: 9 000 мА·ч (до 24 часов работы, зарядка ≤4 ч)",
        "Связь и защита: 4G, Wi-Fi 2.4/5G, BT 5.0 BLE, NFC, 13 МП, IP68, 410 г"
      ],
      analysisUz: "Qishda qo'lqopni yechmasdan kod kiritish va 9000 mA·soat quvvat bilan 24 soatgacha uzluksiz ishlash imkonini beradi.",
      analysisRu: "Позволяет комфортно вводить пикеты зимой в перчатках и обеспечивает до 24 часов автономности.",
      gallery: [
        "/images/bot/ctrl_cs3i_main.jpg",
        "/images/bot/ctrl_cs3i_2.jpg",
        "/images/bot/ctrl_cs3i_3.png"
      ]
    }
  },
  {
    id: "ctrl_cs5i",
    name: "Apeks CS5i Dala Kontrolleri",
    brand: "APEKS",
    category: "Kontroller va planshetlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/ctrl_cs5i_main.jpg",
    shortDesc: "Qualcomm Snapdragon 662, 500 nit Full HD+ ekran va 9000 mA·soat (22 soat) batareyali dala kontrolleri (420 g).",
    specs: [
      "Protsessor: Qualcomm SDM 662 (8 yadroli 2.0 GHz)",
      "Ekran: 5.5\" IPS LTPS Full HD+ (1920×1080, 401 ppi, 500 nit), QWERTY",
      "Xotira va OS: 4 GB RAM + 64 GB ROM (MicroSDHC 128 GB), Android 12",
      "Batareya & Aloqa: 9 000 mA·soat (22 soat), 4G LTE, Wi-Fi 2.4/5G, BT 5.0, NFC",
      "Vazni & Himoya: 420 gramm (228×96×21 mm), IP68, 1.2 m tushish"
    ],
    meta: {
      nameRu: "Полевой контроллер Apeks CS5i",
      categoryRu: "Контроллеры и планшеты",
      shortDescRu: "Премиальный контроллер на Qualcomm SDM 662 с экраном Full HD+ 500 нит и АКБ 9000 мА·ч (22 ч).",
      specsRu: [
        "Процессор: Qualcomm SDM 662 (8 ядер 2.0 ГГц)",
        "Экран: 5.5\" IPS Full HD+ (1920×1080), яркость 500 нит, QWERTY",
        "Память и ОС: 4/64 ГБ (MicroSDHC до 128 ГБ), Android 12",
        "АКБ и связь: 9 000 мА·ч (22 ч), Wi-Fi 2.4/5G, BT 5.0, 4G LTE, NFC",
        "Вес и защита: 420 г, IP68, падения с 1.2 м на бетон (-20°C..+65°C)"
      ],
      analysisUz: "Snapdragon arxitekturasi yuz minglab nuqtali murakkab 3D BIM loyihalarni qotishlarsiz aylantirishni ta'minlaydi.",
      analysisRu: "Платформа Snapdragon исключает задержки при зумировании масштабных генеральных планов прямо на вехе.",
      gallery: [
        "/images/bot/ctrl_cs5i_main.jpg",
        "/images/bot/ctrl_cs5i_2.jpg",
        "/images/bot/ctrl_cs5i_3.jpg"
      ]
    }
  },
  {
    id: "ctrl_ts8i",
    name: "Apeks TS8i Pro 5G Plansheti",
    brand: "APEKS",
    category: "Kontroller va planshetlar",
    priceUsd: 0,
    status: "on_order",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/ctrl_ts8i_main.jpg",
    shortDesc: "8 dyuymli 400 nit ekran, 5G aloqa va 1408 kanalli GNSS RTK modulli sanoat plansheti.",
    specs: [
      "GNSS RTK: 1408 kanal (RTK 2 sm HRMS, PPK 3/5 mm, PPP B2B/E6-HAS)",
      "Ekran: 8\" sensorli LCD (1280×800), 400 nit yorqinlik",
      "Protsessor & Xotira: Qualcomm SM4350 2.0 GHz 5G, 6 GB RAM + 128 GB ROM, Android 13",
      "Kameralar & Batareya: 5 MP + 13 MP kamera, 9 000 mA·soat batareya",
      "Aloqa & Himoya: 5G, Dual-SIM 4G, Wi-Fi 2.4/5G, BT 5.1, NFC, IP67, 630 g"
    ],
    meta: {
      nameRu: "Планшет Apeks TS8i Pro 5G",
      categoryRu: "Контроллеры и планшеты",
      shortDescRu: "Защищенный 8-дюймовый планшет с 5G, Android 13 и встроенным 1408-канальным GNSS RTK.",
      specsRu: [
        "GNSS RTK: 1408 каналов (RTK 2 см HRMS, PPK 3/5 мм, B2B-PPP/E6-HAS)",
        "Экран: 8\" (1280×800), яркость 400 нит",
        "Процессор и память: Qualcomm SM4350 2.0 ГГц (5G), 6/128 ГБ, Android 13",
        "Камеры и АКБ: 5/13 МП, батарея 9 000 мА·ч (QC 4+)",
        "Связь и защита: 5G/4G Dual-SIM, Wi-Fi 2.4/5G, BT 5.1, NFC, IP67, 630 г"
      ],
      analysisUz: "8 dyuymli katta ekranda ortofotorejalar va 3D modellar kaftdek ko'rinadi, o'rnatilgan 1408 kanalli GNSS RTK esa tashqi roverlarsiz 2 sm aniqlik beradi.",
      analysisRu: "Большой экран и встроенный 1408-канальный RTK модуль позволяют работать с ортофотопланами и снимать с точностью 2 см.",
      gallery: [
        "/images/bot/ctrl_ts8i_main.jpg",
        "/images/bot/ctrl_ts8i_2.png",
        "/images/bot/ctrl_ts8i_3.jpg"
      ]
    }
  },
  {
    id: "ctrl_ts8i_std",
    name: "Apeks TS8i 5G Sanoat Plansheti",
    brand: "APEKS",
    category: "Kontroller va planshetlar",
    priceUsd: 0,
    status: "on_order",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/ctrl_ts8i_std_main.png",
    shortDesc: "8 dyuymli 400 nit ekran, Qualcomm SM4350 5G va 9000 mA·soat batareyali dala GIS plansheti.",
    specs: [
      "Ekran: 8\" sensorli LCD (1280×800), 400 nit quyoshda o'qiladigan",
      "Protsessor & Xotira: Qualcomm SM4350 2.0 GHz 5G, 6 GB RAM + 128 GB ROM, Android 13",
      "Batareya & Kameralar: 9 000 mA·soat (Quick Charge 4+), old 5 MP / orqa 13 MP",
      "Navigatsiya: Multi-GNSS (GPS, GLONASS, BeiDou, Galileo) + E-kompas, giroskop",
      "Aloqa & Himoya: 5G/4G Dual-SIM, Wi-Fi 2.4/5G, BT 5.1, NFC, IP67, 630 g"
    ],
    meta: {
      nameRu: "Планшет Apeks TS8i 5G",
      categoryRu: "Контроллеры и планшеты",
      shortDescRu: "Защищенный 8-дюймовый 5G планшет на Android 13 (Qualcomm SM4350, 6/128 ГБ, 9000 мА·ч, IP67).",
      specsRu: [
        "Экран: 8\" (1280×800), яркость 400 нит",
        "Процессор и память: Qualcomm SM4350 2.0 ГГц (5G), 6/128 ГБ, Android 13",
        "Питание и камеры: 9 000 мА·ч (QC 4+), камеры 5 МП / 13 МП",
        "Навигация: GPS/ГЛОНАСС/BDS/Galileo + гироскоп, компас",
        "Связь и защита: 5G/4G Dual-SIM, Wi-Fi 2.4/5G, BT 5.1, NFC, IP67, 630 г"
      ],
      analysisUz: "RTK qabul qiluvchilarni boshqarish, yirik CAD chizmalarni ko'rish va GIS ma'lumotlarini 5G orqali tezkor almashish uchun ideal yirik ekranli planshet.",
      analysisRu: "Надежный полевой 8\" 5G планшет для управления GNSS-приемниками и работы с тяжелыми CAD/GIS картами в поле.",
      gallery: [
        "/images/bot/ctrl_ts8i_std_main.png",
        "/images/bot/ctrl_ts8i_std_2.png",
        "/images/bot/ctrl_ts8i_std_3.png"
      ]
    }
  },

  // -------------------- GNSS ANTENNALAR VA RADIOLAR --------------------
  {
    id: "ant_choke_ring",
    name: "TCA920 Choke Ring Antennasi",
    brand: "APEKS / TCA",
    category: "GNSS antennalar & Radio",
    priceUsd: 0,
    status: "on_order",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/ant_tca920_main.jpg",
    shortDesc: "Doimiy baza va CORS stansiyalari uchun sub-millimetrli 3D Choke Ring etalon antennasi.",
    specs: [
      "Signallar: GPS, GLONASS, Galileo, BeiDou, QZSS, NavIC, L-Band",
      "LNA kuchaytirgich: 50 dB, shovqin ≤ 2 dB",
      "Faza markazi barqarorligi: Sub-millimetr (±1 mm dan kam)",
      "Konstruksiya: Multipath akslanishini so'ndiruvchi 3D halqalar + Radome gumbaz"
    ],
    meta: {
      nameRu: "Антенна Choke Ring TCA920",
      categoryRu: "GNSS антенны & Радио",
      shortDescRu: "Эталонная 3D Choke Ring антенна для стационарных базовых станций CORS.",
      specsRu: [
        "Сигналы: GPS, ГЛОНАСС, Galileo, BeiDou, QZSS, NavIC, L-Band",
        "Усиление МШУ: 50 дБ, шум ≤ 2 дБ",
        "Стабильность фазового центра: Субмиллиметровая",
        "Защита: Всепогодный защитный обтекатель (Radome)"
      ],
      analysisUz: "Bino tomidagi metall konstruksiyalardan qaytgan soxta signallarni 100% so'ndirib, eng toza CORS tuzatishini uzatadi.",
      analysisRu: "Полностью устраняет отражения сигналов от кровли и металлоконструкций на стационарных базах.",
      gallery: [
        "/images/bot/ant_tca920_main.jpg",
        "/images/bot/ant_tca920_2.jpg",
        "/images/bot/ant_tca920_3.jpg"
      ]
    }
  },
  {
    id: "ant_radio_adl35",
    name: "ADL35 Tashqi UHF Radio (35W max)",
    brand: "APEKS",
    category: "GNSS antennalar & Radio",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "radar",
    imageUrl: "/images/bot/ant_adl35_main.jpg",
    shortDesc: "Tog'lar va chuqur karerlarda uzoq masofaga signal uzatuvchi 35W (max) tashqi UHF radiomodem.",
    specs: [
      "Chastota: 410 – 470 MHz, 12.5 / 25 kHz (GFSK / 4FSK)",
      "Chiqish quvvati: 5W (Low) / 22W (Medium) / 28W (High), 35W max",
      "Protokollar: TRIMTALK, TRIMMK3, TRANSEOT (9600–115200 bps)",
      "Aloqa & Ekran: OLED ekran, Bluetooth (>5 m), Lemo 5-pin RS-232",
      "Quvvat & Himoya: 9–16V DC, IP67, 2 kg (175×130×86.5 mm), -40°C..+65°C"
    ],
    meta: {
      nameRu: "Внешний радиомодем ADL35 (35W max)",
      categoryRu: "GNSS антенны & Радио",
      shortDescRu: "Высокомощный внешний UHF радиомодем до 35 Вт (410–470 МГц) с OLED экраном и Bluetooth.",
      specsRu: [
        "Частоты: 410–470 МГц, шаг 12.5 / 25 кГц (GFSK / 4FSK)",
        "Мощность: 5 Вт (Low) / 22 Вт (Medium) / 28 Вт (High), 35 Вт макс",
        "Протоколы: TRIMTALK, TRIMMK3, TRANSEOT",
        "Интерфейсы: OLED экран, Bluetooth (>5 м), Lemo 5-pin RS-232",
        "Питание и защита: 9–16 В DC, IP67, 2 кг (-40°C..+65°C)"
      ],
      analysisUz: "100+ metrlik karer chuqurliklari va adirlar ortida roverlar baza signalini yo'qotmasligini kafolatlaydi.",
      analysisRu: "Исключает срывы инициализации роверов в глубоких карьерах и на масштабных линейных объектах.",
      gallery: [
        "/images/bot/ant_adl35_main.jpg",
        "/images/bot/ant_adl35_2.jpg",
        "/images/bot/ant_adl35_3.png"
      ]
    }
  },

  // -------------------- 3D SKANERLAR --------------------
  {
    id: "scan_ascan_x1",
    name: "Ascan X1 SLAM 3D Skaner",
    brand: "APEKS / Ascan",
    category: "3D skanerlar",
    priceUsd: 0,
    status: "on_order",
    featured: true,
    icon: "drone",
    imageUrl: "/images/bot/ascan_x1_banner.jpg",
    shortDesc: "Shtativsiz, piyoda yurgan holda sekundiga 200 000 nuqta oluvchi mobil RGB 3D SLAM lazer skaneri.",
    specs: [
      "Lazer: 40 ta nur (905 nm Class 1), 70 m @ 80% / 40 m @ 10% qaytish",
      "Tezlik & Qamrov: 200 000 nuqta/sek • 360° × 59° ko'rish maydoni",
      "Aniqlik: Nisbiy 1 sm, mutlaq 5 sm • 1408 kanal GNSS RTK (8/15 mm)",
      "Kameralar & Xotira: 3x 2 MP Global Shutter (300°×101°) • 256 GB SSD",
      "Batareya & Himoya: 47.52 Wh (~2.5 soat), IP64, 1.5 kg (.las/.laz/.e57/.ply)"
    ],
    meta: {
      nameRu: "3D SLAM Сканер Ascan X1",
      categoryRu: "3D сканеры",
      shortDescRu: "Мобильный ручной 3D лазерный сканер (200 000 точек/сек, 70 м, RGB) для съемки в движении без GPS.",
      specsRu: [
        "Лазер: 40 лучей (905 нм Class 1), 70 м @ 80% / 40 м @ 10%",
        "Скорость: 200 000 точек/сек, обзор 360° × 59°",
        "Точность: Относительная 1 см, абсолютная 5 см • GNSS 1408 каналов",
        "Камеры и SSD: 3x 2 МП Global Shutter • встроенный 256 ГБ SSD",
        "Питание и защита: 47.52 Вт·ч (~2.5 ч), IP64, 1.5 кг (APEKS-LIVE/CORE)"
      ],
      analysisUz: "Ko'p qavatli bino yoki sanoat sexini piyoda aylanib chiqib 1 soatda to'liq 3D model va BIM chizma olish imkonini beradi.",
      analysisRu: "Сокращает сроки обмерочных работ крупных цехов и зданий с недель до пары часов.",
      gallery: [
        "/images/bot/ascan_x1_banner.jpg",
        "/images/bot/ascan_x1_results.jpg",
        "/images/bot/ascan_x1_hand.jpg",
        "/images/bot/ascan_x1_phone.jpg",
        "/images/bot/ascan_x1_pc.jpg",
        "/images/bot/ascan_x1_side.jpg",
        "/images/bot/ascan_x1_head.jpg"
      ]
    }
  },

  // -------------------- EHOLOTLAR --------------------
  {
    id: "eholot_baths3",
    name: "APEKS ABATH-3 (BathS-3) Eholot Kema",
    brand: "APEKS",
    category: "Eholotlar",
    priceUsd: 0,
    status: "on_order",
    featured: false,
    icon: "radar",
    imageUrl: "/images/bot/eholot_baths3_main.jpg",
    shortDesc: "Daryo va suv omborlari tubini avtopilotda xaritalovchi ikki antennali GNSS RTK + 200 kHz eholot kateri.",
    specs: [
      "Korpus: 0.98×0.52×0.255 m Karbon + Kevlar, botish 8.5 sm, vazn 7/30 kg, yuk 35 kg",
      "Dvigatel & Batareya: 900W (5300 RPM, top 7 m/s) • 2x 33.6V 25 Ah (7h @ 1.5 m/s; 3h @ 2 m/s)",
      "Navigatsiya & Eholot: Dual GNSS RTK + 200 Hz IMU • 200 kHz eholot (0.15–200 m, ±1 sm+0.1%D)",
      "Xavfsizlik & Pult: mmWave radar (0.1–20 m), 360° kamera, AquaSurvey pulti (1200 nit), IP67"
    ],
    meta: {
      nameRu: "Гидрографический дрон APEKS ABATH-3",
      categoryRu: "Эхолоты",
      shortDescRu: "Автономный гидрографический катер (карбон+кевлар) с Dual GNSS RTK, радаром и эхолотом 200 кГц.",
      specsRu: [
        "Корпус: 0.98×0.52×0.255 м (карбон+кевлар), осадка 8.5 см, нагрузка 35 кг",
        "Двигатель и АКБ: 900 Вт (до 7 м/с) • 2x 33.6В 25 А·ч (7 ч @ 1.5 м/с; 3 ч @ 2 м/с)",
        "Эхолот и GNSS: 200 кГц (0.15–200 м, ±1 см+0.1%D) + Dual GNSS RTK + 200 Гц IMU",
        "Безопасность и пульт: mmWave радар (0.1–20 м), 360° камера, пульт 1200 нит, IP67"
      ],
      analysisUz: "Kuchli oqimli daryolar va sanoat havzalarida mmWave radar hamda Dual GNSS avtopilot yordamida xavfsiz batimetriya o'lchovini bajaradi.",
      analysisRu: "Обеспечивает безопасную батиметрию на сложных водоемах благодаря Dual GNSS, mmWave радару и ПО AquaSurvey.",
      gallery: [
        "/images/bot/eholot_baths3_main.jpg",
        "/images/bot/eholot_baths3_2.jpg",
        "/images/bot/eholot_baths3_3.jpg"
      ]
    }
  },
  {
    id: "eholot_abath6",
    name: "APEKS ABATH-6 Gidrografik Eholot Kema",
    brand: "APEKS",
    category: "Eholotlar",
    priceUsd: 0,
    status: "on_order",
    featured: true,
    icon: "radar",
    imageUrl: "/images/bot/eholot_abath6_main.jpg",
    shortDesc: "Ko'p nurli eholot, ADCP va suv sifati datchiklarini ko'taruvchi 50 kg yukli modulli USV gidrografik kateri.",
    specs: [
      "Korpus: 1.28×0.58×0.43 m Karbon + Kevlar, botish 10 sm, max yuk 50 kg, IP67",
      "Dvigatel & Avtonomlik: 1100W (4000 RPM, max 6 m/s) • 2x 33.6V 25 Ah (7h @ 1.5 m/s; 3h @ 2 m/s)",
      "Foydali yuk & Eholot: Bir/ko'p nurli eholot (200 kHz, 0.15–200 m), ADCP, suv probasi",
      "Navigatsiya & Xavfsizlik: Dual GNSS RTK + 200 Hz IMU, mmWave radar (0.1–20 m), AI + 360° kamera"
    ],
    meta: {
      nameRu: "Гидрографический дрон APEKS ABATH-6",
      categoryRu: "Эхолоты",
      shortDescRu: "Модульный беспилотный гидрографический катер (нагрузка до 50 кг) для многолучевых эхолотов и ADCP.",
      specsRu: [
        "Корпус: 1.28×0.58×0.43 м (карбон+кевлар), осадка 10 см, нагрузка 50 кг, IP67",
        "Привод и АКБ: 1100 Вт (до 6 м/с) • 2x 33.6В 25 А·ч (7 ч @ 1.5 м/с; 3 ч @ 2 м/с)",
        "Нагрузка и эхолот: Одно-/многолучевые эхолоты (200 кГц, 0.15–200 м), ADCP, отбор проб",
        "Навигация и пульт: Dual GNSS RTK + 200 Гц IMU, mmWave радар, AI + 360° камера, AquaSurvey"
      ],
      analysisUz: "Yirik suv omborlari va daryolarda bir vaqtning o'zida ko'p nurli eholot, ADCP oqim o'lchagich va suv tahlili datchiklari bilan ishlash uchun yaratilgan professional modulli platforma.",
      analysisRu: "Профессиональная модульная платформа (до 50 кг нагрузки) для многолучевой батиметрии, ADCP и гидроэкологического мониторинга.",
      gallery: [
        "/images/bot/eholot_abath6_main.jpg",
        "/images/bot/eholot_abath6_2.jpg",
        "/images/bot/eholot_abath6_3.jpg"
      ]
    }
  },

  // -------------------- GEODEZIK AKSESSUARLAR --------------------
  {
    id: "acc_at60w",
    name: "AT60W Yog'och Shtativ (Heavy-Duty)",
    brand: "APEKS",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "level",
    imageUrl: "/images/bot/at60w_tripod_full.jpg",
    shortDesc: "Taxeometr, skaner va GNSS baza stansiyalari uchun vibratsiyaga chidamli og'ir yog'och shtativ.",
    specs: [
      "Material: Vibratsiya va haroratga chidamli qattiq yog'och",
      "Qulflar: Og'ir priborlarni ushlab turuvchi mustahkam qisqichlar",
      "Standart: 5/8\" rezba, yelkaga osish tasmasi bilan"
    ],
    meta: {
      nameRu: "Деревянный штатив AT60W (Heavy-Duty)",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Мощный деревянный штатив для высокоточных тахеометров, сканеров и баз GNSS.",
      specsRu: [
        "Устойчивость к вибрациям и перепадам температур",
        "Надежные зажимы для тяжелых приборов",
        "Стандартная резьба 5/8\", плечевой ремень"
      ],
      analysisUz: "Yuqori aniqlikdagi taxeometrlar va 3D skanerlar uchun maksimal barqarorlik beradi.",
      analysisRu: "Обеспечивает максимальную стабильность для тахеометров и сканеров.",
      gallery: [
        "/images/bot/at60w_tripod_full.jpg",
        "/images/bot/at60w_tripod.jpg",
        "/images/bot/at60w_tripod_lock.jpg"
      ]
    }
  },
  {
    id: "acc_at40l",
    name: "AT40L Alyumin Shtativ",
    brand: "APEKS",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "level",
    imageUrl: "/images/bot/at40l_tripod_main.jpg",
    shortDesc: "Nivelir, teodolit va GNSS uchun yengil, korroziyaga chidamli klipsli alyumin shtativ.",
    specs: [
      "Material: Korroziyaga chidamli alyumin qotishmasi",
      "Fiksatsiya: Tezkor klipsli (klipsovaya) qulflash tizimi",
      "Bosh qism: Universal tekis 5/8\" maydoncha"
    ],
    meta: {
      nameRu: "Алюминиевый штатив AT40L",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Легкий и прочный геодезический алюминиевый штатив с клипсовыми зажимами.",
      specsRu: [
        "Коррозионностойкий алюминиевый сплав",
        "Быстрая фиксация клипсовыми зажимами",
        "Подходит для нивелиров, теодолитов и GNSS"
      ],
      analysisUz: "Dala sharoitida ko'tarib yurish uchun yengil va qulay.",
      analysisRu: "Легкий и удобный для ежедневных полевых выездов.",
      gallery: [
        "/images/bot/at40l_tripod_main.jpg",
        "/images/bot/at40l_tripod_head.jpg",
        "/images/bot/at40l_tripod_leg.jpg"
      ]
    }
  },
  {
    id: "acc_vexa_carbon",
    name: "Apeks 2.2M Karbon Vexa",
    brand: "APEKS",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "/images/bot/vexa_carbon_full.jpg",
    shortDesc: "GNSS RTK rover va prizmalar uchun 100% karbon tolali, egilmaydigan 2.2 metrli vexa.",
    specs: [
      "Uzunligi: 2.2 metrgacha sozlanadigan balandlik",
      "Material: 100% Karbon tolasi (yengil va qizib ketmaydi)",
      "Sath: O'rnatilgan sferik pufakcha (uroven)"
    ],
    meta: {
      nameRu: "Карбоновая веха Apeks 2.2M",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Легкая и сверхпрочная 100% карбоновая веха до 2.2 м для GNSS роверов и призм.",
      specsRu: [
        "Длина: регулируемая до 2.2 м",
        "Материал: 100% углеволокно (карбон)",
        "Встроенный круглый уровень"
      ],
      analysisUz: "Quyoshda qizib kengaymaydi, alyumin vexalardan ancha yengil va pishiq.",
      analysisRu: "Не нагревается на солнце, не гнется и минимально весит.",
      gallery: [
        "/images/bot/vexa_carbon_full.jpg",
        "/images/bot/vexa_carbon_lock.jpg",
        "/images/bot/vexa_carbon_tip.jpg"
      ]
    }
  },
  {
    id: "acc_treger",
    name: "Apeks Treger (Optik Plummet)",
    brand: "APEKS",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "level",
    imageUrl: "/images/bot/treger_front.jpg",
    shortDesc: "5/8\" adapter va aniq optik tsentrirli (Optical Plummet) alyumin qotishmali treger.",
    specs: [
      "Optik tsentrir: Nuqtaga o'ta aniq tsentrirovka",
      "Rezba: Standart 5/8\" aylanadigan adapter",
      "Material: Bardoshli alyumin qotishmasi"
    ],
    meta: {
      nameRu: "Трегер Apeks с оптическим центриром",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Прецизионный трегер из алюминиевого сплава с оптическим центриром и адаптером 5/8\".",
      specsRu: [
        "Оптический центрир (Optical Plummet)",
        "Поворотный адаптер под резьбу 5/8\"",
        "Износостойкий алюминиевый сплав"
      ],
      analysisUz: "Baza stansiyalari va prizmalarni nuqta ustiga millimetr aniqligida o'rnatish uchun.",
      analysisRu: "Для точного центрирования базовых станций и отражателей.",
      gallery: ["/images/bot/treger_front.jpg", "/images/bot/treger_top.jpg"]
    }
  },
  {
    id: "acc_leica_gpr111",
    name: "Leica GPR111 Doiraviy Prizma",
    brand: "Leica",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "total_station",
    imageUrl: "/images/bot/leica_gpr111.jpg",
    shortDesc: "64 mm diametrli, 0 mm doimiyli va 2500 m masofali Leica GPR111 prizma to'plami.",
    specs: [
      "Samarali diametri: 64 mm",
      "Prizma doimiysi (siljishi): 0 mm",
      "Maksimal masofa: 2 500 metr",
      "Nishon plastinasi: 14×18 sm qizil polimer"
    ],
    meta: {
      nameRu: "Отражательная призма Leica GPR111",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Круглая призма Leica GPR111 диаметром 64 мм, константа 0 мм, дальность до 2 500 м.",
      specsRu: [
        "Диаметр: 64 мм",
        "Константа призмы: 0 мм",
        "Дальность: до 2 500 м",
        "Пластина цели: 14×18 см (красный полимер)"
      ],
      analysisUz: "Standart geodezik poligonometriya va razbivka ishlari uchun klassik yechim.",
      analysisRu: "Классический стандартный отражатель для тахеометров.",
      gallery: ["/images/bot/leica_gpr111.jpg"]
    }
  },
  {
    id: "acc_prizma_topcon",
    name: "Prizma Topcon (-30mm)",
    brand: "Topcon",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "total_station",
    imageUrl: "/images/bot/prizma_topcon.jpg",
    shortDesc: "-30 mm / 0 mm offsetli, sariq-qora kontrastli metall nishon va g'ilofli Topcon prizma.",
    specs: [
      "Offset: -30 mm / 0 mm",
      "Nishon: Sariq-qora yuqori kontrastli metall plastina",
      "To'plam: Himoya g'ilofi bilan"
    ],
    meta: {
      nameRu: "Призма Topcon (-30мм)",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Призменная система Topcon (-30 мм / 0 мм) с высококонтрастной металлической маркой.",
      specsRu: [
        "Смещение (Offset): -30 мм / 0 мм",
        "Желто-черная металлическая мишень",
        "Защитный чехол в комплекте"
      ],
      analysisUz: "Topcon, Sokkia va Apeks taxeometrlari bilan to'liq mos ishlaydi.",
      analysisRu: "Совместима с тахеометрами Topcon, Sokkia и Apeks.",
      gallery: ["/images/bot/prizma_topcon.jpg"]
    }
  },
  {
    id: "acc_leica_gpr121",
    name: "Leica GPR121 Professional Prizma",
    brand: "Leica",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "total_station",
    imageUrl: "/images/bot/leica_gpr121.jpg",
    shortDesc: "3500 m masofali, mis qoplamali va 1.0 mm markazlash aniqligidagi metall korpusli prizma.",
    specs: [
      "Korpus: Doiraviy metall korpus • Doimiysi: 0.0 mm",
      "Markazlash aniqligi: 1.0 mm • Masofa: 3 500 m",
      "Qoplama: Akslanishga qarshi mis (Copper coating)"
    ],
    meta: {
      nameRu: "Профессиональная призма Leica GPR121",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Прецизионная металлическая призма с медным покрытием, точность 1.0 мм, дальность 3 500 м.",
      specsRu: [
        "Металлический корпус, константа 0.0 мм",
        "Точность центрирования: 1.0 мм",
        "Дальность: до 3 500 м (медное покрытие)"
      ],
      analysisUz: "Uzoq masofali monitoring va yuqori aniqlikdagi deformatsiya kuzatuvlari uchun.",
      analysisRu: "Для высокоточного мониторинга деформаций и больших дистанций.",
      gallery: ["/images/bot/leica_gpr121.jpg"]
    }
  },
  {
    id: "acc_leica_gmp111",
    name: "Leica GMP111 Mini Prizma",
    brand: "Leica",
    category: "Geodezik aksessuarlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "total_station",
    imageUrl: "/images/bot/leica_gmp111.jpg",
    shortDesc: "GLS115 4 seksiyali qutbli, +17.5 mm doimiyli va 2000 m masofali ixcham mini prizma.",
    specs: [
      "Prizma doimiysi: +17.5 mm • Markazlash: 2.0 mm",
      "Diapazon: 2 000 metr",
      "Komplekt: GLS115 4 seksiyali qutb, nishon nuqtasi va pufakcha sath"
    ],
    meta: {
      nameRu: "Мини-призма Leica GMP111 (с GLS115)",
      categoryRu: "Геодезические аксессуары",
      shortDescRu: "Компактная мини-призма с 4-секционной вешкой GLS115, константа +17.5 мм, дальность 2 000 м.",
      specsRu: [
        "Константа: +17.5 мм, точность 2.0 мм",
        "Дальность: до 2 000 м",
        "Комплект: 4-секционная вешка GLS115 и пузырьковый уровень"
      ],
      analysisUz: "Tor joylar, fasadlar va bino burchaklarida tezkor va aniq o'lchov olish uchun ideal.",
      analysisRu: "Идеальна для съемки углов зданий и работы в стесненных условиях.",
      gallery: ["/images/bot/leica_gmp111.jpg"]
    }
  }
];

const DEFAULT_LEADS = [
  {
    id: "lead-1001",
    name: "Sardorbek Karimov",
    phone: "+998 90 345-12-80",
    company: "O'zGeodezLoyiha MChJ",
    productIds: ["gnss_max5_ap40"],
    productSummary: "APEKS MAX5 + AP40 (Baza + Rover)",
    message: "To'liq komplekt narxi va yetkazib berish muddati bo'yicha ma'lumot bering.",
    status: "new",
    adminNote: "",
    createdAt: new Date(Date.now() - 3600 * 1000 * 5).toISOString()
  },
  {
    id: "lead-1002",
    name: "Dilshod Tursunov",
    phone: "+998 93 512-09-44",
    company: "Qurilish Montaj Guruhi",
    productIds: ["tax_am02i", "acc_at60w"],
    productSummary: "APEKS AM02i Android, AT60W Yog'och Shtativ (Heavy-Duty)",
    message: "Shartnoma asosida xarid qilmoqchimiz.",
    status: "contacted",
    adminNote: "Operator @Salohiddingeo1 aloqaga chiqdi.",
    createdAt: new Date(Date.now() - 3600 * 1000 * 26).toISOString()
  }
];

module.exports = {
  DEFAULT_SETTINGS,
  DEFAULT_PRODUCTS,
  DEFAULT_LEADS
};
