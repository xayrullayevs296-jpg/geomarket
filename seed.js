const DEFAULT_SETTINGS = {
  brandName: "GEO-MARKET.UZ",
  tagline: "Geodezik va o'lchov uskunalari rasmiy do'koni",
  phone: "+998 94 973-12-29",
  telegram: "https://t.me/Salohiddingeo1",
  botUrl: "https://t.me/geomarketuz_bot",
  email: "info@geo-market.uz",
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
      "Burchak aniqligi: 2\" (Absolute Encoding tizimi)",
      "Prizmasiz masofa: 1 000 metr (±3mm + 2ppm)",
      "Prizmaga masofa: 5 000 metr (±2mm + 2ppm)",
      "Kuzatuv trubasi: 30x kattalashtirish, 45 mm linza",
      "Displey: Ikki tomonlama 2.8\" rangli TFT ekran",
      "Xotira va aloqa: 20 000 nuqta, SD-karta, USB, Bluetooth",
      "Akkumulyator: 2x 3000 mA·soat (16 soat ish), IP55"
    ],
    meta: {
      nameRu: "APEKS AM02",
      categoryRu: "Тахеометры",
      shortDescRu: "Профессиональный электронный тахеометр 2\" с безотражательной дальностью 1 000 м.",
      specsRu: [
        "Угловая точность: 2\" (абсолютное кодирование)",
        "Без отражателя: 1 000 м (±3 мм + 2 ppm)",
        "На призму: до 5 000 м (±2 мм + 2 ppm)",
        "Зрительная труба: 30x увеличение, объектив 45 мм",
        "Дисплей: Двусторонний цветной TFT 2.8\"",
        "Интерфейсы: 20 000 точек, SD, USB, Bluetooth",
        "Питание: 2 АКБ 3000 мА·ч (до 16 ч), IP55"
      ],
      analysisUz: "Prizma qo'yib bo'lmaydigan nuqtalarni 1000 metrgacha 0.5 soniyada olish va ApekSurv orqali DXF/DWG loyihalar bilan bevosita razbivka qilish imkonini beradi.",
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
    shortDesc: "Android OS va sensorli grafik CAD ekranga ega Smart-taxeometr (tashqi kontroller shart emas).",
    specs: [
      "Platforma: Android OS, sensorli rangli grafik ekran",
      "Burchak aniqligi: 2\" (Absolute Encoding, 0.1\" diskretlik)",
      "Prizmasiz masofa: 1 000 metr • Prizmaga: 4 000 metr",
      "CAD qo'llab-quvvatlash: DXF, DWG, LandXML, SHP qatlamlari",
      "Aloqa: Wi-Fi, Bluetooth 4.2, USB Type-C OTG",
      "Himoya: IP65 sanoat standarti"
    ],
    meta: {
      nameRu: "APEKS AM02i Android",
      categoryRu: "Тахеометры",
      shortDescRu: "Интеллектуальный тахеометр на базе ОС Android с прямой поддержкой DXF/DWG чертежей.",
      specsRu: [
        "Платформа: ОС Android, цветной сенсорный экран",
        "Угловая точность: 2\" (дискретность 0.1\")",
        "Без отражателя: 1 000 м • На призму: 4 000 м",
        "Работа с CAD: Прямая загрузка DXF, DWG, SHP",
        "Связь: Wi-Fi, Bluetooth, Type-C USB OTG",
        "Защита: IP65, от -20°C до +50°C"
      ],
      analysisUz: "Loyiha chizmasi to'g'ridan-to'g'ri taxeometr ekranida qatlam-qatlam ochiladi — ekranga teginib sekund ichida razbivkaga o'tiladi.",
      analysisRu: "Исключает цепочку «прибор — кабель — контроллер». Чертеж открывается сразу на экране прибора.",
      gallery: ["/images/bot/apeks_am02i_android.jpg"]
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
      "Kanallar: 1408 kanal (Full GNSS + L-Band PPP)",
      "MAX5 Baza: 5W UHF + LoRa (25 km gacha), 13 200 mA·soat batareya",
      "AP40 Laser+ Rover: 120m yashil lazer, 2 ta AR kamera, 120° IMU, 750g",
      "Kontroller: CS3i Android 12 (5.5\" HD, 9000 mA·soat) + ApekSurv",
      "To'liq komplekt: 1 ta umumiy qulay transport keysida"
    ],
    meta: {
      nameRu: "APEKS MAX5 + AP40 (База + Ровер)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Автономный комплект: База MAX5 (радио до 25 км) + Ровер AP40 Laser+ (зеленый лазер 120 м и AR) + контроллер CS3i.",
      specsRu: [
        "Каналы: 1408 каналов (GPS, ГЛОНАСС, BDS, Galileo, L-Band)",
        "База MAX5: 5 Вт UHF + LoRa (до 25 км), АКБ 13 200 мА·ч, OLED 1.39\"",
        "Ровер AP40: Зеленый лазер 120 м, 2 AR камеры, IMU 120°, 750 г",
        "Контроллер: CS3i (Android 12, АКБ 9000 мА·ч) + ПО ApekSurv",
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
      "Yashil lazer: 120 m masofa (±8 mm + 5 mm/m)",
      "Kameralar: Old Visual 3D kamera (2–4 sm) + Pastki AR kamera (8 mm)",
      "Kanallar: 1408 kanal + 0.96\" rangli OLED ekran",
      "IMU tizimi: 120° kalibrlashsiz qiyalik kompensatsiyasi",
      "Og'irligi va himoya: 750 gramm, IP67, 7000 mA·soat batareya"
    ],
    meta: {
      nameRu: "APEKS AP80 Pro (Лазер + AR + Видео)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Абсолютный флагман (750 г): зеленый лазер 120 м, 2 камеры для AR-выноса и 3D-моделирования, 120° IMU.",
      specsRu: [
        "Лазерный дальномер: Зеленый лазер до 120 м",
        "Две камеры: Фронтальная 3D-съемка + нижняя AR-разбивка (8 мм)",
        "Каналы: 1408 каналов + цветной OLED экран 0.96\"",
        "IMU: До 120° без калибровки",
        "Вес и защита: 750 г, IP67, АКБ 7000 мА·ч"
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
      "Old kamera (Visual): 2–15 m masofada 2–4 sm aniqlik, 3D modellashtirish",
      "Pastki kamera (AR): 8 mm aniqlikda video-razbivka",
      "Kanallar: 1408 kanal, 0.96\" rangli OLED ekran",
      "IMU: 120° kalibrlashsiz • Batareya: 7000 mA·soat (15+ soat)",
      "Korpus: IP67 himoya, 800 g"
    ],
    meta: {
      nameRu: "APEKS AP60 Vision (Две Камеры)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Профессиональный визуальный RTK приемник с двумя камерами для 3D-съемки фасадов и AR-выноса.",
      specsRu: [
        "Фронтальная камера: 2–15 м (точность 2–4 см), 3D-моделирование",
        "Нижняя камера: AR-вынос с точностью 8 мм",
        "Каналы: 1408 каналов, экран OLED 0.96\"",
        "IMU: До 120° • АКБ 7000 мА·ч (>15 ч)",
        "Защита: IP67, вес 800 г"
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
      "Vizual o'lchash: 2–15 m masofada 2–4 sm aniqlik",
      "Kanallar: 1408 kanal, Full GNSS + L-Band",
      "IMU tizimi: 120° kalibrlashsiz",
      "Batareya: 7000 mA·soat • Himoya: IP68, 800 g"
    ],
    meta: {
      nameRu: "APEKS AP50 Vision IMU-RTK",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Визуальный фотограмметрический RTK приемник для съемки труднодоступных объектов по видео.",
      specsRu: [
        "Визуальная съемка: 2–4 см на дистанции 2–15 м",
        "Каналы: 1408 каналов, Full GNSS + L-Band",
        "IMU: 120° без калибровки",
        "АКБ 7000 мА·ч • IP68, 800 г"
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
      "Yashil lazer: 120 m masofa (quyoshda ham ko'rinadi)",
      "Kameralar: 5 MP + 5 MP AR vizual razbivka",
      "Kanallar: 1408 kanal, 120° IMU",
      "Avtonomlik: 18 soat • Himoya: IP68, 750 g"
    ],
    meta: {
      nameRu: "APEKS AP40 Laser+ Ровер",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Флагманский лазерный RTK ровер с зеленым лазером 120 м, двумя камерами 5 МП и весом 750 г.",
      specsRu: [
        "Лазерный модуль: Зеленый лазер до 120 м",
        "Камеры: Две камеры по 5 МП для видеоразбивки",
        "Каналы: 1408 каналов, IMU 120°",
        "Автономность: до 18 часов • IP68, 750 г"
      ],
      analysisUz: "Bitta nuqtada turib ko'cha fasadlari, simyog'ochlar va burchaklarni joydan qimirlamay lazer bilan xaritalash mumkin.",
      analysisRu: "Один геодезист с AP40 Laser+ заменяет бригаду с тахеометром на объектах со сложной застройкой.",
      gallery: ["/images/bot/gnss_apeks_ap40.png"]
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
    shortDesc: "10–120m Class 3.0 yashil lazerli va ikki kamerali multifunksional GNSS roveri.",
    specs: [
      "Yashil lazer: 10–120 m, ±8 mm + 5 mm/m (30° gacha)",
      "Old + Pastki kamera: Vizual o'lchov va AR razbivka",
      "Kanallar: 1408 kanal, 120° IMU",
      "Batareya: 7000 mA·soat • IP68, 750 g"
    ],
    meta: {
      nameRu: "APEKS AP30 Laser & AR Камеры",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Универсальный GNSS приемник с зеленым лазером до 120 м и двумя камерами.",
      specsRu: [
        "Зеленый лазер: 10–120 м (±8 мм + 5 мм/м)",
        "Две камеры: Визуальные промеры и AR-вынос",
        "Каналы: 1408 каналов, IMU 120°",
        "АКБ 7000 мА·ч • IP68, 750 г"
      ],
      analysisUz: "Magistral yo'l o'rtasidagi lyuk, daryo qirg'og'i yoki transformator podstansiyasi kabi xavfli nuqtalarni masofadan xavfsiz o'lchaydi.",
      analysisRu: "Позволяет снимать закрытые территории, ЛЭП и крутые склоны без захода на опасный участок.",
      gallery: ["/images/bot/gnss_apeks_ap30.jpg"]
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
      "AR kamera: 5 MP HD (ekranda real yer sathida 8 mm aniqlikda belgi)",
      "Displey: 0.96\" rangli OLED ekran + jismoniy tugmalar",
      "Kanallar: 1408 kanal • 120° kalibrlashsiz IMU",
      "Batareya: 7000 mA·soat (12–14 soat), IP67, 800 g"
    ],
    meta: {
      nameRu: "APEKS AP20AR (AR Видео-вынос)",
      categoryRu: "GNSS оборудование",
      shortDescRu: "GNSS приемник с нижней 5 МП AR камерой для скоростного визуального выноса точек.",
      specsRu: [
        "AR-камера: 5 МП HD с наложением меток (точность 8 мм)",
        "Дисплей: Цветной OLED 0.96\" + кнопки управления",
        "Каналы: 1408 каналов • IMU 120°",
        "АКБ 7000 мА·ч (12–14 ч), IP67, 800 г"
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
      "Portlar: Bluetooth, Wi-Fi, NFC, RS232, Type-C, SIM, UHF radio",
      "Batareya: 7000 mA·soat (15–18 soat), IP67, 800 g"
    ],
    meta: {
      nameRu: "APEKS AP20 IMU-RTK",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Классический компактный IMU-RTK приемник с OLED-экраном и автономностью до 18 часов.",
      specsRu: [
        "Каналы: 1408 каналов (Full GNSS + L-Band)",
        "Точность RTK: 8 мм + 1 ppm (H) / 15 мм + 1 ppm (V), фикс < 5 с",
        "IMU: До 120° без калибровки",
        "Связь: Bluetooth, Wi-Fi, NFC, RS232, Type-C, SIM, UHF",
        "АКБ 7000 мА·ч (до 18 ч), IP67, 800 г"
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
      "IMU: 120° kalibrlashsiz qiyalik kompensatsiyasi",
      "Aloqa: 4G SIM karta, Bluetooth, Wi-Fi, NFC, Type-C, UHF radio",
      "Himoya: IP67, ultra-yengil korpus"
    ],
    meta: {
      nameRu: "APEKS AP10 Компактный Ровер",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Ультракомпактный сетевой RTK ровер для ежедневной кадастровой съемки в сетях CORS.",
      specsRu: [
        "Каналы: 1408 каналов",
        "Точность RTK: 8 мм в плане, 15 мм по высоте",
        "IMU: До 120° без калибровки",
        "Связь: 4G SIM, Bluetooth, Wi-Fi, NFC, Type-C, UHF",
        "Защита: IP67, карманный форм-фактор"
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
    imageUrl: "/images/gnss-rtk.jpg",
    shortDesc: "Vexa va shtativsiz, smartfon bilan qo'lda tutib santimetrli GIS syomka qiluvchi portativ RTK moduli.",
    specs: [
      "Kanallar: 1408 kanal (GPS, GLONASS, Galileo, BeiDou, QZSS)",
      "RTK aniqlik: Gorizontal 2 sm + 1 ppm, Vertikal 3 sm + 1 ppm",
      "Initsializatsiya: Issiq start ≤ 3 s, Sovuq start ≤ 30 s",
      "Batareya: 1800 mA·soat (10+ soat), Type-C tezkor zaryad",
      "Aloqa: Bluetooth orqali Android smartfon/planshetga ulanish"
    ],
    meta: {
      nameRu: "APEKS APS1 Портативный Ручной RTK",
      categoryRu: "GNSS оборудование",
      shortDescRu: "Высокоточный ручной RTK модуль для ГИС-съемки прямо со смартфоном без вехи и штатива.",
      specsRu: [
        "Каналы: 1408 каналов",
        "Точность RTK: 2 см в плане, 3 см по высоте",
        "Батарея: 1800 мА·ч (>10 часов), порт Type-C",
        "Интерфейс: Подключение по Bluetooth к Android"
      ],
      analysisUz: "Gaz quvurlari, suv tarmoqlari, elektr simyog'ochlari va o'rmon xo'jaligi obyektlarini soniyalar ichida santimetr aniqlikda xaritaga tushiradi.",
      analysisRu: "Идеален для коммунальных служб, лесного фонда и сельского хозяйства для быстрой привязки объектов.",
      gallery: ["/images/gnss-rtk.jpg"]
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
    imageUrl: "",
    shortDesc: "To'liq fizik QWERTY klaviaturali, 9000 mA·soat batareyali IP68 dala kontrolleri.",
    specs: [
      "Ekran: 5.5\" IPS HD (720×1440), quyosh va qo'lqopda ishlaydi",
      "Klaviatura: To'liq fizik QWERTY + raqamli tugmalar",
      "Xotira: 8 yadroli 2.0 GHz, 4 GB RAM + 64 GB ROM, Android 11",
      "Batareya: 9 000 mA·soat (16–20 soat uzluksiz ish)",
      "Aloqa & Himoya: Dual-SIM 4G LTE, Wi-Fi, NFC, 13 MP kamera, IP68"
    ],
    meta: {
      nameRu: "Полевой контроллер Apeks CS3i",
      categoryRu: "Контроллеры и планшеты",
      shortDescRu: "Ударопрочный полевой контроллер с аппаратной QWERTY-клавиатурой и АКБ 9000 мА·ч (IP68).",
      specsRu: [
        "Дисплей: 5.5\" IPS HD, работа под солнцем и в перчатках",
        "Клавиатура: Аппаратная QWERTY клавиатура",
        "Память: 8 ядер 2.0 ГГц, 4/64 ГБ, Android 11",
        "Батарея: 9 000 мА·ч (16–20 часов работы)",
        "Защита: IP68, падения с 1.5 м на бетон"
      ],
      analysisUz: "Qishda qo'lqopni yechmasdan kod kiritish va 9000 mA·soat quvvat bilan kun bo'yi zaryadsiz ishlash imkonini beradi.",
      analysisRu: "Позволяет комфортно вводить пикеты зимой в перчатках и не садится на морозе.",
      gallery: []
    }
  },
  {
    id: "ctrl_cs5i",
    name: "Apeks CS5i Pro Kontroller",
    brand: "APEKS",
    category: "Kontroller va planshetlar",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "gnss",
    imageUrl: "",
    shortDesc: "Qualcomm Snapdragon 662 protsessori va 500 nit Full HD+ ekranga ega premium kontroller (420 g).",
    specs: [
      "Protsessor: Qualcomm Snapdragon 662 (8 yadroli 2.0 GHz)",
      "Ekran: 5.5\" Full HD+ (1920×1080), 401 ppi, 500 nit",
      "Xotira va OS: 4 GB RAM + 64 GB ROM, Android 12",
      "Aloqa: 4G LTE, 2.4G/5G Wi-Fi, Bluetooth 5.0, NFC",
      "Vazni: Atigi 420 gramm, IP68 (-20°C dan +65°C)"
    ],
    meta: {
      nameRu: "Контроллер Apeks CS5i Pro",
      categoryRu: "Контроллеры и планшеты",
      shortDescRu: "Премиальный контроллер на Qualcomm Snapdragon 662 с Full HD+ экраном 500 нит.",
      specsRu: [
        "Процессор: Qualcomm SDM 662 (8 ядер 2.0 ГГц)",
        "Экран: 5.5\" Full HD+ (1920×1080), яркость 500 нит",
        "Память и ОС: 4/64 ГБ, Android 12",
        "Связь: Wi-Fi 2.4/5G, Bluetooth 5.0, 4G LTE, NFC",
        "Вес: 420 г, защита IP68"
      ],
      analysisUz: "Snapdragon arxitekturasi yuz minglab nuqtali murakkab 3D BIM loyihalarni qotishlarsiz aylantirishni ta'minlaydi.",
      analysisRu: "Платформа Snapdragon исключает задержки при зумировании масштабных генеральных планов прямо на вехе.",
      gallery: []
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
    imageUrl: "",
    shortDesc: "8 dyuymli 400 nit ekran, 5G aloqa va o'rnatilgan GNSS RTK modulli sanoat plansheti.",
    specs: [
      "Ekran: 8\" sensorli LCD (1280×800), 400 nit yorqinlik",
      "Protsessor: Qualcomm SM4350 2.0 GHz 5G platformasi",
      "Xotira va OS: 6 GB RAM + 128 GB ROM, Android 13",
      "O'rnatilgan GNSS RTK moduli + 13 MP / 5 MP kameralar",
      "Aloqa: 5G, 4G, Bluetooth 5.1, Type-C"
    ],
    meta: {
      nameRu: "Планшет Apeks TS8i Pro 5G",
      categoryRu: "Контроллеры и планшеты",
      shortDescRu: "Защищенный 8-дюймовый полевой планшет с модемом 5G, Android 13 и встроенным RTK.",
      specsRu: [
        "Экран: 8\" (1280×800), яркость 400 нит",
        "Процессор: Qualcomm SM4350 2.0 ГГц с 5G",
        "Память и ОС: 6/128 ГБ, Android 13",
        "Интегрированный GNSS модуль + камеры 13/5 МП",
        "Связь: 5G/4G, Bluetooth 5.1, Wi-Fi"
      ],
      analysisUz: "8 dyuymli katta ekranda ortofotorejalar va 3D modellar kaftdek ko'rinadi, 5G esa fayllarni soniyada ofisga uzatadi.",
      analysisRu: "Большая рабочая область экрана ускоряет проверку чертежей и ортофотопланов в поле в разы.",
      gallery: []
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
    imageUrl: "",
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
      gallery: []
    }
  },
  {
    id: "ant_radio_adl35",
    name: "ADL35 Tashqi UHF Radio (35W)",
    brand: "APEKS",
    category: "GNSS antennalar & Radio",
    priceUsd: 0,
    status: "in_stock",
    featured: false,
    icon: "radar",
    imageUrl: "",
    shortDesc: "Tog'lar va chuqur karerlarda 30+ km masofaga signal uzatuvchi 35 Watt tashqi UHF radiomodem.",
    specs: [
      "Chastota: 410 – 470 MHz, 12.5 / 25 kHz kanal kengligi",
      "Chiqish quvvati: 5W / 10W / 20W / 35W sozlanuvchan",
      "Protokollar: TrimTalk, TrimMark3, Transparent, Satel",
      "Quvvat & Himoya: 9–16V DC, radiatorli korpus, IP67"
    ],
    meta: {
      nameRu: "Внешний радиомодем ADL35 (35W)",
      categoryRu: "GNSS антенны & Радио",
      shortDescRu: "Высокомощный внешний UHF радиомодем 35 Вт с дальностью до 30+ км для карьеров.",
      specsRu: [
        "Частоты: 410–470 МГц",
        "Мощность: Переключаемая 5 / 10 / 20 / 35 Вт",
        "Протоколы: TrimTalk, TrimMark3, Satel, South",
        "Питание и защита: 9–16 В DC, корпус IP67"
      ],
      analysisUz: "100+ metrlik karer chuqurliklari va adirlar ortida roverlar baza signalini yo'qotmasligini kafolatlaydi.",
      analysisRu: "Исключает срывы инициализации роверов в глубоких карьерах и на масштабных линейных объектах.",
      gallery: []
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
      "Lazer: 40 ta nur (905 nm Class 1), masofa 70 metrgacha",
      "Tezlik & Qamrov: 200 000 nuqta/sek • 360° × 59° ko'rish maydoni",
      "Aniqlik: Nisbiy 1 sm, mutlaq 5 sm",
      "Kameralar: 3x 2 MP Global Shutter (rangli RGB nuqtalar buluti)",
      "SLAM texnologiya: GPS siz podval, shaxta va tunnellarda ishlaydi"
    ],
    meta: {
      nameRu: "3D SLAM Сканер Ascan X1",
      categoryRu: "3D сканеры",
      shortDescRu: "Мобильный ручной 3D лазерный сканер (200 000 точек/сек, 70 м, RGB) для съемки в движении без GPS.",
      specsRu: [
        "Лазер: 40 лучей (905 нм), дальность до 70 м",
        "Скорость: 200 000 точек/сек, обзор 360° × 59°",
        "Точность: Относительная 1 см, абсолютная до 5 см",
        "Камеры: 3 RGB камеры с глобальным затвором",
        "SLAM: Работает без GPS под землей и внутри зданий"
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
    name: "BathS-3 Gidrografik Eholot Kema",
    brand: "APEKS",
    category: "Eholotlar",
    priceUsd: 0,
    status: "on_order",
    featured: false,
    icon: "radar",
    imageUrl: "",
    shortDesc: "Daryo va suv omborlari tubini avtopilotda xaritalovchi ikki antennali GNSS RTK eholot kateri.",
    specs: [
      "Korpus: 0.98×0.52 m Karbon + Kevlar, sayoz botish 8.5 sm, yuk 35 kg",
      "Motorlar: 2x 900W cho'tkasiz turbina (7 m/s tezlik)",
      "Avtonomlik: 2x 25 Ah batareya — 7 soat uzluksiz suzish",
      "Navigatsiya: Ikki antennali GNSS RTK + millimetrli eholot + avtopilot"
    ],
    meta: {
      nameRu: "Гидрографический дрон BathS-3",
      categoryRu: "Эхолоты",
      shortDescRu: "Беспилотный гидрографический комплекс из карбона и кевлара с RTK-навигацией и автопилотом.",
      specsRu: [
        "Корпус: 0.98×0.52 м (углепластик и кевлар), осадка 8.5 см",
        "Движители: 2 водомета по 900 Вт, скорость до 7 м/с",
        "Питание: До 7 часов непрерывной съемки",
        "Навигация: Двухантенный GNSS RTK + эхолот + автопилот"
      ],
      analysisUz: "Kuchli oqimli daryolar va zaharli sanoat havzalarida qayiqda xavf ostida suzmasdan qirg'oqdan avtopilotda batimetriya olish imkonini beradi.",
      analysisRu: "Исключает риск для жизни людей на бурных водоемах, формируя 3D карты глубин в автопилоте.",
      gallery: []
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
