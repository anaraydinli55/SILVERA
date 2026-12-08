import React from 'react';
import SectionHeading from '../components/common/SectionHeading';
import AnimatedSection from '../components/common/AnimatedSection';
import { useLang } from '../utils/routes';

const COPY = {
  az: {
    title: 'Haqqımızda',
    subtitle: 'Silvera-nın zərif və zamansız dünyasını kəşf edin',
    s1Title: 'Bizim Hekayəmiz',
    s1Text: 'Silvera olaraq, gümüşün sadəcə bir metal deyil, həm də zərifliyin və şəxsi üslubun ən saf ifadəsi olduğuna inanırıq. Hekayəmiz hər bir dizaynda zamansız gözəlliyi və müasir dəbi birləşdirmək istəyi ilə başladı. Təmiz 925 əyar sterling gümüşündən istifadə edərək, hər bir gümüş bəzək əşyasına ruh qazandırırıq.',
    s2Title: 'Sənətkarlıq və Keyfiyyət',
    s2Text: 'Silvera məhsulları İtalyan və Tayland zərgərlərinin incə əl işidir. Dünyada zinət əşyaları deyiləndə ilk ağla gələn ustalar məhz italyan və taylandlı zərgərlərdir. Onların illərlə qazandığı təcrübə və peşəkar əl işi hər bir üzük, boyunbağı və bilərzikdə özünü göstərir. Biz yalnız estetik gözəlliyə deyil, həm də məhsullarımızın uzunömürlü və davamlı olmasına xüsusi diqqət yetiririk.',
    s3Title: 'Missiyamız',
    s3Text: 'Hər bir müştərimizin özünü xüsusi və dəyərli hiss etməsini təmin etmək. Üslubunuzu tamamlayacaq, hər toxunuşda zərifliyi hiss etdirəcək yüksək keyfiyyətli sterling gümüş bəzək əşyalarını ən əlçatan şəkildə sizə təqdim etmək bizim ən böyük missiyamızdır.'
  },
  en: {
    title: 'About Us',
    subtitle: 'Discover the refined and timeless world of SILVERA',
    s1Title: 'Our Story',
    s1Text: 'At SILVERA, we believe silver is more than a metal — it is the purest expression of elegance and personal style. Our journey began with a vision to unite timeless beauty with modern fashion, crafting every piece from certified 925 sterling silver.',
    s2Title: 'Craftsmanship & Quality',
    s2Text: 'SILVERA jewelry is handcrafted by skilled Italian and Thai master jewelers, renowned globally for precision and artistry. Every ring, necklace, bracelet, earring, and brooch reflects years of expertise and is designed for lasting brilliance and durability.',
    s3Title: 'Our Mission',
    s3Text: 'Our mission is to make every customer feel special by offering high-quality 925 sterling silver jewelry that elevates your personal style and delivers enduring luxury.'
  },
  ru: {
    title: 'О нас',
    subtitle: 'Откройте для себя изысканный и вневременной мир SILVERA',
    s1Title: 'Наша история',
    s1Text: 'В SILVERA мы верим, что серебро — это не просто металл, а самое чистое выражение элегантности и индивидуального стиля. Наша история началась со стремления объединить вечную красоту и современную эстетику в каждом изделии из сертифицированного серебра 925 пробы.',
    s2Title: 'Мастерство и качество',
    s2Text: 'Украшения SILVERA создаются вручную итальянскими и тайскими ювелирами, известными во всём мире своим безупречным мастерством. Опыт мастеров и внимание к деталям ощущаются в каждом кольце, ожерелье и браслете, обеспечивая долговечность и блеск.',
    s3Title: 'Наша миссия',
    s3Text: 'Наша главная миссия — дарить каждому клиенту ощущение исключительности, предлагая высококачественные ювелирные украшения из стерлингового серебра 925 пробы.'
  }
};

const AboutPage = () => {
  const lang = useLang();
  const c = COPY[lang] || COPY.az;

  return (
    <div className="bg-primary-bg min-h-screen pt-28 pb-12 text-text-light">
      <div className="container mx-auto px-4 max-w-4xl">
        <SectionHeading title={c.title} subtitle={c.subtitle} />

        <AnimatedSection className="space-y-12 mt-12">
          <div className="border-l-4 border-accent-gold pl-6 py-2">
            <h2 className="text-2xl font-heading text-accent-gold font-bold mb-4">{c.s1Title}</h2>
            <p className="text-text-muted leading-relaxed font-body">{c.s1Text}</p>
          </div>

          <div className="border-l-4 border-accent-gold pl-6 py-2">
            <h2 className="text-2xl font-heading text-accent-gold font-bold mb-4">{c.s2Title}</h2>
            <p className="text-text-muted leading-relaxed font-body">{c.s2Text}</p>
          </div>

          <div className="border-l-4 border-accent-gold pl-6 py-2">
            <h2 className="text-2xl font-heading text-accent-gold font-bold mb-4">{c.s3Title}</h2>
            <p className="text-text-muted leading-relaxed font-body">{c.s3Text}</p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
};

export default AboutPage;
