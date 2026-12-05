(function () {
  const state = {
    lang: localStorage.getItem("gm_lang") || "uz",
    settings: null,
    products: [],
    activeCategory: "all",
    search: "",
    cart: JSON.parse(localStorage.getItem("gm_cart") || "[]"),
    modalProduct: null
  };

  const UI = {
    uz: {
      navSectors: "Bo'limlar",
      navCatalog: "Katalog",
      navServices: "Servis 24/7",
      navOrder: "Aloqa",
      cartBtn: "Savat",
      heroCtaCatalog: "Katalogni ko'rish →",
      heroCtaBot: "Telegram bot (@geomarketuz_bot)",
      stat1Lbl: "Full GNSS RTK kanallari",
      stat2Lbl: "Katalogdagi modellar",
      stat3Lbl: "Mutaxassis maslahati",
      heroCardTitle: "APEKS & Leica rasmiy assortimenti",
      heroCardSub: "GNSS RTK • Taxeometrlar • 3D SLAM • Aksessuarlar",
      heroCardBtn: "Modellar →",
      sec1Title: "GNSS RTK Tizimlari",
      sec1Desc: "MAX5 + AP40, AP80 Pro, AP60 Vision, AP20AR, AP10 →",
      sec2Title: "Taxeometr va Nivelirlar",
      sec2Desc: "APEKS AM02, AM02i Android va APL32 optik nivelir →",
      sec3Title: "3D Skaner va Eholotlar",
      sec3Desc: "Ascan X1 SLAM 3D skaner va BathS-3 eholot kemasi →",
      sec4Title: "Shtativ, Vexa va Prizmalar",
      sec4Desc: "AT60W, AT40L, Karbon vexa, Treger, Leica & Topcon →",
      catEyebrow: "Uskunalar katalogi",
      catHeading: "Geomarket.uz — Barcha geodezik priborlar",
      searchPh: "Model, brend yoki toifa bo'yicha qidirish...",
      allCat: "Barchasi",
      foundSuffix: "ta uskuna topildi",
      noResults: "Qidiruv bo'yicha uskuna topilmadi. Filtrlarni tozalab ko'ring.",
      featured: "Tavsiya",
      btnDetail: "Batafsil",
      btnAdd: "+ Savatga",
      askPrice: "Narx so'rash",
      askPriceSub: "Operator orqali kelishiladi",
      in_stock: "Omborda bor",
      on_order: "Buyurtmaga",
      out_of_stock: "Vaqtincha yo'q",
      srvEyebrow: "Rasmiy qo'llab-quvvatlash",
      srvHeading: "Nega mutaxassislar Geomarket.uz ni tanlaydi?",
      srv1Title: "AutoCAD DXF/DWG qo'llab-quvvatlash",
      srv1Desc: "Barcha GNSS va taxeometrlar to'g'ridan-to'g'ri CAD chizmalar bilan cheksiz litsenziyada ishlaydi.",
      srv2Title: "Doimiy texnik yordam",
      srv2Desc: "Mas'ul mutaxassisimiz @Salohiddingeo1 har qanday savol va sozlashda 24/7 yordam beradi.",
      srv3Title: "Kalibrlash va ehtiyot qismlar",
      srv3Desc: "Barcha priborlar tekshiruvdan o'tgan, original aksessuar va batareyalar bilan yetkaziladi.",
      srv4Title: "Tezkor yetkazib berish",
      srv4Desc: "O'zbekistonning barcha viloyatlariga shartnoma asosida va naqd to'lovda yetkazamiz.",
      orderEyebrow: "Buyurtma berish / Bog'lanish",
      orderHeading: "Narx bilish va buyurtma berish uchun aloqaga chiqing",
      orderDesc: "Kerakli uskunalarni savatga qo'shing yoki telefon raqamingizni qoldiring — mutaxassisimiz 24/7 aloqada.",
      lblPhone: "Telefon:",
      lblSpecialist: "Mutaxassis:",
      lblHours: "Xizmat:",
      selectedItems: "Tanlangan uskunalar:",
      fName: "Ismingiz *",
      fPhone: "Telefon raqam *",
      fCompany: "Kompaniya / Tashkilot nomi",
      fMsg: "Izoh yoki savolingiz",
      fSubmit: "Buyurtma / So'rov yuborish →",
      footerRights: "Barcha huquqlar himoyalangan.",
      footerAdmin: "Admin panel →",
      modalSpecs: "Texnik xususiyatlari",
      modalAnalysisTitle: "Mutaxassis tahlili:",
      modalTg: "@Salohiddingeo1 yozish",
      modalAddCart: "Savatga qo'shish",
      sentOk: "Rahmat! Arizangiz qabul qilindi. Tez orada mutaxassisimiz aloqaga chiqadi."
    },
    ru: {
      navSectors: "Разделы",
      navCatalog: "Каталог",
      navServices: "Сервис 24/7",
      navOrder: "Контакты",
      cartBtn: "Корзина",
      heroCtaCatalog: "Открыть каталог →",
      heroCtaBot: "Telegram бот (@geomarketuz_bot)",
      stat1Lbl: "Каналов Full GNSS RTK",
      stat2Lbl: "Моделей в каталоге",
      stat3Lbl: "Консультация 24/7",
      heroCardTitle: "Официальный каталог APEKS & Leica",
      heroCardSub: "GNSS RTK • Тахеометры • 3D SLAM • Аксессуары",
      heroCardBtn: "Модели →",
      sec1Title: "GNSS RTK Оборудование",
      sec1Desc: "MAX5 + AP40, AP80 Pro, AP60 Vision, AP20AR, AP10 →",
      sec2Title: "Тахеометры и Нивелиры",
      sec2Desc: "APEKS AM02, AM02i Android и нивелир APL32 →",
      sec3Title: "3D Сканеры и Эхолоты",
      sec3Desc: "3D SLAM сканер Ascan X1 и эхолот BathS-3 →",
      sec4Title: "Штативы, Вехи и Призмы",
      sec4Desc: "AT60W, AT40L, Карбоновая веха, Трегер, Leica & Topcon →",
      catEyebrow: "Каталог оборудования",
      catHeading: "Geomarket.uz — Все геодезические приборы",
      searchPh: "Поиск по модели, бренду или разделу...",
      allCat: "Все разделы",
      foundSuffix: "позиций найдено",
      noResults: "По вашему запросу ничего не найдено. Сбросьте фильтры.",
      featured: "Хит",
      btnDetail: "Подробнее",
      btnAdd: "+ В заявку",
      askPrice: "Уточнить цену",
      askPriceSub: "По запросу у специалиста",
      in_stock: "В наличии",
      on_order: "Под заказ",
      out_of_stock: "Нет в наличии",
      srvEyebrow: "Официальная поддержка",
      srvHeading: "Почему геодезисты выбирают Geomarket.uz?",
      srv1Title: "Прямая работа с AutoCAD DXF/DWG",
      srv1Desc: "Приборы работают напрямую с CAD чертежами и бессрочной лицензией ApekSurv.",
      srv2Title: "Техподдержка 24/7",
      srv2Desc: "Наш специалист @Salohiddingeo1 всегда на связи для подбора и настройки прибора.",
      srv3Title: "Калибровка и сервис",
      srv3Desc: "Официальная проверка приборов, оригинальные батареи и комплектующие.",
      srv4Title: "Доставка по Узбекистану",
      srv4Desc: "Поставка по договору (перечисление) и за наличный расчет по всем регионам.",
      orderEyebrow: "Заказать / Связаться",
      orderHeading: "Узнайте цену и получите коммерческое предложение",
      orderDesc: "Добавьте интересующие приборы в заявку или оставьте телефон — мы на связи 24/7.",
      lblPhone: "Телефон:",
      lblSpecialist: "Специалист:",
      lblHours: "Сервис:",
      selectedItems: "Выбранные приборы:",
      fName: "Ваше имя *",
      fPhone: "Телефон *",
      fCompany: "Компания / Организация",
      fMsg: "Комментарий или вопрос",
      fSubmit: "Отправить заявку →",
      footerRights: "Все права защищены.",
      footerAdmin: "Админ панель →",
      modalSpecs: "Технические характеристики",
      modalAnalysisTitle: "Экспертная оценка:",
      modalTg: "Написать @Salohiddingeo1",
      modalAddCart: "Добавить в заявку",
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

  function applyLanguage() {
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.textContent = tr(k);
    });
    document.getElementById("search-input").placeholder = tr("searchPh");
    if (state.lang === "ru") {
      document.getElementById("hero-title").textContent =
        "Современное высокоточное геодезическое и измерительное оборудование";
      document.getElementById("hero-subtitle").textContent =
        "GNSS RTK комплексы APEKS, Android-тахеометры, 3D SLAM сканеры Ascan X1, оптические нивелиры, эхолоты и аксессуары Leica/Topcon на выгодных условиях.";
    } else if (state.settings) {
      document.getElementById("hero-title").textContent = state.settings.heroTitle || "";
      document.getElementById("hero-subtitle").textContent = state.settings.heroSubtitle || "";
    }
    renderCategories();
    renderProducts();
  }

  function applySettings(s) {
    if (!s) return;
    document.getElementById("nav-brand").textContent = s.brandName || "GEOMARKET.UZ";
    document.getElementById("nav-tagline").textContent = s.tagline || "";
    const phoneEl = document.getElementById("nav-phone");
    phoneEl.textContent = s.phone || "";
    phoneEl.href = "tel:" + String(s.phone || "").replace(/\s+/g, "");
    document.getElementById("contact-phone").textContent = s.phone || "";
    document.getElementById("contact-phone-link").href =
      "tel:" + String(s.phone || "").replace(/\s+/g, "");
    document.getElementById("hero-badge").textContent = s.heroBadge || "";
    document.getElementById("hero-title").textContent = s.heroTitle || "";
    document.getElementById("hero-subtitle").textContent = s.heroSubtitle || "";
    document.getElementById("contact-address").textContent = s.address || "";
    document.getElementById("contact-email").textContent = s.email || "";
    const tg = document.getElementById("contact-telegram");
    tg.href = s.telegram || "#";
    tg.textContent = (s.telegram || "").replace("https://t.me/", "@") || "@Salohiddingeo1";
    const botLink = document.getElementById("contact-bot");
    if (s.botUrl) {
      botLink.href = s.botUrl;
      document.getElementById("hero-bot-link").href = s.botUrl;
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
    const container = document.getElementById("category-chips");
    container.innerHTML = Array.from(catMap.entries())
      .map(([catKey, catLabel]) => {
        const active = state.activeCategory === catKey ? "active" : "";
        return `<button type="button" class="chip ${active}" data-cat="${esc(catKey)}">${esc(catLabel)}</button>`;
      })
      .join("");

    container.querySelectorAll(".chip").forEach((btn) => {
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
      grid.innerHTML = `<div style="grid-column:1/-1; padding:32px; text-align:center; background:#fff; border-radius:14px; border:1px solid #e2e8f0; color:#64748b;">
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
            <div class="product-media-overlay"></div>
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
                <button type="button" class="btn btn-light-outline btn-sm" data-detail="${esc(p.id)}">${esc(tr("btnDetail"))}</button>
                <button type="button" class="btn btn-amber btn-sm" data-add="${esc(p.id)}">${esc(tr("btnAdd"))}</button>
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

    const gallery = Array.isArray(product.meta?.gallery) && product.meta.gallery.length
      ? product.meta.gallery
      : product.imageUrl
      ? [product.imageUrl]
      : [];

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
      fb.style.color = "#4ade80";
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
