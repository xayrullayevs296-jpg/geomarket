(function () {
  const state = {
    tab: "dashboard",
    products: [],
    leads: [],
    settings: null
  };

  const STATUS_LABELS = {
    in_stock: "Omborda bor",
    on_order: "Buyurtmaga",
    out_of_stock: "Yo'q"
  };

  const LEAD_STATUS = {
    new: "Yangi",
    contacted: "Aloqaga chiqildi",
    done: "Yakunlandi",
    cancelled: "Bekor qilindi"
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__admToast);
    window.__admToast = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function api(url, options = {}) {
    const res = await fetch(url, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) {
      showLogin();
      throw new Error("Sessiya tugagan, qayta kiring");
    }
    if (!res.ok) throw new Error(data.error || "Xatolik yuz berdi");
    return data;
  }

  function showLogin() {
    document.getElementById("login-view").style.display = "flex";
    document.getElementById("app-view").style.display = "none";
  }

  function showApp() {
    document.getElementById("login-view").style.display = "none";
    document.getElementById("app-view").style.display = "grid";
    switchTab("dashboard");
  }

  function switchTab(tab) {
    state.tab = tab;
    const titles = {
      dashboard: "Dashboard",
      products: "Uskunalar Katalogi",
      leads: "Mijoz Arizalari (CRM)",
      settings: "Sayt Sozlamalari"
    };
    document.getElementById("page-title").textContent = titles[tab] || "Dashboard";

    document.querySelectorAll(".admin-nav button").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
    ["dashboard", "products", "leads", "settings"].forEach((t) => {
      document.getElementById("tab-" + t).style.display = t === tab ? "block" : "none";
    });

    if (tab === "dashboard") loadDashboard();
    if (tab === "products") loadProducts();
    if (tab === "leads") loadLeads();
    if (tab === "settings") loadSettings();
  }

  async function loadDashboard() {
    try {
      const d = await api("/api/admin/dashboard");
      document.getElementById("kpi-products").textContent = d.totalProducts;
      document.getElementById("kpi-instock").textContent = d.inStockProducts;
      document.getElementById("kpi-newleads").textContent = d.newLeads;
      document.getElementById("kpi-doneleads").textContent = d.doneLeads;
      document.getElementById("nav-new-leads").textContent = d.newLeads;
      document.getElementById("db-mode-badge").textContent =
        d.dbMode === "postgres"
          ? "Ma'lumotlar bazasi: PostgreSQL (Doimiy saqlash faol)"
          : "Ma'lumotlar bazasi: Local JSON (Render uchun PostgreSQL ulash tavsiya etiladi)";

      const maxCat = Math.max(1, ...(d.categories || []).map((c) => c.count));
      document.getElementById("cat-chart").innerHTML = (d.categories || [])
        .map(
          (c) => `
          <div class="bar-row">
            <span style="width:120px; font-weight:600;">${esc(c.name)}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((c.count / maxCat) * 100)}%"></div></div>
            <strong style="width:28px; text-align:right;">${c.count}</strong>
          </div>`
        )
        .join("");

      document.getElementById("recent-leads-list").innerHTML =
        (d.recentLeads || []).length === 0
          ? `<div style="font-size:13px; color:#64748b;">Hozircha arizalar yo'q.</div>`
          : d.recentLeads
              .map(
                (l) => `
                <div style="padding:10px; border-radius:10px; background:#f8fafc; border:1px solid #e2e8f0; display:flex; justify-content:space-between; gap:10px; font-size:13px;">
                  <div>
                    <strong>${esc(l.name)}</strong> <span style="color:#64748b;">(${esc(l.phone)})</span>
                    <div style="font-size:12px; color:#475569;">${esc(l.productSummary)}</div>
                  </div>
                  <span class="status-pill status-${l.status === "done" ? "in_stock" : l.status === "new" ? "on_order" : "out_of_stock"}">${esc(LEAD_STATUS[l.status] || l.status)}</span>
                </div>`
              )
              .join("");
    } catch (err) {
      showToast(err.message);
    }
  }

  async function loadProducts() {
    try {
      const data = await api("/api/admin/products");
      state.products = data.products || [];
      const catSel = document.getElementById("adm-prod-cat");
      const currentVal = catSel.value;
      const cats = [...new Set(state.products.map((p) => p.category))];
      catSel.innerHTML =
        `<option value="all">Barcha toifalar</option>` +
        cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
      if (cats.includes(currentVal)) catSel.value = currentVal;
      renderProductsTable();
    } catch (err) {
      showToast(err.message);
    }
  }

  function renderProductsTable() {
    const q = document.getElementById("adm-prod-search").value.trim().toLowerCase();
    const cat = document.getElementById("adm-prod-cat").value;
    const rows = state.products.filter((p) => {
      const catOk = cat === "all" || p.category === cat;
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    document.getElementById("adm-products-body").innerHTML = rows
      .map(
        (p) => `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:48px; height:36px; border-radius:8px; background:#0f172a; display:flex; align-items:center; justify-content:center; overflow:hidden; flex-shrink:0;">
                ${p.imageUrl ? `<img src="${esc(p.imageUrl)}" style="width:100%; height:100%; object-fit:cover;" />` : `<div style="transform:scale(0.32);">${window.getEquipmentSvg(p.icon)}</div>`}
              </div>
              <div>
                <strong>${esc(p.name)}</strong> ${p.featured ? `<span style="font-size:10px; background:#fef3c7; color:#b45309; padding:1px 5px; border-radius:4px; font-weight:700;">TOP</span>` : ""}
                <div style="font-size:12px; color:#64748b;">${esc(p.brand)}</div>
              </div>
            </div>
          </td>
          <td>${esc(p.category)}</td>
          <td><strong>${Number(p.priceUsd) > 0 ? "$" + Number(p.priceUsd).toLocaleString("en-US") : "Narx so'rash"}</strong></td>
          <td><span class="status-pill status-${esc(p.status)}">${esc(STATUS_LABELS[p.status] || p.status)}</span></td>
          <td>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-light-outline btn-sm" data-edit="${esc(p.id)}">Tahrirlash</button>
              <button type="button" class="btn btn-danger btn-sm" data-del="${esc(p.id)}">O'chirish</button>
            </div>
          </td>
        </tr>`
      )
      .join("");

    document.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = state.products.find((x) => x.id === btn.dataset.edit);
        if (p) openProductModal(p);
      });
    });

    document.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!confirm("Ushbu uskunani o'chirishga ishonchingiz komilmi?")) return;
        try {
          await api("/api/admin/products/" + encodeURIComponent(btn.dataset.del), {
            method: "DELETE"
          });
          showToast("Uskuna o'chirildi");
          loadProducts();
        } catch (err) {
          showToast(err.message);
        }
      });
    });
  }

  function openProductModal(p = null) {
    document.getElementById("pm-heading").textContent = p ? "Uskunani tahrirlash" : "Yangi uskuna qo'shish";
    document.getElementById("pm-id").value = p ? p.id : "";
    document.getElementById("pm-name").value = p ? p.name : "";
    document.getElementById("pm-brand").value = p ? p.brand : "";
    document.getElementById("pm-category").value = p ? p.category : "GNSS RTK";
    document.getElementById("pm-price").value = p ? p.priceUsd : "";
    document.getElementById("pm-status").value = p ? p.status : "in_stock";
    document.getElementById("pm-icon").value = p ? p.icon : "gnss";
    document.getElementById("pm-imageUrl").value = p ? p.imageUrl || "" : "";
    document.getElementById("pm-shortDesc").value = p ? p.shortDesc : "";
    document.getElementById("pm-specs").value = p ? (p.specs || []).join("\n") : "";
    document.getElementById("pm-featured").checked = Boolean(p && p.featured);
    document.getElementById("prod-modal").classList.add("open");
  }

  function closeProductModal() {
    document.getElementById("prod-modal").classList.remove("open");
  }

  async function loadLeads() {
    try {
      const status = document.getElementById("adm-lead-filter").value;
      const data = await api("/api/admin/leads?status=" + encodeURIComponent(status));
      state.leads = data.leads || [];
      const newCount = state.leads.filter((l) => l.status === "new").length;
      if (status === "all") document.getElementById("nav-new-leads").textContent = newCount;

      document.getElementById("adm-leads-body").innerHTML =
        state.leads.length === 0
          ? `<tr><td colspan="6" style="text-align:center; color:#64748b; padding:24px;">Arizalar topilmadi</td></tr>`
          : state.leads
              .map(
                (l) => `
            <tr>
              <td>
                <strong>${esc(l.name)}</strong>
                <div style="font-size:12px; color:#64748b;">${esc(l.company || "Jismoniy shaxs")}</div>
                <div style="font-size:11px; color:#94a3b8;">${new Date(l.createdAt).toLocaleString("uz-UZ")}</div>
              </td>
              <td><a href="tel:${esc(l.phone)}" style="font-weight:700; color:#0f172a;">${esc(l.phone)}</a></td>
              <td style="max-width:260px;">
                <div style="font-weight:600; font-size:12px;">${esc(l.productSummary)}</div>
                <div style="font-size:12px; color:#475569;">${esc(l.message)}</div>
              </td>
              <td>
                <select class="search-input" style="min-width:130px; padding:6px 8px;" data-lead-status="${esc(l.id)}">
                  <option value="new" ${l.status === "new" ? "selected" : ""}>Yangi</option>
                  <option value="contacted" ${l.status === "contacted" ? "selected" : ""}>Aloqaga chiqildi</option>
                  <option value="done" ${l.status === "done" ? "selected" : ""}>Yakunlandi</option>
                  <option value="cancelled" ${l.status === "cancelled" ? "selected" : ""}>Bekor qilindi</option>
                </select>
              </td>
              <td>
                <div style="display:flex; gap:4px;">
                  <input type="text" class="search-input" style="min-width:140px; padding:6px 8px;" data-lead-note="${esc(l.id)}" value="${esc(l.adminNote)}" placeholder="Izoh..." />
                  <button type="button" class="btn btn-light-outline btn-sm" data-save-note="${esc(l.id)}">OK</button>
                </div>
              </td>
              <td>
                <button type="button" class="btn btn-danger btn-sm" data-del-lead="${esc(l.id)}">✕</button>
              </td>
            </tr>`
              )
              .join("");

      document.querySelectorAll("[data-lead-status]").forEach((sel) => {
        sel.addEventListener("change", async () => {
          try {
            await api("/api/admin/leads/" + encodeURIComponent(sel.dataset.leadStatus), {
              method: "PATCH",
              body: JSON.stringify({ status: sel.value })
            });
            showToast("Ariza statusi yangilandi");
            loadDashboard();
          } catch (err) {
            showToast(err.message);
          }
        });
      });

      document.querySelectorAll("[data-save-note]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const id = btn.dataset.saveNote;
          const note = document.querySelector(`[data-lead-note="${CSS.escape(id)}"]`).value;
          try {
            await api("/api/admin/leads/" + encodeURIComponent(id), {
              method: "PATCH",
              body: JSON.stringify({ adminNote: note })
            });
            showToast("Izoh saqlandi");
          } catch (err) {
            showToast(err.message);
          }
        });
      });

      document.querySelectorAll("[data-del-lead]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (!confirm("Arizani o'chirasizmi?")) return;
          try {
            await api("/api/admin/leads/" + encodeURIComponent(btn.dataset.delLead), {
              method: "DELETE"
            });
            showToast("Ariza o'chirildi");
            loadLeads();
          } catch (err) {
            showToast(err.message);
          }
        });
      });
    } catch (err) {
      showToast(err.message);
    }
  }

  async function loadSettings() {
    try {
      const data = await api("/api/admin/settings");
      const s = data.settings;
      state.settings = s;
      [
        "brandName",
        "tagline",
        "phone",
        "telegram",
        "email",
        "address",
        "usdRate",
        "heroBadge",
        "heroTitle",
        "heroSubtitle"
      ].forEach((k) => {
        document.getElementById("set-" + k).value = s[k] ?? "";
      });
    } catch (err) {
      showToast(err.message);
    }
  }

  // Event bindings
  document.querySelectorAll(".admin-nav button").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("login-error");
    errEl.style.display = "none";
    try {
      await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          username: document.getElementById("login-user").value.trim(),
          password: document.getElementById("login-pass").value
        })
      });
      showApp();
    } catch (err) {
      errEl.style.display = "block";
      errEl.textContent = err.message;
    }
  });

  document.getElementById("logout-btn").addEventListener("click", async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    showLogin();
  });

  document.getElementById("adm-prod-search").addEventListener("input", renderProductsTable);
  document.getElementById("adm-prod-cat").addEventListener("change", renderProductsTable);
  document.getElementById("add-product-btn").addEventListener("click", () => openProductModal(null));
  document.getElementById("pm-close").addEventListener("click", closeProductModal);
  document.getElementById("pm-cancel").addEventListener("click", closeProductModal);
  document.getElementById("prod-modal").addEventListener("click", (e) => {
    if (e.target.id === "prod-modal") closeProductModal();
  });

  document.getElementById("prod-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = document.getElementById("pm-id").value;
    const payload = {
      name: document.getElementById("pm-name").value.trim(),
      brand: document.getElementById("pm-brand").value.trim(),
      category: document.getElementById("pm-category").value.trim(),
      priceUsd: Number(document.getElementById("pm-price").value),
      status: document.getElementById("pm-status").value,
      icon: document.getElementById("pm-icon").value,
      imageUrl: document.getElementById("pm-imageUrl").value.trim(),
      shortDesc: document.getElementById("pm-shortDesc").value.trim(),
      specs: document.getElementById("pm-specs").value,
      featured: document.getElementById("pm-featured").checked
    };
    try {
      if (id) {
        await api("/api/admin/products/" + encodeURIComponent(id), {
          method: "PUT",
          body: JSON.stringify(payload)
        });
        showToast("Uskuna yangilandi");
      } else {
        await api("/api/admin/products", {
          method: "POST",
          body: JSON.stringify(payload)
        });
        showToast("Yangi uskuna qo'shildi");
      }
      closeProductModal();
      loadProducts();
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("adm-lead-filter").addEventListener("change", loadLeads);

  document.getElementById("settings-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {};
    [
      "brandName",
      "tagline",
      "phone",
      "telegram",
      "email",
      "address",
      "usdRate",
      "heroBadge",
      "heroTitle",
      "heroSubtitle"
    ].forEach((k) => {
      payload[k] = document.getElementById("set-" + k).value;
    });
    try {
      await api("/api/admin/settings", {
        method: "PUT",
        body: JSON.stringify(payload)
      });
      showToast("Sozlamalar saqlandi");
    } catch (err) {
      showToast(err.message);
    }
  });

  document.getElementById("password-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await api("/api/auth/password", {
        method: "POST",
        body: JSON.stringify({
          currentPassword: document.getElementById("pw-current").value,
          newPassword: document.getElementById("pw-new").value
        })
      });
      e.target.reset();
      showToast("Parol muvaffaqiyatli yangilandi");
    } catch (err) {
      showToast(err.message);
    }
  });

  // Boot auth check
  fetch("/api/auth/me")
    .then((r) => (r.ok ? showApp() : showLogin()))
    .catch(() => showLogin());
})();
