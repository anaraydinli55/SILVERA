// src/pages/PrivacyPolicyPage.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion'; // motion əlavə olundu
import { ShieldCheck, FileText, Lock, Globe } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';

const PrivacyPolicyPage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-12 text-text-light font-body">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading 
          title={t('privacy_page.title', 'Məxfilik Siyasəti')} 
          subtitle={t('privacy_page.subtitle', 'Sizin fərdi məlumatlarınızın təhlükəsizliyi bizim üçün prioritetdir')} 
        />

        {/* Dəyişiklik: AnimatedSection yerinə dərhal açılan motion.div istifadə olundu */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 mt-12 bg-[#0e121a] p-8 md:p-10 rounded-xl border border-secondary-bg"
        >
          
          {/* Giriş */}
          <div className="flex items-start space-x-4">
            <ShieldCheck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                1. Giriş
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Silvera olaraq fərdi məlumatlarınızın məxfiliyinə və qorunmasına böyük hörmətlə yanaşırıq. Bu Məxfilik Siyasəti, saytımızdan istifadə edərkən topladığımız, istifadə etdiyimiz və qoruduğumuz məlumatların qaydalarını tənzimləyir.
              </p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Toplanılan Məlumatlar */}
          <div className="flex items-start space-x-4">
            <FileText className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                2. Toplanılan Məlumatlar
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Sifariş yerləşdirərkən, qeydiyyatdan keçərkən və ya bizimlə əlaqə saxlayarkən aşağıdakı fərdi məlumatları toplayırıq:
              </p>
              <ul className="list-disc list-inside text-text-muted text-sm mt-3 space-y-1 pl-2">
                <li>Ad, soyad və əlaqə məlumatları (telefon, e-poçt)</li>
                <li>Çatdırılma və faktura ünvanı</li>
                <li>Ödəniş məlumatları (onlayn ödənişlər tam təhlükəsiz bank şlüzləri vasitəsilə icra olunur və saytımızda qətiyyən saxlanılmır)</li>
              </ul>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Təhlükəsizlik */}
          <div className="flex items-start space-x-4">
            <Lock className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                3. Məlumatların Təhlükəsizliyi
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                Fərdi məlumatlarınızı icazəsiz daxilolmalardan, itkilərdən və ya sui-istifadə hallardan qorumaq üçün ən müasir texniki və inzibati tədbirləri, o cümlədən SSL şifrələmə texnologiyasını tətbiq edirik. Fərdi məlumatlarınız heç bir halda üçüncü tərəflərə ötürülmür və satılmır.
              </p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          {/* Kuki faylları */}
          <div className="flex items-start space-x-4">
            <Globe className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">
                4. Kuki (Cookie) Faylları
              </h2>
              <p className="text-text-muted leading-relaxed text-sm">
                İstifadəçi təcrübənizi təkmilləşdirmək, saytımızın fəaliyyətini analiz etmək və sizə daha uyğun təkliflər təqdim etmək məqsədilə kuki (cookie) fayllarından istifadə edirik. Brauzerinizin tənzimləmələrindən kuki fayllarını söndürə bilərsiniz.
              </p>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
