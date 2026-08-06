// src/pages/AboutPage.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedSection from '../components/common/AnimatedSection';

const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-12 text-text-light">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading 
          title={t('about_page.title', 'Haqqımızda')} 
          subtitle={t('about_page.subtitle', 'Silvera-nın zərif və zamansız dünyasını kəşf edin')} 
        />

        <AnimatedSection className="space-y-12 mt-12">
          {/* Bizim Hekayəmiz */}
          <div className="border-l-4 border-accent-gold pl-6 py-2">
            <h2 className="text-2xl font-heading text-accent-gold font-bold mb-4">
              Bizim Hekayəmiz
            </h2>
            <p className="text-text-muted leading-relaxed font-body">
              Silvera olaraq, gümüşün sadəcə bir metal deyil, həm də zərifliyin və şəxsi üslubun ən saf ifadəsi olduğuna inanırıq. Hekayəmiz, hər bir dizaynda zamansız gözəlliyi və müasir dəbi birləşdirmək istəyilə başladı. Təmiz 925 əyar sterling gümüşündən istifadə edərək, hər bir gümüş bəzək əşyasına ruh qazandırırıq.
            </p>
          </div>

          {/* Sənətkarlıq və Keyfiyyət (Yeni Məlumat Əlavə Edildi) */}
          <div className="border-l-4 border-accent-gold pl-6 py-2">
            <h2 className="text-2xl font-heading text-accent-gold font-bold mb-4">
              Sənətkarlıq və Keyfiyyət
            </h2>
            <p className="text-text-muted leading-relaxed font-body">
              Silvera məhsulları İtalyan və Tayland zərgərlərinin incə əl işidir. Dünyada zinət əşyaları deyiləndə ilk ağla gələn ustalar günümüzdə məhz italyan və taylandlı zərgərlərdir. Onların illərlə qazandığı təcrübə və peşəkar əl işi hər bir üzük, boyunbağı və bilərzikdə özünü göstərir. Biz yalnız estetik gözəlliyə deyil, həm də məhsullarımızın uzunömürlü və davamlı olmasına xüsusi diqqət yetiririk.
            </p>
          </div>

          {/* Missiyamız */}
          <div className="border-l-4 border-accent-gold pl-6 py-2">
            <h2 className="text-2xl font-heading text-accent-gold font-bold mb-4">
              Missiyamız
            </h2>
            <p className="text-text-muted leading-relaxed font-body">
              Hər bir müştərimizin özünü xüsusi və dəyərli hiss etməsini təmin etmək. Üslubunuzu tamamlayacaq, hər toxunuşda sizə zərifliyi hiss etdirəcək yüksək keyfiyyətli sterling gümüş bəzək əşyalarını ən əlçatan şəkildə sizə təqdim etmək bizim ən böyük missiyamızdır.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default AboutPage;
