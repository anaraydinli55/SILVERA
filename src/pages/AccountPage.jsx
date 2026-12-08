import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Heart, ShoppingCart, MessageSquare, Sparkles } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import { getRoutePath, useLang } from '../utils/routes';
import { WHATSAPP_NUMBER } from '../utils/constants';

const AccountPage = () => {
  const { t } = useTranslation();
  const lang = useLang();

  const copy = {
    az: {
      title: 'Şəxsi Kabinet',
      subtitle: 'Sevimlilər, səbət və sürətli WhatsApp dəstəyi',
      wishlistDesc: 'Bəyəndiyiniz 925 əyar gümüş zinət əşyalarını izləyin.',
      cartDesc: 'Səbətinizdəki məhsulları yoxlayın və sifarişi tamamlayın.',
      waTitle: 'WhatsApp Sifariş & Dəstək',
      waDesc: 'Ölçü seçimi, sifariş vəziyyəti və ya fərdi sorğu üçün birbaşa yazın.',
      waBtn: 'WhatsApp-da Yazın',
      explore: 'Kolleksiyalara Bax',
    },
    en: {
      title: 'My Account',
      subtitle: 'Quick access to wishlist, cart and WhatsApp support',
      wishlistDesc: 'View and manage your saved 925 sterling silver pieces.',
      cartDesc: 'Review your shopping bag and proceed to checkout.',
      waTitle: 'WhatsApp Orders & Support',
      waDesc: 'Message us directly for ring sizing, order status or custom requests.',
      waBtn: 'Message on WhatsApp',
      explore: 'Explore Collections',
    },
    ru: {
      title: 'Личный кабинет',
      subtitle: 'Быстрый доступ к избранному, корзине и поддержке WhatsApp',
      wishlistDesc: 'Просматривайте сохранённые украшения из серебра 925 пробы.',
      cartDesc: 'Проверьте товары в корзине и оформите заказ.',
      waTitle: 'Заказ и поддержка в WhatsApp',
      waDesc: 'Напишите нам для подбора размера, статуса заказа или консультации.',
      waBtn: 'Написать в WhatsApp',
      explore: 'Смотреть коллекции',
    },
  }[lang];

  const waClean = WHATSAPP_NUMBER.replace(/[^0-9]/g, '');
  const waUrl = `https://wa.me/${waClean}?text=${encodeURIComponent(t('contact_page.whatsapp_message_prefill'))}`;

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading title={copy.title} subtitle={copy.subtitle} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <Link
            to={getRoutePath('wishlist', lang)}
            className="p-6 rounded-lg bg-secondary-bg border border-gray-800 hover:border-accent-gold transition-colors block"
          >
            <Heart className="text-accent-gold mb-4" size={28} />
            <h3 className="text-xl font-heading text-text-light mb-2">{t('header.wishlist')}</h3>
            <p className="text-sm text-text-muted">{copy.wishlistDesc}</p>
          </Link>

          <Link
            to={getRoutePath('cart', lang)}
            className="p-6 rounded-lg bg-secondary-bg border border-gray-800 hover:border-accent-gold transition-colors block"
          >
            <ShoppingCart className="text-accent-gold mb-4" size={28} />
            <h3 className="text-xl font-heading text-text-light mb-2">{t('header.cart')}</h3>
            <p className="text-sm text-text-muted">{copy.cartDesc}</p>
          </Link>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-lg bg-secondary-bg border border-gray-800 hover:border-accent-gold transition-colors block"
          >
            <MessageSquare className="text-accent-gold mb-4" size={28} />
            <h3 className="text-xl font-heading text-text-light mb-2">{copy.waTitle}</h3>
            <p className="text-sm text-text-muted mb-3">{copy.waDesc}</p>
            <span className="text-xs uppercase tracking-wider text-accent-gold font-semibold">
              {copy.waBtn} →
            </span>
          </a>
        </div>

        <div className="text-center mt-12">
          <Link
            to={getRoutePath('collections', lang)}
            className="inline-flex items-center gap-2 bg-accent-gold text-primary-bg font-bold uppercase text-sm tracking-wide-sm px-8 py-3 hover:bg-opacity-90 transition-colors"
          >
            <Sparkles size={18} />
            {copy.explore}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
