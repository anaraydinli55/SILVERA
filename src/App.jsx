import { Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CollectionsPage from './pages/CollectionsPage'; // <-- Bu sayfa kullanılacak
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';
import ShippingReturnsPage from './pages/ShippingReturnsPage';
import CheckoutPage from './pages/CheckoutPage';
import NotFoundPage from './pages/NotFoundPage';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';

// Səhifələrin hər keçiddə yuxarıdan açılması üçün ScrollToTop komponenti
import ScrollToTop from './components/common/ScrollToTop';

// YENİ ƏLAVƏ: Yeni yaratdığımız Haqqımızda və FAQ səhifələrini bura idxal edirik
import AboutPage from './pages/AboutPage';
import FAQPage from './pages/FAQPage';

function App() {
  const { i18n } = useTranslation();

  return (
    <>
      {/* Bütün səhifə keçidlərində ekranı avtomatik yuxarı sıfırlayan komponent */}
      <ScrollToTop />

      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Hem '/collections' (genel liste) hem de '/collections/:collectionId' (filtreli liste) için aynı CollectionsPage bileşenini kullanacağız. */}
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:collectionId" element={<CollectionsPage />} />

          {/* YENİ ƏLAVƏ: Yeni səhifələrin marşrutları */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FAQPage />} />

          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-conditions" element={<TermsAndConditionsPage />} />
          <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<NotFoundPage />} /> {/* Catch-all for 404 */}
        </Routes>
      </Layout>
      <FloatingWhatsApp />
    </>
  );
}

export default App;
