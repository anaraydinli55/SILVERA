import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CollectionsPage from './pages/CollectionsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';
import ShippingReturnsPage from './pages/ShippingReturnsPage';
import CheckoutPage from './pages/CheckoutPage';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import AccountPage from './pages/AccountPage';
import NotFoundPage from './pages/NotFoundPage';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import SearchPage from './pages/SearchPage';
import ScrollToTop from './components/common/ScrollToTop';
import SeoManager from './components/common/SeoManager';
import AboutPage from './pages/AboutPage';
import FAQPage from './pages/FAQPage';
import { getLangFromPath, getRoutePath, resolveCollectionId } from './utils/routes';

function LanguageSync() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = getLangFromPath(pathname);
    document.documentElement.lang = lang;
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [pathname, i18n]);

  return null;
}

function LegacyCollectionRedirect() {
  const { collectionId } = useParams();
  const resolved = resolveCollectionId(collectionId) || collectionId;
  return <Navigate to={getRoutePath('collection', 'az', resolved)} replace />;
}

function LegacyProductRedirect() {
  const { id } = useParams();
  return <Navigate to={getRoutePath('product', 'az', id)} replace />;
}

function App() {
  return (
    <>
      <LanguageSync />
      <ScrollToTop />
      <SeoManager />
      <Layout>
        <Routes>
          {/* === AZ (Varsayılan / Kök) === */}
          <Route path="/" element={<HomePage />} />
          <Route path="/kolleksiyalar" element={<CollectionsPage mode="all" />} />
          <Route path="/kolleksiyalar/:collectionId" element={<CollectionsPage mode="all" />} />
          <Route path="/en-cox-satilanlar" element={<CollectionsPage mode="best-sellers" />} />
          <Route path="/yeni-gelenler" element={<CollectionsPage mode="new-arrivals" />} />
          <Route path="/mehsul/:id" element={<ProductDetailPage />} />
          <Route path="/sebet" element={<CartPage />} />
          <Route path="/sevimliler" element={<WishlistPage />} />
          <Route path="/sifaris" element={<CheckoutPage />} />
          <Route path="/axtaris" element={<SearchPage />} />
          <Route path="/haqqimizda" element={<AboutPage />} />
          <Route path="/suallar" element={<FAQPage />} />
          <Route path="/elaqe" element={<ContactPage />} />
          <Route path="/catdirilma-ve-qaytarilma" element={<ShippingReturnsPage />} />
          <Route path="/mexfilik-siyaseti" element={<PrivacyPolicyPage />} />
          <Route path="/istifade-sertleri" element={<TermsAndConditionsPage />} />
          <Route path="/hesab" element={<AccountPage />} />

          {/* === EN (/en/...) === */}
          <Route path="/en" element={<HomePage />} />
          <Route path="/en/collections" element={<CollectionsPage mode="all" />} />
          <Route path="/en/collections/:collectionId" element={<CollectionsPage mode="all" />} />
          <Route path="/en/best-sellers" element={<CollectionsPage mode="best-sellers" />} />
          <Route path="/en/new-arrivals" element={<CollectionsPage mode="new-arrivals" />} />
          <Route path="/en/product/:id" element={<ProductDetailPage />} />
          <Route path="/en/cart" element={<CartPage />} />
          <Route path="/en/wishlist" element={<WishlistPage />} />
          <Route path="/en/checkout" element={<CheckoutPage />} />
          <Route path="/en/search" element={<SearchPage />} />
          <Route path="/en/about" element={<AboutPage />} />
          <Route path="/en/faq" element={<FAQPage />} />
          <Route path="/en/contact" element={<ContactPage />} />
          <Route path="/en/shipping-returns" element={<ShippingReturnsPage />} />
          <Route path="/en/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/en/terms-conditions" element={<TermsAndConditionsPage />} />
          <Route path="/en/account" element={<AccountPage />} />

          {/* === RU (/ru/...) === */}
          <Route path="/ru" element={<HomePage />} />
          <Route path="/ru/kollektsii" element={<CollectionsPage mode="all" />} />
          <Route path="/ru/kollektsii/:collectionId" element={<CollectionsPage mode="all" />} />
          <Route path="/ru/khity-prodazh" element={<CollectionsPage mode="best-sellers" />} />
          <Route path="/ru/novinki" element={<CollectionsPage mode="new-arrivals" />} />
          <Route path="/ru/tovar/:id" element={<ProductDetailPage />} />
          <Route path="/ru/korzina" element={<CartPage />} />
          <Route path="/ru/izbrannoe" element={<WishlistPage />} />
          <Route path="/ru/oformlenie" element={<CheckoutPage />} />
          <Route path="/ru/poisk" element={<SearchPage />} />
          <Route path="/ru/o-nas" element={<AboutPage />} />
          <Route path="/ru/voprosy" element={<FAQPage />} />
          <Route path="/ru/kontakty" element={<ContactPage />} />
          <Route path="/ru/dostavka-i-vozvrat" element={<ShippingReturnsPage />} />
          <Route path="/ru/politika-konfidentsialnosti" element={<PrivacyPolicyPage />} />
          <Route path="/ru/usloviya" element={<TermsAndConditionsPage />} />
          <Route path="/ru/akkaunt" element={<AccountPage />} />

          {/* === Eski köksüz İngilizce URL'lerden AZ URL'lerine güvenli yönlendirme === */}
          <Route path="/collections" element={<Navigate to="/kolleksiyalar" replace />} />
          <Route path="/collections/:collectionId" element={<LegacyCollectionRedirect />} />
          <Route path="/best-sellers" element={<Navigate to="/en-cox-satilanlar" replace />} />
          <Route path="/new-arrivals" element={<Navigate to="/yeni-gelenler" replace />} />
          <Route path="/product/:id" element={<LegacyProductRedirect />} />
          <Route path="/cart" element={<Navigate to="/sebet" replace />} />
          <Route path="/wishlist" element={<Navigate to="/sevimliler" replace />} />
          <Route path="/checkout" element={<Navigate to="/sifaris" replace />} />
          <Route path="/search" element={<Navigate to="/axtaris" replace />} />
          <Route path="/about" element={<Navigate to="/haqqimizda" replace />} />
          <Route path="/faq" element={<Navigate to="/suallar" replace />} />
          <Route path="/contact" element={<Navigate to="/elaqe" replace />} />
          <Route path="/shipping-returns" element={<Navigate to="/catdirilma-ve-qaytarilma" replace />} />
          <Route path="/privacy-policy" element={<Navigate to="/mexfilik-siyaseti" replace />} />
          <Route path="/terms-conditions" element={<Navigate to="/istifade-sertleri" replace />} />
          <Route path="/account" element={<Navigate to="/hesab" replace />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
      <FloatingWhatsApp />
    </>
  );
}

export default App;
