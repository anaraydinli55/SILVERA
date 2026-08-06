// src/components/common/ScrollToTop.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Səhifə dəyişəndə ekranı dərhal ən yuxarı aparır
  }, [pathname]);

  return null;
};

export default ScrollToTop;
Addım 2: İndi isə göndərdiyiniz App.jsx faylını açın, bu komponenti daxil edin və bütün marşrutlardan (Routes) əvvəl yerləşdirin[2]:
code
Jsx
import { Routes, Route } from 'react-router-dom';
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
import NotFoundPage from './pages/NotFoundPage';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';

// ScrollToTop komponentini idxal edin (Yolunu layihənizə uyğun düzəldin)
import ScrollToTop from './components/common/ScrollToTop'; 

function App() {
  const { i18n } = useTranslation();

  return (
    <>
      {/* Mütləq buraya, Routes-dan əvvəl əlavə edin */}
      <ScrollToTop /> 
      
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:collectionId" element={<CollectionsPage />} />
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
