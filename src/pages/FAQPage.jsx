import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { useLang } from '../utils/routes';

const COPY = {
  az: {
    title: 'Tez-tez Verilən Suallar',
    subtitle: 'Sizi maraqlandıran sualların cavabları',
    faqs: [
      {
        q: 'Gümüşlərinizin təmizliyi (əyarı) nə qədərdir?',
        a: 'Silvera-da təqdim olunan bütün bəzək əşyaları yüksək keyfiyyətli 925 əyar sterling gümüşündən hazırlanır və hər birinin üzərində rəsmi 925 əyar damğası mövcuddur.'
      },
      {
        q: 'Silvera məhsulları harada hazırlanır və sənətkarlığı necədir?',
        a: 'Silvera məhsulları İtalyan və Tayland zərgərlərinin əl işidir. Bu səbəbdən hər bir bəzək əşyamız yüksək dəqiqlik, zəriflik və incə sənətkarlıqla seçilir.'
      },
      {
        q: 'Çatdırılma xidməti necə və neçə günə həyata keçirilir?',
        a: 'Bakı daxilində çatdırılma 1-2 iş günü ərzində birbaşa kuryer vasitəsilə ünvanınıza çatdırılır. Azərbaycanın digər bölgələrinə isə poçt və ya xüsusi karqo vasitəsilə 3-5 iş günü ərzində çatdırılma təmin olunur.'
      },
      {
        q: 'Məhsulu bəyənməsəm, geri qaytarma və ya dəyişdirmə mümkündürmü?',
        a: 'Bəli, aldığınız məhsulda hər hansı bir istehsal qüsuru olduqda İSTİFADƏ OLUNMAMIŞ və orijinal qablaşdırmasında olmaq şərtilə dəyişdirə və ya geri qaytara bilərsiniz.'
      },
      {
        q: 'Gümüş bəzək əşyalarının qaralmaması üçün nə etməliyəm?',
        a: 'Gümüşlərinizi ətir, krem, dəniz suyu və kimyəvi təmizləyicilərdən uzaq tutmağınız, istifadə etmədikdə isə öz qutusunda saxlamağınız tövsiyə olunur.'
      },
      {
        q: 'Ödəniş üsullarınız hansılardır?',
        a: 'Ödənişləri qapıda nağd (kuryerə), kartdan karta köçürmə və ya saytımız üzərindən onlayn bank kartı vasitəsilə təhlükəsiz şəkildə həyata keçirə bilərsiniz.'
      }
    ]
  },
  en: {
    title: 'Frequently Asked Questions',
    subtitle: 'Answers to the questions you may have',
    faqs: [
      {
        q: 'What is the purity of your silver?',
        a: 'All jewelry presented at SILVERA is crafted from high-quality 925 sterling silver and carries an official 925 hallmark.'
      },
      {
        q: 'Where are SILVERA pieces crafted?',
        a: 'SILVERA jewelry is handcrafted by skilled Italian and Thai master jewelers, ensuring fine precision, elegance, and lasting artistry.'
      },
      {
        q: 'How long does delivery take?',
        a: 'Delivery within Baku takes 1–2 business days directly via courier. Delivery to other regions of Azerbaijan takes 3–5 business days via post or cargo.'
      },
      {
        q: 'Can I return or exchange an item?',
        a: 'Yes, in case of a manufacturing defect or sizing issue, you can exchange or return the item within 14 days provided it is UNUSED and in its original packaging.'
      },
      {
        q: 'How should I care for sterling silver to prevent tarnishing?',
        a: 'Keep your silver away from perfume, creams, sea water, and harsh chemicals, and store it in its protective box when not in use.'
      },
      {
        q: 'What payment methods do you accept?',
        a: 'You can pay safely via cash on delivery (to the courier), card-to-card transfer, or online bank card.'
      }
    ]
  },
  ru: {
    title: 'Частые вопросы',
    subtitle: 'Ответы на наиболее частые вопросы',
    faqs: [
      {
        q: 'Какая проба у вашего серебра?',
        a: 'Все украшения, представленные в SILVERA, изготовлены из высококачественного стерлингового серебра 925 пробы и имеют официальное клеймо 925.'
      },
      {
        q: 'Где изготавливаются изделия SILVERA?',
        a: 'Украшения SILVERA создаются вручную итальянскими и тайскими ювелирами, что гарантирует точность, изящество и высочайшее качество обработки.'
      },
      {
        q: 'Как и за сколько дней осуществляется доставка?',
        a: 'По Баку доставка выполняется курьером прямо по адресу за 1–2 рабочих дня. В другие регионы Азербайджана доставка занимает 3–5 рабочих дней.'
      },
      {
        q: 'Возможен ли возврат или обмен товара?',
        a: 'Да, при наличии производственного брака или несоответствия размера вы можете обменять или вернуть товар в течение 14 дней при условии, что изделие НЕ ИСПОЛЬЗОВАЛОСЬ и находится в оригинальной упаковке.'
      },
      {
        q: 'Как ухаживать за серебром, чтобы оно не темнело?',
        a: 'Рекомендуется избегать контакта с парфюмом, кремами, морской водой и бытовой химией, а также хранить украшения в фирменном футляре.'
      },
      {
        q: 'Какие способы оплаты доступны?',
        a: 'Вы можете оплатить заказ наличными курьеру при получении, переводом с карты на карту или банковской картой онлайн.'
      }
    ]
  }
};

const FAQPage = () => {
  const lang = useLang();
  const c = COPY[lang] || COPY.az;
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-primary-bg min-h-screen pt-28 pb-12 text-text-light">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeading title={c.title} subtitle={c.subtitle} />

        <div className="mt-12 space-y-4">
          {c.faqs.map((faq, index) => {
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
                      animate={{ height: 'auto', opacity: 1 }}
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
