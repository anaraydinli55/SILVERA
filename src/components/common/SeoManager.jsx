import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getProductById } from "../../data/products";
import { getLocalizedProduct } from "../../data/productTranslations";
import { collections } from "../../data/collections";
import { getRoutePath, matchRoute } from "../../utils/routes";

const SITE_URL = "https://silvera-az.site";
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

const OG_LOCALES = { az: "az_AZ", en: "en_US", ru: "ru_RU" };

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel, href, extraAttrs = {}) {
  const selector = extraAttrs.hreflang
    ? `link[rel="${rel}"][hreflang="${extraAttrs.hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    for (const [k, v] of Object.entries(extraAttrs)) el.setAttribute(k, v);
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
    const matched = matchRoute(pathname);
    const { key, lang, param } = matched;
    const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const url = `${SITE_URL}${cleanPath}`;

    const copy = {
      az: {
        homeTitle: "SILVERA | 925 Əyar Sterling Gümüş Zinət Əşyaları",
        homeDesc: "SILVERA — İtalyan və Tayland zərgərlərinin əl işi olan rəsmi 925 əyar sterling gümüş üzüklər, boyunbağılar, bilərziklər, sırğalar və broşlar.",
        collections: "Gümüş Kolleksiyalar — Üzük, Boyunbağı, Bilərzik, Sırğa, Broş | SILVERA",
        bestSellers: "Ən Çox Satılan 925 Gümüş Məhsullar | SILVERA",
        newArrivals: "Yeni Gələn 925 Gümüş Zinət Əşyaları | SILVERA",
        cart: "Alış-veriş Səbəti | SILVERA",
        wishlist: "Sevimlilər | SILVERA",
        checkout: "Sifarişi Rəsmiləşdir | SILVERA",
        search: "Axtarış | SILVERA",
        about: "Haqqımızda — 925 Əyar Gümüş Sənətkarlığı | SILVERA",
        faq: "Tez-tez Verilən Suallar (FAQ) | SILVERA",
        contact: "Əlaqə və WhatsApp Sifariş | SILVERA",
        shippingReturns: "Çatdırılma və Geri Qaytarma Şərtləri | SILVERA",
        privacyPolicy: "Məxfilik Siyasəti | SILVERA",
        termsConditions: "İstifadə Şərtləri | SILVERA",
        account: "Şəxsi Kabinet | SILVERA",
        notFound: "Səhifə tapılmadı | SILVERA"
      },
      en: {
        homeTitle: "SILVERA | 925 Sterling Silver Jewelry — Baku, Azerbaijan",
        homeDesc: "Handcrafted 925 sterling silver rings, necklaces, bracelets, earrings and brooches by Italian and Thai artisans.",
        collections: "Sterling Silver Collections | SILVERA",
        bestSellers: "Best Selling 925 Silver Jewelry | SILVERA",
        newArrivals: "New Arrivals — 925 Sterling Silver | SILVERA",
        cart: "Shopping Cart | SILVERA",
        wishlist: "Your Wishlist | SILVERA",
        checkout: "Checkout | SILVERA",
        search: "Search | SILVERA",
        about: "About SILVERA — 925 Sterling Silver Craftsmanship",
        faq: "Frequently Asked Questions (FAQ) | SILVERA",
        contact: "Contact & WhatsApp Orders | SILVERA",
        shippingReturns: "Shipping & Returns | SILVERA",
        privacyPolicy: "Privacy Policy | SILVERA",
        termsConditions: "Terms & Conditions | SILVERA",
        account: "My Account | SILVERA",
        notFound: "Page Not Found | SILVERA"
      },
      ru: {
        homeTitle: "SILVERA | Ювелирные изделия из серебра 925 пробы — Баку",
        homeDesc: "Кольца, ожерелья, браслеты, серьги и броши из стерлингового серебра 925 пробы ручной работы итальянских и тайских мастеров.",
        collections: "Коллекции серебра 925 пробы | SILVERA",
        bestSellers: "Хиты продаж — Серебро 925 | SILVERA",
        newArrivals: "Новинки — Серебряные украшения | SILVERA",
        cart: "Корзина | SILVERA",
        wishlist: "Избранное | SILVERA",
        checkout: "Оформление заказа | SILVERA",
        search: "Поиск | SILVERA",
        about: "О нас — Ювелирное искусство SILVERA",
        faq: "Частые вопросы (FAQ) | SILVERA",
        contact: "Контакты и заказ в WhatsApp | SILVERA",
        shippingReturns: "Доставка и возврат | SILVERA",
        privacyPolicy: "Политика конфиденциальности | SILVERA",
        termsConditions: "Условия использования | SILVERA",
        account: "Личный кабинет | SILVERA",
        notFound: "Страница не найдена | SILVERA"
      }
    }[lang];

    let title = copy.homeTitle;
    let description = copy.homeDesc;
    let image = DEFAULT_IMAGE;
    let robots = "index, follow, max-image-preview:large, max-snippet:-1";
    let ogType = "website";
    let schema = null;

    if (key === "product") {
      const rawProduct = getProductById(param);
      const product = getLocalizedProduct(rawProduct, lang);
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
                { "@type": "ListItem", position: 1, name: "SILVERA", item: `${SITE_URL}${getRoutePath("home", lang)}` },
                { "@type": "ListItem", position: 2, name: copy.collections, item: `${SITE_URL}${getRoutePath("collections", lang)}` },
                { "@type": "ListItem", position: 3, name: product.name, item: url }
              ]
            }
          ]
        };
      } else {
        title = copy.notFound;
        robots = "noindex, nofollow";
      }
    } else if (key === "collection") {
      const col = collections.find((c) => c.id === param);
      if (col) {
        title = `${col.name} — 925 Sterling Silver | SILVERA`;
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
    } else if (key === "faq") {
      title = copy.faq;
      schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a }
        }))
      };
    } else if (key === "notFound") {
      title = copy.notFound;
      robots = "noindex, nofollow";
    } else if (["checkout", "search", "cart", "wishlist", "account"].includes(key)) {
      title = copy[key];
      robots = "noindex, nofollow";
    } else if (copy[key]) {
      title = copy[key];
    }

    document.title = title;
    setLink("canonical", url);

    if (key !== "notFound") {
      setLink("alternate", `${SITE_URL}${getRoutePath(key, "az", param)}`, { hreflang: "az" });
      setLink("alternate", `${SITE_URL}${getRoutePath(key, "en", param)}`, { hreflang: "en" });
      setLink("alternate", `${SITE_URL}${getRoutePath(key, "ru", param)}`, { hreflang: "ru" });
      setLink("alternate", `${SITE_URL}${getRoutePath(key, "az", param)}`, { hreflang: "x-default" });
    }

    setMeta("name", "description", description);
    setMeta("name", "robots", robots);
    setMeta("property", "og:type", ogType);
    setMeta("property", "og:locale", OG_LOCALES[lang]);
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
