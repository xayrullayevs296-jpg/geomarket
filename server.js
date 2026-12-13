const fs = require("node:fs");
const path = require("node:path");
const express = require("express");
const store = require("./src/store");
const {
  buildRobotsTxt,
  buildSitemapXml,
  renderHomePage,
  renderCategoryPage,
  renderProductPage
} = require("./src/seo");
const {
  setSessionCookie,
  clearSessionCookie,
  requireAdmin,
  parseCookies,
  verifyToken,
  COOKIE_NAME,
  checkLoginRateLimit,
  resetLoginRateLimit
} = require("./src/auth");

const PORT = Number(process.env.PORT) || 3000;
const rawAdminPath = String(process.env.ADMIN_PATH || "/boshqaruv-x94k").trim();
const ADMIN_PATH = (rawAdminPath.startsWith("/") ? rawAdminPath : "/" + rawAdminPath).replace(/\/+$/, "") || "/boshqaruv-x94k";
const ADMIN_HTML = fs
  .readFileSync(path.join(__dirname, "views", "admin.html"), "utf8")
  .replace("__ADMIN_JS__", `${ADMIN_PATH}/admin.js`);
const ADMIN_JS_PATH = path.join(__dirname, "views", "admin.js");
const INDEX_HTML_TEMPLATE = fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf8");
const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  const host = String(req.hostname || "").toLowerCase();
  if (host.endsWith(".onrender.com")) {
    res.setHeader("X-Robots-Tag", "noindex, follow");
    if (req.path !== "/api/health" && (req.method === "GET" || req.method === "HEAD")) {
      return res.redirect(301, `https://geo-market.uz${req.originalUrl}`);
    }
  }
  next();
});

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false }));

// Static assets: keep images cached, revalidate HTML/CSS/JS immediately
app.use(
  "/images",
  express.static(path.join(__dirname, "public", "images"), {
    maxAge: process.env.NODE_ENV === "production" ? "1d" : 0
  })
);
app.use(
  express.static(path.join(__dirname, "public"), {
    index: false,
    maxAge: 0,
    setHeaders: (res) => {
      res.setHeader("Cache-Control", "no-cache");
    }
  })
);

// Health check for Render.com
app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    db: store.getMode(),
    uptimeSec: Math.round(process.uptime())
  });
});

// Single round-trip public bootstrap
app.get("/api/public/bootstrap", async (req, res, next) => {
  try {
    const [settings, products] = await Promise.all([
      store.getSettings(),
      store.getProducts({
        category: req.query.category,
        search: req.query.search
      })
    ]);
    res.json({ settings, products });
  } catch (err) {
    next(err);
  }
});

// Public lead submission
app.post("/api/leads", async (req, res, next) => {
  try {
    const { name, phone, company, productIds, productSummary, message } = req.body || {};
    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: "Ismingizni kiriting (kamida 2 ta harf)" });
    }
    if (!phone || String(phone).trim().length < 7) {
      return res.status(400).json({ error: "Telefon raqamingizni to'g'ri kiriting" });
    }
    const lead = await store.createLead({
      name,
      phone,
      company,
      productIds,
      productSummary,
      message
    });
    res.status(201).json({ ok: true, leadId: lead.id });
  } catch (err) {
    next(err);
  }
});

// Auth routes
app.get("/api/auth/me", (req, res) => {
  const cookies = parseCookies(req);
  const session = verifyToken(cookies[COOKIE_NAME]);
  if (!session) {
    return res.status(401).json({ authenticated: false });
  }
  return res.json({ authenticated: true, username: session.u });
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const ip = req.ip || "unknown";
    if (!checkLoginRateLimit(ip)) {
      return res.status(429).json({
        error: "Juda ko'p urinish. 15 daqiqadan keyin qayta urinib ko'ring."
      });
    }
    const { username, password } = req.body || {};
    if (!username || !password) {
      return res.status(400).json({ error: "Login va parolni kiriting" });
    }
    const valid = await store.verifyAdmin(String(username).trim(), String(password));
    if (!valid) {
      return res.status(401).json({ error: "Login yoki parol noto'g'ri" });
    }
    resetLoginRateLimit(ip);
    setSessionCookie(req, res, String(username).trim());
    return res.json({ ok: true, username: String(username).trim() });
  } catch (err) {
    next(err);
  }
});

app.post("/api/auth/logout", (req, res) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

app.post("/api/auth/password", requireAdmin, async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body || {};
    if (!newPassword || String(newPassword).length < 6) {
      return res.status(400).json({ error: "Yangi parol kamida 6 ta belgidan iborat bo'lsin" });
    }
    const ok = await store.verifyAdmin(req.adminUser, String(currentPassword || ""));
    if (!ok) {
      return res.status(400).json({ error: "Joriy parol noto'g'ri" });
    }
    await store.updateAdminPassword(req.adminUser, String(newPassword));
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

// Admin API routes
app.get("/api/admin/dashboard", requireAdmin, async (req, res, next) => {
  try {
    const data = await store.getAdminDashboard();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

app.get("/api/admin/products", requireAdmin, async (req, res, next) => {
  try {
    const products = await store.getProducts({
      category: req.query.category,
      search: req.query.search
    });
    res.json({ products });
  } catch (err) {
    next(err);
  }
});

app.post("/api/admin/products", requireAdmin, async (req, res, next) => {
  try {
    const { name } = req.body || {};
    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: "Uskuna nomi kiritilishi shart" });
    }
    const product = await store.createProduct(req.body);
    res.status(201).json({ product });
  } catch (err) {
    next(err);
  }
});

app.put("/api/admin/products/:id", requireAdmin, async (req, res, next) => {
  try {
    const updated = await store.updateProduct(req.params.id, req.body || {});
    if (!updated) return res.status(404).json({ error: "Uskuna topilmadi" });
    res.json({ product: updated });
  } catch (err) {
    next(err);
  }
});

app.delete("/api/admin/products/:id", requireAdmin, async (req, res, next) => {
  try {
    const ok = await store.deleteProduct(req.params.id);
    if (!ok) return res.status(404).json({ error: "Uskuna topilmadi" });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.get("/api/admin/leads", requireAdmin, async (req, res, next) => {
  try {
    const leads = await store.getLeads(req.query.status || "all");
    res.json({ leads });
  } catch (err) {
    next(err);
  }
});

app.patch("/api/admin/leads/:id", requireAdmin, async (req, res, next) => {
  try {
    const updated = await store.updateLead(req.params.id, req.body || {});
    if (!updated) return res.status(404).json({ error: "Ariza topilmadi" });
    res.json({ lead: updated });
  } catch (err) {
    next(err);
  }
});

app.delete("/api/admin/leads/:id", requireAdmin, async (req, res, next) => {
  try {
    const ok = await store.deleteLead(req.params.id);
    if (!ok) return res.status(404).json({ error: "Ariza topilmadi" });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

app.get("/api/admin/leads/export", requireAdmin, async (req, res, next) => {
  try {
    const leads = await store.getLeads("all");
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["ID", "Sana", "Ism", "Telefon", "Kompaniya", "Uskunalar", "Status", "Izoh", "Admin izohi"];
    const rows = leads.map((l) =>
      [l.id, l.createdAt, l.name, l.phone, l.company, l.productSummary, l.status, l.message, l.adminNote]
        .map(esc)
        .join(",")
    );
    const csv = "\uFEFF" + [header.join(","), ...rows].join("\r\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", "attachment; filename=geomarket-arizalar.csv");
    res.send(csv);
  } catch (err) {
    next(err);
  }
});

app.get("/api/admin/settings", requireAdmin, async (req, res, next) => {
  try {
    const settings = await store.getSettings();
    res.json({ settings });
  } catch (err) {
    next(err);
  }
});

app.put("/api/admin/settings", requireAdmin, async (req, res, next) => {
  try {
    const settings = await store.updateSettings(req.body || {});
    res.json({ settings });
  } catch (err) {
    next(err);
  }
});

// Private Admin Panel routes (hidden from public /admin)
app.get(ADMIN_PATH, (req, res) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.type("html").send(ADMIN_HTML);
});

app.get(`${ADMIN_PATH}/admin.js`, (req, res) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.sendFile(ADMIN_JS_PATH);
});

app.get(["/admin", "/admin.html", "/admin.js"], (req, res) => {
  res.status(404).type("text").send("Not Found");
});

app.get("/robots.txt", (req, res) => {
  res.type("text/plain; charset=utf-8").send(buildRobotsTxt(ADMIN_PATH));
});

app.get("/sitemap.xml", async (req, res, next) => {
  try {
    const products = await store.getProducts({});
    res.type("application/xml; charset=utf-8").send(buildSitemapXml(products));
  } catch (err) {
    next(err);
  }
});

// Optional IndexNow key verification file via INDEXNOW_KEY env var
const INDEXNOW_KEY = String(process.env.INDEXNOW_KEY || "").trim();
if (/^[a-zA-Z0-9-]{8,128}$/.test(INDEXNOW_KEY)) {
  app.get(`/${INDEXNOW_KEY}.txt`, (req, res) => {
    res.type("text/plain; charset=utf-8").send(INDEXNOW_KEY);
  });
}

async function handleProductPage(req, res, next, lang = "uz") {
  try {
    const [settings, products] = await Promise.all([
      store.getSettings(),
      store.getProducts({})
    ]);
    const product = products.find((p) => p.id === req.params.id);
    if (!product) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      return res.status(404).type("html").send(
        '<!DOCTYPE html><html lang="uz"><head><meta charset="UTF-8"><meta name="robots" content="noindex"><title>Topilmadi | GEO-MARKET.UZ</title></head><body style="font-family:Arial,sans-serif;padding:40px;text-align:center;"><h1>Uskuna topilmadi</h1><p><a href="/">GEO-MARKET.UZ bosh sahifasiga qaytish</a></p></body></html>'
      );
    }
    const related = products
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 4);
    res.setHeader("Cache-Control", "no-cache");
    return res.type("html").send(renderProductPage({ lang, product, related, settings }));
  } catch (err) {
    next(err);
  }
}

async function handleCategoryPage(req, res, next, lang = "uz") {
  try {
    const [settings, products] = await Promise.all([
      store.getSettings(),
      store.getProducts({})
    ]);
    const html = renderCategoryPage({ slug: req.params.slug, lang, products, settings });
    if (!html) {
      res.setHeader("X-Robots-Tag", "noindex, nofollow");
      return res.status(404).type("text").send("Not Found");
    }
    res.setHeader("Cache-Control", "no-cache");
    return res.type("html").send(html);
  } catch (err) {
    next(err);
  }
}

async function handleHomePage(req, res, next, lang = "uz") {
  try {
    const [settings, products] = await Promise.all([
      store.getSettings(),
      store.getProducts({})
    ]);
    const html = renderHomePage({
      lang,
      products,
      settings,
      templateHtml: INDEX_HTML_TEMPLATE
    });
    res.setHeader("Cache-Control", "no-cache");
    res.type("html").send(html);
  } catch (err) {
    next(err);
  }
}

app.get("/uz", (req, res) => res.redirect(301, "/"));
app.get("/uz/", (req, res) => res.redirect(301, "/"));
app.get("/uz/uskunalar/:slug", (req, res) => res.redirect(301, `/uskunalar/${encodeURIComponent(req.params.slug)}`));
app.get("/uz/mahsulot/:id", (req, res) => res.redirect(301, `/mahsulot/${encodeURIComponent(req.params.id)}`));

app.get("/uskunalar/:slug", (req, res, next) => handleCategoryPage(req, res, next, "uz"));
app.get("/:lang(ru|en|tr|zh)/uskunalar/:slug", (req, res, next) =>
  handleCategoryPage(req, res, next, req.params.lang)
);

app.get("/mahsulot/:id", (req, res, next) => handleProductPage(req, res, next, "uz"));
app.get("/:lang(ru|en|tr|zh)/mahsulot/:id", (req, res, next) =>
  handleProductPage(req, res, next, req.params.lang)
);

app.get("/index.html", (req, res) => {
  res.redirect(301, "/");
});

app.get(["/:lang(ru|en|tr|zh)", "/:lang(ru|en|tr|zh)/"], (req, res, next) => {
  if (!req.path.endsWith("/")) {
    return res.redirect(301, `/${req.params.lang}/`);
  }
  return handleHomePage(req, res, next, req.params.lang);
});
app.get("/", (req, res, next) => handleHomePage(req, res, next, "uz"));

// Error handler
app.use((err, req, res, next) => {
  console.error("[GeoMarket Error]", err);
  res.status(500).json({ error: "Serverda ichki xatolik yuz berdi" });
});

store
  .init()
  .then((dbMode) => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`GeoMarket server running on port ${PORT} (storage: ${dbMode})`);
    });
  })
  .catch((err) => {
    console.error("Failed to initialize storage:", err);
    process.exit(1);
  });
