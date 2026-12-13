(function () {
  const I18N = window.GM_I18N || { UI: {}, CATEGORY_LABELS: {}, HERO_SLIDES: [], PRODUCTS: {} };
  const UI = I18N.UI;
  const HERO_SLIDES = I18N.HERO_SLIDES || [];
  const CATEGORY_LABELS = I18N.CATEGORY_LABELS || {};
  const PRODUCT_TRANS = I18N.PRODUCTS || {};

  const PATH_LANG_MATCH = window.location.pathname.match(/^\/(uz|ru|en|tr|zh)(?:\/|$)/i);
  const URL_LANG = PATH_LANG_MATCH ? PATH_LANG_MATCH[1].toLowerCase() : "uz";

  const state = {
    lang: UI[URL_LANG] ? URL_LANG : "uz",
    settings: null,
    products: [],
    activeCategory: "all",
    search: "",
    cart: JSON.parse(localStorage.getItem("gm_cart") || "[]"),
    modalProduct: null,
    slideIdx: 0
  };

  localStorage.setItem("gm_lang", state.lang);

  function tr(key) {
    return (UI[state.lang] && UI[state.lang][key]) || (UI.uz && UI.uz[key]) || key;
  }

  function productHref(id) {
    const prefix = state.lang === "uz" ? "" : `/${state.lang}`;
    return `${prefix}/mahsulot/${encodeURIComponent(id)}`;
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getProdLocale(p) {
    return (PRODUCT_TRANS[p.id] && PRODUCT_TRANS[p.id][state.lang]) || null;
  }

  function getProdName(p) {
    if (state.lang === "ru" && p.meta?.nameRu) return p.meta.nameRu;
    const loc = getProdLocale(p);
    return (loc && loc.name) || p.name;
  }

  function getProdCat(p) {
    const map = CATEGORY_LABELS[p.category];
    if (map && map[state.lang]) return map[state.lang];
    if (state.lang === "ru" && p.meta?.categoryRu) return p.meta.categoryRu;
    return p.category;
  }

  function getProdDesc(p) {
    if (state.lang === "ru" && p.meta?.shortDescRu) return p.meta.shortDescRu;
    const loc = getProdLocale(p);
    return (loc && loc.shortDesc) || p.shortDesc;
  }

  function getProdSpecs(p) {
    if (state.lang === "ru" && Array.isArray(p.meta?.specsRu) && p.meta.specsRu.length) {
      return p.meta.specsRu;
    }
    const loc = getProdLocale(p);
    return (loc && Array.isArray(loc.specs) && loc.specs.length ? loc.specs : p.specs) || [];
  }

  function getProdAnalysis(p) {
    if (state.lang === "ru") return p.meta?.analysisRu;
    if (state.lang === "uz") return p.meta?.analysisUz;
    const loc = getProdLocale(p);
    return (loc && loc.analysis) || p.meta?.analysisUz;
  }

  function formatUsd(val) {
    return "$" + Number(val || 0).toLocaleString("en-US");
  }
  function formatUzs(usd) {
    const rate = state.settings?.usdRate || 12850;
    const sum = Math.round(Number(usd || 0) * rate);
    return sum.toLocaleString("ru-RU") + " " + tr("currencySuffix");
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
      const content = s[state.lang] || s.uz;
      return `
      <div class="hero-slide ${idx === state.slideIdx ? "active" : ""}">
        <div class="hero-slide-grid">
          <div>
            <span class="hero-kicker">${esc(content.kicker)}</span>
            <h2 class="hero-slide-title">${esc(content.title)}</h2>
            <p class="hero-slide-sub">${esc(content.sub)}</p>
            <div class="hero-spec-list">
              ${(content.specs || []).map((sp) => `<span class="hero-spec-chip">${esc(sp)}</span>`).join("")}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:12px;">
              <button type="button" class="btn-pill btn-pill-primary" data-hero-cat="${esc(s.cat)}">${esc(tr("heroBtnCatalog"))}</button>
              <a href="#order" class="btn-pill btn-pill-dark">${esc(tr("heroBtnInquiry"))}</a>
            </div>
          </div>
          <div class="hero-media-box">
            <img src="${esc(s.img)}" alt="${esc(content.title)}" />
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
    document.documentElement.lang = state.lang;
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = tr(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = tr(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-cat-key]").forEach((el) => {
      const ck = el.getAttribute("data-cat-key");
      const map = CATEGORY_LABELS[ck];
      if (map && map[state.lang]) el.textContent = map[state.lang];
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
    const telHref = "tel:" + String(s.phone || "").replace(/\s+/g, "");
    document.getElementById("contact-phone").textContent = s.phone || "";
    document.getElementById("contact-phone-link").href = telHref;
    document.getElementById("dock-phone").href = telHref;
    const emailRow = document.getElementById("contact-email-row");
    const emailEl = document.getElementById("contact-email");
    const cleanEmail = String(s.email || "").trim();
    if (emailEl && emailRow) {
      emailEl.textContent = cleanEmail;
      emailRow.style.display = cleanEmail ? "" : "none";
    }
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
      const curName = getProdName(p).toLowerCase();
      const curDesc = getProdDesc(p).toLowerCase();
      const curCat = getProdCat(p).toLowerCase();
      const searchOk =
        !q ||
        curName.includes(q) ||
        curDesc.includes(q) ||
        curCat.includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        String(p.meta?.nameRu || "").toLowerCase().includes(q);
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
        const priceRowHtml =
          Number(p.priceUsd) > 0
            ? `<div class="product-price-row"><div><span class="price-usd">${formatUsd(p.priceUsd)}</span><span class="price-uzs">~ ${formatUzs(p.priceUsd)}</span></div></div>`
            : "";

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
              <h3 class="product-title"><a href="${productHref(p.id)}">${esc(title)}</a></h3>
              <p class="product-desc">${esc(desc)}</p>
              ${specPills ? `<div class="spec-pills">${specPills}</div>` : ""}
            </div>
            <div>
              ${priceRowHtml}
              <div class="card-actions" style="margin-top:12px;">
                <button type="button" class="btn btn-teal btn-sm" data-detail="${esc(p.id)}">${esc(tr("btnDetail"))}</button>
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
    const params = new URLSearchParams(window.location.search);
    const qParam = params.get("q");
    const catParam = params.get("cat");
    if (qParam) {
      state.search = qParam;
      const searchEl = document.getElementById("search-input");
      if (searchEl) searchEl.value = qParam;
    }
    if (catParam) {
      state.activeCategory = catParam;
    }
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
      const nextLang = btn.dataset.lang;
      if (!UI[nextLang]) return;
      localStorage.setItem("gm_lang", nextLang);
      const targetPrefix = nextLang === "uz" ? "/" : `/${nextLang}/`;
      const hash = window.location.hash || "";
      window.location.href = targetPrefix + window.location.search + hash;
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
