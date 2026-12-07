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
import SearchPage from './pages/SearchPage';

// Səhifələrin hər keçiddə yuxarıdan açılması üçün ScrollToTop komponenti
import ScrollToTop from './components/common/ScrollToTop';
import SeoManager from './components/common/SeoManager';

// YENİ ƏLAVƏ: Yeni yaratdığımız Haqqımızda və FAQ səhifələrini bura idxal edirik
import AboutPage from './pages/AboutPage';
import FAQPage from './pages/FAQPage';

function App() {
  return (
    <>
      <ScrollToTop />
      <SeoManager />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:collectionId" element={<CollectionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FAQPage />} />

          {/* YENİ ƏLAVƏ OLUNAN AXTARIŞ MARŞRUTU */}
          <Route path="/search" element={<SearchPage />} />

          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-conditions" element={<TermsAndConditionsPage />} />
          <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
      <FloatingWhatsApp />
    </>
  );
}

export default App;
