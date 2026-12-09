const SITE_URL = String(process.env.SITE_URL || "https://geo-market.uz")
  .trim()
  .replace(/\/+$/, "");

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

function absUrl(relOrAbs) {
  const s = String(relOrAbs || "").trim();
  if (!s) return `${SITE_URL}/images/bot/gnss_apeks_ap80_banner.jpg`;
  if (/^https?:\/\//i.test(s)) return s;
  return `${SITE_URL}${s.startsWith("/") ? "" : "/"}${s}`;
}

function productUrl(id) {
  return `${SITE_URL}/mahsulot/${encodeURIComponent(String(id || ""))}`;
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
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    ""
  ].join("\n");
}

function buildSitemapXml(products) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    `  <url>\n    <loc>${escXml(SITE_URL + "/")}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>`
  ];

  for (const p of products || []) {
    const loc = productUrl(p.id);
    const imgXml = p.imageUrl
      ? `\n    <image:image>\n      <image:loc>${escXml(absUrl(p.imageUrl))}</image:loc>\n      <image:title>${escXml(p.name)}</image:title>\n    </image:image>`
      : "";
    urls.push(
      `  <url>\n    <loc>${escXml(loc)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>${imgXml}\n  </url>`
    );
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    "</urlset>",
    ""
  ].join("\n");
}

function buildHomeJsonLd(products, settings) {
  const s = settings || {};
  const sameAs = [s.telegram, s.botUrl].filter((u) => /^https?:\/\//i.test(String(u || "")));
  const org = {
    "@type": "Store",
    "@id": `${SITE_URL}/#organization`,
    name: "GEO-MARKET.UZ",
    alternateName: ["GeoMarket", "Geo-Market", "Geomarket.uz", "Geo-Market.uz", "GEO-MARKET"],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    image: `${SITE_URL}/images/bot/gnss_apeks_ap80_banner.jpg`,
    description:
      "GeoMarket (GEO-MARKET.UZ) — O'zbekistonda APEKS GNSS RTK priyomniklari, taxeometrlar, 3D SLAM lazer skanerlar, nivelirlar va geodezik aksessuarlar rasmiy do'koni.",
    telephone: s.phone || "+998 94 973-12-29",
    email: s.email || "info@geo-market.uz",
    areaServed: { "@type": "Country", name: "Uzbekistan" },
    address: {
      "@type": "PostalAddress",
      addressCountry: "UZ"
    },
    sameAs
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "GEO-MARKET.UZ",
    alternateName: ["GeoMarket", "Geo-Market", "Geomarket.uz", "Geo-Market.uz"],
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: ["uz", "ru", "en", "tr", "zh"],
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  const itemList = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#catalog`,
    name: "GEO-MARKET.UZ Geodezik Uskunalar Katalogi",
    numberOfItems: (products || []).length,
    itemListElement: (products || []).map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: productUrl(p.id),
      name: p.name
    }))
  };

  return `<script type="application/ld+json">${safeJsonLd({
    "@context": "https://schema.org",
    "@graph": [website, org, itemList]
  })}</script>`;
}

function renderSsrProducts(products) {
  return (products || [])
    .map((p) => {
      const href = `/mahsulot/${encodeURIComponent(p.id)}`;
      const media = p.imageUrl
        ? `<img src="${escHtml(p.imageUrl)}" alt="${escHtml(p.name)}" loading="lazy" />`
        : "";
      const topBadge = p.featured ? `<span class="product-top-badge">TOP</span>` : "";
      const specPills = (Array.isArray(p.specs) ? p.specs : [])
        .slice(0, 2)
        .map((sp) => `<span class="spec-pill">${escHtml(sp.length > 36 ? sp.slice(0, 34) + "..." : sp)}</span>`)
        .join("");

      return `<article class="product-card">
        <div class="product-media">
          ${topBadge}
          <span class="product-cat-badge">${escHtml(p.category)}</span>
          ${media}
        </div>
        <div class="product-body">
          <div>
            <div class="product-brand">${escHtml(p.brand)}</div>
            <h3 class="product-title"><a href="${href}">${escHtml(p.name)}</a></h3>
            <p class="product-desc">${escHtml(p.shortDesc)}</p>
            ${specPills ? `<div class="spec-pills">${specPills}</div>` : ""}
          </div>
          <div>
            <div class="card-actions" style="margin-top:12px;">
              <a href="${href}" class="btn btn-teal btn-sm">Batafsil</a>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("\n");
}

function renderProductPage({ product, related, settings }) {
  const s = settings || {};
  const canon = productUrl(product.id);
  const imgAbs = absUrl(product.imageUrl);
  const title = `${product.name} — ${product.category} | GEO-MARKET.UZ (GeoMarket)`;
  const desc = `${product.name} (${product.brand}) — ${product.shortDesc} GEO-MARKET.UZ (GeoMarket) orqali O'zbekiston bo'ylab rasmiy kafolat va o'qitish bilan.`;
  const specs = Array.isArray(product.specs) ? product.specs : [];
  const rawGallery = Array.isArray(product.meta?.gallery) ? product.meta.gallery : [];
  const gallery = product.imageUrl
    ? [product.imageUrl, ...rawGallery.filter((u) => u !== product.imageUrl)]
    : rawGallery;
  const priceUsd = Number(product.priceUsd || 0);
  const usdRate = Number(s.usdRate || 12850);
  const priceUzs = priceUsd > 0 ? Math.round(priceUsd * usdRate).toLocaleString("ru-RU") + " so'm" : "";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "GEO-MARKET.UZ", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: product.category, item: `${SITE_URL}/?cat=${encodeURIComponent(product.category)}` },
          { "@type": "ListItem", position: 3, name: product.name, item: canon }
        ]
      },
      {
        "@type": "Product",
        name: product.name,
        description: product.shortDesc,
        sku: product.id,
        brand: { "@type": "Brand", name: product.brand || "APEKS" },
        category: product.category,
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
    .map(
      (r) => `<a href="/mahsulot/${encodeURIComponent(r.id)}" class="product-card" style="text-decoration:none;">
        <div class="product-media">
          <span class="product-cat-badge">${escHtml(r.category)}</span>
          ${r.imageUrl ? `<img src="${escHtml(r.imageUrl)}" alt="${escHtml(r.name)}" loading="lazy" />` : ""}
        </div>
        <div class="product-body">
          <div>
            <div class="product-brand">${escHtml(r.brand)}</div>
            <h3 class="product-title">${escHtml(r.name)}</h3>
            <p class="product-desc">${escHtml(r.shortDesc)}</p>
          </div>
          <div class="card-actions" style="margin-top:12px;">
            <span class="btn btn-teal btn-sm">Batafsil</span>
          </div>
        </div>
      </a>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escHtml(title)}</title>
  <meta name="description" content="${escHtml(desc)}" />
  <meta name="keywords" content="geomarket, geo-market, geo-market.uz, ${escHtml(product.name)}, ${escHtml(product.brand)}, ${escHtml(product.category)}, geodeziya uskunalari" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${escHtml(canon)}" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta property="og:type" content="product" />
  <meta property="og:locale" content="uz_UZ" />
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
  <link rel="stylesheet" href="/styles.css?v=8" />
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
  <header class="site-nav">
    <div class="container nav-inner">
      <a href="/" class="brand">
        <div>
          <div class="brand-logo-text"><span class="brand-logo-accent">GEO-</span><span class="brand-logo-white">MARKET.UZ</span></div>
          <span class="brand-sub">APEKS GNSS • Geodeziya uskunalari</span>
        </div>
      </a>
      <nav class="nav-links">
        <a href="/#catalog">Mahsulotlar</a>
        <a href="/#industries">Loyihalar</a>
        <a href="/#about">Biz haqimizda</a>
        <a href="/#order">Aloqa</a>
      </nav>
      <div class="nav-actions">
        <a href="/#order" class="nav-inquiry-btn"><span>SO'ROV</span></a>
      </div>
    </div>
  </header>

  <main class="container ssr-wrap">
    <nav class="ssr-crumb" aria-label="Breadcrumb">
      <a href="/">GEO-MARKET.UZ</a>
      <span>/</span>
      <a href="/?cat=${encodeURIComponent(product.category)}#catalog">${escHtml(product.category)}</a>
      <span>/</span>
      <span>${escHtml(product.name)}</span>
    </nav>

    <div class="ssr-grid">
      <div>
        <div class="ssr-main-img">
          <img id="ssr-hero-img" src="${escHtml(gallery[0] || product.imageUrl || "/images/bot/gnss_apeks_ap80_banner.jpg")}" alt="${escHtml(product.name)}" />
        </div>
        ${
          gallery.length > 1
            ? `<div class="gallery-thumbs" style="margin-top:12px;">
                ${gallery
                  .map(
                    (g, i) =>
                      `<button type="button" class="gallery-thumb ${i === 0 ? "active" : ""}" data-src="${escHtml(g)}" onclick="document.getElementById('ssr-hero-img').src=this.dataset.src"><img src="${escHtml(g)}" alt="${escHtml(product.name)}" /></button>`
                  )
                  .join("")}
               </div>`
            : ""
        }
      </div>

      <div>
        <div style="font-size:12px; font-weight:700; color:#016c8a; text-transform:uppercase;">${escHtml(product.category)} • ${escHtml(product.brand)}</div>
        <h1 class="ssr-title">${escHtml(product.name)}</h1>
        <p style="font-size:16px; color:#333; margin:0 0 18px;">${escHtml(product.shortDesc)}</p>

        <div style="font-size:12px; font-weight:700; color:#000; text-transform:uppercase;">Texnik xususiyatlari</div>
        <ul class="specs-list">
          ${specs.map((sp) => `<li>${escHtml(sp)}</li>`).join("")}
        </ul>

        ${
          product.meta?.analysisUz
            ? `<div class="analysis-box"><strong>Mutaxassis tahlili:</strong> ${escHtml(product.meta.analysisUz)}</div>`
            : ""
        }

        <div class="ssr-price-bar">
          <div>
            ${
              priceUsd > 0
                ? `<span class="price-usd">$${priceUsd.toLocaleString("en-US")}</span> <span class="price-uzs">~ ${escHtml(priceUzs)}</span>`
                : `<span class="price-usd">Narx so'rash</span> <span class="price-uzs">Operator orqali kelishiladi</span>`
            }
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <a href="${escHtml(s.telegram || "https://t.me/Salohiddingeo1")}" target="_blank" rel="noopener" class="btn btn-outline-teal btn-sm">@Salohiddingeo1</a>
            <a href="${escHtml(s.botUrl || "https://t.me/geomarketuz_bot")}" target="_blank" rel="noopener" class="btn btn-outline-teal btn-sm">@geomarketuz_bot</a>
            <a href="/#order" class="btn btn-teal btn-sm">Buyurtma / Narx olish</a>
          </div>
        </div>
      </div>
    </div>

    ${
      relatedHtml
        ? `<section style="margin-top:64px;">
             <h2 style="font-size:24px; margin:0 0 20px; color:#000;">O'xshash uskunalar</h2>
             <div class="products-grid">${relatedHtml}</div>
           </section>`
        : ""
    }
  </main>

  <div class="copyright-bar">
    <div class="container copyright-inner">
      <div>© ${new Date().getFullYear()} GEO-MARKET.UZ (GeoMarket) — Barcha huquqlar himoyalangan.</div>
      <div><a href="/" style="color:#96ffb1;">Barcha katalogga qaytish →</a></div>
    </div>
  </div>
</body>
</html>`;
}

module.exports = {
  SITE_URL,
  buildRobotsTxt,
  buildSitemapXml,
  buildHomeJsonLd,
  renderSsrProducts,
  renderProductPage
};
