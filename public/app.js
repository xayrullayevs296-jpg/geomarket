(function () {
  const state = {
    settings: null,
    products: [],
    activeCategory: "all",
    search: "",
    cart: JSON.parse(localStorage.getItem("gm_cart") || "[]"),
    modalProduct: null
  };

  const STATUS_LABELS = {
    in_stock: "Omborda bor",
    on_order: "Buyurtmaga (5-7 kun)",
    out_of_stock: "Vaqtincha yo'q"
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatUsd(val) {
    return "$" + Number(val || 0).toLocaleString("en-US");
  }

  function formatUzs(usd) {
    const rate = state.settings?.usdRate || 12850;
    const sum = Math.round(Number(usd || 0) * rate);
    return sum.toLocaleString("ru-RU") + " so'm";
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
    if (!state.cart.some((c) => c.id === product.id)) {
      state.cart.push({ id: product.id, name: product.name });
      saveCart();
      showToast(`"${product.name}" so'rov savatiga qo'shildi`);
    } else {
      showToast(`"${product.name}" allaqachon savatda`);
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
        <button type="button" data-remove-id="${esc(item.id)}" aria-label="O'chirish">×</button>
      </span>`
      )
      .join("");

    chips.querySelectorAll("[data-remove-id]").forEach((btn) => {
      btn.addEventListener("click", () => removeFromCart(btn.getAttribute("data-remove-id")));
    });
  }

  function applySettings(s) {
    if (!s) return;
    document.getElementById("nav-brand").textContent = s.brandName || "GEOMARKET";
    document.getElementById("nav-tagline").textContent = s.tagline || "";
    const phoneEl = document.getElementById("nav-phone");
    phoneEl.textContent = s.phone || "";
    phoneEl.href = "tel:" + String(s.phone || "").replace(/\s+/g, "");
    document.getElementById("hero-badge").textContent = s.heroBadge || "";
    document.getElementById("hero-title").textContent = s.heroTitle || "";
    document.getElementById("hero-subtitle").textContent = s.heroSubtitle || "";
    document.getElementById("contact-phone").textContent = s.phone || "";
    document.getElementById("contact-address").textContent = s.address || "";
    document.getElementById("contact-email").textContent = s.email || "";
    const tg = document.getElementById("contact-telegram");
    tg.href = s.telegram || "#";
    tg.textContent = (s.telegram || "").replace("https://t.me/", "@") || "@geomarket_uz";
  }

  function renderCategories() {
    const cats = ["all", ...new Set(state.products.map((p) => p.category))];
    const container = document.getElementById("category-chips");
    container.innerHTML = cats
      .map((cat) => {
        const label = cat === "all" ? "Barchasi" : cat;
        const active = state.activeCategory === cat ? "active" : "";
        return `<button type="button" class="chip ${active}" data-cat="${esc(cat)}">${esc(label)}</button>`;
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
        p.shortDesc.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    document.getElementById("catalog-count").textContent = `${list.length} ta uskuna topildi`;
    const grid = document.getElementById("products-grid");

    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1; padding:32px; text-align:center; background:#fff; border-radius:14px; border:1px solid #e2e8f0; color:#64748b;">
        Qidiruv bo'yicha uskuna topilmadi. Filtrlarni tozalab ko'ring.
      </div>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const media = p.imageUrl
          ? `<img src="${esc(p.imageUrl)}" alt="${esc(p.name)}" loading="lazy" />`
          : window.getEquipmentSvg(p.icon);
        const topBadge = p.featured ? `<span class="product-top-badge">Tavsiya</span>` : "";
        const specPills = (p.specs || [])
          .slice(0, 2)
          .map((sp) => `<span class="spec-pill">${esc(sp.length > 34 ? sp.slice(0, 32) + "..." : sp)}</span>`)
          .join("");
        return `
        <article class="product-card">
          <div class="product-media">
            ${topBadge}
            <span class="product-cat-badge">${esc(p.category)}</span>
            ${media}
            <div class="product-media-overlay"></div>
          </div>
          <div class="product-body">
            <div>
              <div class="product-brand">${esc(p.brand)}</div>
              <h3 class="product-title">${esc(p.name)}</h3>
              <p class="product-desc">${esc(p.shortDesc)}</p>
              ${specPills ? `<div class="spec-pills">${specPills}</div>` : ""}
            </div>
            <div>
              <div class="product-price-row">
                <div>
                  <span class="price-usd">${formatUsd(p.priceUsd)}</span>
                  <span class="price-uzs">~ ${formatUzs(p.priceUsd)}</span>
                </div>
                <span class="status-pill status-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span>
              </div>
              <div class="card-actions" style="margin-top:12px;">
                <button type="button" class="btn btn-light-outline btn-sm" data-detail="${esc(p.id)}">Batafsil</button>
                <button type="button" class="btn btn-amber btn-sm" data-add="${esc(p.id)}">+ Savatga</button>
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

  function openModal(product) {
    state.modalProduct = product;
    document.getElementById("m-category").textContent = product.category;
    document.getElementById("m-title").textContent = product.name;
    document.getElementById("m-brand").textContent = product.brand;
    document.getElementById("m-media").innerHTML = product.imageUrl
      ? `<img src="${esc(product.imageUrl)}" alt="${esc(product.name)}" />`
      : window.getEquipmentSvg(product.icon);
    document.getElementById("m-desc").textContent = product.shortDesc;
    document.getElementById("m-specs").innerHTML = (product.specs || [])
      .map((s) => `<li>${esc(s)}</li>`)
      .join("");
    document.getElementById("m-price").textContent = formatUsd(product.priceUsd);
    document.getElementById("m-uzs").textContent = "~ " + formatUzs(product.priceUsd);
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
      renderCategories();
      renderProducts();
    } catch (err) {
      document.getElementById("catalog-count").textContent = "Yuklashda xatolik";
    }
  }

  // Events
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
    btn.textContent = "Yuborilmoqda...";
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
      fb.textContent = "Rahmat! Arizangiz qabul qilindi. Tez orada siz bilan bog'lanamiz.";
      e.target.reset();
      state.cart = [];
      saveCart();
      showToast("Ariza muvaffaqiyatli yuborildi!");
    } catch (err) {
      fb.style.display = "block";
      fb.style.color = "#f87171";
      fb.textContent = err.message || "Yuborishda xatolik yuz berdi.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Ariza yuborish →";
    }
  });

  bootstrap();
})();
