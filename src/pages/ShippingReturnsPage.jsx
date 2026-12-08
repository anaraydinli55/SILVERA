import React from 'react';
import { motion } from 'framer-motion';
import { Truck, RotateCcw, PackageCheck, HelpCircle } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { useLang } from '../utils/routes';

const COPY = {
  az: {
    title: 'Çatdırılma və Geri Qaytarma',
    subtitle: 'Sifarişlərinizin çatdırılması və qaytarılması qaydaları ilə tanış olun',
    s1Title: '1. Çatdırılma Şərtləri və Müddətləri',
    s1Text: 'Silvera olaraq sifarişlərinizin sizə ən qısa müddətdə və təhlükəsiz şəkildə çatdırılmasını təmin edirik:',
    s1BakuLabel: 'Bakı daxilində çatdırılma:',
    s1BakuText: 'Sifarişiniz təsdiqləndikdən sonra 1-2 iş günü ərzində kuryer vasitəsilə birbaşa ünvanınıza çatdırılır.',
    s1RegLabel: 'Bölgələrə çatdırılma:',
    s1RegText: 'Azərbaycanın digər şəhər və rayonlarına poçt və ya xüsusi karqo xidmətləri vasitəsilə 3-5 iş günü ərzində çatdırılma təmin olunur.',
    s2Title: '2. Geri Qaytarma və Dəyişdirilmə Şərtləri',
    s2Text: 'Müştərilərimizin məmnuniyyəti bizim üçün ən vacib amildir. Aldığınız məhsulda hər hansı bir istehsal qüsuru olduqda və ya ölçüsü uyğun gəlmədikdə, onu dəyişdirə və ya qaytara bilərsiniz:',
    s2Item1Before: 'Məhsulu təslim aldığınız tarixdən etibarən',
    s2Item1Strong: '14 gün ərzində',
    s2Item1After: 'dəyişdirmə və ya geri qaytarma tələbi ilə müraciət edə bilərsiniz.',
    s2Item2Before: 'Dəyişdirilməsi və ya geri qaytarılması istənilən məhsul mütləq',
    s2Item2Strong: 'İSTİFADƏ OLUNMAMIŞ',
    s2Item2After: 'və orijinal qablaşdırmasında (qutusu, etiketi və varsa sənədləri ilə birlikdə) olmalıdır.',
    s3Title: '3. Qaytarma və Dəyişdirilmə Prosesi',
    s3Text: 'Qaytarma və ya dəyişdirilmə prosesinə başlamaq üçün olduqca sadə addımları izləməlisiniz:',
    s3List: [
      'Saytımızdakı WhatsApp xətti və ya əlaqə bölməsi vasitəsilə sifariş nömrənizi qeyd edərək bizimlə əlaqə saxlayın.',
      'Məhsulu müştəri xidmətlərimizin sizə bildirdiyi ünvana təhvil verin və ya karqo/poçt vasitəsilə göndərin.',
      'Məhsul bizim tərəfimizdən yoxlanıldıqdan sonra (istifadə olunmadığı təsdiqləndikdə) 3-5 iş günü ərzində ödənişiniz kartınıza geri qaytarılacaq və ya yeni məhsul çatdırılacaqdır.'
    ],
    s4Title: '4. Suallarınız Var?',
    s4Before: 'Çatdırılma, qaytarılma və ya dəyişdirilmə ilə bağlı hər hansı bir sualınız yaranarsa, bizimlə',
    s4After: 'e-poçt ünvanı və ya WhatsApp dəstək xəttimiz vasitəsilə əlaqə saxlamaqdan çəkinməyin.'
  },
  en: {
    title: 'Shipping & Returns',
    subtitle: 'Learn about our delivery timeframes and return policy',
    s1Title: '1. Delivery Terms & Timeframes',
    s1Text: 'At SILVERA, we ensure your orders arrive safely and as quickly as possible:',
    s1BakuLabel: 'Delivery in Baku:',
    s1BakuText: 'Delivered directly to your address via courier within 1–2 business days after confirmation.',
    s1RegLabel: 'Regional delivery:',
    s1RegText: 'Delivered to all other cities and regions of Azerbaijan within 3–5 business days via post or cargo.',
    s2Title: '2. Return & Exchange Conditions',
    s2Text: 'Customer satisfaction is our priority. If there is a manufacturing defect or sizing mismatch, you may request an exchange or return:',
    s2Item1Before: 'You may apply for an exchange or return within',
    s2Item1Strong: '14 days',
    s2Item1After: 'from the date you received your order.',
    s2Item2Before: 'Any item requested for exchange or return must be',
    s2Item2Strong: 'UNUSED',
    s2Item2After: 'and in its original packaging (including the box, tags, and any accompanying documents).',
    s3Title: '3. Return & Exchange Process',
    s3Text: 'Follow these simple steps to initiate a return or exchange:',
    s3List: [
      'Contact us via our WhatsApp line or Contact page and provide your order details.',
      'Return the item to the address provided by our support team or send it via cargo/post.',
      'Once inspected and confirmed unused, a refund to your card or replacement delivery will be completed within 3–5 business days.'
    ],
    s4Title: '4. Have Questions?',
    s4Before: 'If you have any questions regarding shipping, returns, or exchanges, feel free to contact us at',
    s4After: 'or through our WhatsApp support line.'
  },
  ru: {
    title: 'Доставка и возврат',
    subtitle: 'Ознакомьтесь с правилами доставки и возврата заказов',
    s1Title: '1. Условия и сроки доставки',
    s1Text: 'В SILVERA мы обеспечиваем быструю и безопасную доставку ваших заказов:',
    s1BakuLabel: 'Доставка по Баку:',
    s1BakuText: 'Осуществляется курьером прямо по вашему адресу в течение 1–2 рабочих дней после подтверждения.',
    s1RegLabel: 'Доставка по регионам:',
    s1RegText: 'В другие города и районы Азербайджана доставка выполняется почтой или карго в течение 3–5 рабочих дней.',
    s2Title: '2. Условия возврата и обмена',
    s2Text: 'Удовлетворённость клиентов — наш главный принцип. При наличии производственного брака или несоответствия размера вы можете обменять или вернуть изделие:',
    s2Item1Before: 'Заявку на обмен или возврат можно подать в течение',
    s2Item1Strong: '14 дней',
    s2Item1After: 'с даты получения заказа.',
    s2Item2Before: 'Возвращаемый или обмениваемый товар должен быть строго',
    s2Item2Strong: 'НЕ ИСПОЛЬЗОВАННЫМ',
    s2Item2After: 'и в оригинальной упаковке (с футляром, биркой и документами при наличии).',
    s3Title: '3. Процесс возврата и обмена',
    s3Text: 'Для оформления возврата или обмена выполните следующие шаги:',
    s3List: [
      'Свяжитесь с нами через WhatsApp или страницу контактов, указав детали заказа.',
      'Передайте изделие по указанному службой поддержки адресу или отправьте почтой/карго.',
      'После проверки состояния изделия в течение 3–5 рабочих дней средства будут возвращены на карту либо будет доставлен новый товар.'
    ],
    s4Title: '4. Остались вопросы?',
    s4Before: 'Если у вас возникли вопросы по доставке, возврату или обмену, напишите нам на',
    s4After: 'или обратитесь в нашу службу поддержки в WhatsApp.'
  }
};

const ShippingReturnsPage = () => {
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
            <Truck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s1Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm mb-3">{c.s1Text}</p>
              <ul className="list-disc list-inside text-text-muted text-sm space-y-2 pl-2">
                <li><strong className="text-text-light">{c.s1BakuLabel}</strong> {c.s1BakuText}</li>
                <li><strong className="text-text-light">{c.s1RegLabel}</strong> {c.s1RegText}</li>
              </ul>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <RotateCcw className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s2Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm mb-3">{c.s2Text}</p>
              <ul className="list-disc list-inside text-text-muted text-sm space-y-2 pl-2 mb-3">
                <li>{c.s2Item1Before} <strong className="text-text-light">{c.s2Item1Strong}</strong> {c.s2Item1After}</li>
                <li>{c.s2Item2Before} <strong className="font-bold text-text-light uppercase tracking-wide">{c.s2Item2Strong}</strong> {c.s2Item2After}</li>
              </ul>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <PackageCheck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s3Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm mb-3">{c.s3Text}</p>
              <ol className="list-decimal list-inside text-text-muted text-sm space-y-2 pl-2">
                {c.s3List.map((item, i) => <li key={i}>{item}</li>)}
              </ol>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <HelpCircle className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s4Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">
                {c.s4Before} <strong className="text-accent-gold">info@silvera.com</strong> {c.s4After}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ShippingReturnsPage;
