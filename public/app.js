(function () {
  const state = {
    lang: localStorage.getItem("gm_lang") || "uz",
    settings: null,
    products: [],
    activeCategory: "all",
    search: "",
    cart: JSON.parse(localStorage.getItem("gm_cart") || "[]"),
    modalProduct: null,
    slideIdx: 0
  };

  const HERO_SLIDES = [
    {
      kickerUz: "ALL IN ONE • FLAGMAN",
      kickerRu: "ALL IN ONE • ФЛАГМАН",
      titleUz: "APEKS AP80 PRO",
      titleRu: "APEKS AP80 PRO",
      subUz: "Lazer + AR + Vision + 3D hammasi bitta 750 grammli mustahkam korpusda.",
      subRu: "Лазер 120 м + AR-вынос + 3D-моделирование в одном корпусе весом 750 г.",
      specsUz: ["120m Yashil Lazer", "Ikki Kamera (AR + Vision)", "120° IMU", "1408 Kanal", "IP67"],
      specsRu: ["Лазер 120 м", "2 Камеры (AR + Vision)", "IMU 120°", "1408 Каналов", "IP67"],
      img: "/images/bot/gnss_apeks_ap80_banner.jpg",
      cat: "GNSS uskunalari"
    },
    {
      kickerUz: "PRECISION FOR PROGRESS",
      kickerRu: "PRECISION FOR PROGRESS",
      titleUz: "ASCAN X1 SLAM 3D",
      titleRu: "ASCAN X1 SLAM 3D",
      subUz: "Harakatda ishlovchi mobil 3D lazer skaner — shtativ va GPS signalisiz 3D modellar.",
      subRu: "Мобильный ручной 3D лазерный сканер — съемка помещений и шахт на ходу без GPS.",
      specsUz: ["70m Skanerlash", "200 000 nuqta/sek", "1 sm Aniqlik", "3x RGB Kamera"],
      specsRu: ["Дальность 70 м", "200 000 точек/сек", "Точность 1 см", "3 RGB Камеры"],
      img: "/images/bot/ascan_x1_banner.jpg",
      cat: "3D skanerlar"
    },
    {
      kickerUz: "120M LAZER QO'LINGIZDA",
      kickerRu: "ЛАЗЕР 120М В ВАШИХ РУКАХ",
      titleUz: "APEKS AP40 LASER+",
      titleRu: "APEKS AP40 LASER+",
      subUz: "Quyoshda ham aniq ko'rinadigan 120m yashil lazer va AR vizual razbivka.",
      subRu: "Дальнобойный зеленый лазер 120 м с визуальным выносом AR и весом 750 г.",
      specsUz: ["120m Yashil Lazer", "5MP + 5MP AR", "18 soat batareya", "IP68"],
      specsRu: ["Зеленый лазер 120 м", "5МП + 5МП AR", "18 ч работы", "IP68"],
      img: "/images/bot/gnss_apeks_ap40.png",
      cat: "GNSS uskunalari"
    },
    {
      kickerUz: "5W BAZA • 25 KM MASOFA",
      kickerRu: "БАЗА 5W • ДАЛЬНОСТЬ 25 КМ",
      titleUz: "APEKS MAX 5 + AP40",
      titleRu: "APEKS MAX 5 + AP40",
      subUz: "Tashqi akkumulyator va kabellarsiz to'liq avtonom Baza + Rover komplekti.",
      subRu: "Автономный комплект База + Ровер без внешних аккумуляторов и проводов.",
      specsUz: ["1.39\" Sensor Ekran", "5W UHF + LoRa", "25 km Masofa", "13 200 mA·soat"],
      specsRu: ["Сенсорный экран 1.39\"", "5Вт UHF + LoRa", "До 25 км", "13 200 мА·ч"],
      img: "/images/bot/gnss_apeks_max5.png",
      cat: "GNSS uskunalari"
    },
    {
      kickerUz: "SMART TAXEOMETR • ANDROID OS",
      kickerRu: "СМАРТ-ТАХЕОМЕТР • ANDROID OS",
      titleUz: "APEKS AM02i ANDROID",
      titleRu: "APEKS AM02i ANDROID",
      subUz: "AutoCAD DXF/DWG chizmalarni bevosita taxeometr ekranida ochib razbivka qiling.",
      subRu: "Работайте с чертежами AutoCAD DXF/DWG прямо на сенсорном экране прибора.",
      specsUz: ["2\" Aniqlik", "1000m Prizmasiz", "4000m Prizmaga", "Wi-Fi & Bluetooth"],
      specsRu: ["Точность 2\"", "1000 м без отраж.", "4000 м на призму", "Wi-Fi & Bluetooth"],
      img: "/images/bot/apeks_am02i_android.jpg",
      cat: "Taxeometrlar"
    }
  ];

  const UI = {
    uz: {
      navProducts: "Mahsulotlar",
      navIndustries: "Loyihalar",
      navAbout: "Biz haqimizda",
      navNews: "Texnologiyalar",
      navContact: "Aloqa",
      navInquiry: "SO'ROV",
      heroBtnCatalog: "Batafsil ko'rish",
      heroBtnInquiry: "Narx so'rash",
      prodDisplayTitle: "MAHSULOTLAR <span>KATALOGI</span>",
      prodDisplaySub: "Innovatsion geodezik va o'lchov uskunalarining O'zbekistondagi ishonchli yetkazib beruvchisi",
      searchPh: "Model, brend yoki toifa bo'yicha qidirish...",
      allCat: "Barchasi",
      foundSuffix: "ta uskuna",
      noResults: "Qidiruv bo'yicha uskuna topilmadi. Filtrlarni tozalab ko'ring.",
      featured: "TOP",
      btnDetail: "Batafsil",
      btnAdd: "+ So'rovga",
      askPrice: "Narx so'rash",
      askPriceSub: "Operator orqali kelishiladi",
      in_stock: "Omborda bor",
      on_order: "Buyurtmaga",
      out_of_stock: "Vaqtincha yo'q",
      aboutHeading: "GEOMARKET.UZ — <span>APEKS GNSS</span> RASMIY HAMKORI",
      aboutCopy: "Biz O'zbekistondagi geodeziya, kadastr, qurilish va kon-qidiruv mutaxassislariga eng zamonaviy GNSS RTK tizimlari, Android taxeometrlar, 3D SLAM lazer skanerlar va ApekSurv CAD dasturiy yechimlarini yetkazib beramiz. Har bir pribor to'liq tekshiruv, o'qitish va rasmiy kafolat bilan topshiriladi.",
      aboutBtn: "Hamkorlik boshlash",
      cnt1: "Mijozlar mamnuniyati",
      cnt2: "Rasmiy servis kafolati",
      cnt3: "Davlatlarda APEKS tajribasi",
      cnt4: "Katalogdagi priborlar",
      projHeading: "LOYIHA <span>YO'NALISHLARI</span>",
      projDesc: "Qurilish maydonchasidan tortib chuqur konlar va suv havzalarigacha — sohaga mos uskunani bir bosishda tanlang.",
      case1Title: "Qurilish & Muhandislik",
      case1Sub: "AM02 / AM02i Android Taxeometrlar →",
      case2Title: "GIS & Kadastr Tizimlari",
      case2Sub: "1408-kanalli IMU-RTK GNSS →",
      case3Title: "3D Lazer Skanerlash",
      case3Sub: "AScan X1 SLAM 200K nuqta/s →",
      case4Title: "Monitoring & Aksessuarlar",
      case4Sub: "Leica Prizmalar, Shtativ va Vexalar →",
      ctaTitle: "BUGUNOQ BOSHLANG",
      ctaDesc: "Biz barqaror hamkorlikka ishonamiz. Bepul amaliy o'qitish, dala sharoitida sinov (Demo-test) va 24/7 texnik ko'mak orqali loyihalaringiz muvaffaqiyatini ta'minlaymiz.",
      ctaBtn1: "Narx olish",
      ctaBtn2: "So'rov yuborish",
      newsTitle: "TEXNOLOGIK <span>YANGILIKLAR</span>",
      newsSub: "APEKS GNSS va zamonaviy geodeziya sohasidagi eng so'nggi yechimlar",
      n1Title: "GPS signali yo'q joylarda 3D skanerlash",
      n1Desc: "Piyoda yurgan holda sekundiga 200 000 nuqta va 3 ta RGB kamera yordamida bino ichki va yer osti 3D modelini oling.",
      n2Title: "120 metrli yashil lazer va AR razbivka",
      n2Desc: "Borib bo'lmas xandaqlar va fasadlarni masofadan turib millimetrli aniqlikda o'lchang — hammasi 750 grammli korpusda.",
      n3Title: "AutoCAD DXF/DWG bilan tezkor razbivka",
      n3Desc: "Cheksiz litsenziyali ApekSurv ilovasi va 120° kalibrlashsiz IMU bilan kunlik o'lchov unumdorligini 2 barobar oshiring.",
      fColContact: "BIZ BILAN ALOQA",
      fColNav: "NAVIGATSIYA",
      fNavHome: "Bosh sahifa",
      fColProd: "MAHSULOTLAR",
      fColQuote: "HOZIROQ NARX OLISH",
      selectedItems: "Tanlangan uskunalar:",
      fNamePh: "Ismingiz *",
      fPhonePh: "Telefon * (+998...)",
      fCompPh: "Kompaniya nomi (ixtiyoriy)",
      fMsgPh: "Qaysi uskuna bo'yicha narx va ma'lumot kerak?",
      fSubmit: "Yuborish",
      footerRights: "Barcha huquqlar himoyalangan.",
      modalSpecs: "Texnik xususiyatlari",
      modalAnalysisTitle: "Mutaxassis tahlili:",
      modalTg: "@Salohiddingeo1",
      modalAddCart: "So'rovga qo'shish",
      sentOk: "Rahmat! Arizangiz qabul qilindi. Tez orada mutaxassisimiz aloqaga chiqadi."
    },
    ru: {
      navProducts: "Продукты",
      navIndustries: "Отрасли",
      navAbout: "О нас",
      navNews: "Технологии",
      navContact: "Контакты",
      navInquiry: "ЗАПРОС",
      heroBtnCatalog: "Смотреть модель",
      heroBtnInquiry: "Узнать цену",
      prodDisplayTitle: "КАТАЛОГ <span>ОБОРУДОВАНИЯ</span>",
      prodDisplaySub: "Надежный поставщик инновационных геодезических и измерительных приборов в Узбекистане",
      searchPh: "Поиск по модели, бренду или разделу...",
      allCat: "Все разделы",
      foundSuffix: "позиций",
      noResults: "По вашему запросу ничего не найдено. Сбросьте фильтры.",
      featured: "ХИТ",
      btnDetail: "Подробнее",
      btnAdd: "+ В запрос",
      askPrice: "Уточнить цену",
      askPriceSub: "По запросу у специалиста",
      in_stock: "В наличии",
      on_order: "Под заказ",
      out_of_stock: "Нет в наличии",
      aboutHeading: "GEOMARKET.UZ — ОФИЦИАЛЬНЫЙ ПАРТНЕР <span>APEKS GNSS</span>",
      aboutCopy: "Мы поставляем геодезистам, кадастровым инженерам и строительным компаниям Узбекистана новейшие GNSS RTK системы, Android-тахеометры, 3D SLAM сканеры и ПО ApekSurv CAD с полной проверкой, обучением и гарантией.",
      aboutBtn: "Начать сотрудничество",
      cnt1: "Довольных клиентов",
      cnt2: "Официальная гарантия",
      cnt3: "Стран присутствия APEKS",
      cnt4: "Моделей в каталоге",
      projHeading: "ОТРАСЛЕВЫЕ <span>РЕШЕНИЯ</span>",
      projDesc: "От строительных площадок до глубоких карьеров и водоемов — выберите оборудование под вашу задачу.",
      case1Title: "Строительство и Инжиниринг",
      case1Sub: "Тахеометры AM02 / AM02i Android →",
      case2Title: "ГИС и Кадастровая съемка",
      case2Sub: "1408-канальные IMU-RTK GNSS →",
      case3Title: "3D Лазерное Сканирование",
      case3Sub: "AScan X1 SLAM 200K точек/с →",
      case4Title: "Мониторинг и Аксессуары",
      case4Sub: "Призмы Leica, Штативы и Вехи →",
      ctaTitle: "НАЧНИТЕ СЕГОДНЯ",
      ctaDesc: "Мы верим в долгосрочное партнерство. Бесплатное обучение, полевой тест-драйв приборов и круглосуточная техподдержка 24/7 для успеха ваших проектов.",
      ctaBtn1: "Получить КП",
      ctaBtn2: "Отправить запрос",
      newsTitle: "ТЕХНОЛОГИИ И <span>НОВОСТИ</span>",
      newsSub: "Передовые разработки APEKS GNSS и решения для современной геодезии",
      n1Title: "3D сканирование без сигнала GPS",
      n1Desc: "Создавайте цветное RGB-облако точек внутри зданий, тоннелей и шахт на скорости 200 000 точек/сек.",
      n2Title: "Зеленый лазер 120 м и AR видеовынос",
      n2Desc: "Снимайте недоступные фасады и котлованы дистанционно с миллиметровой точностью в корпусе весом 750 г.",
      n3Title: "Быстрая разбивка по AutoCAD DXF/DWG",
      n3Desc: "ПО ApekSurv с бессрочной лицензией и IMU 120° ускоряет полевые измерения в 2 раза.",
      fColContact: "КОНТАКТЫ",
      fColNav: "НАВИГАЦИЯ",
      fNavHome: "Главная",
      fColProd: "ПРОДУКЦИЯ",
      fColQuote: "БЫСТРЫЙ ЗАПРОС ЦЕНЫ",
      selectedItems: "Выбранные приборы:",
      fNamePh: "Ваше имя *",
      fPhonePh: "Телефон * (+998...)",
      fCompPh: "Компания (необязательно)",
      fMsgPh: "Какой прибор вас интересует?",
      fSubmit: "Отправить",
      footerRights: "Все права защищены.",
      modalSpecs: "Технические характеристики",
      modalAnalysisTitle: "Экспертная оценка:",
      modalTg: "@Salohiddingeo1",
      modalAddCart: "Добавить в запрос",
      sentOk: "Спасибо! Заявка принята. Наш специалист свяжется с вами в ближайшее время."
    }
  };

  function tr(key) {
    return (UI[state.lang] && UI[state.lang][key]) || UI.uz[key] || key;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getProdName(p) {
    return state.lang === "ru" && p.meta?.nameRu ? p.meta.nameRu : p.name;
  }
  function getProdCat(p) {
    return state.lang === "ru" && p.meta?.categoryRu ? p.meta.categoryRu : p.category;
  }
  function getProdDesc(p) {
    return state.lang === "ru" && p.meta?.shortDescRu ? p.meta.shortDescRu : p.shortDesc;
  }
  function getProdSpecs(p) {
    return state.lang === "ru" && Array.isArray(p.meta?.specsRu) && p.meta.specsRu.length
      ? p.meta.specsRu
      : p.specs || [];
  }
  function getProdAnalysis(p) {
    return state.lang === "ru" ? p.meta?.analysisRu : p.meta?.analysisUz;
  }

  function formatUsd(val) {
    return "$" + Number(val || 0).toLocaleString("en-US");
  }
  function formatUzs(usd) {
    const rate = state.settings?.usdRate || 12850;
    const sum = Math.round(Number(usd || 0) * rate);
    return sum.toLocaleString("ru-RU") + (state.lang === "ru" ? " сум" : " so'm");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__gmToastTimer);
    window.__gmToastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function saveCart() {
    localStorage.setItem("gm_cart", JSON.stringify(state.cart));
    renderCart();
  }

  function addToCart(product) {
    const label = getProdName(product);
    if (!state.cart.some((c) => c.id === product.id)) {
      state.cart.push({ id: product.id, name: label });
      saveCart();
      showToast(`"${label}" +`);
    } else {
      showToast(`"${label}"`);
    }
  }

  function removeFromCart(id) {
    state.cart = state.cart.filter((c) => c.id !== id);
    saveCart();
  }

  function renderCart() {
    document.getElementById("cart-count").textContent = state.cart.length;
    const box = document.getElementById("cart-box");
    const chips = document.getElementById("cart-chips");
    if (state.cart.length === 0) {
      box.style.display = "none";
      chips.innerHTML = "";
      return;
    }
    box.style.display = "block";
    chips.innerHTML = state.cart
      .map(
        (item) => `
      <span class="cart-chip">
        ${esc(item.name)}
        <button type="button" data-remove-id="${esc(item.id)}" aria-label="Remove">×</button>
      </span>`
      )
      .join("");
    chips.querySelectorAll("[data-remove-id]").forEach((btn) => {
      btn.addEventListener("click", () => removeFromCart(btn.getAttribute("data-remove-id")));
    });
  }

  function renderHero() {
    const slidesEl = document.getElementById("hero-slides");
    const dotsEl = document.getElementById("hero-dots");

    slidesEl.innerHTML = HERO_SLIDES.map((s, idx) => {
      const kicker = state.lang === "ru" ? s.kickerRu : s.kickerUz;
      const title = state.lang === "ru" ? s.titleRu : s.titleUz;
      const sub = state.lang === "ru" ? s.subRu : s.subUz;
      const specs = state.lang === "ru" ? s.specsRu : s.specsUz;
      return `
      <div class="hero-slide ${idx === state.slideIdx ? "active" : ""}">
        <div class="hero-slide-grid">
          <div>
            <span class="hero-kicker">${esc(kicker)}</span>
            <h2 class="hero-slide-title">${esc(title)}</h2>
            <p class="hero-slide-sub">${esc(sub)}</p>
            <div class="hero-spec-list">
              ${specs.map((sp) => `<span class="hero-spec-chip">${esc(sp)}</span>`).join("")}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:12px;">
              <button type="button" class="btn-pill btn-pill-primary" data-hero-cat="${esc(s.cat)}">${esc(tr("heroBtnCatalog"))}</button>
              <a href="#order" class="btn-pill btn-pill-dark">${esc(tr("heroBtnInquiry"))}</a>
            </div>
          </div>
          <div class="hero-media-box">
            <img src="${esc(s.img)}" alt="${esc(title)}" />
          </div>
        </div>
      </div>`;
    }).join("");

    dotsEl.innerHTML = HERO_SLIDES.map(
      (_, idx) => `<button type="button" class="hero-dot-btn ${idx === state.slideIdx ? "active" : ""}" data-sidx="${idx}" aria-label="Slide ${idx + 1}"></button>`
    ).join("");

    dotsEl.querySelectorAll(".hero-dot-btn").forEach((b) => {
      b.addEventListener("click", () => {
        state.slideIdx = Number(b.dataset.sidx);
        renderHero();
      });
    });
    slidesEl.querySelectorAll("[data-hero-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.getAttribute("data-hero-cat");
        renderCategories();
        renderProducts();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function applyLanguage() {
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = tr(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = tr(el.getAttribute("data-i18n-html"));
    });
    document.getElementById("search-input").placeholder = tr("searchPh");
    document.getElementById("lead-name").placeholder = tr("fNamePh");
    document.getElementById("lead-phone").placeholder = tr("fPhonePh");
    document.getElementById("lead-company").placeholder = tr("fCompPh");
    document.getElementById("lead-message").placeholder = tr("fMsgPh");
    renderHero();
    renderCategories();
    renderProducts();
  }

  function applySettings(s) {
    if (!s) return;
    document.getElementById("nav-tagline").textContent = s.tagline || "";
    const telHref = "tel:" + String(s.phone || "").replace(/\s+/g, "");
    document.getElementById("contact-phone").textContent = s.phone || "";
    document.getElementById("contact-phone-link").href = telHref;
    document.getElementById("dock-phone").href = telHref;
    document.getElementById("contact-address").textContent = s.address || "";
    document.getElementById("contact-email").textContent = s.email || "";
    const tg = document.getElementById("contact-telegram");
    tg.href = s.telegram || "#";
    tg.textContent = (s.telegram || "").replace("https://t.me/", "@") || "@Salohiddingeo1";
    document.getElementById("dock-tg").href = s.telegram || "#";
    document.getElementById("cta-tg-link").href = s.telegram || "#";
    if (s.botUrl) {
      document.getElementById("contact-bot").href = s.botUrl;
      document.getElementById("dock-bot").href = s.botUrl;
    }
  }

  function renderCategories() {
    const catMap = new Map();
    catMap.set("all", tr("allCat"));
    for (const p of state.products) {
      if (!catMap.has(p.category)) {
        catMap.set(p.category, getProdCat(p));
      }
    }
    const container = document.getElementById("category-tabs");
    container.innerHTML = Array.from(catMap.entries())
      .map(([catKey, catLabel]) => {
        const active = state.activeCategory === catKey ? "active" : "";
        return `<button type="button" class="u-tab ${active}" data-cat="${esc(catKey)}">${esc(catLabel)}</button>`;
      })
      .join("");

    container.querySelectorAll(".u-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.getAttribute("data-cat");
        renderCategories();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const q = state.search.trim().toLowerCase();
    const list = state.products.filter((p) => {
      const catOk = state.activeCategory === "all" || p.category === state.activeCategory;
      const searchOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        String(p.meta?.nameRu || "").toLowerCase().includes(q) ||
        String(p.meta?.shortDescRu || "").toLowerCase().includes(q);
      return catOk && searchOk;
    });

    document.getElementById("catalog-count").textContent = `${list.length} ${tr("foundSuffix")}`;
    const grid = document.getElementById("products-grid");

    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1; padding:32px; text-align:center; background:#f8fafc; border-radius:8px; border:1px solid #e5e7eb; color:#666;">
        ${esc(tr("noResults"))}
      </div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const title = getProdName(p);
        const catLabel = getProdCat(p);
        const desc = getProdDesc(p);
        const specs = getProdSpecs(p);
        const media = p.imageUrl
          ? `<img src="${esc(p.imageUrl)}" alt="${esc(title)}" loading="lazy" />`
          : window.getEquipmentSvg(p.icon);
        const topBadge = p.featured ? `<span class="product-top-badge">${esc(tr("featured"))}</span>` : "";
        const specPills = specs
          .slice(0, 2)
          .map((sp) => `<span class="spec-pill">${esc(sp.length > 36 ? sp.slice(0, 34) + "..." : sp)}</span>`)
          .join("");
        const priceHtml =
          Number(p.priceUsd) > 0
            ? `<span class="price-usd">${formatUsd(p.priceUsd)}</span><span class="price-uzs">~ ${formatUzs(p.priceUsd)}</span>`
            : `<span class="price-usd" style="font-size:15px;">${esc(tr("askPrice"))}</span><span class="price-uzs">${esc(tr("askPriceSub"))}</span>`;

        return `
        <article class="product-card">
          <div class="product-media">
            ${topBadge}
            <span class="product-cat-badge">${esc(catLabel)}</span>
            ${media}
          </div>
          <div class="product-body">
            <div>
              <div class="product-brand">${esc(p.brand)}</div>
              <h3 class="product-title">${esc(title)}</h3>
              <p class="product-desc">${esc(desc)}</p>
              ${specPills ? `<div class="spec-pills">${specPills}</div>` : ""}
            </div>
            <div>
              <div class="product-price-row">
                <div>${priceHtml}</div>
                <span class="status-pill status-${esc(p.status)}">${esc(tr(p.status))}</span>
              </div>
              <div class="card-actions" style="margin-top:12px;">
                <button type="button" class="btn btn-outline-teal btn-sm" data-detail="${esc(p.id)}">${esc(tr("btnDetail"))}</button>
                <button type="button" class="btn btn-teal btn-sm" data-add="${esc(p.id)}">${esc(tr("btnAdd"))}</button>
              </div>
            </div>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-detail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = state.products.find((x) => x.id === btn.getAttribute("data-detail"));
        if (prod) openModal(prod);
      });
    });
    grid.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = state.products.find((x) => x.id === btn.getAttribute("data-add"));
        if (prod) addToCart(prod);
      });
    });
  }

  function setModalImage(url, title) {
    document.getElementById("m-media").innerHTML = `<img src="${esc(url)}" alt="${esc(title)}" />`;
  }

  function openModal(product) {
    state.modalProduct = product;
    const title = getProdName(product);
    document.getElementById("m-category").textContent = getProdCat(product);
    document.getElementById("m-title").textContent = title;
    document.getElementById("m-brand").textContent = product.brand;

    const rawGallery = Array.isArray(product.meta?.gallery) ? product.meta.gallery : [];
    const gallery = product.imageUrl
      ? rawGallery.includes(product.imageUrl)
        ? [product.imageUrl, ...rawGallery.filter((u) => u !== product.imageUrl)]
        : rawGallery.length > 1
        ? [product.imageUrl, ...rawGallery.slice(1)]
        : [product.imageUrl]
      : rawGallery;

    if (gallery.length > 0) {
      setModalImage(gallery[0], title);
    } else {
      document.getElementById("m-media").innerHTML = window.getEquipmentSvg(product.icon);
    }

    const thumbsEl = document.getElementById("m-thumbs");
    if (gallery.length > 1) {
      thumbsEl.style.display = "flex";
      thumbsEl.innerHTML = gallery
        .map(
          (src, idx) =>
            `<button type="button" class="gallery-thumb ${idx === 0 ? "active" : ""}" data-gidx="${idx}"><img src="${esc(src)}" alt="" /></button>`
        )
        .join("");
      thumbsEl.querySelectorAll(".gallery-thumb").forEach((tb) => {
        tb.addEventListener("click", () => {
          thumbsEl.querySelectorAll(".gallery-thumb").forEach((x) => x.classList.remove("active"));
          tb.classList.add("active");
          setModalImage(gallery[Number(tb.dataset.gidx)], title);
        });
      });
    } else {
      thumbsEl.style.display = "none";
      thumbsEl.innerHTML = "";
    }

    document.getElementById("m-desc").textContent = getProdDesc(product);
    document.getElementById("m-specs").innerHTML = getProdSpecs(product)
      .map((s) => `<li>${esc(s)}</li>`)
      .join("");

    const analysis = getProdAnalysis(product);
    const analysisEl = document.getElementById("m-analysis");
    if (analysis) {
      analysisEl.style.display = "block";
      analysisEl.innerHTML = `<strong>${esc(tr("modalAnalysisTitle"))}</strong> ${esc(analysis)}`;
    } else {
      analysisEl.style.display = "none";
    }

    if (Number(product.priceUsd) > 0) {
      document.getElementById("m-price").textContent = formatUsd(product.priceUsd);
      document.getElementById("m-uzs").textContent = "~ " + formatUzs(product.priceUsd);
    } else {
      document.getElementById("m-price").textContent = tr("askPrice");
      document.getElementById("m-uzs").textContent = tr("askPriceSub");
    }

    document.getElementById("product-modal").classList.add("open");
  }

  function closeModal() {
    document.getElementById("product-modal").classList.remove("open");
    state.modalProduct = null;
  }

  async function bootstrap() {
    document.getElementById("year").textContent = new Date().getFullYear();
    renderCart();
    renderHero();

    try {
      const res = await fetch("/api/public/bootstrap");
      const data = await res.json();
      state.settings = data.settings;
      state.products = data.products || [];
      document.getElementById("stat-products").textContent = `${state.products.length}+`;
      applySettings(state.settings);
      applyLanguage();
    } catch (err) {
      document.getElementById("catalog-count").textContent = "Yuklashda xatolik";
    }
  }

  // Hero slider controls + autoplay
  document.getElementById("hero-prev").addEventListener("click", () => {
    state.slideIdx = (state.slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    renderHero();
  });
  document.getElementById("hero-next").addEventListener("click", () => {
    state.slideIdx = (state.slideIdx + 1) % HERO_SLIDES.length;
    renderHero();
  });
  setInterval(() => {
    state.slideIdx = (state.slideIdx + 1) % HERO_SLIDES.length;
    renderHero();
  }, 6500);

  // Back to top
  const backBtn = document.getElementById("back-top");
  window.addEventListener("scroll", () => {
    backBtn.classList.toggle("show", window.scrollY > 360);
  });
  backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Events
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("gm_lang", state.lang);
      applyLanguage();
    });
  });

  document.querySelectorAll("[data-sector-cat]").forEach((card) => {
    card.addEventListener("click", () => {
      state.activeCategory = card.getAttribute("data-sector-cat");
      renderCategories();
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderProducts();
  });

  document.getElementById("m-close").addEventListener("click", closeModal);
  document.getElementById("product-modal").addEventListener("click", (e) => {
    if (e.target.id === "product-modal") closeModal();
  });
  document.getElementById("m-add-cart").addEventListener("click", () => {
    if (state.modalProduct) {
      addToCart(state.modalProduct);
      closeModal();
    }
  });

  document.getElementById("lead-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("lead-submit");
    const fb = document.getElementById("lead-feedback");
    btn.disabled = true;
    btn.textContent = "...";
    fb.style.display = "none";

    const payload = {
      name: document.getElementById("lead-name").value.trim(),
      phone: document.getElementById("lead-phone").value.trim(),
      company: document.getElementById("lead-company").value.trim(),
      message: document.getElementById("lead-message").value.trim(),
      productIds: state.cart.map((c) => c.id),
      productSummary:
        state.cart.length > 0
          ? state.cart.map((c) => c.name).join(", ")
          : "Umumiy konsultatsiya"
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Xatolik");

      fb.style.display = "block";
      fb.style.color = "#96ffb1";
      fb.textContent = tr("sentOk");
      e.target.reset();
      state.cart = [];
      saveCart();
      showToast(tr("sentOk"));
    } catch (err) {
      fb.style.display = "block";
      fb.style.color = "#f87171";
      fb.textContent = err.message || "Error";
    } finally {
      btn.disabled = false;
      btn.textContent = tr("fSubmit");
    }
  });

  bootstrap();
})();
