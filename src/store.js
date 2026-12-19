const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { Pool } = require("pg");
const { DEFAULT_SETTINGS, DEFAULT_PRODUCTS, DEFAULT_LEADS } = require("./seed");
const { hashPassword, verifyPasswordHash } = require("./auth");

const DATA_DIR = path.join(__dirname, "..", "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

let pool = null;
let mode = "json";

function genId(prefix) {
  return `${prefix}-${crypto.randomBytes(4).toString("hex")}`;
}

function normalizeSpecs(specs) {
  if (Array.isArray(specs)) {
    return specs.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof specs === "string") {
    return specs
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function readJsonDb() {
  if (!fs.existsSync(DB_FILE)) {
    return null;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
}

function writeJsonDb(data) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmp = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmp, DB_FILE);
}

async function upsertCatalogProductsPg(products = DEFAULT_PRODUCTS) {
  for (const p of products) {
    await pool.query(
      `INSERT INTO gm_products
       (id, name, brand, category, price_usd, status, featured, icon, image_url, short_desc, specs, meta)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11::jsonb,$12::jsonb)
       ON CONFLICT (id) DO UPDATE SET
         name=EXCLUDED.name, brand=EXCLUDED.brand, category=EXCLUDED.category,
         icon=EXCLUDED.icon, image_url=EXCLUDED.image_url,
         short_desc=EXCLUDED.short_desc, specs=EXCLUDED.specs, meta=EXCLUDED.meta`,
      [
        p.id,
        p.name,
        p.brand,
        p.category,
        p.priceUsd,
        p.status,
        p.featured,
        p.icon,
        p.imageUrl || "",
        p.shortDesc,
        JSON.stringify(p.specs || []),
        JSON.stringify(p.meta || {})
      ]
    );
  }
}

async function initPostgres() {
  const connStr = process.env.DATABASE_URL;
  const isLocal =
    connStr.includes("localhost") ||
    connStr.includes("127.0.0.1") ||
    connStr.includes("sslmode=disable");

  pool = new Pool({
    connectionString: connStr,
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 5,
    idleTimeoutMillis: 30000
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS gm_admins (
      username TEXT PRIMARY KEY,
      password_hash TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS gm_settings (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gm_products (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      brand TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      price_usd NUMERIC(12, 2) NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'in_stock',
      featured BOOLEAN NOT NULL DEFAULT FALSE,
      icon TEXT NOT NULL DEFAULT 'gnss',
      image_url TEXT NOT NULL DEFAULT '',
      short_desc TEXT NOT NULL DEFAULT '',
      specs JSONB NOT NULL DEFAULT '[]'::jsonb,
      meta JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    ALTER TABLE gm_products ADD COLUMN IF NOT EXISTS meta JSONB NOT NULL DEFAULT '{}'::jsonb;

    CREATE TABLE IF NOT EXISTS gm_leads (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      product_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
      product_summary TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      admin_note TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const adminUser = process.env.ADMIN_USER || "admin";
  const adminPass = process.env.ADMIN_PASS || "GeoAdmin2026!";
  const { rows: adminRows } = await pool.query(
    "SELECT username FROM gm_admins WHERE username = $1",
    [adminUser]
  );
  if (adminRows.length === 0) {
    await pool.query(
      "INSERT INTO gm_admins (username, password_hash) VALUES ($1, $2)",
      [adminUser, hashPassword(adminPass)]
    );
  }

  // One-time sync of @geomarketuz_bot catalog & contact settings
  const { rows: syncRows } = await pool.query(
    "SELECT value FROM gm_settings WHERE key = 'bot_catalog_v1'"
  );
  if (syncRows.length === 0) {
    await pool.query(
      "INSERT INTO gm_settings (key, value) VALUES ('site', $1::jsonb) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb",
      [JSON.stringify(DEFAULT_SETTINGS)]
    );

    // Replace initial generic placeholder products (prd-*) if present, keep any custom admin products
    await pool.query("DELETE FROM gm_products WHERE id LIKE 'prd-%'");

    await upsertCatalogProductsPg();

    await pool.query(
      "INSERT INTO gm_settings (key, value) VALUES ('bot_catalog_v1', $1::jsonb)",
      [JSON.stringify({ syncedAt: new Date().toISOString(), count: DEFAULT_PRODUCTS.length })]
    );
  }

  const { rows: pdfSyncRows } = await pool.query(
    "SELECT value FROM gm_settings WHERE key = 'bot_catalog_v2_pdf'"
  );
  if (pdfSyncRows.length === 0) {
    await upsertCatalogProductsPg();
    await pool.query(
      "INSERT INTO gm_settings (key, value) VALUES ('bot_catalog_v2_pdf', $1::jsonb) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb",
      [JSON.stringify({ syncedAt: new Date().toISOString(), count: DEFAULT_PRODUCTS.length })]
    );
  }

  const { rows: ap80Rows } = await pool.query(
    "SELECT value FROM gm_settings WHERE key = 'bot_catalog_v3_ap80_laser30'"
  );
  if (ap80Rows.length === 0) {
    const ap80 = DEFAULT_PRODUCTS.find((p) => p.id === "gnss_ap80_pro");
    if (ap80) await upsertCatalogProductsPg([ap80]);
    await pool.query(
      "INSERT INTO gm_settings (key, value) VALUES ('bot_catalog_v3_ap80_laser30', $1::jsonb) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb",
      [JSON.stringify({ syncedAt: new Date().toISOString(), productId: "gnss_ap80_pro" })]
    );
  }

  await pool.query(
    "UPDATE gm_products SET image_url = '/images/bot/apeks_apl32.jpg', meta = jsonb_set(meta, '{gallery}', '[\"/images/bot/apeks_apl32.jpg\"]'::jsonb) WHERE id = 'niv_apl32' AND image_url = '/images/level.jpg'"
  );

  await pool.query(
    "UPDATE gm_settings SET value = value || '{\"brandName\":\"GEO-MARKET.UZ\",\"heroBadge\":\"GEO-MARKET.UZ • RASMIY KATALOG & 24/7 SERVIS\"}'::jsonb WHERE key = 'site' AND (value->>'brandName' = 'GEOMARKET.UZ' OR value->>'brandName' = 'GEOMARKET')"
  );

  await pool.query(
    "UPDATE gm_settings SET value = jsonb_set(value, '{email}', '\"\"'::jsonb) WHERE key = 'site' AND value->>'email' = 'info@geo-market.uz'"
  );

  const { rows: leadCount } = await pool.query("SELECT COUNT(*)::int AS cnt FROM gm_leads");
  if (leadCount[0].cnt === 0) {
    for (const l of DEFAULT_LEADS) {
      await pool.query(
        `INSERT INTO gm_leads
         (id, name, phone, company, product_ids, product_summary, message, status, admin_note, created_at)
         VALUES ($1,$2,$3,$4,$5::jsonb,$6,$7,$8,$9,$10)`,
        [
          l.id,
          l.name,
          l.phone,
          l.company,
          JSON.stringify(l.productIds || []),
          l.productSummary,
          l.message,
          l.status,
          l.adminNote || "",
          l.createdAt
        ]
      );
    }
  }
}

function initJson() {
  let db = readJsonDb();
  if (!db) {
    const adminUser = process.env.ADMIN_USER || "admin";
    const adminPass = process.env.ADMIN_PASS || "GeoAdmin2026!";
    db = {
      admins: [
        {
          username: adminUser,
          passwordHash: hashPassword(adminPass)
        }
      ],
      botCatalogSynced: true,
      botCatalogPdfV2Synced: true,
      botCatalogV3Ap80Laser30: true,
      settings: { ...DEFAULT_SETTINGS },
      products: DEFAULT_PRODUCTS.map((p) => ({ ...p, createdAt: new Date().toISOString() })),
      leads: DEFAULT_LEADS.map((l) => ({ ...l }))
    };
    writeJsonDb(db);
  } else {
    let changed = false;
    if (!db.botCatalogSynced) {
      const customProducts = (db.products || []).filter((p) => !String(p.id).startsWith("prd-"));
      db.settings = { ...DEFAULT_SETTINGS };
      db.products = [
        ...customProducts,
        ...DEFAULT_PRODUCTS.map((p) => ({ ...p, createdAt: new Date().toISOString() }))
      ];
      db.botCatalogSynced = true;
      changed = true;
    }
    if (!db.botCatalogPdfV2Synced) {
      const byId = new Map((db.products || []).map((p) => [p.id, p]));
      for (const seedProd of DEFAULT_PRODUCTS) {
        const existing = byId.get(seedProd.id);
        byId.set(seedProd.id, {
          ...seedProd,
          priceUsd: existing ? existing.priceUsd : seedProd.priceUsd,
          status: existing ? existing.status : seedProd.status,
          featured: existing ? existing.featured : seedProd.featured,
          createdAt: existing?.createdAt || new Date().toISOString()
        });
      }
      db.products = Array.from(byId.values());
      db.botCatalogPdfV2Synced = true;
      changed = true;
    }
    if (!db.botCatalogV3Ap80Laser30) {
      const seedAp80 = DEFAULT_PRODUCTS.find((p) => p.id === "gnss_ap80_pro");
      if (seedAp80) {
        const list = db.products || [];
        const idx = list.findIndex((p) => p.id === "gnss_ap80_pro");
        const existing = idx >= 0 ? list[idx] : null;
        const merged = {
          ...seedAp80,
          priceUsd: existing ? existing.priceUsd : seedAp80.priceUsd,
          status: existing ? existing.status : seedAp80.status,
          featured: existing ? existing.featured : seedAp80.featured,
          createdAt: existing?.createdAt || new Date().toISOString()
        };
        if (idx >= 0) list[idx] = merged;
        else list.push(merged);
        db.products = list;
      }
      db.botCatalogV3Ap80Laser30 = true;
      changed = true;
    }
    if (db.settings && db.settings.email === "info@geo-market.uz") {
      db.settings.email = "";
      changed = true;
    }
    if (changed) writeJsonDb(db);
  }
}

async function init() {
  if (process.env.DATABASE_URL) {
    await initPostgres();
    mode = "postgres";
  } else {
    initJson();
    mode = "json";
  }
  return mode;
}

function getMode() {
  return mode;
}

function mapPgProduct(row) {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    category: row.category,
    priceUsd: Number(row.price_usd),
    status: row.status,
    featured: Boolean(row.featured),
    icon: row.icon,
    imageUrl: row.image_url || "",
    shortDesc: row.short_desc,
    specs: Array.isArray(row.specs) ? row.specs : [],
    meta: row.meta && typeof row.meta === "object" ? row.meta : {},
    createdAt: row.created_at
  };
}

function mapPgLead(row) {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    company: row.company,
    productIds: Array.isArray(row.product_ids) ? row.product_ids : [],
    productSummary: row.product_summary,
    message: row.message,
    status: row.status,
    adminNote: row.admin_note || "",
    createdAt: row.created_at
  };
}

async function getSettings() {
  if (mode === "postgres") {
    const { rows } = await pool.query("SELECT value FROM gm_settings WHERE key = 'site'");
    return { ...DEFAULT_SETTINGS, ...(rows[0]?.value || {}) };
  }
  const db = readJsonDb();
  return { ...DEFAULT_SETTINGS, ...(db.settings || {}) };
}

async function updateSettings(patch) {
  const current = await getSettings();
  const next = {
    ...current,
    brandName: String(patch.brandName ?? current.brandName).slice(0, 60),
    tagline: String(patch.tagline ?? current.tagline).slice(0, 120),
    phone: String(patch.phone ?? current.phone).slice(0, 40),
    telegram: String(patch.telegram ?? current.telegram).slice(0, 120),
    botUrl: String(patch.botUrl ?? current.botUrl ?? "").slice(0, 120),
    email: String(patch.email ?? current.email).slice(0, 80),
    address: String(patch.address ?? current.address).slice(0, 200),
    usdRate: Math.max(1, Number(patch.usdRate ?? current.usdRate) || 12850),
    heroBadge: String(patch.heroBadge ?? current.heroBadge).slice(0, 100),
    heroTitle: String(patch.heroTitle ?? current.heroTitle).slice(0, 180),
    heroSubtitle: String(patch.heroSubtitle ?? current.heroSubtitle).slice(0, 500)
  };
  if (mode === "postgres") {
    await pool.query(
      "INSERT INTO gm_settings (key, value) VALUES ('site', $1::jsonb) ON CONFLICT (key) DO UPDATE SET value = $1::jsonb",
      [JSON.stringify(next)]
    );
  } else {
    const db = readJsonDb();
    db.settings = next;
    writeJsonDb(db);
  }
  return next;
}

async function getProducts(filters = {}) {
  let list;
  if (mode === "postgres") {
    const { rows } = await pool.query(
      "SELECT * FROM gm_products ORDER BY featured DESC, created_at ASC"
    );
    list = rows.map(mapPgProduct);
  } else {
    const db = readJsonDb();
    list = [...(db.products || [])].sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  if (filters.category && filters.category !== "all") {
    list = list.filter((p) => p.category === filters.category);
  }
  if (filters.search) {
    const q = String(filters.search).toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        String(p.meta?.nameRu || "").toLowerCase().includes(q) ||
        String(p.meta?.shortDescRu || "").toLowerCase().includes(q)
    );
  }
  return list;
}

async function createProduct(input) {
  const product = {
    id: genId("prd"),
    name: String(input.name || "").trim().slice(0, 120),
    brand: String(input.brand || "").trim().slice(0, 80),
    category: String(input.category || "GNSS uskunalari").trim().slice(0, 60),
    priceUsd: Math.max(0, Number(input.priceUsd) || 0),
    status: ["in_stock", "on_order", "out_of_stock"].includes(input.status)
      ? input.status
      : "in_stock",
    featured: Boolean(input.featured),
    icon: ["gnss", "total_station", "compass", "drone", "radar", "level"].includes(input.icon)
      ? input.icon
      : "gnss",
    imageUrl: String(input.imageUrl || "").trim().slice(0, 400),
    shortDesc: String(input.shortDesc || "").trim().slice(0, 500),
    specs: normalizeSpecs(input.specs),
    meta: input.meta && typeof input.meta === "object" ? input.meta : {},
    createdAt: new Date().toISOString()
  };

  if (mode === "postgres") {
    await pool.query(
      `INSERT INTO gm_products
       (id, name, brand, category, price_usd, status, featured, icon, image_url, short_desc, specs, meta, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11::jsonb,$12::jsonb,$13)`,
      [
        product.id,
        product.name,
        product.brand,
        product.category,
        product.priceUsd,
        product.status,
        product.featured,
        product.icon,
        product.imageUrl,
        product.shortDesc,
        JSON.stringify(product.specs),
        JSON.stringify(product.meta),
        product.createdAt
      ]
    );
  } else {
    const db = readJsonDb();
    db.products.unshift(product);
    writeJsonDb(db);
  }
  return product;
}

function buildUpdatedProduct(cur, input) {
  const nextImageUrl =
    input.imageUrl !== undefined ? String(input.imageUrl).trim().slice(0, 400) : cur.imageUrl;
  const nextMeta =
    input.meta && typeof input.meta === "object"
      ? { ...(cur.meta || {}), ...input.meta }
      : { ...(cur.meta || {}) };

  if (nextImageUrl !== cur.imageUrl && !(input.meta && Array.isArray(input.meta.gallery))) {
    const prevGallery = Array.isArray(nextMeta.gallery) ? nextMeta.gallery : [];
    if (!nextImageUrl) {
      nextMeta.gallery = prevGallery.filter((u) => u !== cur.imageUrl);
    } else if (prevGallery.length <= 1) {
      nextMeta.gallery = [nextImageUrl];
    } else {
      nextMeta.gallery = [nextImageUrl, ...prevGallery.filter((u) => u !== cur.imageUrl && u !== nextImageUrl)];
    }
  }

  return {
    ...cur,
    name: String(input.name ?? cur.name).trim().slice(0, 120),
    brand: String(input.brand ?? cur.brand).trim().slice(0, 80),
    category: String(input.category ?? cur.category).trim().slice(0, 60),
    priceUsd: input.priceUsd !== undefined ? Math.max(0, Number(input.priceUsd) || 0) : cur.priceUsd,
    status: ["in_stock", "on_order", "out_of_stock"].includes(input.status)
      ? input.status
      : cur.status,
    featured: input.featured !== undefined ? Boolean(input.featured) : cur.featured,
    icon: ["gnss", "total_station", "compass", "drone", "radar", "level"].includes(input.icon)
      ? input.icon
      : cur.icon,
    imageUrl: nextImageUrl,
    shortDesc: input.shortDesc !== undefined ? String(input.shortDesc).trim().slice(0, 500) : cur.shortDesc,
    specs: input.specs !== undefined ? normalizeSpecs(input.specs) : cur.specs,
    meta: nextMeta
  };
}

async function updateProduct(id, input) {
  if (mode === "postgres") {
    const { rows } = await pool.query("SELECT * FROM gm_products WHERE id = $1", [id]);
    if (rows.length === 0) return null;
    const next = buildUpdatedProduct(mapPgProduct(rows[0]), input);
    await pool.query(
      `UPDATE gm_products SET
       name=$2, brand=$3, category=$4, price_usd=$5, status=$6, featured=$7,
       icon=$8, image_url=$9, short_desc=$10, specs=$11::jsonb, meta=$12::jsonb
       WHERE id=$1`,
      [
        id,
        next.name,
        next.brand,
        next.category,
        next.priceUsd,
        next.status,
        next.featured,
        next.icon,
        next.imageUrl,
        next.shortDesc,
        JSON.stringify(next.specs),
        JSON.stringify(next.meta || {})
      ]
    );
    return next;
  }

  const db = readJsonDb();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  const next = buildUpdatedProduct(db.products[idx], input);
  db.products[idx] = next;
  writeJsonDb(db);
  return next;
}

async function deleteProduct(id) {
  if (mode === "postgres") {
    const res = await pool.query("DELETE FROM gm_products WHERE id = $1", [id]);
    return res.rowCount > 0;
  }
  const db = readJsonDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  if (db.products.length === before) return false;
  writeJsonDb(db);
  return true;
}

async function getLeads(statusFilter = "all") {
  let list;
  if (mode === "postgres") {
    const { rows } = await pool.query("SELECT * FROM gm_leads ORDER BY created_at DESC");
    list = rows.map(mapPgLead);
  } else {
    const db = readJsonDb();
    list = [...(db.leads || [])].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
  if (statusFilter && statusFilter !== "all") {
    list = list.filter((l) => l.status === statusFilter);
  }
  return list;
}

async function createLead(input) {
  const lead = {
    id: genId("lead"),
    name: String(input.name || "").trim().slice(0, 100),
    phone: String(input.phone || "").trim().slice(0, 40),
    company: String(input.company || "").trim().slice(0, 120),
    productIds: Array.isArray(input.productIds)
      ? input.productIds.map((x) => String(x)).slice(0, 20)
      : [],
    productSummary: String(input.productSummary || "Umumiy konsultatsiya").trim().slice(0, 400),
    message: String(input.message || "").trim().slice(0, 800),
    status: "new",
    adminNote: "",
    createdAt: new Date().toISOString()
  };

  if (mode === "postgres") {
    await pool.query(
      `INSERT INTO gm_leads
       (id, name, phone, company, product_ids, product_summary, message, status, admin_note, created_at)
       VALUES ($1,$2,$3,$4,$5::jsonb,$6,$7,$8,$9,$10)`,
      [
        lead.id,
        lead.name,
        lead.phone,
        lead.company,
        JSON.stringify(lead.productIds),
        lead.productSummary,
        lead.message,
        lead.status,
        lead.adminNote,
        lead.createdAt
      ]
    );
  } else {
    const db = readJsonDb();
    db.leads.unshift(lead);
    writeJsonDb(db);
  }
  return lead;
}

async function updateLead(id, input) {
  const validStatuses = ["new", "contacted", "done", "cancelled"];
  if (mode === "postgres") {
    const { rows } = await pool.query("SELECT * FROM gm_leads WHERE id = $1", [id]);
    if (rows.length === 0) return null;
    const cur = mapPgLead(rows[0]);
    const nextStatus = validStatuses.includes(input.status) ? input.status : cur.status;
    const nextNote =
      input.adminNote !== undefined ? String(input.adminNote).slice(0, 500) : cur.adminNote;
    await pool.query("UPDATE gm_leads SET status=$2, admin_note=$3 WHERE id=$1", [
      id,
      nextStatus,
      nextNote
    ]);
    return { ...cur, status: nextStatus, adminNote: nextNote };
  }

  const db = readJsonDb();
  const idx = db.leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  const cur = db.leads[idx];
  const next = {
    ...cur,
    status: validStatuses.includes(input.status) ? input.status : cur.status,
    adminNote:
      input.adminNote !== undefined ? String(input.adminNote).slice(0, 500) : cur.adminNote
  };
  db.leads[idx] = next;
  writeJsonDb(db);
  return next;
}

async function deleteLead(id) {
  if (mode === "postgres") {
    const res = await pool.query("DELETE FROM gm_leads WHERE id = $1", [id]);
    return res.rowCount > 0;
  }
  const db = readJsonDb();
  const before = db.leads.length;
  db.leads = db.leads.filter((l) => l.id !== id);
  if (db.leads.length === before) return false;
  writeJsonDb(db);
  return true;
}

async function verifyAdmin(username, password) {
  if (mode === "postgres") {
    const { rows } = await pool.query(
      "SELECT username, password_hash FROM gm_admins WHERE username = $1",
      [username]
    );
    if (rows.length === 0) return false;
    return verifyPasswordHash(password, rows[0].password_hash);
  }
  const db = readJsonDb();
  const admin = (db.admins || []).find((a) => a.username === username);
  if (!admin) return false;
  return verifyPasswordHash(password, admin.passwordHash);
}

async function updateAdminPassword(username, newPassword) {
  const newHash = hashPassword(newPassword);
  if (mode === "postgres") {
    await pool.query(
      "UPDATE gm_admins SET password_hash = $2, updated_at = NOW() WHERE username = $1",
      [username, newHash]
    );
    return true;
  }
  const db = readJsonDb();
  const admin = (db.admins || []).find((a) => a.username === username);
  if (!admin) return false;
  admin.passwordHash = newHash;
  writeJsonDb(db);
  return true;
}

async function getAdminDashboard() {
  const products = await getProducts();
  const leads = await getLeads();
  const categoryMap = {};
  for (const p of products) {
    categoryMap[p.category] = (categoryMap[p.category] || 0) + 1;
  }
  return {
    dbMode: mode,
    totalProducts: products.length,
    inStockProducts: products.filter((p) => p.status === "in_stock").length,
    totalLeads: leads.length,
    newLeads: leads.filter((l) => l.status === "new").length,
    doneLeads: leads.filter((l) => l.status === "done").length,
    categories: Object.entries(categoryMap).map(([name, count]) => ({ name, count })),
    recentLeads: leads.slice(0, 5)
  };
}

module.exports = {
  init,
  getMode,
  getSettings,
  updateSettings,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getLeads,
  createLead,
  updateLead,
  deleteLead,
  verifyAdmin,
  updateAdminPassword,
  getAdminDashboard
};
