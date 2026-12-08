import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileText, Lock, Globe } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { useLang } from '../utils/routes';

const COPY = {
  az: {
    title: 'Məxfilik Siyasəti',
    subtitle: 'Sizin fərdi məlumatlarınızın təhlükəsizliyi bizim üçün prioritetdir',
    s1Title: '1. Giriş',
    s1Text: 'Silvera olaraq fərdi məlumatlarınızın məxfiliyinə və qorunmasına böyük hörmətlə yanaşırıq. Bu Məxfilik Siyasəti, saytımızdan istifadə edərkən topladığımız, istifadə etdiyimiz və qoruduğumuz məlumatların qaydalarını tənzimləyir.',
    s2Title: '2. Toplanılan Məlumatlar',
    s2Text: 'Sifariş yerləşdirərkən, müraciət edərkən və ya bizimlə əlaqə saxlayarkən aşağıdakı fərdi məlumatları toplayırıq:',
    s2List: [
      'Ad, soyad və əlaqə məlumatları (telefon, e-poçt)',
      'Çatdırılma və faktura ünvanı',
      'Ödəniş məlumatları (onlayn ödənişlər tam təhlükəsiz bank şlüzləri vasitəsilə icra olunur və saytımızda qətiyyən saxlanılmır)'
    ],
    s3Title: '3. Məlumatların Təhlükəsizliyi',
    s3Text: 'Fərdi məlumatlarınızı icazəsiz daxilolmalardan, itkilərdən və ya sui-istifadə hallarından qorumaq üçün SSL şifrələmə texnologiyası daxil olmaqla müasir texniki və inzibati tədbirlər tətbiq edirik. Fərdi məlumatlarınız heç bir halda üçüncü tərəflərə satılmır və ötürülmür.',
    s4Title: '4. Kuki (Cookie) Faylları',
    s4Text: 'İstifadəçi təcrübənizi təkmilləşdirmək, saytımızın fəaliyyətini analiz etmək və sizə daha uyğun təkliflər təqdim etmək məqsədilə kuki (cookie) fayllarından istifadə edirik. Brauzerinizin tənzimləmələrindən kuki fayllarını söndürə bilərsiniz.'
  },
  en: {
    title: 'Privacy Policy',
    subtitle: 'Protecting your personal data is our top priority',
    s1Title: '1. Introduction',
    s1Text: 'At SILVERA, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our website.',
    s2Title: '2. Information We Collect',
    s2Text: 'When you place an order or contact us, we may collect the following details:',
    s2List: [
      'First name, last name, and contact details (phone number, email)',
      'Shipping and billing address',
      'Payment details (online payments are processed securely via bank gateways and are never stored on our servers)'
    ],
    s3Title: '3. Data Security',
    s3Text: 'We apply modern technical and organizational safeguards, including SSL encryption, to protect your personal data from unauthorized access, loss, or misuse. Your personal information is never sold or shared with third parties.',
    s4Title: '4. Cookies',
    s4Text: 'We use cookies to improve your browsing experience, analyze website performance, and personalize content. You can disable cookies at any time through your browser settings.'
  },
  ru: {
    title: 'Политика конфиденциальности',
    subtitle: 'Безопасность ваших персональных данных — наш главный приоритет',
    s1Title: '1. Введение',
    s1Text: 'В SILVERA мы с уважением относимся к конфиденциальности ваших персональных данных. Настоящая Политика конфиденциальности регулирует порядок сбора, использования и защиты информации при посещении нашего сайта.',
    s2Title: '2. Собираемые данные',
    s2Text: 'При оформлении заказа или обращении к нам мы можем запрашивать следующие данные:',
    s2List: [
      'Имя, фамилия и контактные данные (телефон, e-mail)',
      'Адрес доставки и выставления счёта',
      'Платёжные данные (онлайн-оплата проводится через защищённые банковские шлюзы и не хранится на нашем сайте)'
    ],
    s3Title: '3. Безопасность данных',
    s3Text: 'Мы применяем современные технические и организационные меры защиты, включая SSL-шифрование, чтобы обезопасить ваши данные от несанкционированного доступа. Ваши данные никогда не передаются и не продаются третьим лицам.',
    s4Title: '4. Файлы Cookie',
    s4Text: 'Мы используем файлы cookie для улучшения работы сайта, анализа посещаемости и повышения удобства пользователей. Вы можете отключить cookie в настройках вашего браузера.'
  }
};

const PrivacyPolicyPage = () => {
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
            <ShieldCheck className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s1Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">{c.s1Text}</p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <FileText className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s2Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">{c.s2Text}</p>
              <ul className="list-disc list-inside text-text-muted text-sm mt-3 space-y-1 pl-2">
                {c.s2List.map((item, i) => <li key={i}>{item}</li>)}
              </ul>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <Lock className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s3Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">{c.s3Text}</p>
            </div>
          </div>

          <hr className="border-secondary-bg/50" />

          <div className="flex items-start space-x-4">
            <Globe className="text-accent-gold mt-1 shrink-0" size={24} />
            <div>
              <h2 className="text-xl font-heading text-text-light font-bold mb-3 uppercase tracking-wider">{c.s4Title}</h2>
              <p className="text-text-muted leading-relaxed text-sm">{c.s4Text}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
