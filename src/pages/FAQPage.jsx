// src/pages/FAQPage.jsx
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';

const FAQPage = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      q: "Gümüşlərinizin təmizliyi (əyarı) nə qədərdir?",
      a: "Silvera-da təqdim olunan bütün bəzək əşyaları yüksək keyfiyyətli 925 əyar sterling gümüşündən hazırlanır və hər birinin üzərində rəsmi 925 əyar damğası mövcuddur."
    },
    {
      q: "Silvera məhsulları harada hazırlanır və sənətkarlığı necədir?", // YENİ SUAL
      a: "Silvera məhsulları İtalyan və Tayland zərgərlərinin əl işidir. Dünyada zinət əşyaları deyiləndə ilk ağla gələn ustalar günümüzdə məhz italyan və taylandlı zərgərlərdir. Bu səbəbdən hər bir bəzək əşyamız yüksək dəqiqlik, zəriflik və incə sənətkarlıqla seçilir."
    },
    {
      q: "Çatdırılma xidməti necə və neçə günə həyata keçirilir?",
      a: "Bakı daxilində çatdırılma 2-3 iş günü ərzində birbaşa kuryer vasitəsilə ünvanınıza çatdırılır. Azərbaycanın digər bölgələrinə isə poçt və ya xüsusi karqo vasitəsilə 3-5 iş günü ərzində çatdırılma təmin olunur."
    },
    {
  q: "Məhsulu bəyənməsəm, geri qaytarma və ya dəyişdirmə mümkündürmü?",
  /* Yazını React elementi olaraq yazırıq ki, qalınlıq və rəng effektlərini tətbiq edə bilək */
  a: (
    <>
      Bəli, aldığınız məhsulda hər hansı bir istehsal qüsuru olduqda{" "}
      <strong className="font-bold text-text-light uppercase tracking-wide">
        İSTİFADƏ OLUNMAMIŞ
      </strong>{" "}
      və orijinal qablaşdırmasında olmaq şərtilə dəyişdirə və ya geri qaytara bilərsiniz.
    </>
  )
}
    {
      q: "Gümüş bəzək əşyalarının qaralmaması üçün nə etməliyəm?",
      a: "Gümüş təbii olaraq hava və rütubətlə təmasda olduqda zamanla qarala bilər. Bunun qarşısını almaq üçün gümüşlərinizi ətir, krem, dəniz suyu və kimyəvi təmizləyicilərdən uzaq tutmağınız, istifadə etmədikdə isə qutusunda saxlamayınız tövsiyə olunur."
    },
    {
      q: "Ödəniş üsullarınız hansılardır?",
      a: "Ödənişləri qapıda nağd (kuryerə), kartdan karta köçürmə vasitəsilə təhlükəsiz keçirə bilərsiniz."
    }
  ];

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-12 text-text-light">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeading 
          title={t('faq_page.title', 'Tez-tez Verilən Suallar')} 
          subtitle={t('faq_page.subtitle', 'Sizi maraqlandıran sualların cavabları')} 
        />

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div 
                key={index} 
                className="border border-secondary-bg rounded-lg bg-[#0e121a] overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <div className="flex items-center space-x-3 pr-4">
                    <HelpCircle size={20} className="text-accent-gold shrink-0" />
                    <span className="font-heading font-medium text-text-light hover:text-accent-gold transition-colors duration-200">
                      {faq.q}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-text-muted shrink-0"
                  >
                    <ChevronDown size={20} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-5 pt-0 border-t border-secondary-bg/50 text-text-muted leading-relaxed font-body text-sm">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
