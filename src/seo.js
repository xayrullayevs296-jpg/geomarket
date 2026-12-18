const GM_I18N = require("../public/i18n");

const SITE_URL = String(process.env.SITE_URL || "https://geo-market.uz")
  .trim()
  .replace(/\/+$/, "");

const SUPPORTED_LANGS = ["uz", "ru", "en", "zh", "tr"];

const OG_LOCALES = {
  uz: "uz_UZ",
  ru: "ru_RU",
  en: "en_US",
  zh: "zh_CN",
  tr: "tr_TR"
};

const LANG_BUTTON_LABELS = {
  uz: "O'Z",
  ru: "RU",
  en: "EN",
  tr: "TR",
  zh: "中文"
};

const LANG_NAMES = {
  uz: "O'zbekcha",
  ru: "Русский",
  en: "English",
  zh: "中文",
  tr: "Türkçe"
};

const FAVICON_HEAD_TAGS = [
  `  <link rel="icon" href="/favicon.ico" />`,
  `  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />`,
  `  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />`,
  `  <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />`,
  `  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />`
].join("\n");

const HOME_SEO = {
  uz: {
    title: "GEO-MARKET.UZ | GeoMarket — GPS, GNSS RTK, Taxeometr, Nivelir, 3D Skaner va LiDAR Dron | Geodeziya",
    description:
      "GeoMarket (GEO-MARKET.UZ) — O'zbekistonda geodezist va muhandislar uchun GPS / GNSS RTK priyomniklar, taxeometrlar, nivelirlar, 3D SLAM skanerlar, LiDAR va dron yechimlari rasmiy do'koni.",
    keywords:
      "gps, gnss, gnss rtk, taxeometr, nivelir, geodeziya, geodezist, 3d scaner, 3d skaner, lidar, dron, lidar dron, apeks gnss, ascan x1, geomarket, geo-market.uz, Toshkent, O'zbekiston",
    ogTitle: "GEO-MARKET.UZ | GPS, GNSS RTK, Taxeometr, Nivelir, 3D Skaner va LiDAR Dron",
    dirHeading: "Geodeziya <span>yo'nalishlari</span> va savol-javoblar",
    dirSub: "Har bir geodezik vazifa va uskunalar turi bo'yicha alohida katalog bo'limlari:",
    langLabel: "Sayt tillari:"
  },
  ru: {
    title: "GEO-MARKET.UZ | GeoMarket — GPS, GNSS RTK, Тахеометры, Нивелиры, 3D Сканеры, Лидар и Дроны в Узбекистане",
    description:
      "GeoMarket (GEO-MARKET.UZ) — официальный поставщик оборудования для геодезии в Узбекистане: GPS / GNSS приёмники APEKS, тахеометры, нивелиры, 3D SLAM сканеры, LiDAR и дроны.",
    keywords:
      "gps, gnss, gnss rtk, тахеометр, нивелир, геодезия, геодезист, 3d сканер, 3d scaner, лидар, lidar, дрон, лидар дрон, бпла, apeks gnss, geo-market.uz, Ташкент, Узбекистан",
    ogTitle: "GEO-MARKET.UZ | GPS, GNSS RTK, Тахеометры, Нивелиры, 3D Сканеры и Лидар Дроны",
    dirHeading: "Разделы <span>геодезического</span> каталога и FAQ",
    dirSub: "Перейдите в профильный раздел для подбора GPS/GNSS, тахеометров, нивелиров, 3D сканеров и LiDAR-дронов:",
    langLabel: "Языки сайта:"
  },
  en: {
    title: "GEO-MARKET.UZ | GeoMarket — GPS, GNSS RTK, Total Stations, Levels, 3D Scanners & LiDAR Drones",
    description:
      "GeoMarket (GEO-MARKET.UZ) — official geospatial & surveying equipment supplier in Uzbekistan: APEKS GPS / GNSS RTK receivers, Android total stations, optical levels, 3D SLAM scanners, and UAV LiDAR drones.",
    keywords:
      "gps, gnss, gnss rtk, total station, taxeometr, optical level, nivelir, geodesy, surveyor, geodeziya, 3d scanner, 3d scaner, lidar, drone, lidar drone, uav lidar, apeks gnss, uzbekistan",
    ogTitle: "GEO-MARKET.UZ | GPS, GNSS RTK, Total Stations, 3D Scanners & LiDAR Drones",
    dirHeading: "Geospatial <span>Categories</span> & FAQ",
    dirSub: "Browse specialized equipment categories for surveying, geodesy, 3D scanning, and UAV LiDAR mapping:",
    langLabel: "Languages:"
  },
  zh: {
    title: "GEO-MARKET.UZ | GeoMarket — GPS、GNSS RTK、全站仪、水准仪、三维激光扫描仪与无人机激光雷达",
    description:
      "GeoMarket (GEO-MARKET.UZ) — 乌兹别克斯坦专业测绘与地理空间装备官方供应商：APEKS GPS/GNSS RTK 接收机、安卓全站仪、水准仪、3D SLAM 激光扫描仪、无人机 LiDAR 测绘系统。",
    keywords:
      "gps, gnss, gnss rtk, 全站仪, 水准仪, 测绘仪器, 工程测量, 三维激光扫描仪, 3d scaner, 激光雷达, lidar, 无人机, 无人机激光雷达, apeks gnss, 乌兹别克斯坦, 塔什干",
    ogTitle: "GEO-MARKET.UZ | 乌兹别克斯坦 GPS、GNSS RTK、全站仪、水准仪与无人机激光雷达",
    dirHeading: "专业测绘 <span>设备分类</span> 与常见问题",
    dirSub: "按设备类型浏览 GPS/GNSS、全站仪、水准仪、三维激光扫描仪及无人机 LiDAR 系统：",
    langLabel: "语言切换："
  },
  tr: {
    title: "GEO-MARKET.UZ | GeoMarket — GPS, GNSS RTK, Total Station, Nivo, 3D Tarayıcı ve LiDAR Drone",
    description:
      "GeoMarket (GEO-MARKET.UZ) — Özbekistan'da harita ve jeodezi uzmanları için APEKS GPS / GNSS RTK alıcıları, Android total station, nivo, 3D SLAM tarayıcılar ve UAV LiDAR drone çözümleri.",
    keywords:
      "gps, gnss, gnss rtk, total station, taxeometr, nivo, nivelir, jeodezi, harita mühendisi, 3d tarayıcı, lidar, drone, lidar drone, apeks gnss, özbekistan",
    ogTitle: "GEO-MARKET.UZ | GPS, GNSS RTK, Total Station, 3D Tarayıcı ve LiDAR Drone",
    dirHeading: "Jeodezi <span>Kategorileri</span> ve SSS",
    dirSub: "GPS/GNSS, total station, nivo, 3D lazer tarayıcı ve UAV LiDAR çözümleri için özel katalog sayfaları:",
    langLabel: "Dil seçimi:"
  }
};

const HOME_FAQ = {
  uz: [
    {
      q: "O'zbekistonda GPS / GNSS RTK va geodeziya uskunalarini qanday tanlash mumkin?",
      a: "GEO-MARKET.UZ katalogida kadastr, qurilish va topografiya uchun 1408 kanalli APEKS GNSS RTK priyomniklari (AP80 Pro, AP60, AP40, MAX5+AP40), Android taxeometrlar (AM02i, AM02) va optik nivelirlar (APL32) rasmiy kafolat hamda amaliy o'qitish bilan taqdim etiladi."
    },
    {
      q: "3D skaner, LiDAR va dron (UAV LiDAR) yechimlari bormi?",
      a: "Ha. GPS signali yo'q bino ichi va yer osti obyektlari uchun Ascan X1 3D SLAM LiDAR skaneri (200 000 nuqta/sek), aerofotosyomka va LiDAR dron ishlari uchun esa PPK/RTK GNSS baza-rover tizimlari, TS8i Pro ortofotoplan plansheti hamda buyurtma asosidagi dron yechimlari mavjud."
    },
    {
      q: "Uskunalar Toshkent va viloyatlarga yetkazib beriladimi?",
      a: "Do'konimiz Toshkent shahri, Sergeli tumani, Yangi Sergeli ko'chasi, 9 manzilida joylashgan va O'zbekistonning barcha viloyatlariga yetkazib berish hamda dala demo-test xizmatini ko'rsatadi."
    },
    {
      q: "Taxeometr, nivelir va GNSS narxlarini qanday bilish mumkin?",
      a: "Har bir mahsulot sahifasida texnik xususiyatlar va +998 94 973-12-29 telefoni hamda Telegram (@Salohiddingeo1, @geomarketuz_bot) orqali tezkor narx olish tugmalari mavjud."
    }
  ],
  ru: [
    {
      q: "Какое геодезическое оборудование и GPS/GNSS приёмники доступны в Ташкенте?",
      a: "На GEO-MARKET.UZ представлены 1408-канальные GPS/GNSS RTK приёмники APEKS (AP80 Pro, AP60, AP40, MAX5+AP40), Android и оптические тахеометры (AM02i, AM02), а также нивелиры (APL32) с обучением и гарантией по Узбекистану."
    },
    {
      q: "Есть ли у вас 3D сканеры, LiDAR и решения для дронов (БПЛА)?",
      a: "Да: ручной 3D SLAM LiDAR сканер Ascan X1 (200 000 точек/сек), базовые GNSS RTK станции для PPK/RTK аэрофотосъёмки и LiDAR-дронов, планшет TS8i Pro с поддержкой ортофотопланов БПЛА и гидрографический дрон BathS-3."
    },
    {
      q: "Как проводится обучение геодезистов и доставка по Узбекистану?",
      a: "Наш офис находится в Ташкенте (Сергелийский район, ул. Янги Сергели, 9). Мы организуем бесплатный полевой тест-драйв, обучение работе с ПО ApekSurv CAD и доставку по всем регионам Узбекистана."
    },
    {
      q: "Как запросить коммерческое предложение на тахеометр, нивелир или GNSS?",
      a: "Оставьте заявку в форме на сайте или свяжитесь с инженером напрямую по телефону +998 94 973-12-29 и в Telegram (@Salohiddingeo1)."
    }
  ],
  en: [
    {
      q: "Which GPS / GNSS RTK receivers and surveying instruments are available in Uzbekistan?",
      a: "GEO-MARKET.UZ supplies 1408-channel APEKS GPS/GNSS RTK receivers (AP80 Pro, AP60, AP40, MAX5+AP40), Android and optical total stations (AM02i, AM02), and optical levels (APL32) with hands-on training and warranty."
    },
    {
      q: "Do you offer 3D laser scanners, LiDAR, and drone / UAV mapping solutions?",
      a: "Yes. We provide the Ascan X1 handheld 3D SLAM LiDAR scanner (200,000 pts/s), RTK/PPK GNSS base+rover kits for drone orthophoto and UAV LiDAR georeferencing, the TS8i Pro UAV tablet, and the BathS-3 unmanned hydrographic drone."
    },
    {
      q: "Where is GeoMarket located and do you support field demos?",
      a: "We operate from Tashkent (Sergeli district, Yangi Sergeli st., 9) and provide field demo testing and nationwide delivery across Uzbekistan."
    },
    {
      q: "How can surveyors get pricing and technical support?",
      a: "Call +998 94 973-12-29, message @Salohiddingeo1 or @geomarketuz_bot on Telegram, or submit a quote inquiry directly on any product page."
    }
  ],
  zh: [
    {
      q: "乌兹别克斯坦有哪些 GPS / GNSS RTK 和全站仪型号可供采购？",
      a: "GEO-MARKET.UZ 提供 APEKS 1408 通道 GPS/GNSS RTK 接收机（AP80 Pro、AP60、AP40、MAX5+AP40）、安卓智能全站仪（AM02i、AM02）及水准仪（APL32），均配有现场培训与官方质保。"
    },
    {
      q: "是否提供三维激光扫描仪、LiDAR 以及无人机测绘方案？",
      a: "是的。我们供应 Ascan X1 手持 3D SLAM 激光雷达扫描仪（20万点/秒）、用于无人机航测与机载 LiDAR 的 PPK/RTK GNSS 基准站方案、支持无人机正射影像的 TS8i Pro 平板及 BathS-3 无人测深船。"
    },
    {
      q: "公司在塔什干的地址与配送范围是什么？",
      a: "门店位于乌兹别克斯坦塔什干市谢尔盖利区 Yangi Sergeli 街 9 号，支持全国配送及实地样机演示测试。"
    },
    {
      q: "如何快速获取产品报价？",
      a: "可通过官网询价表单提交需求，或直接致电 +998 94 973-12-29、Telegram 联系 @Salohiddingeo1 获取实时报价。"
    }
  ],
  tr: [
    {
      q: "Özbekistan'da hangi GPS / GNSS RTK alıcıları ve harita cihazları mevcut?",
      a: "GEO-MARKET.UZ kataloğunda 1408 kanallı APEKS GPS/GNSS RTK alıcıları, Android total station modelleri (AM02i, AM02) ve optik nivolar (APL32) saha eğitimi ve resmi garantiyle sunulur."
    },
    {
      q: "3D lazer tarayıcı, LiDAR ve drone / UAV çözümleriniz var mı?",
      a: "Evet. Ascan X1 mobil 3D SLAM LiDAR tarayıcı (200.000 nokta/sn), drone ortofoto ve UAV LiDAR haritalama için RTK/PPK GNSS baz-rover sistemleri ve BathS-3 insansız hidrografi teknesi sunuyoruz."
    },
    {
      q: "Mağaza adresiniz neresi ve saha demosu yapıyor musunuz?",
      a: "Taşkent (Sergeli ilçesi, Yangi Sergeli sk., 9) merkezliyiz ve Özbekistan genelinde saha demo testi ile teslimat sağlıyoruz."
    },
    {
      q: "Fiyat teklifi ve teknik destek nasıl alınır?",
      a: "+998 94 973-12-29 numarasından, @Salohiddingeo1 Telegram hesabından veya ürün sayfalarındaki talep formundan anında fiyat alabilirsiniz."
    }
  ]
};

const SEO_CATEGORIES = [
  {
    slug: "gps-gnss-rtk",
    categories: ["GNSS uskunalari", "Kontroller va planshetlar", "GNSS antennalar & Radio"],
    image: "/images/bot/gnss_apeks_ap80_banner.jpg",
    i18n: {
      uz: {
        label: "GPS & GNSS RTK",
        title: "GPS va GNSS RTK priyomniklar — Geodeziya uskunalari | GEO-MARKET.UZ",
        desc: "O'zbekistonda geodezistlar uchun APEKS GPS va GNSS RTK rover-baza priyomniklari, lazerli AP80 Pro, ikki kamerali AP60 va 1408 kanalli tizimlar.",
        keywords: "gps, gnss, gnss rtk, geodeziya, geodezist, apeks gnss, ap80 pro, ap60, ap40, max5, toshkent gps",
        h1: "GPS VA GNSS RTK GEODEZIYA USKUNALARI",
        intro: "1408 kanalli ko'p chastotali GPS, GLONASS, BeiDou va Galileo signallarini qabul qiluvchi APEKS GNSS RTK rover, baza stansiyalari, dala kontrollerlari va UHF radio tizimlari."
      },
      ru: {
        label: "GPS и GNSS RTK",
        title: "GPS и GNSS RTK приёмники для геодезии в Узбекистане | GEO-MARKET.UZ",
        desc: "Купить GPS и GNSS RTK оборудование APEKS в Ташкенте: AP80 Pro с лазером, AP60 Vision, MAX5+AP40 база-ровер, контроллеры CS5i/TS8i для геодезистов.",
        keywords: "gps, gnss, gnss rtk, геодезия, геодезист, gps приёмник, apeks gnss, ташкент, узбекистан",
        h1: "GPS И GNSS RTK ПРИЁМНИКИ ДЛЯ ГЕОДЕЗИИ",
        intro: "Высокоточные 1408-канальные GPS/GNSS RTK комплексы (база и ровер), полевые контроллеры и внешние UHF-модемы APEKS для топографической съёмки, кадастра и строительства."
      },
      en: {
        label: "GPS & GNSS RTK",
        title: "GPS & GNSS RTK Receivers for Surveying in Uzbekistan | GEO-MARKET.UZ",
        desc: "APEKS 1408-channel GPS and GNSS RTK receivers, dual-camera AR/Vision rovers, field controllers, and base stations for geodesy and construction.",
        keywords: "gps, gnss, gnss rtk, geodesy, surveyor, rtk receiver, apeks gnss, uzbekistan",
        h1: "GPS & GNSS RTK SURVEYING RECEIVERS",
        intro: "Multi-constellation 1408-channel GPS, GLONASS, BeiDou, and Galileo RTK receivers, Android controllers, and base-rover systems engineered for field surveyors."
      },
      zh: {
        label: "GPS 与 GNSS RTK",
        title: "GPS 与 GNSS RTK 测量接收机 — 乌兹别克斯坦测绘设备 | GEO-MARKET.UZ",
        desc: "APEKS 1408 通道高精度 GPS / GNSS RTK 接收机、激光 AR 视觉放样 RTK、基站与手簿控制器。",
        keywords: "gps, gnss, gnss rtk, 测绘仪器, 工程测量, RTK接收机, 乌兹别克斯坦",
        h1: "GPS 与 GNSS RTK 高精度测绘接收机",
        intro: "支持 GPS、北斗、GLONASS、Galileo 全星座 1408 通道 GNSS RTK 接收机、基站电台及专业测量手簿与平板。"
      },
      tr: {
        label: "GPS ve GNSS RTK",
        title: "GPS ve GNSS RTK Alıcıları — Jeodezi Ekipmanları | GEO-MARKET.UZ",
        desc: "Özbekistan'da haritacılar için 1408 kanallı APEKS GPS ve GNSS RTK alıcıları, kontrol üniteleri ve UHF radyo sistemleri.",
        keywords: "gps, gnss, gnss rtk, jeodezi, harita mühendisi, apeks gnss",
        h1: "GPS VE GNSS RTK HARİTA ALICILARI",
        intro: "Yüksek hassasiyetli 1408 kanallı GPS/GNSS RTK alıcılar, baz-rover setler ve zorlu saha koşullarına uygun kontrol üniteleri."
      }
    }
  },
  {
    slug: "taxeometrlar",
    categories: ["Taxeometrlar"],
    image: "/images/bot/apeks_am02i_android.jpg",
    i18n: {
      uz: {
        label: "Taxeometrlar",
        title: "Taxeometrlar (Android va Optik Taxeometr) — Sotib olish | GEO-MARKET.UZ",
        desc: "O'zbekistonda geodezistlar uchun APEKS AM02i Android va AM02 elektron taxeometrlari: 2\" burchak aniqligi, 1000m reflektorizsiz o'lchov, rasmiy kafolat.",
        keywords: "taxeometr, elektron taxeometr, apeks am02, am02i android, geodeziya, geodezist, narxi",
        h1: "ELEKTRON VA ANDROID TAXEOMETRLAR",
        intro: "Qurilish, yo'lsozlik va muhandislik geodeziyasi uchun yuqori aniqlikdagi Android hamda klassik elektron taxeometrlar — bepul o'qitish va servis bilan."
      },
      ru: {
        label: "Тахеометры",
        title: "Тахеометры электронные и Android в Ташкенте и Узбекистане | GEO-MARKET.UZ",
        desc: "Электронные тахеометры APEKS AM02i Android и AM02 для геодезистов: точность 2\", безотражательный режим 1000 м, обучение и сервис.",
        keywords: "тахеометр, taxeometr, купить тахеометр, геодезия, геодезист, apeks am02i, ташкент",
        h1: "ЭЛЕКТРОННЫЕ И ANDROID ТАХЕОМЕТРЫ",
        intro: "Современные тахеометры с точностью 2\" и дальностью без отражателя до 1000 м для инженерной геодезии, разбивки и мониторинга."
      },
      en: {
        label: "Total Stations",
        title: "Android & Electronic Total Stations (Taxeometr) | GEO-MARKET.UZ",
        desc: "High-precision 2-second APEKS AM02i Android and AM02 total stations with 1000m reflectorless EDM for surveying and construction.",
        keywords: "total station, taxeometr, surveying instrument, geodesy, surveyor, apeks am02i",
        h1: "ANDROID & ELECTRONIC TOTAL STATIONS",
        intro: "2-second angular accuracy, 1000m reflectorless laser EDM, and Android CAD workflows built for modern surveyors and construction engineers."
      },
      zh: {
        label: "全站仪",
        title: "安卓智能与电子全站仪 — 工程测量仪器 | GEO-MARKET.UZ",
        desc: "APEKS AM02i 安卓智能全站仪与 AM02 电子全站仪：2″ 测角精度，1000 米免棱镜测距，支持 DXF 放样。",
        keywords: "全站仪, 安卓全站仪, 测绘仪器, 工程测量, taxeometr, total station",
        h1: "安卓智能全站仪与电子全站仪",
        intro: "具备 2″ 测角精度与 1000 米免棱镜测程的智能全站仪，助力建筑放样、隧道及精密工程测量。"
      },
      tr: {
        label: "Total Station",
        title: "Total Station ve Android Ölçüm Cihazları | GEO-MARKET.UZ",
        desc: "2\" açı hassasiyetli ve 1000m reflektörsüz ölçümlü APEKS AM02i Android ve AM02 total station modelleri.",
        keywords: "total station, taxeometr, jeodezi, harita mühendisi",
        h1: "ANDROID VE ELEKTRONİK TOTAL STATIONLAR",
        intro: "2\" hassasiyet ve 1000m reflektörsüz lazer ölçüm mesafesiyle inşaat ve mühendislik projeleri için profesyonel total stationlar."
      }
    }
  },
  {
    slug: "nivelirlar",
    categories: ["Nivelirlar"],
    image: "/images/bot/apeks_apl32.jpg",
    i18n: {
      uz: {
        label: "Nivelirlar",
        title: "Optik va geodezik nivelirlar — APEKS APL32 | GEO-MARKET.UZ",
        desc: "O'zbekistonda qurilish va geodezik ishlar uchun 32x karrali APEKS APL32 avtomatik kompensatorli optik nivelirlar rasmiy kafolat bilan.",
        keywords: "nivelir, optik nivelir, apeks apl32, geodeziya, geodezist, qurilish o'lchovi",
        h1: "GEODEZIK VA OPTIK NIVELIRLAR",
        intro: "Poydevor, yo'l qurilishi va balandlik belgilarini ko'chirish uchun 32× kattalashtirishga va magnitli dempfer kompensatoriga ega ishonchli nivelirlar."
      },
      ru: {
        label: "Нивелиры",
        title: "Оптические нивелиры для геодезии и строительства в Узбекистане | GEO-MARKET.UZ",
        desc: "Оптический нивелир APEKS APL32 (32x увеличение, автоматический компенсатор, IP54) с поверкой и гарантией в Ташкенте.",
        keywords: "нивелир, оптический нивелир, nivelir, геодезия, геодезист, apeks apl32, ташкент",
        h1: "ОПТИЧЕСКИЕ ГЕОДЕЗИЧЕСКИЕ НИВЕЛИРЫ",
        intro: "Надёжные 32-кратные оптические нивелиры с магнитно-демпферным компенсатором для строительных площадок и нивелирования трасс."
      },
      en: {
        label: "Optical Levels",
        title: "Optical & Surveying Auto Levels (Nivelir) | GEO-MARKET.UZ",
        desc: "32x magnification APEKS APL32 automatic optical level with magnetic damping compensator and IP54 weather protection.",
        keywords: "optical level, auto level, nivelir, surveying, geodesy, surveyor",
        h1: "OPTICAL SURVEYING LEVELS",
        intro: "Precision 32x automatic optical levels built for grading, foundation layout, and high-accuracy elevation transfer."
      },
      zh: {
        label: "水准仪",
        title: "光学自动安平水准仪 — APEKS APL32 | GEO-MARKET.UZ",
        desc: "32倍放大倍率 APEKS APL32 自动安平光学水准仪，磁阻尼补偿器与 IP54 防护，适用于高精度高程测量。",
        keywords: "水准仪, 光学水准仪, 测绘仪器, nivelir, optical level",
        h1: "高精度自动安平光学水准仪",
        intro: "配备 32 倍光学镜头与磁阻尼自动补偿器的专业水准仪，满足建筑施工与道路高程测量需求。"
      },
      tr: {
        label: "Nivolar",
        title: "Optik Nivo ve Otomatik Nivo Cihazları | GEO-MARKET.UZ",
        desc: "32x büyütmeli ve manyetik sönümlemeli APEKS APL32 otomatik optik nivo cihazları.",
        keywords: "nivo, nivelir, optik nivo, jeodezi",
        h1: "OPTİK VE OTOMATİK NİVOLAR",
        intro: "Şantiye ve kot ölçüm işleri için 32x büyütmeli, darbe ve toza dayanıklı optik nivo çözümleri."
      }
    }
  },
  {
    slug: "3d-skaner-lidar",
    categories: ["3D skanerlar"],
    image: "/images/bot/ascan_x1_banner.jpg",
    i18n: {
      uz: {
        label: "3D Skaner & LiDAR",
        title: "3D Lazer Skaner va SLAM LiDAR — Ascan X1 | GEO-MARKET.UZ",
        desc: "GPS signali yo'q joylarda ham ishlovchi Ascan X1 mobil 3D SLAM lazer skaneri (200 000 nuqta/sek, RGB LiDAR) — BIM, kon va arxitektura uchun.",
        keywords: "3d scaner, 3d skaner, lidar, slam skaner, lazer skaner, ascan x1, geodeziya, bim",
        h1: "3D LAZER SKANERLAR VA SLAM LIDAR",
        intro: "Piyoda yurgan holda sekundiga 200 000 nuqta va 3 ta RGB kamera bilan rangli nuqtalar bulutini yaratuvchi mobil 3D SLAM LiDAR skaner tizimlari."
      },
      ru: {
        label: "3D Сканеры и LiDAR",
        title: "3D лазерный сканер и SLAM LiDAR в Узбекистане — Ascan X1 | GEO-MARKET.UZ",
        desc: "Мобильный 3D SLAM LiDAR сканер Ascan X1 (200 000 точек/сек, 3 RGB камеры) для съёмки зданий, шахт и тоннелей без GPS.",
        keywords: "3d сканер, 3d scaner, лидар, lidar, slam сканер, лазерное сканирование, ascan x1",
        h1: "3D ЛАЗЕРНЫЕ СКАНЕРЫ И SLAM LIDAR",
        intro: "Ручное 3D лазерное сканирование без штатива и GPS: 40-лучевой LiDAR (70 м), скорость 200 000 точек/сек и цветное RGB-облако для BIM и маркшейдерии."
      },
      en: {
        label: "3D Scanners & LiDAR",
        title: "Handheld 3D Laser Scanners & SLAM LiDAR — Ascan X1 | GEO-MARKET.UZ",
        desc: "Capture 200,000 pts/sec colorized RGB point clouds without GPS using the Ascan X1 3D SLAM LiDAR scanner for BIM, mining, and architecture.",
        keywords: "3d scanner, 3d scaner, lidar, slam lidar, laser scanner, point cloud, ascan x1",
        h1: "3D LASER SCANNERS & SLAM LIDAR",
        intro: "Walk-and-scan mobile 3D SLAM LiDAR technology with 40 laser channels, 70m range, and triple RGB cameras for rapid BIM and underground mapping."
      },
      zh: {
        label: "三维激光扫描仪",
        title: "手持三维激光扫描仪与 SLAM LiDAR — Ascan X1 | GEO-MARKET.UZ",
        desc: "无需 GPS 与脚架，每秒 20 万点真彩色 RGB 点云采集：Ascan X1 40 线 3D SLAM 激光雷达扫描仪。",
        keywords: "三维激光扫描仪, 3d scaner, 激光雷达, lidar, SLAM扫描仪, ascan x1",
        h1: "三维激光扫描仪与移动 SLAM LiDAR",
        intro: "支持无 GPS 室内、地下室、隧道与矿井高速三维建图的便携式 40 线激光雷达扫描仪（20万点/秒）。"
      },
      tr: {
        label: "3D Tarayıcı & LiDAR",
        title: "3D Lazer Tarayıcı ve Mobil SLAM LiDAR — Ascan X1 | GEO-MARKET.UZ",
        desc: "GPS sinyali olmadan saniyede 200.000 nokta ve RGB renkli nokta bulutu üreten Ascan X1 3D SLAM LiDAR tarayıcı.",
        keywords: "3d tarayıcı, 3d scaner, lidar, slam tarayıcı, ascan x1",
        h1: "3D LAZER TARAYICILAR VE SLAM LIDAR",
        intro: "BIM, mimari rölöve ve madencilik için sehpasız yürüyerek ölçüm yapan mobil 3D SLAM LiDAR tarama çözümleri."
      }
    }
  },
  {
    slug: "dron-lidar-uav",
    productIds: ["scan_ascan_x1", "eholot_baths3", "ctrl_ts8i", "gnss_max5_ap40", "gnss_ap80_pro"],
    image: "/images/uav-lidar.jpg",
    i18n: {
      uz: {
        label: "Dron & LiDAR Dron",
        title: "LiDAR Dron, UAV Aerofotosyomka va Geodezik Dron Yechimlari | GEO-MARKET.UZ",
        desc: "O'zbekistonda geodezik dron va LiDAR dron ishlari uchun komplektlar: 3D SLAM LiDAR (Ascan X1), dron PPK/RTK GNSS baza-roverlari, UAV ortofotoplan plansheti va BathS-3 avtonom gidrografik dron.",
        keywords: "dron, lidar dron, geodezik dron, uav lidar, aerofotosyomka, ortofotoplan, gnss baza dron, 3d lidar, baths-3",
        h1: "DRON, LIDAR DRON VA UAV GEODEZIYA YECHIMLARI",
        intro: "Havo va yer usti LiDAR skanerlash, dron aerofotosyomkasi uchun PPK/RTK GNSS baza-rover stansiyalari, TS8i Pro ortofotoplan kontrolleri hamda suv havzalarini xaritalovchi BathS-3 avtonom gidrografik droni. Maxsus UAV LiDAR komplektlari buyurtma asosida yetkazib beriladi."
      },
      ru: {
        label: "Дроны и LiDAR Дрон",
        title: "Лидар дроны, БПЛА для геодезии и аэросъёмки в Узбекистане | GEO-MARKET.UZ",
        desc: "Решения для БПЛА и лидар-дронов в Узбекистане: 3D SLAM LiDAR Ascan X1, базовые станции GNSS RTK/PPK для дронов, планшет TS8i Pro для ортофотопланов и водный дрон BathS-3.",
        keywords: "дрон, лидар дрон, бпла геодезия, lidar, аэрофотосъёмка, ортофотоплан, gns rtk база для дрона, baths-3",
        h1: "ДРОНЫ, ЛИДАР ДРОНЫ И БПЛА ДЛЯ ГЕОДЕЗИИ",
        intro: "Комплексные геодезические решения для аэросъёмки и 3D-картографирования: LiDAR-сканер Ascan X1, наземные базовые станции GNSS RTK/PPK для точной привязки маршрутов дрона, планшет TS8i Pro с ортофотопланами БПЛА и беспилотный гидрографический дрон BathS-3."
      },
      en: {
        label: "Drones & UAV LiDAR",
        title: "LiDAR Drones, UAV Photogrammetry & Surveying Drone Solutions | GEO-MARKET.UZ",
        desc: "Surveying drone & UAV LiDAR solutions in Uzbekistan: Ascan X1 3D SLAM LiDAR, RTK/PPK GNSS base+rover kits for drone mapping, UAV orthophoto controller TS8i Pro, and BathS-3 autonomous USV drone.",
        keywords: "drone, lidar drone, uav lidar, survey drone, dron, lidar dron, uav mapping, ppk rtk base, uzbekistan",
        h1: "SURVEYING DRONES & UAV LIDAR SOLUTIONS",
        intro: "Integrated surveying workflows for aerial & autonomous mapping: 3D SLAM LiDAR scanning (Ascan X1), GNSS RTK/PPK base stations for drone PPK/RTK trajectory correction, TS8i Pro UAV orthophoto field tablets, and the BathS-3 autonomous hydrographic USV drone."
      },
      zh: {
        label: "无人机与机载 LiDAR",
        title: "无人机测绘、机载 LiDAR 与无人船测量系统 | GEO-MARKET.UZ",
        desc: "乌兹别克斯坦无人机航测与激光雷达方案：Ascan X1 3D SLAM 激光雷达、无人机 RTK/PPK 地面基准站、支持正射影像的 TS8i Pro 平板及 BathS-3 无人测深船。",
        keywords: "无人机, 机载激光雷达, 无人机测绘, lidar drone, uav lidar, 测绘无人机, 正射影像",
        h1: "测绘无人机、机载 LIDAR 与无人测量方案",
        intro: "覆盖航空航测与无人测绘全流程：Ascan X1 三维 SLAM 激光雷达、用于无人机 PPK/RTK 高精度定位的 GNSS 基准站与移动站、支持无人机正射影像的 TS8i Pro 大屏平板及 BathS-3 自动驾驶测深无人船。"
      },
      tr: {
        label: "Drone ve LiDAR Drone",
        title: "LiDAR Drone, İHA Fotogrametri ve Harita Drone Çözümleri | GEO-MARKET.UZ",
        desc: "Özbekistan'da İHA ve LiDAR drone haritalama sistemleri: Ascan X1 3D SLAM LiDAR, drone RTK/PPK GNSS baz istasyonları, TS8i Pro ortofoto tablet ve BathS-3 insansız tekne.",
        keywords: "drone, lidar drone, harita dronu, uav lidar, fotogrametri",
        h1: "DRONE, LIDAR DRONE VE İHA HARİTALAMA",
        intro: "İHA ortofoto ve LiDAR projeleri için RTK/PPK GNSS baz istasyonları, Ascan X1 3D SLAM LiDAR tarayıcı, TS8i Pro saha tableti ve BathS-3 otonom hidrografi dronu."
      }
    }
  },
  {
    slug: "geodeziya-aksessuarlar",
    categories: ["Geodezik aksessuarlar", "Eholotlar"],
    image: "/images/bot/at60w_tripod_full.jpg",
    i18n: {
      uz: {
        label: "Aksessuarlar & Eholot",
        title: "Geodezik Aksessuarlar: Shtativ, Prizma, Vexa va Eholot | GEO-MARKET.UZ",
        desc: "Geodezistlar uchun Leica prizmalar (GPR111, GPR121, GMP111), Topcon prizma, og'ir shtativlar (AT60W, AT40L), 2.2m karbon vexa va gidrografik eholot.",
        keywords: "geodeziya aksessuarlar, shtativ, prizma, leica gpr111, vexa, treger, geodezist, eholot",
        h1: "GEODEZIK AKSESSUARLAR VA GIDROGRAFIK EHOLOTLAR",
        intro: "Taxeometr va GNSS priyomniklar bilan to'liq mos tushuvchi Leica/Topcon prizmalar, og'ir yog'och va alyumin shtativlar, karbon vexalar hamda BathS-3 eholoti."
      },
      ru: {
        label: "Аксессуары и Эхолоты",
        title: "Геодезические аксессуары (штативы, призмы, вехи) и эхолоты | GEO-MARKET.UZ",
        desc: "Призмы Leica GPR111/GPR121/GMP111, штативы AT60W и AT40L, карбоновые вехи, трегеры и гидрографический дрон-эхолот BathS-3 в Ташкенте.",
        keywords: "геодезические аксессуары, штатив, призма leica, веха, трегер, эхолот, геодезия",
        h1: "ГЕОДЕЗИЧЕСКИЕ АКСЕССУАРЫ И ЭХОЛОТЫ",
        intro: "Профессиональные отражательные призмы, тяжелые деревянные и алюминиевые штативы, карбоновые вехи 2.2 м, трегеры и гидрографические комплексы."
      },
      en: {
        label: "Accessories & USV",
        title: "Surveying Accessories: Prisms, Tripods, Poles & Echo Sounder | GEO-MARKET.UZ",
        desc: "Leica GPR111/GPR121/GMP111 prisms, heavy-duty wooden and aluminum tripods, 2.2m carbon poles, tribrachs, and BathS-3 hydrographic echo sounder.",
        keywords: "surveying accessories, leica prism, tripod, carbon pole, tribrach, echo sounder, geodesy",
        h1: "SURVEYING ACCESSORIES & HYDROGRAPHIC USV",
        intro: "Field-proven Leica and Topcon compatible prisms, heavy-duty survey tripods, carbon GNSS poles, optical tribrachs, and autonomous bathymetry echo sounders."
      },
      zh: {
        label: "测绘配件与测深仪",
        title: "测绘配件：棱镜、重型脚架、碳纤维对中杆与无人测深船 | GEO-MARKET.UZ",
        desc: "徕卡 GPR111/GPR121/GMP111 棱镜、AT60W 木脚架、2.2米碳纤维对中杆、基座与 BathS-3 无人测深船。",
        keywords: "测绘配件, 棱镜, 三脚架, 对中杆, 基座, 测深船, 测绘",
        h1: "专业测绘配件与水域测深系统",
        intro: "全系列兼容徕卡/拓普康的全站仪棱镜、重型木质及铝合金三脚架、碳纤维对中杆、光学基座及 BathS-3 水域测绘无人船。"
      },
      tr: {
        label: "Aksesuar & İskandil",
        title: "Harita Aksesuarları: Prizma, Sehpa, Jalon ve İskandil | GEO-MARKET.UZ",
        desc: "Leica prizmalar, ağır tip ahşap/alüminyum sehpalar, karbon jalonlar, tribrah ve BathS-3 hidrografi teknesi.",
        keywords: "harita aksesuarları, leica prizma, sehpa, jalon, jeodezi",
        h1: "JEODEZİK AKSESUARLAR VE HİDROGRAFİ",
        intro: "Total station ve GNSS alıcıları için yüksek hassasiyetli prizma, sehpa, karbon jalon, tribrah ve otonom batimetri çözümleri."
      }
    }
  }
];

function escHtml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escXml(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function normalizeLang(raw) {
  const s = String(raw || "").trim().toLowerCase();
  return SUPPORTED_LANGS.includes(s) ? s : "uz";
}

function langPrefix(lang) {
  const l = normalizeLang(lang);
  return l === "uz" ? "" : `/${l}`;
}

function localizedPath(lang, subPath) {
  const clean = subPath.startsWith("/") ? subPath : `/${subPath}`;
  if (clean === "/") return langPrefix(lang) ? `${langPrefix(lang)}/` : "/";
  return `${langPrefix(lang)}${clean}`;
}

function absUrl(relOrAbs) {
  const s = String(relOrAbs || "").trim();
  if (!s) return `${SITE_URL}/images/bot/gnss_apeks_ap80_banner.jpg`;
  if (/^https?:\/\//i.test(s)) return s;
  return `${SITE_URL}${s.startsWith("/") ? "" : "/"}${s}`;
}

function productUrl(id, lang = "uz") {
  return `${SITE_URL}${localizedPath(lang, `/mahsulot/${encodeURIComponent(String(id || ""))}`)}`;
}

function categoryUrl(slug, lang = "uz") {
  return `${SITE_URL}${localizedPath(lang, `/uskunalar/${encodeURIComponent(String(slug || ""))}`)}`;
}

function buildHreflangLinks(subPath) {
  const links = SUPPORTED_LANGS.map(
    (l) => `  <link rel="alternate" hreflang="${l}" href="${escHtml(SITE_URL + localizedPath(l, subPath))}" />`
  );
  links.push(`  <link rel="alternate" hreflang="x-default" href="${escHtml(SITE_URL + localizedPath("uz", subPath))}" />`);
  return links.join("\n");
}

function buildVerificationAndAnalytics() {
  const tags = [
    `<meta name="google-site-verification" content="BJUZRpQ63aw8L3LS3qFprs1FbmbCV22AWFKuhf78yxk" />`
  ];
  const rawYv = String(process.env.YANDEX_VERIFICATION || "").trim();
  const yvMatch = rawYv.match(/content=["']([a-zA-Z0-9_-]{8,128})["']/i);
  const yandexVerif = yvMatch ? yvMatch[1] : rawYv;
  if (/^[a-zA-Z0-9_-]{8,128}$/.test(yandexVerif)) {
    tags.push(`<meta name="yandex-verification" content="${escHtml(yandexVerif)}" />`);
  }
  const rawBv = String(process.env.BING_VERIFICATION || "").trim();
  const bvMatch = rawBv.match(/content=["']([a-zA-Z0-9_-]{8,128})["']/i);
  const bingVerif = bvMatch ? bvMatch[1] : rawBv;
  if (/^[a-zA-Z0-9_-]{8,128}$/.test(bingVerif)) {
    tags.push(`<meta name="msvalidate.01" content="${escHtml(bingVerif)}" />`);
  }
  const metrikaRaw = String(process.env.YANDEX_METRIKA_ID || "").trim();
  const ymMatch = metrikaRaw.match(/(?:^|ym\(|watch\/)(\d{5,12})\b/);
  if (ymMatch) {
    const metrikaId = ymMatch[1];
    tags.push(`<script type="text/javascript">(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return;}}k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${metrikaId},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});</script>`);
    tags.push(`<noscript><div><img src="https://mc.yandex.ru/watch/${metrikaId}" style="position:absolute; left:-9999px;" alt="" /></div></noscript>`);
  }
  return tags.join("\n  ");
}

function locUi(lang) {
  const l = normalizeLang(lang);
  return GM_I18N.UI[l] || GM_I18N.UI.uz;
}

function locCatLabel(category, lang) {
  const l = normalizeLang(lang);
  const map = GM_I18N.CATEGORY_LABELS && GM_I18N.CATEGORY_LABELS[category];
  return (map && map[l]) || category;
}

function locProduct(p, lang) {
  const l = normalizeLang(lang);
  const tr = GM_I18N.PRODUCTS && GM_I18N.PRODUCTS[p.id] && GM_I18N.PRODUCTS[p.id][l];
  if (l === "ru") {
    return {
      name: p.meta?.nameRu || (tr && tr.name) || p.name,
      category: locCatLabel(p.category, "ru") || p.meta?.categoryRu || p.category,
      shortDesc: p.meta?.shortDescRu || (tr && tr.shortDesc) || p.shortDesc,
      specs: (Array.isArray(p.meta?.specsRu) && p.meta.specsRu.length ? p.meta.specsRu : tr?.specs || p.specs) || [],
      analysis: p.meta?.analysisRu || (tr && tr.analysis) || p.meta?.analysisUz || ""
    };
  }
  if (l === "uz") {
    return {
      name: p.name,
      category: p.category,
      shortDesc: p.shortDesc,
      specs: Array.isArray(p.specs) ? p.specs : [],
      analysis: p.meta?.analysisUz || ""
    };
  }
  return {
    name: (tr && tr.name) || p.name,
    category: locCatLabel(p.category, l),
    shortDesc: (tr && tr.shortDesc) || p.shortDesc,
    specs: (tr && Array.isArray(tr.specs) && tr.specs.length ? tr.specs : p.specs) || [],
    analysis: (tr && tr.analysis) || p.meta?.analysisUz || ""
  };
}

function cleanSettingsEmail(settings) {
  const raw = String((settings && settings.email) || "").trim();
  return raw === "info@geo-market.uz" ? "" : raw;
}

function buildOrgAndWebsiteGraph(lang, settings) {
  const l = normalizeLang(lang);
  const s = settings || {};
  const email = cleanSettingsEmail(s);
  const sameAs = [s.telegram, s.botUrl].filter((u) => /^https?:\/\//i.test(String(u || "")));
  const org = {
    "@type": "Store",
    "@id": `${SITE_URL}/#organization`,
    name: "GEO-MARKET.UZ",
    alternateName: ["GeoMarket", "Geo-Market", "Geomarket.uz", "Geo-Market.uz", "GEO-MARKET"],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/images/bot/gnss_apeks_ap80_banner.jpg`,
    description: HOME_SEO[l].description,
    telephone: s.phone || "+998 94 973-12-29",
    ...(email ? { email } : {}),
    areaServed: { "@type": "Country", name: "Uzbekistan" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sergeli tumani, Yangi Sergeli ko'chasi, 9",
      addressLocality: "Tashkent",
      addressRegion: "Toshkent",
      addressCountry: "UZ"
    },
    knowsLanguage: SUPPORTED_LANGS,
    sameAs
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "GEO-MARKET.UZ",
    alternateName: ["GeoMarket", "Geo-Market", "Geomarket.uz", "Geo-Market.uz"],
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: SUPPORTED_LANGS,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
  return { org, website };
}

function buildRobotsTxt(adminPath) {
  const cleanAdmin = String(adminPath || "/boshqaruv-x94k").trim();
  return [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin",
    `Disallow: ${cleanAdmin}`,
    "",
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    ""
  ].join("\n");
}

function buildXmlAlternates(subPath) {
  const lines = SUPPORTED_LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${escXml(SITE_URL + localizedPath(l, subPath))}" />`
  );
  lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(SITE_URL + localizedPath("uz", subPath))}" />`);
  return lines.join("\n");
}

function buildSitemapXml(products) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [];

  for (const lang of SUPPORTED_LANGS) {
    urls.push(
      `  <url>\n    <loc>${escXml(SITE_URL + localizedPath(lang, "/"))}</loc>\n${buildXmlAlternates("/")}\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>${lang === "uz" ? "1.0" : "0.95"}</priority>\n  </url>`
    );
  }

  for (const cat of SEO_CATEGORIES) {
    const sub = `/uskunalar/${encodeURIComponent(cat.slug)}`;
    for (const lang of SUPPORTED_LANGS) {
      urls.push(
        `  <url>\n    <loc>${escXml(categoryUrl(cat.slug, lang))}</loc>\n${buildXmlAlternates(sub)}\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.9</priority>\n  </url>`
      );
    }
  }

  for (const p of products || []) {
    const sub = `/mahsulot/${encodeURIComponent(String(p.id || ""))}`;
    for (const lang of SUPPORTED_LANGS) {
      const lp = locProduct(p, lang);
      const imgXml = p.imageUrl
        ? `\n    <image:image>\n      <image:loc>${escXml(absUrl(p.imageUrl))}</image:loc>\n      <image:title>${escXml(lp.name)}</image:title>\n    </image:image>`
        : "";
      urls.push(
        `  <url>\n    <loc>${escXml(productUrl(p.id, lang))}</loc>\n${buildXmlAlternates(sub)}\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>${imgXml}\n  </url>`
      );
    }
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    "</urlset>",
    ""
  ].join("\n");
}

function buildHomeJsonLd(products, settings, lang = "uz") {
  const l = normalizeLang(lang);
  const { org, website } = buildOrgAndWebsiteGraph(l, settings);
  const itemList = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#catalog`,
    name: HOME_SEO[l].ogTitle,
    numberOfItems: (products || []).length,
    itemListElement: (products || []).map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: productUrl(p.id, l),
      name: locProduct(p, l).name
    }))
  };
  const faqPage = {
    "@type": "FAQPage",
    mainEntity: (HOME_FAQ[l] || HOME_FAQ.uz).map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a }
    }))
  };

  return `<script type="application/ld+json">${safeJsonLd({
    "@context": "https://schema.org",
    "@graph": [website, org, itemList, faqPage]
  })}</script>`;
}

function buildHomeHeadMeta({ lang, products, settings }) {
  const l = normalizeLang(lang);
  const seo = HOME_SEO[l] || HOME_SEO.uz;
  const canon = `${SITE_URL}${localizedPath(l, "/")}`;
  const ogImg = `${SITE_URL}/images/bot/gnss_apeks_ap80_banner.jpg`;
  return [
    `<title>${escHtml(seo.title)}</title>`,
    `  <meta name="description" content="${escHtml(seo.description)}" />`,
    `  <meta name="keywords" content="${escHtml(seo.keywords)}" />`,
    `  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `  ${buildVerificationAndAnalytics()}`,
    `  <link rel="canonical" href="${escHtml(canon)}" />`,
    buildHreflangLinks("/"),
    FAVICON_HEAD_TAGS,
    `  <meta property="og:type" content="website" />`,
    `  <meta property="og:locale" content="${escHtml(OG_LOCALES[l] || "uz_UZ")}" />`,
    `  <meta property="og:title" content="${escHtml(seo.ogTitle)}" />`,
    `  <meta property="og:description" content="${escHtml(seo.description)}" />`,
    `  <meta property="og:url" content="${escHtml(canon)}" />`,
    `  <meta property="og:site_name" content="GEO-MARKET.UZ (GeoMarket)" />`,
    `  <meta property="og:image" content="${escHtml(ogImg)}" />`,
    `  <meta name="twitter:card" content="summary_large_image" />`,
    `  <meta name="twitter:title" content="${escHtml(seo.ogTitle)}" />`,
    `  <meta name="twitter:description" content="${escHtml(seo.description)}" />`,
    `  <meta name="twitter:image" content="${escHtml(ogImg)}" />`,
    `  ${buildHomeJsonLd(products, settings, l)}`
  ].join("\n");
}

function renderSsrHero(lang = "uz") {
  const l = normalizeLang(lang);
  const ui = locUi(l);
  const slide = (GM_I18N.HERO_SLIDES && GM_I18N.HERO_SLIDES[0]) || null;
  if (!slide) return "";
  const content = slide[l] || slide.uz;
  return `<div class="hero-slide active">
      <div class="hero-slide-grid">
        <div>
          <span class="hero-kicker">${escHtml(content.kicker)}</span>
          <h2 class="hero-slide-title">${escHtml(content.title)}</h2>
          <p class="hero-slide-sub">${escHtml(content.sub)}</p>
          <div class="hero-spec-list">
            ${(content.specs || []).map((sp) => `<span class="hero-spec-chip">${escHtml(sp)}</span>`).join("")}
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <a href="#catalog" class="btn-pill btn-pill-primary">${escHtml(ui.heroBtnCatalog)}</a>
            <a href="#order" class="btn-pill btn-pill-dark">${escHtml(ui.heroBtnInquiry)}</a>
          </div>
        </div>
        <div class="hero-media-box">
          <img src="${escHtml(slide.img)}" alt="${escHtml(content.title)}" />
        </div>
      </div>
    </div>`;
}

function renderSsrProducts(products, lang = "uz") {
  const l = normalizeLang(lang);
  const ui = locUi(l);
  return (products || [])
    .map((p) => {
      const lp = locProduct(p, l);
      const href = localizedPath(l, `/mahsulot/${encodeURIComponent(p.id)}`);
      const media = p.imageUrl
        ? `<img src="${escHtml(p.imageUrl)}" alt="${escHtml(lp.name)}" loading="lazy" />`
        : "";
      const topBadge = p.featured ? `<span class="product-top-badge">${escHtml(ui.featured)}</span>` : "";
      const specPills = (Array.isArray(lp.specs) ? lp.specs : [])
        .slice(0, 2)
        .map((sp) => `<span class="spec-pill">${escHtml(sp.length > 36 ? sp.slice(0, 34) + "..." : sp)}</span>`)
        .join("");

      return `<article class="product-card">
        <div class="product-media">
          ${topBadge}
          <span class="product-cat-badge">${escHtml(lp.category)}</span>
          ${media}
        </div>
        <div class="product-body">
          <div>
            <div class="product-brand">${escHtml(p.brand)}</div>
            <h3 class="product-title"><a href="${escHtml(href)}">${escHtml(lp.name)}</a></h3>
            <p class="product-desc">${escHtml(lp.shortDesc)}</p>
            ${specPills ? `<div class="spec-pills">${specPills}</div>` : ""}
          </div>
          <div>
            <div class="card-actions" style="margin-top:12px;">
              <a href="${escHtml(href)}" class="btn btn-teal btn-sm">${escHtml(ui.btnDetail)}</a>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("\n");
}

function renderSeoDirectory(lang = "uz", activeSlug = "") {
  const l = normalizeLang(lang);
  const seo = HOME_SEO[l] || HOME_SEO.uz;
  const faqs = HOME_FAQ[l] || HOME_FAQ.uz;

  const catLinks = SEO_CATEGORIES.map((c) => {
    const cLoc = c.i18n[l] || c.i18n.uz;
    const href = localizedPath(l, `/uskunalar/${c.slug}`);
    const active = c.slug === activeSlug ? " active" : "";
    return `<a href="${escHtml(href)}" class="seo-pill-link${active}">${escHtml(cLoc.label)}</a>`;
  }).join("\n        ");

  const faqHtml = faqs
    .map(
      (f) => `<article class="faq-card">
          <h3>${escHtml(f.q)}</h3>
          <p>${escHtml(f.a)}</p>
        </article>`
    )
    .join("\n        ");

  const langLinks = SUPPORTED_LANGS.map((ln) => {
    const href = localizedPath(ln, activeSlug ? `/uskunalar/${activeSlug}` : "/");
    const cls = ln === l ? " active" : "";
    return `<a href="${escHtml(href)}" class="seo-pill-link${cls}" hreflang="${ln}">${escHtml(LANG_NAMES[ln])}</a>`;
  }).join("\n        ");

  return `<section class="seo-directory" aria-label="${escHtml(seo.dirHeading.replace(/<[^>]+>/g, ""))}">
    <div class="container">
      <div class="section-title-center" style="margin-bottom:24px;">
        <h2>${seo.dirHeading}</h2>
        <p>${escHtml(seo.dirSub)}</p>
      </div>
      <div class="seo-cat-pills">
        ${catLinks}
      </div>
      <div class="faq-grid">
        ${faqHtml}
      </div>
      <div class="seo-lang-bar">
        <strong>${escHtml(seo.langLabel)}</strong>
        ${langLinks}
      </div>
    </div>
  </section>`;
}

function applyStaticTemplateLocalization(html, lang) {
  const l = normalizeLang(lang);
  const t = locUi(l);
  let out = html;

  if (l !== "uz") {
    out = out
      .replace('<button type="button" class="lang-btn active" data-lang="uz">', '<button type="button" class="lang-btn" data-lang="uz">')
      .replace(`<button type="button" class="lang-btn" data-lang="${l}">`, `<button type="button" class="lang-btn active" data-lang="${l}">`);
  }

  // Replace [data-i18n-html] headings safely (contains at most one nested <span>...</span>)
  out = out.replace(/(data-i18n-html="([a-zA-Z0-9_]+)"[^>]*>)[\s\S]*?(<\/h[1-6]>)/g, (full, open, key, close) => {
    return t[key] ? `${open}${t[key]}${close}` : full;
  });

  if (l !== "uz") {
    out = out.replace(/(data-i18n="([a-zA-Z0-9_]+)"[^>]*>)[^<]*(<\/[a-zA-Z0-9]+>)/g, (full, open, key, close) => {
      return t[key] ? `${open}${escHtml(t[key])}${close}` : full;
    });
  } else if (t.prodDisplaySub) {
    out = out.replace(/(data-i18n="prodDisplaySub"[^>]*>)[^<]*(<\/p>)/, `$1${escHtml(t.prodDisplaySub)}$2`);
  }
  return out;
}

function renderHomePage({ lang = "uz", products, settings, templateHtml }) {
  const l = normalizeLang(lang);
  let html = templateHtml
    .replace('<html lang="uz">', `<html lang="${escHtml(l)}">`)
    .replace("<!--__SEO_HEAD_META__-->", buildHomeHeadMeta({ lang: l, products, settings }))
    .replace("<!--__SEO_SSR_HERO__-->", renderSsrHero(l))
    .replace("<!--__SEO_SSR_PRODUCTS__-->", renderSsrProducts(products, l))
    .replace("<!--__SEO_SSR_DIRECTORY__-->", renderSeoDirectory(l));

  html = applyStaticTemplateLocalization(html, l);
  return html;
}

function renderSharedHeader({ lang = "uz", subPath = "/" }) {
  const l = normalizeLang(lang);
  const ui = locUi(l);
  const homeHref = localizedPath(l, "/");
  const langSwitcher = SUPPORTED_LANGS.map((ln) => {
    const href = localizedPath(ln, subPath);
    const active = ln === l ? "active" : "";
    return `<a href="${escHtml(href)}" class="${active}" hreflang="${ln}">${escHtml(LANG_BUTTON_LABELS[ln])}</a>`;
  }).join("");

  return `<header class="site-nav">
    <div class="container nav-inner">
      <a href="${escHtml(homeHref)}" class="brand" aria-label="GEO-MARKET.UZ">
        <div class="brand-neon-wrap">
          <span class="brand-neon-aura" aria-hidden="true"></span>
          <img src="/logo-vector.svg" alt="GEO-MARKET.UZ" class="brand-vector-svg" />
        </div>
      </a>
      <nav class="nav-links">
        <a href="${escHtml(homeHref)}#catalog">${escHtml(ui.navProducts)}</a>
        <a href="${escHtml(localizedPath(l, "/uskunalar/gps-gnss-rtk"))}">GPS / GNSS</a>
        <a href="${escHtml(localizedPath(l, "/uskunalar/dron-lidar-uav"))}">LiDAR / Dron</a>
        <a href="${escHtml(homeHref)}#order">${escHtml(ui.navContact)}</a>
      </nav>
      <div class="nav-actions">
        <div class="lang-links-inline" aria-label="Language">
          ${langSwitcher}
        </div>
        <a href="${escHtml(homeHref)}#order" class="nav-inquiry-btn"><span>${escHtml(ui.navInquiry)}</span></a>
      </div>
    </div>
  </header>`;
}

function renderCategoryPage({ slug, lang = "uz", products, settings }) {
  const l = normalizeLang(lang);
  const ui = locUi(l);
  const catObj = SEO_CATEGORIES.find((c) => c.slug === slug);
  if (!catObj) return null;

  const meta = catObj.i18n[l] || catObj.i18n.uz;
  const subPath = `/uskunalar/${catObj.slug}`;
  const canon = categoryUrl(catObj.slug, l);
  const imgAbs = absUrl(catObj.image);
  const matching = (products || []).filter((p) => {
    if (Array.isArray(catObj.productIds) && catObj.productIds.length) {
      return catObj.productIds.includes(p.id);
    }
    return Array.isArray(catObj.categories) && catObj.categories.includes(p.category);
  });

  const { org, website } = buildOrgAndWebsiteGraph(l, settings);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      website,
      org,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GEO-MARKET.UZ", item: `${SITE_URL}${localizedPath(l, "/")}` },
          { "@type": "ListItem", position: 2, name: meta.label, item: canon }
        ]
      },
      {
        "@type": "CollectionPage",
        name: meta.h1,
        description: meta.desc,
        url: canon,
        inLanguage: l,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: matching.length,
          itemListElement: matching.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: productUrl(p.id, l),
            name: locProduct(p, l).name
          }))
        }
      },
      {
        "@type": "FAQPage",
        mainEntity: (HOME_FAQ[l] || HOME_FAQ.uz).map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a }
        }))
      }
    ]
  };

  const homeHref = localizedPath(l, "/");
  return `<!DOCTYPE html>
<html lang="${escHtml(l)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(meta.title)}</title>
  <meta name="description" content="${escHtml(meta.desc)}" />
  <meta name="keywords" content="${escHtml(meta.keywords)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  ${buildVerificationAndAnalytics()}
  <link rel="canonical" href="${escHtml(canon)}" />
${buildHreflangLinks(subPath)}
${FAVICON_HEAD_TAGS}
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="${escHtml(OG_LOCALES[l] || "uz_UZ")}" />
  <meta property="og:title" content="${escHtml(meta.title)}" />
  <meta property="og:description" content="${escHtml(meta.desc)}" />
  <meta property="og:url" content="${escHtml(canon)}" />
  <meta property="og:site_name" content="GEO-MARKET.UZ (GeoMarket)" />
  <meta property="og:image" content="${escHtml(imgAbs)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(meta.title)}" />
  <meta name="twitter:description" content="${escHtml(meta.desc)}" />
  <meta name="twitter:image" content="${escHtml(imgAbs)}" />
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  <link rel="stylesheet" href="/styles.css?v=10" />
</head>
<body>
  ${renderSharedHeader({ lang: l, subPath })}

  <section class="ssr-hero-band">
    <div class="container ssr-hero-grid">
      <div>
        <div style="font-size:12px; font-weight:700; color:#96ffb1; text-transform:uppercase; margin-bottom:10px;">
          <a href="${escHtml(homeHref)}">GEO-MARKET.UZ</a> / ${escHtml(meta.label)}
        </div>
        <h1 style="margin:0 0 14px; font-size:clamp(26px,3.2vw,40px); line-height:1.15; color:#fff;">${escHtml(meta.h1)}</h1>
        <p style="margin:0 0 22px; font-size:16px; color:#cbd5e1;">${escHtml(meta.intro)}</p>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="${escHtml(homeHref)}#order" class="btn-pill btn-pill-primary">${escHtml(ui.heroBtnInquiry)}</a>
          <a href="https://t.me/Salohiddingeo1" target="_blank" rel="noopener" class="btn-pill btn-pill-dark">@Salohiddingeo1</a>
        </div>
      </div>
      <div class="ssr-hero-media">
        <img src="${escHtml(catObj.image)}" alt="${escHtml(meta.h1)}" />
      </div>
    </div>
  </section>

  <main class="container" style="padding:48px 20px 64px;">
    <div style="margin-bottom:24px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      <div style="font-size:14px; font-weight:600; color:#016c8a;">${matching.length} ${escHtml(ui.foundSuffix)}</div>
      <a href="${escHtml(homeHref)}#catalog" style="font-size:14px; font-weight:600; color:#016c8a;">← ${escHtml(ui.allCat)}</a>
    </div>
    <div class="products-grid">
      ${renderSsrProducts(matching, l)}
    </div>
  </main>

  ${renderSeoDirectory(l, catObj.slug)}

  <div class="copyright-bar">
    <div class="container copyright-inner">
      <div>© ${new Date().getFullYear()} GEO-MARKET.UZ (GeoMarket) — ${escHtml(ui.footerRights)}</div>
      <div><a href="${escHtml(homeHref)}" style="color:#96ffb1;">${escHtml(ui.fNavHome)} →</a></div>
    </div>
  </div>
</body>
</html>`;
}

function renderProductPage({ lang = "uz", product, related, settings }) {
  const l = normalizeLang(lang);
  const ui = locUi(l);
  const s = settings || {};
  const lp = locProduct(product, l);
  const subPath = `/mahsulot/${encodeURIComponent(product.id)}`;
  const canon = productUrl(product.id, l);
  const imgAbs = absUrl(product.imageUrl);
  const title = `${lp.name} — ${lp.category} | GEO-MARKET.UZ (GeoMarket)`;
  const desc = `${lp.name} (${product.brand}) — ${lp.shortDesc} | GEO-MARKET.UZ`;
  const specs = Array.isArray(lp.specs) ? lp.specs : [];
  const rawGallery = Array.isArray(product.meta?.gallery) ? product.meta.gallery : [];
  const gallery = product.imageUrl
    ? [product.imageUrl, ...rawGallery.filter((u) => u !== product.imageUrl)]
    : rawGallery;
  const priceUsd = Number(product.priceUsd || 0);
  const usdRate = Number(s.usdRate || 12850);
  const priceUzs = priceUsd > 0 ? Math.round(priceUsd * usdRate).toLocaleString("ru-RU") + ` ${ui.currencySuffix}` : "";
  const homeHref = localizedPath(l, "/");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GEO-MARKET.UZ", item: `${SITE_URL}${homeHref}` },
          { "@type": "ListItem", position: 2, name: lp.category, item: `${SITE_URL}${homeHref}?cat=${encodeURIComponent(product.category)}` },
          { "@type": "ListItem", position: 3, name: lp.name, item: canon }
        ]
      },
      {
        "@type": "Product",
        name: lp.name,
        description: lp.shortDesc,
        sku: product.id,
        brand: { "@type": "Brand", name: product.brand || "APEKS" },
        category: lp.category,
        image: gallery.length ? gallery.map(absUrl) : [imgAbs],
        url: canon,
        offers: {
          "@type": "Offer",
          url: canon,
          priceCurrency: "USD",
          ...(priceUsd > 0 ? { price: priceUsd } : {}),
          availability: product.status === "out_of_stock"
            ? "https://schema.org/OutOfStock"
            : "https://schema.org/InStock",
          seller: { "@type": "Organization", name: "GEO-MARKET.UZ (GeoMarket)", url: `${SITE_URL}/` }
        }
      }
    ]
  };

  const relatedHtml = (related || [])
    .map((r) => {
      const lr = locProduct(r, l);
      const rHref = localizedPath(l, `/mahsulot/${encodeURIComponent(r.id)}`);
      return `<a href="${escHtml(rHref)}" class="product-card" style="text-decoration:none;">
        <div class="product-media">
          <span class="product-cat-badge">${escHtml(lr.category)}</span>
          ${r.imageUrl ? `<img src="${escHtml(r.imageUrl)}" alt="${escHtml(lr.name)}" loading="lazy" />` : ""}
        </div>
        <div class="product-body">
          <div>
            <div class="product-brand">${escHtml(r.brand)}</div>
            <h3 class="product-title">${escHtml(lr.name)}</h3>
            <p class="product-desc">${escHtml(lr.shortDesc)}</p>
          </div>
          <div class="card-actions" style="margin-top:12px;">
            <span class="btn btn-teal btn-sm">${escHtml(ui.btnDetail)}</span>
          </div>
        </div>
      </a>`;
    })
    .join("\n");

  const similarHeading = {
    uz: "O'xshash uskunalar",
    ru: "Похожее оборудование",
    en: "Related Instruments",
    zh: "同类测绘设备推荐",
    tr: "Benzer Cihazlar"
  }[l];

  return `<!DOCTYPE html>
<html lang="${escHtml(l)}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}" />
  <meta name="keywords" content="geomarket, geo-market.uz, ${escHtml(lp.name)}, ${escHtml(product.brand)}, ${escHtml(lp.category)}, gps, gnss, taxeometr, nivelir, lidar, dron, geodeziya" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  ${buildVerificationAndAnalytics()}
  <link rel="canonical" href="${escHtml(canon)}" />
${buildHreflangLinks(subPath)}
${FAVICON_HEAD_TAGS}
  <meta property="og:type" content="product" />
  <meta property="og:locale" content="${escHtml(OG_LOCALES[l] || "uz_UZ")}" />
  <meta property="og:title" content="${escHtml(title)}" />
  <meta property="og:description" content="${escHtml(desc)}" />
  <meta property="og:url" content="${escHtml(canon)}" />
  <meta property="og:site_name" content="GEO-MARKET.UZ (GeoMarket)" />
  <meta property="og:image" content="${escHtml(imgAbs)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escHtml(title)}" />
  <meta name="twitter:description" content="${escHtml(desc)}" />
  <meta name="twitter:image" content="${escHtml(imgAbs)}" />
  <script type="application/ld+json">${safeJsonLd(jsonLd)}</script>
  <link rel="stylesheet" href="/styles.css?v=10" />
  <style>
    .ssr-wrap { padding: 48px 0 64px; }
    .ssr-crumb { font-size: 13px; color: #666; margin-bottom: 24px; display: flex; flex-wrap: wrap; gap: 8px; }
    .ssr-crumb a { color: #016c8a; font-weight: 500; }
    .ssr-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 36px; align-items: start; }
    .ssr-main-img { background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px; text-align: center; }
    .ssr-main-img img { max-width: 100%; max-height: 420px; object-fit: contain; border-radius: 8px; }
    .ssr-title { margin: 8px 0 12px; font-size: 32px; line-height: 1.2; color: #000; }
    .ssr-price-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; margin-top: 22px; padding-top: 18px; border-top: 1px solid #e5e7eb; }
    @media (max-width: 860px) { .ssr-grid { grid-template-columns: 1fr; } .ssr-title { font-size: 24px; } }
  </style>
</head>
<body>
  ${renderSharedHeader({ lang: l, subPath })}

  <main class="container ssr-wrap">
    <nav class="ssr-crumb" aria-label="Breadcrumb">
      <a href="${escHtml(homeHref)}">GEO-MARKET.UZ</a>
      <span>/</span>
      <a href="${escHtml(homeHref)}?cat=${encodeURIComponent(product.category)}#catalog">${escHtml(lp.category)}</a>
      <span>/</span>
      <span>${escHtml(lp.name)}</span>
    </nav>

    <div class="ssr-grid">
      <div>
        <div class="ssr-main-img">
          <img id="ssr-hero-img" src="${escHtml(gallery[0] || product.imageUrl || "/images/bot/gnss_apeks_ap80_banner.jpg")}" alt="${escHtml(lp.name)}" />
        </div>
        ${
          gallery.length > 1
            ? `<div class="gallery-thumbs" style="margin-top:12px;">
                ${gallery
                  .map(
                    (g, i) =>
                      `<button type="button" class="gallery-thumb ${i === 0 ? "active" : ""}" data-src="${escHtml(g)}" onclick="document.getElementById('ssr-hero-img').src=this.dataset.src"><img src="${escHtml(g)}" alt="${escHtml(lp.name)}" /></button>`
                  )
                  .join("")}
               </div>`
            : ""
        }
      </div>

      <div>
        <div style="font-size:12px; font-weight:700; color:#016c8a; text-transform:uppercase;">${escHtml(lp.category)} • ${escHtml(product.brand)}</div>
        <h1 class="ssr-title">${escHtml(lp.name)}</h1>
        <p style="font-size:16px; color:#333; margin:0 0 18px;">${escHtml(lp.shortDesc)}</p>

        <div style="font-size:12px; font-weight:700; color:#000; text-transform:uppercase;">${escHtml(ui.modalSpecs)}</div>
        <ul class="specs-list">
          ${specs.map((sp) => `<li>${escHtml(sp)}</li>`).join("")}
        </ul>

        ${
          lp.analysis
            ? `<div class="analysis-box"><strong>${escHtml(ui.modalAnalysisTitle)}</strong> ${escHtml(lp.analysis)}</div>`
            : ""
        }

        <div class="ssr-price-bar">
          <div>
            ${
              priceUsd > 0
                ? `<span class="price-usd">$${priceUsd.toLocaleString("en-US")}</span> <span class="price-uzs">~ ${escHtml(priceUzs)}</span>`
                : `<span class="price-usd">${escHtml(ui.askPrice)}</span> <span class="price-uzs">${escHtml(ui.askPriceSub)}</span>`
            }
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <a href="${escHtml(s.telegram || "https://t.me/Salohiddingeo1")}" target="_blank" rel="noopener" class="btn btn-outline-teal btn-sm">@Salohiddingeo1</a>
            <a href="${escHtml(s.botUrl || "https://t.me/geomarketuz_bot")}" target="_blank" rel="noopener" class="btn btn-outline-teal btn-sm">@geomarketuz_bot</a>
            <a href="${escHtml(homeHref)}#order" class="btn btn-teal btn-sm">${escHtml(ui.heroBtnInquiry)}</a>
          </div>
        </div>
      </div>
    </div>

    ${
      relatedHtml
        ? `<section style="margin-top:64px;">
             <h2 style="font-size:24px; margin:0 0 20px; color:#000;">${escHtml(similarHeading)}</h2>
             <div class="products-grid">${relatedHtml}</div>
           </section>`
        : ""
    }
  </main>

  ${renderSeoDirectory(l)}

  <div class="copyright-bar">
    <div class="container copyright-inner">
      <div>© ${new Date().getFullYear()} GEO-MARKET.UZ (GeoMarket) — ${escHtml(ui.footerRights)}</div>
      <div><a href="${escHtml(homeHref)}" style="color:#96ffb1;">${escHtml(ui.fNavHome)} →</a></div>
    </div>
  </div>
</body>
</html>`;
}

module.exports = {
  SITE_URL,
  SUPPORTED_LANGS,
  SEO_CATEGORIES,
  buildRobotsTxt,
  buildSitemapXml,
  buildHomeJsonLd,
  renderSsrProducts,
  renderHomePage,
  renderCategoryPage,
  renderProductPage
};
