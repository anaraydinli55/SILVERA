import { useLocation } from "react-router-dom";

export const SUPPORTED_LANGS = ["az", "en", "ru"];
export const DEFAULT_LANG = "az";

export const ROUTES = {
  home: { az: "/", en: "/en", ru: "/ru" },
  collections: { az: "/kolleksiyalar", en: "/en/collections", ru: "/ru/kollektsii" },
  bestSellers: { az: "/en-cox-satilanlar", en: "/en/best-sellers", ru: "/ru/khity-prodazh" },
  newArrivals: { az: "/yeni-gelenler", en: "/en/new-arrivals", ru: "/ru/novinki" },
  cart: { az: "/sebet", en: "/en/cart", ru: "/ru/korzina" },
  wishlist: { az: "/sevimliler", en: "/en/wishlist", ru: "/ru/izbrannoe" },
  checkout: { az: "/sifaris", en: "/en/checkout", ru: "/ru/oformlenie" },
  search: { az: "/axtaris", en: "/en/search", ru: "/ru/poisk" },
  about: { az: "/haqqimizda", en: "/en/about", ru: "/ru/o-nas" },
  faq: { az: "/suallar", en: "/en/faq", ru: "/ru/voprosy" },
  contact: { az: "/elaqe", en: "/en/contact", ru: "/ru/kontakty" },
  shippingReturns: {
    az: "/catdirilma-ve-qaytarilma",
    en: "/en/shipping-returns",
    ru: "/ru/dostavka-i-vozvrat"
  },
  privacyPolicy: {
    az: "/mexfilik-siyaseti",
    en: "/en/privacy-policy",
    ru: "/ru/politika-konfidentsialnosti"
  },
  termsConditions: {
    az: "/istifade-sertleri",
    en: "/en/terms-conditions",
    ru: "/ru/usloviya"
  },
  account: { az: "/hesab", en: "/en/account", ru: "/ru/akkaunt" }
};

export const COLLECTION_SLUGS = {
  rings: { az: "uzukler", en: "rings", ru: "koltsa" },
  necklaces: { az: "boyunbagilar", en: "necklaces", ru: "ozherelya" },
  bracelets: { az: "bilerzikler", en: "bracelets", ru: "braslety" },
  earrings: { az: "sirgalar", en: "earrings", ru: "sergi" },
  broochs: { az: "broslar", en: "broochs", ru: "broshi" }
};

export const PRODUCT_PREFIX = {
  az: "/mehsul",
  en: "/en/product",
  ru: "/ru/tovar"
};

export const COLLECTION_PREFIX = {
  az: "/kolleksiyalar",
  en: "/en/collections",
  ru: "/ru/kollektsii"
};

export function normalizeLang(lng) {
  const short = String(lng || DEFAULT_LANG).split("-")[0].toLowerCase();
  return SUPPORTED_LANGS.includes(short) ? short : DEFAULT_LANG;
}

export function getLangFromPath(pathname = "/") {
  const clean = pathname || "/";
  if (clean === "/en" || clean.startsWith("/en/")) return "en";
  if (clean === "/ru" || clean.startsWith("/ru/")) return "ru";
  return "az";
}

export function useLang() {
  const { pathname } = useLocation();
  return getLangFromPath(pathname);
}

export function resolveCollectionId(slug) {
  if (!slug) return null;
  const s = decodeURIComponent(slug).toLowerCase();
  for (const [id, map] of Object.entries(COLLECTION_SLUGS)) {
    if (id === s || Object.values(map).includes(s)) return id;
  }
  return null;
}

export function getCollectionSlug(collectionId, lang = DEFAULT_LANG) {
  const l = normalizeLang(lang);
  return COLLECTION_SLUGS[collectionId]?.[l] || collectionId;
}

export function getRoutePath(key, lang = DEFAULT_LANG, param = null) {
  const l = normalizeLang(lang);
  if (key === "collection") {
    return param
      ? `${COLLECTION_PREFIX[l]}/${getCollectionSlug(param, l)}`
      : ROUTES.collections[l];
  }
  if (key === "product") {
    return param ? `${PRODUCT_PREFIX[l]}/${encodeURIComponent(param)}` : PRODUCT_PREFIX[l];
  }
  return ROUTES[key]?.[l] || ROUTES.home[l];
}

export function matchRoute(pathname = "/") {
  const clean = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const lang = getLangFromPath(clean);

  for (const [key, map] of Object.entries(ROUTES)) {
    if (Object.values(map).includes(clean)) {
      return { key, lang, param: null };
    }
  }

  for (const l of SUPPORTED_LANGS) {
    const prodPrefix = `${PRODUCT_PREFIX[l]}/`;
    if (clean.startsWith(prodPrefix)) {
      return { key: "product", lang: l, param: decodeURIComponent(clean.slice(prodPrefix.length)) };
    }
    const colPrefix = `${COLLECTION_PREFIX[l]}/`;
    if (clean.startsWith(colPrefix)) {
      const slug = clean.slice(colPrefix.length);
      return { key: "collection", lang: l, param: resolveCollectionId(slug) || slug };
    }
  }

  return { key: "notFound", lang, param: null };
}

export function translatePath(pathname, targetLang) {
  const matched = matchRoute(pathname);
  if (matched.key === "notFound") return ROUTES.home[normalizeLang(targetLang)];
  return getRoutePath(matched.key, targetLang, matched.param);
}
