const DEFAULT_SETTINGS = {
  brandName: "GEOMARKET",
  tagline: "Geodeziya va Geologiya uskunalari",
  phone: "+998 71 200-45-90",
  telegram: "https://t.me/geomarket_uz",
  email: "info@geomarket.uz",
  address: "Toshkent sh., Chilonzor tumani, Bunyodkor shoh ko'chasi, 42",
  usdRate: 12850,
  heroBadge: "RASMIY DILER • O'ZSTANDART SERTIFIKAT",
  heroTitle: "Millimetr aniqlikdagi geodezik va geologik uskunalar",
  heroSubtitle:
    "GNSS RTK qabul qilgichlar, elektron taxeometrlar, UAV LiDAR dronlar va geologik qidiruv asboblari. 24 oy rasmiy kafolat, kalibrlash va bepul o'qitish."
};

const DEFAULT_PRODUCTS = [
  {
    id: "prd-rtk-x9",
    name: "GeoRTK X9 Pro IMU",
    brand: "South / GeoTech",
    category: "GNSS RTK",
    priceUsd: 2650,
    status: "in_stock",
    featured: true,
    icon: "gnss",
    imageUrl: "/images/gnss-rtk.jpg",
    shortDesc: "1408 kanalli, 60° IMU qiyalik kompensatsiyali ixcham GNSS RTK qabul qilgich.",
    specs: [
      "Kanallar soni: 1408 (GPS, GLONASS, BeiDou, Galileo)",
      "RTK aniqligi: H 8mm + 1ppm / V 15mm + 1ppm",
      "IMU qiyalik: 60° gacha kalibrlashsiz",
      "Himoya darajasi: IP68, -40°C dan +65°C gacha",
      "Batareya: 15 soat uzluksiz ishlash"
    ]
  },
  {
    id: "prd-ts2-pro",
    name: "Total Station TS-2 Pro",
    brand: "Leica / Hi-Target",
    category: "Taxeometrlar",
    priceUsd: 3400,
    status: "in_stock",
    featured: true,
    icon: "total_station",
    imageUrl: "/images/total-station.jpg",
    shortDesc: "2 soniyali burchak aniqligi va 1000m refleksorsiz masofa o'lchagichga ega elektron taxeometr.",
    specs: [
      "Burchak aniqligi: 2\" (1\" variant mavjud)",
      "Refleksorsiz masofa: 1000 m",
      "Prizma bilan: 5000 m gacha",
      "Interfeys: Bluetooth 5.0, USB, DXF/CSV eksport",
      "Displey: Ikki tomonlama sensor ekran"
    ]
  },
  {
    id: "prd-brunton-com",
    name: "Brunton Axis Pocket Transit",
    brand: "Brunton",
    category: "Geologiya",
    priceUsd: 490,
    status: "in_stock",
    featured: true,
    icon: "compass",
    imageUrl: "/images/brunton-compass.jpg",
    shortDesc: "Qatlam yotish burchagi, azimut va struktura o'lchovlari uchun professional geologik kompas.",
    specs: [
      "Aniqlik: ±0.5° azimut, ±1° qiyalik",
      "Korpus: Alyuminiy CNC, suv o'tkazmaydigan",
      "Qo'llanilishi: Dala geologiyasi, kon-qidiruv",
      "Ishlab chiqarilgan: AQSh (original)"
    ]
  },
  {
    id: "prd-uav-lidar",
    name: "AeroScan L200 UAV LiDAR",
    brand: "DJI / GeoScan",
    category: "UAV LiDAR",
    priceUsd: 7800,
    status: "on_order",
    featured: true,
    icon: "drone",
    imageUrl: "/images/uav-lidar.jpg",
    shortDesc: "Karerlar hajmi va murakkab rel'efni 3D lazer skanerlash uchun dron kompleksi.",
    specs: [
      "Skanerlash tezligi: 240 000 nuqta/sek",
      "Masofa: 300 m gacha",
      "Aniqlik: 3–5 sm mutlaq aniqlik",
      "Uchish vaqti: 42 daqiqa bitta batareyada"
    ]
  },
  {
    id: "prd-gpr-3d",
    name: "GeoRadar DeepScan 3D",
    brand: "MALA / Impulse",
    category: "Geologiya",
    priceUsd: 5400,
    status: "on_order",
    featured: false,
    icon: "radar",
    imageUrl: "/images/georadar.jpg",
    shortDesc: "30 metrgacha yer osti bo'shliqlari, kommunikatsiyalar va geologik qatlamlarni ko'rish radari.",
    specs: [
      "Chuqurlik: 0.5 m dan 30 m gacha (antennaga bog'liq)",
      "Real-time 3D profil ekrani",
      "GPS bog'lash moduli o'rnatilgan"
    ]
  },
  {
    id: "prd-level-dl32",
    name: "Raqamli Nivelir DL-32",
    brand: "Leica / Trimble",
    category: "Nivelirlar",
    priceUsd: 890,
    status: "in_stock",
    featured: false,
    icon: "level",
    imageUrl: "/images/level.jpg",
    shortDesc: "Invar va fiberglas shtrix-kod reykalari bilan avtomatik balandlik o'lchovchi raqamli nivelir.",
    specs: [
      "Aniqlik: 0.7 mm / 1 km ikki yo'nalishda",
      "Kattalashtirish: 32x optika",
      "Xotira: 3000 nuqta ichki xotira"
    ]
  },
  {
    id: "prd-xrf-miner",
    name: "Portativ XRF Ruda Analizatori",
    brand: "Olympus / SciAps",
    category: "Geologiya",
    priceUsd: 14500,
    status: "on_order",
    featured: false,
    icon: "radar",
    imageUrl: "/images/xrf-analyzer.jpg",
    shortDesc: "Dala sharoitida 10 soniyada 35+ kimyoviy element va metall tarkibini aniqlovchi spektrometr.",
    specs: [
      "Elementlar diapazoni: Mg dan U gacha",
      "Tahlil vaqti: 5–15 soniya",
      "Himoya: IP54 chang va namlikka chidamli"
    ]
  },
  {
    id: "prd-hammer-set",
    name: "Estwing Geologik Bolg'a & Lupa To'plami",
    brand: "Estwing",
    category: "Geologiya",
    priceUsd: 135,
    status: "in_stock",
    featured: false,
    icon: "compass",
    imageUrl: "/images/rock-hammer.jpg",
    shortDesc: "Bir bo'lakli po'latdan zarb qilingan geologik bolg'a, 10x triplet lupa va dala sumkasi.",
    specs: [
      "Material: Zarb qilingan amerika po'lati (620g)",
      "Tutqich: Tebranishni yutuvchi Shock Reduction",
      "To'plam: Bolg'a + 10x lupa + chidamli g'ilof"
    ]
  }
];

const DEFAULT_LEADS = [
  {
    id: "lead-1001",
    name: "Sardorbek Karimov",
    phone: "+998 90 345-12-80",
    company: "O'zGeodezLoyiha MChJ",
    productIds: ["prd-rtk-x9"],
    productSummary: "GeoRTK X9 Pro IMU",
    message: "2 dona RTK komplekt uchun QQS bilan tijorat taklifi yuborishingizni so'rayman.",
    status: "new",
    adminNote: "",
    createdAt: new Date(Date.now() - 3600 * 1000 * 5).toISOString()
  },
  {
    id: "lead-1002",
    name: "Dilshod Tursunov",
    phone: "+998 93 512-09-44",
    company: "Navoiy Kon-Qidiruv",
    productIds: ["prd-brunton-com", "prd-hammer-set"],
    productSummary: "Brunton Axis Pocket Transit, Estwing Geologik Bolg'a & Lupa To'plami",
    message: "Ekspeditsiya guruhi uchun 5 komplekt kerak, muddatini ayting.",
    status: "contacted",
    adminNote: "Telefon orqali gaplashildi, shartnoma tayyorlanmoqda.",
    createdAt: new Date(Date.now() - 3600 * 1000 * 26).toISOString()
  }
];

module.exports = {
  DEFAULT_SETTINGS,
  DEFAULT_PRODUCTS,
  DEFAULT_LEADS
};
