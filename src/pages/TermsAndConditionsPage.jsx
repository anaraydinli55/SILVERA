import React from 'react';
import { motion } from 'framer-motion';
import { Scale, CreditCard, Truck, RefreshCw } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { useLang } from '../utils/routes';

const COPY = {
  az: {
    title: 'Şərtlər və Qaydalar',
    subtitle: 'Silvera-dan alış-veriş etməzdən əvvəl istifadə şərtlərimizlə tanış olun',
    s1Title: '1. Müqavilənin Şərtləri',
    s1Text: 'Bu veb-saytdan istifadə etməklə və ya sifariş verməklə siz buradakı şərtləri və qaydaları tam şəkildə qəbul etmiş olursunuz. Silvera bu şərtləri istənilən vaxt əvvəlcədən xəbərdarlıq etmədən yeniləmək hüququnu özündə saxlayır.',
    s2Title: '2. Sifariş və Ödəniş',
    s2Text: 'Saytımız üzərindən edilən sifarişlər dərhal emal olunur. Ödənişlər nağd (çatdırılma zamanı kuryerə qapıda ödəniş), kartdan karta köçürmə və ya onlayn bank kartları vasitəsilə həyata keçirilə bilər. Təqdim olunan bütün qiymətlərə qanunvericilik üzrə vergilər daxildir.',
    s3Title: '3. Çatdırılma Qaydaları',
    s3Text: 'Sifarişlər Bakı daxilində 1-2 iş günü, digər bölgələrə isə poçt və ya kuryer xidmətləri vasitəsilə 3-5 iş günü ərzində ünvanınıza çatdırılır. Sifarişiniz təslim edilən zaman qablaşdırmanın bütövlüyünü yoxlamağınız tövsiyə olunur.',
    s4Title: '4. Geri Qaytarma və Dəyişdirilmə',
    s4Before: 'Müştərilərimiz aldıqları məhsulu, istehsal qüsuru və ya ölçü uyğunsuzluğu səbəbindən, təslim alındığı tarixdən etibarən 14 gün ərzində',
    s4Strong: 'İSTİFADƏ OLUNMAMIŞ',
    s4After: 'və orijinal qablaşdırmasında olmaq şərtilə dəyişdirə və ya geri qaytara bilərlər.'
  },
  en: {
    title: 'Terms & Conditions',
    subtitle: 'Please review our terms of service before placing an order with SILVERA',
    s1Title: '1. Agreement to Terms',
    s1Text: 'By accessing this website or placing an order, you agree to be bound by these Terms and Conditions. SILVERA reserves the right to update or modify these terms at any time without prior notice.',
    s2Title: '2. Orders & Payment',
    s2Text: 'Orders placed through our website are processed promptly. Payments can be made via cash on delivery (to the courier), card-to-card transfer, or online bank card. All displayed prices include applicable taxes.',
    s3Title: '3. Delivery Rules',
    s3Text: 'Orders within Baku are delivered within 1–2 business days, and deliveries to other regions of Azerbaijan take 3–5 business days via post or courier service. We recommend inspecting the integrity of the package upon delivery.',
    s4Title: '4. Returns & Exchanges',
    s4Before: 'In the event of a manufacturing defect or sizing issue, customers may exchange or return their item within 14 days of delivery, provided it is',
    s4Strong: 'UNUSED',
    s4After: 'and in its original packaging.'
  },
  ru: {
    title: 'Условия использования',
    subtitle: 'Пожалуйста, ознакомьтесь с правилами перед оформлением заказа в SILVERA',
    s1Title: '1. Условия соглашения',
    s1Text: 'Используя данный веб-сайт или оформляя заказ, вы полностью соглашаетесь с настоящими Условиями использования. SILVERA оставляет за собой право обновлять данные условия в любое время без предварительного уведомления.',
    s2Title: '2. Заказ и оплата',
    s2Text: 'Заказы, оформленные на сайте, обрабатываются незамедлительно. Оплата может производиться наличными курьеру при получении, переводом с карты на карту или банковской картой онлайн. Все указанные цены включают применимые налоги.',
    s3Title: '3. Правила доставки',
    s3Text: 'Доставка по Баку осуществляется в течение 1–2 рабочих дней, в другие регионы Азербайджана — почтой или курьерской службой в течение 3–5 рабочих дней. При получении заказа рекомендуем проверить целостность упаковки.',
    s4Title: '4. Возврат и обмен',
    s4Before: 'В случае производственного брака или несоответствия размера покупатели могут обменять или вернуть товар в течение 14 дней с момента получения при условии, что изделие',
    s4Strong: 'НЕ ИСПОЛЬЗОВАЛОСЬ',
    s4After: 'и находится в оригинальной упаковке.'
  }
};

const TermsAndConditionsPage = () => {
  const lang = useLang();
  const c = COPY[lang] || COPY.az;

  return (
    <div className="bg-primary-bg min-h-screen pt-28 pb-12 text-text-light font-body">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading title={c.title} subtitle={c.subtitle} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8 mt-12 bg-[#0e121a] p-8 md:p-10 rounded-xl border border-secondary-bg"
        >
          <div className="flex items-start space-x-4">
            <Scale className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s1Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">{c.s1Text}</p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <CreditCard className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s2Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">{c.s2Text}</p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <Truck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s3Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">{c.s3Text}</p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <RefreshCw className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s4Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">
                {c.s4Before}{' '}
                <strong className="font-bold text-text-light uppercase tracking-wide">{c.s4Strong}</strong>{' '}
                {c.s4After}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;
