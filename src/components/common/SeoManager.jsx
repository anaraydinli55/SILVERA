import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getProductById } from "../../data/products";
import { collections } from "../../data/collections";

const SITE_URL = "https://silvera-eight.vercel.app";
const DEFAULT_IMAGE = `${SITE_URL}/images/hero-desktop.webp`;

const FAQ_ITEMS = [
  {
    q: "Gümüşlərinizin təmizliyi (əyarı) nə qədərdir?",
    a: "Silvera-da təqdim olunan bütün bəzək əşyaları yüksək keyfiyyətli 925 əyar sterling gümüşündən hazırlanır və hər birinin üzərində rəsmi 925 əyar damğası mövcuddur."
  },
  {
    q: "Silvera məhsulları harada hazırlanır və sənətkarlığı necədir?",
    a: "Silvera məhsulları İtalyan və Tayland zərgərlərinin əl işidir. Hər bir bəzək əşyamız yüksək dəqiqlik, zəriflik və incə sənətkarlıqla seçilir."
  },
  {
    q: "Çatdırılma xidməti necə və neçə günə həyata keçirilir?",
    a: "Bakı daxilində çatdırılma 1-2 iş günü ərzində kuryer vasitəsilə ünvanınıza çatdırılır. Azərbaycanın digər bölgələrinə isə 3-5 iş günü ərzində çatdırılma təmin olunur."
  },
  {
    q: "Məhsulu bəyənməsəm, geri qaytarma və ya dəyişdirmə mümkündürmü?",
    a: "Bəli, istehsal qüsuru olduqda istifadə olunmamış və orijinal qablaşdırmasında olmaq şərtilə dəyişdirə və ya geri qaytara bilərsiniz."
  },
  {
    q: "Gümüş bəzək əşyalarının qaralmaması üçün nə etməliyəm?",
    a: "Gümüşlərinizi ətir, krem, dəniz suyu və kimyəvi təmizləyicilərdən uzaq tutmağınız, istifadə etmədikdə isə qutusunda saxlamağınız tövsiyə olunur."
  },
  {
    q: "Ödəniş üsullarınız hansılardır?",
    a: "Ödənişləri qapıda nağd, kartdan karta köçürmə və ya onlayn bank kartı vasitəsilə təhlükəsiz keçirə bilərsiniz."
  }
];

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setSchema(data) {
  const id = "silvera-dynamic-schema";
  let el = document.getElementById(id);
  if (!data) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const url = `${SITE_URL}${cleanPath}`;

    let title = "SILVERA | 925 Əyar Sterling Gümüş Zinət Əşyaları";
    let description =
      "SILVERA — İtalyan və Tayland zərgərlərinin əl işi olan rəsmi 925 əyar sterling gümüş üzüklər, boyunbağılar, bilərziklər, sırğalar və broşlar.";
    let image = DEFAULT_IMAGE;
    let robots = "index, follow, max-image-preview:large, max-snippet:-1";
    let ogType = "website";
    let schema = null;

    const productMatch = cleanPath.match(/^\/product\/([^/]+)$/);
    const colMatch = cleanPath.match(/^\/collections\/([^/]+)$/);

    if (productMatch) {
      const product = getProductById(decodeURIComponent(productMatch[1]));
      if (product) {
        title = `${product.name} — ${product.price} ${product.currency || "AZN"} | SILVERA`;
        description = `${product.name} (${product.material || "925 Sterling Silver"}). ${product.description}`.slice(0, 160);
        image = `${SITE_URL}${product.imageUrl}`;
        ogType = "product";
        const allImages = (product.images?.length ? product.images : [product.imageUrl]).map(
          (img) => `${SITE_URL}${img}`
        );
        schema = {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Product",
              name: product.name,
              sku: product.id,
              description: product.description,
              image: allImages,
              material: product.material || "925 Sterling Silver",
              category: product.category,
              brand: { "@type": "Brand", name: "SILVERA" },
              offers: {
                "@type": "Offer",
                url,
                priceCurrency: product.currency || "AZN",
                price: product.price,
                availability: "https://schema.org/InStock",
                itemCondition: "https://schema.org/NewCondition"
              }
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: "Collections", item: `${SITE_URL}/collections` },
                { "@type": "ListItem", position: 3, name: product.name, item: url }
              ]
            }
          ]
        };
      } else {
        title = "Məhsul tapılmadı | SILVERA";
        robots = "noindex, nofollow";
      }
    } else if (colMatch) {
      const col = collections.find((c) => c.id === colMatch[1]);
      if (col) {
        title = `${col.name} — 925 Gümüş Kolleksiyası | SILVERA`;
        description = col.description;
        image = `${SITE_URL}${col.imageUrl}`;
        schema = {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${col.name} | SILVERA`,
          description: col.description,
          url
        };
      }
    } else if (cleanPath === "/collections") {
      title = "Gümüş Kolleksiyalar — Üzük, Boyunbağı, Bilərzik, Sırğa, Broş | SILVERA";
      description = "SILVERA 925 əyar gümüş zinət əşyalarının bütün kolleksiyaları.";
    } else if (cleanPath === "/faq") {
      title = "Tez-tez Verilən Suallar (FAQ) | SILVERA";
      description = "925 əyar gümüş, Bakı və Azərbaycan üzrə çatdırılma, geri qaytarma və ödəniş haqqında sualların cavabları.";
      schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a
          }
        }))
      };
    } else if (cleanPath === "/about") {
      title = "Haqqımızda — 925 Əyar Gümüş Sənətkarlığı | SILVERA";
      description = "SILVERA haqqında: İtalyan və Tayland zərgərlərinin əl işi olan 925 əyar sterling gümüş zinət əşyaları.";
    } else if (cleanPath === "/contact") {
      title = "Əlaqə və WhatsApp Sifariş | SILVERA";
      description = "SILVERA ilə əlaqə: WhatsApp +994554828424, e-poçt info@silvera.com.";
    } else if (cleanPath === "/shipping-returns") {
      title = "Çatdırılma və Geri Qaytarma Şərtləri | SILVERA";
      description = "Bakı daxilində 1-2 iş günü, bölgələrə 3-5 iş günü çatdırılma və geri qaytarma qaydaları.";
    } else if (cleanPath === "/privacy-policy") {
      title = "Məxfilik Siyasəti | SILVERA";
    } else if (cleanPath === "/terms-conditions") {
      title = "İstifadə Şərtləri | SILVERA";
    } else if (cleanPath === "/checkout" || cleanPath === "/search") {
      title = cleanPath === "/checkout" ? "Sifarişi Rəsmiləşdir | SILVERA" : "Axtarış | SILVERA";
      robots = "noindex, nofollow";
    } else if (cleanPath !== "/") {
      title = "Səhifə tapılmadı | SILVERA";
      robots = "noindex, nofollow";
    }

    document.title = title;
    setCanonical(url);
    setMeta("name", "description", description);
    setMeta("name", "robots", robots);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    setSchema(schema);
  }, [pathname]);

  return null;
}
