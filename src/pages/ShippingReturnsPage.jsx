// src/pages/ShippingReturnsPage.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion'; // motion əlavə olundu
import { Truck, RotateCcw, PackageCheck, HelpCircle } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';

const ShippingReturnsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-12 text-text-light font-body">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading 
          title={t('shipping_returns_page.title', 'Çatdırılma və Geri Qaytarma')} 
          subtitle={t('shipping_returns_page.subtitle', 'Sifarişlərinizin çatdırılması və qaytarılması qaydaları ilə tanış olun')} 
        />

        {/* Dəyişiklik: AnimatedSection yerinə dərhal açılan motion.div istifadə olundu */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 mt-12 bg-[#0e121a] p-8 md:p-10 rounded-xl border border-secondary-bg"
        >
          
          {/* Çatdırılma Qaydaları */}
          <div className="flex items-start space-x-4">
            <Truck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                1. Çatdırılma Şərtləri və Müddətləri
              </h2>
              <p className="text-text-muted leading-relaxed text-sm mb-3">
                Silvera olaraq sifarişlərinizin sizə ən qısa müddətdə və təhlükəsiz şəkildə çatdırılmasını təmin edirik:
              </p>
              <ul className="list-disc list-inside text-text-muted text-sm space-y-2 pl-2">
                <li><strong className="text-text-light">Bakı daxilində çatdırılma:</strong> Sifarişiniz təsdiqləndikdən sonra 1-2 iş günü ərzində kuryer vasitəsilə birbaşa ünvanınıza çatdırılır.</li>
                <li><strong className="text-text-light">Bölgələrə çatdırılma:</strong> Azərbaycanın digər şəhər və rayonlarına poçt və ya xüsusi karqo xidmətləri vasitəsilə 3-5 iş günü ərzində çatdırılma təmin olunur.</li>
              </ul>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Geri Qaytarma Qaydaları */}
          <div className="flex items-start space-x-4">
            <RotateCcw className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                2. Geri Qaytarma və Dəyişdirilmə Şərtləri
              </h2>
              <p className="text-text-muted leading-relaxed text-sm mb-3">
                Müştərilərimizin məmnuniyyəti bizim üçün ən vacib amildir. Aldığınız məhsulda hər hansı bir istehsal qüsuru olduqda və ya ölçüsü uyğun gəlmədikdə, onu dəyişdirə və ya qaytara bilərsiniz:
              </p>
              <ul className="list-disc list-inside text-text-muted text-sm space-y-2 pl-2 mb-3">
                <li>Məhsulu təslim aldığınız tarixdən etibarən <strong className="text-text-light">14 gün ərzində</strong> dəyişdirmə və ya geri qaytarma tələbi ilə müraciət edə bilərsiniz.</li>
                <li>Dəyişdirilməsi və ya geri qaytarılması istənilən məhsul mütləq <strong className="font-bold text-text-light uppercase tracking-wide">İSTİFADƏ OLUNMAMIŞ</strong> və orijinal qablaşdırmasında (qutusu, etiketi və varsa sənədləri ilə birlikdə) olmalıdır.</li>
              </ul>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Qaytarılma Mərhələləri */}
          <div className="flex items-start space-x-4">
            <PackageCheck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                3. Qaytarma və Dəyişdirilmə Prosesi
              </h2>
              <p className="text-text-muted leading-relaxed text-sm mb-3">
                Qaytarma və ya dəyişdirilmə prosesini başlamaq üçün olduqca sadə addımları izləməlisiniz:
              </p>
              <ol className="list-decimal list-inside text-text-muted text-sm space-y-2 pl-2">
                <li>Saytımızdakı WhatsApp xətti və ya əlaqə bölməsi vasitəsilə sifariş nömrənizi qeyd edərək bizimlə əlaqə saxlayın.</li>
                <li>Məhsulu müştəri xidmətlərimizin sizə bildirdiyi ünvana təhvil verin və ya karqo/poçt vasitəsilə göndərin.</li>
                <li>Məhsul bizim tərəfimizdən yoxlanıldıqdan sonra (istifadə olunmadığı təsdiqləndikdə) 3-5 iş günü ərzində ödənişiniz kartınıza geri qaytarılacaq və ya yeni məhsul çatdırılacaqdır.</li>
              </ol>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Dəstək */}
          <div className="flex items-start space-x-4">
            <HelpCircle className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                4. Suallarınız Var?
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Çatdırılma, qaytarılma və ya dəyişdirilmə ilə bağlı hər hansı bir sualınız yaranarsa, bizimlə <strong className="text-accent-gold">info@silvera.com</strong> e-poçt ünvanı və ya WhatsApp dəstək xəttimiz vasitəsilə əlaqə saxlamaqdan çəkinməyin. Müştəri xidmətlərimiz sizə kömək etməkdən məmnun olacaqdır.
              </p>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default ShippingReturnsPage;
