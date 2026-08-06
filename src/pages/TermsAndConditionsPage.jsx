// src/pages/TermsAndConditionsPage.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion'; // motion əlavə olundu
import { Scale, CreditCard, Truck, RefreshCw } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';

const TermsAndConditionsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-12 text-text-light font-body">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading 
          title={t('terms_page.title', 'Şərtlər və Qaydalar')} 
          subtitle={t('terms_page.subtitle', 'Silvera-dan alış-veriş etməzdən əvvəl istifadə şərtlərimizlə tanış olun')} 
        />

        {/* Dəyişiklik: AnimatedSection yerinə dərhal açılan motion.div istifadə olundu */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 mt-12 bg-[#0e121a] p-8 md:p-10 rounded-xl border border-secondary-bg"
        >
          
          {/* Müqavilənin Şərtləri */}
          <div className="flex items-start space-x-4">
            <Scale className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                1. Müqavilənin Şərtləri
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Bu veb-saytdan istifadə etməklə və ya sifariş verməklə siz buradakı şərtləri və qaydaları tam şəkildə qəbul etmiş olursunuz. Silvera bu şərtləri istənilən vaxt əvvəlcədən xəbərdarlıq etmədən yeniləmək hüququnu özündə saxlayır.
              </p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Sifariş və Ödəniş */}
          <div className="flex items-start space-x-4">
            <CreditCard className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                2. Sifariş və Ödəniş
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Saytımız üzərindən edilən sifarişlər dərhal emal olunur. Ödənişlər nağd (çatdırılma zamanı kuryerə qapıda ödəniş) və ya onlayn bank kartları vasitəsilə həyata keçirilə bilər. Təqdim olunan bütün qiymətlərə qanunvericilik üzrə vergilər daxildir.
              </p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Çatdırılma Qaydaları */}
          <div className="flex items-start space-x-4">
            <Truck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                3. Çatdırılma Qaydaları
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Sifarişlər Bakı daxilində 1-2 iş günü, digər bölgələrə isə poçt və ya kuryer xidmətləri vasitəsilə 3-5 iş günü ərzində ünvanınıza çatdırılır. Sifarişiniz təslim edilən zaman qablaşdırmanın bütövlüyünü yoxlamağınız tövsiyə olunur.
              </p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Geri Qaytarma və Dəyişdirilmə */}
          <div className="flex items-start space-x-4">
            <RefreshCw className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                4. Geri Qaytarma və Dəyişdirilmə
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Müştərilərimiz aldıkları məhsulu, istehsal qüsuru və ya ölçü uyğunsuzluğu səbəbindən, təslim alındığı tarixdən etibarən 14 gün ərzində{" "}
                <strong className="font-bold text-text-light uppercase tracking-wide">
                  İSTİFADƏ OLUNMAMIŞ
                </strong>{" "}
                və orijinal qablaşdırmasında olmaq şərtilə dəyişdirə və ya geri qaytara bilərlərcə.
              </p>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;
