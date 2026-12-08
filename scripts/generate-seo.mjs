import fs from "node:fs";
import path from "node:path";
import { products } from "../src/data/products.js";
import { collections } from "../src/data/collections.js";
import { getRoutePath } from "../src/utils/routes.js";

const SITE_URL = "https://silvera-az.site";
const TODAY = new Date().toISOString().split("T")[0];
const LANGS = ["az", "en", "ru"];

const escapeXml = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const indexableKeys = [
  { key: "home", changefreq: "weekly", priority: "1.0" },
  { key: "collections", changefreq: "weekly", priority: "0.9" },
  { key: "bestSellers", changefreq: "weekly", priority: "0.9" },
  { key: "newArrivals", changefreq: "weekly", priority: "0.9" },
  { key: "about", changefreq: "monthly", priority: "0.7" },
  { key: "faq", changefreq: "monthly", priority: "0.8" },
  { key: "contact", changefreq: "monthly", priority: "0.7" },
  { key: "shippingReturns", changefreq: "monthly", priority: "0.6" },
  { key: "privacyPolicy", changefreq: "yearly", priority: "0.3" },
  { key: "termsConditions", changefreq: "yearly", priority: "0.3" }
];

const entries = [];
function addMultilingualEntry(key, param, changefreq, priority) {
  const alts = LANGS.map((l) => ({
    lang: l,
    href: `${SITE_URL}${getRoutePath(key, l, param)}`
  }));
  for (const alt of alts) {
    entries.push({ loc: alt.href, changefreq, priority, alts });
  }
}

for (const r of indexableKeys) addMultilingualEntry(r.key, null, r.changefreq, r.priority);
for (const c of collections) addMultilingualEntry("collection", c.id, "weekly", "0.85");
for (const p of products) addMultilingualEntry("product", p.id, "weekly", "0.8");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
${u.alts
  .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.lang}" href="${escapeXml(a.href)}" />`)
  .join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(u.alts[0].href)}" />
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join("public", "sitemap.xml"), sitemapXml, "utf8");

const llmsTxt = `# SILVERA

> Premium 925 sterling silver jewelry store based in Baku, Azerbaijan. Available in Azerbaijani (default), English (/en), and Russian (/ru).

## Brand & Quality
- **Brand Name:** SILVERA
- **Material:** Certified 925 Sterling Silver (with official 925 hallmark)
- **Craftsmanship:** Handcrafted by Italian and Thai jewelers
- **Website (AZ):** ${SITE_URL}/
- **Website (EN):** ${SITE_URL}/en
- **Website (RU):** ${SITE_URL}/ru
- **WhatsApp Orders & Support:** +994554828424
- **Email:** info@silvera.com

## Delivery & Payment
- **Baku Delivery:** 1-2 business days via courier
- **Azerbaijan Regions:** 3-5 business days via post or special cargo
- **Shipping Fee:** 5 AZN standard rate
- **Payment Methods:** Cash on delivery, card-to-card transfer, or online bank card

## Key Pages (AZ / EN / RU)
- Home: ${SITE_URL}/ | ${SITE_URL}/en | ${SITE_URL}/ru
- Collections: ${SITE_URL}/kolleksiyalar | ${SITE_URL}/en/collections | ${SITE_URL}/ru/kollektsii
- Best Sellers: ${SITE_URL}/en-cox-satilanlar | ${SITE_URL}/en/best-sellers | ${SITE_URL}/ru/khity-prodazh
- New Arrivals: ${SITE_URL}/yeni-gelenler | ${SITE_URL}/en/new-arrivals | ${SITE_URL}/ru/novinki
- FAQ: ${SITE_URL}/suallar | ${SITE_URL}/en/faq | ${SITE_URL}/ru/voprosy
- About: ${SITE_URL}/haqqimizda | ${SITE_URL}/en/about | ${SITE_URL}/ru/o-nas
- Contact: ${SITE_URL}/elaqe | ${SITE_URL}/en/contact | ${SITE_URL}/ru/kontakty

## Collections
${collections
  .map(
    (c) =>
      `- ${c.name}: ${SITE_URL}${getRoutePath("collection", "az", c.id)} | ${SITE_URL}${getRoutePath("collection", "en", c.id)} | ${SITE_URL}${getRoutePath("collection", "ru", c.id)}`
  )
  .join("\n")}

## Product Catalog (${products.length} Items)
${products
  .map(
    (p) =>
      `- [${p.name}](${SITE_URL}${getRoutePath("product", "az", p.id)}) — ${p.price} ${p.currey || "AZN"} | ${p.category} | ${p.material || "925 Sterling Silver"}`
  )
  .join("\n")}

## Frequently Asked Questions (FAQ)
- **Gümüşlərinizin təmizliyi (əyarı) nə qədərdir?** Bütün məhsullar rəsmi 925 əyar damğalı sterling gümüşündən hazırlanır.
- **Məhsullar harada hazırlanır?** İtalyan və Tayland zərgərlərinin əl işidir.
- **Çatdırılma neçə gün çəkir?** Bakı daxilində 1-2 iş günü, digər bölgələrə 3-5 iş günü.
- **Geri qaytarma mümkündürmü?** İru olduqda istifadə olunmamış və orijinal qablaşdırmada məhsullar dəyişdirilir və ya qaytarılır.
- **Ödəniş üsulları hansılardır?** Qapıda nağd, kartdan karta köçürmə və onlayn bank kartı.
`;

fs.writeFileSync(path.join("public", "llms.txt"), llmsTxt, "utf8");
console.log(`SEO files generated: ${entries.length} localized URLs in sitemap.xml, ${products.length} products in llms.txt`);
