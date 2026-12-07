import fs from "node:fs";
import path from "node:path";
import { products } from "../src/data/products.js";
import { collections } from "../src/data/collections.js";

const SITE_URL = "https://silvera-eight.vercel.app";
const TODAY = new Date().toISOString().split("T")[0];

const escapeXml = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

const staticRoutes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/collections", changefreq: "weekly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/faq", changefreq: "monthly", priority: "0.8" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
  { path: "/shipping-returns", changefreq: "monthly", priority: "0.6" },
  { path: "/privacy-policy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms-conditions", changefreq: "yearly", priority: "0.3" }
];

const urls = [
  ...staticRoutes.map((r) => ({
    loc: `${SITE_URL}${r.path}`,
    changefreq: r.changefreq,
    priority: r.priority
  })),
  ...collections.map((c) => ({
    loc: `${SITE_URL}${c.path}`,
    changefreq: "weekly",
    priority: "0.85"
  })),
  ...products.map((p) => ({
    loc: `${SITE_URL}/product/${encodeURIComponent(p.id)}`,
    changefreq: "weekly",
    priority: "0.8"
  }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join("public", "sitemap.xml"), sitemapXml, "utf8");

const llmsTxt = `# SILVERA

> Premium 925 sterling silver jewelry store based in Baku, Azerbaijan. Handcrafted pieces by Italian and Thai artisans with delivery across Baku and all regions of Azerbaijan.

## Brand & Quality
- **Brand Name:** SILVERA
- **Material:** Certified 925 Sterling Silver (with official 925 hallmark)
- **Craftsmanship:** Handcrafted by Italian and Thai jewelers
- **Languages:** Azerbaijani (default), English, Russian
- **Website:** ${SITE_URL}
- **WhatsApp Orders & Support:** +994554828424
- **Email:** info@silvera.com

## Delivery & Payment
- **Baku Delivery:** 1-2 business days via courier
- **Azerbaijan Regions:** 3-5 business days via post or special cargo
- **Shipping Fee:** 5 AZN standard rate
- **Payment Methods:** Cash on delivery, card-to-card transfer, or online bank card
- **Returns & Exchanges:** Accepted for unused items in original packaging in case of manufacturing defects

## Key Pages
- [Home](${SITE_URL}/)
- [All Collections](${SITE_URL}/collections)
- [About SILVERA](${SITE_URL}/about)
- [FAQ](${SITE_URL}/faq)
- [Shipping & Returns](${SITE_URL}/shipping-returns)
- [Contact](${SITE_URL}/contact)

## Collections
${collections.map((c) => `- [${c.name}](${SITE_URL}${c.path}): ${c.description}`).join("\n")}

## Product Catalog (${products.length} Items)
${products
  .map(
    (p) =>
      `- [${p.name}](${SITE_URL}/product/${encodeURIComponent(p.id)}) — ${p.price} ${p.currency || "AZN"} | Category: ${p.category} | Material: ${p.material || "925 Sterling Silver"}`
  )
  .join("\n")}

## Frequently Asked Questions (FAQ)
- **Gümüşlərinizin təmizliyi (əyarı) nə qədərdir?** Bütün məhsullar rəsmi 925 əyar damğalı sterling gümüşündən hazırlanır.
- **Məhsullar harada hazırlanır?** İtalyan və Tayland zərgərlərinin əl işidir.
- **Çatdırılma neçə gün çəkir?** Bakı daxilində 1-2 iş günü, digər bölgələrə 3-5 iş günü.
- **Geri qaytarma mümkündürmü?** İstehsal qüsuru olduqda istifadə olunmamış və orijinal qablaşdırmada məhsullar dəyişdirilir və ya qaytarılır.
- **Ödəniş üsulları hansılardır?** Qapıda nağd, kartdan karta köçürmə və onlayn bank kartı.
`;

fs.writeFileSync(path.join("public", "llms.txt"), llmsTxt, "utf8");
console.log(`SEO files generated: ${urls.length} URLs in sitemap.xml, ${products.length} products in llms.txt`);
