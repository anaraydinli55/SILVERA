import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';
import { products } from '../data/products';
import { PRODUCT_TRANSLATIONS } from '../data/productTranslations';

const SearchPage = () => {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return false;

    const allLangs = Object.values(PRODUCT_TRANSLATIONS[product.id] || {});
    const haystack = [
      product.name,
      product.category,
      product.description || '',
      t(`featured_collections.${product.category.toLowerCase()}`),
      ...allLangs.flatMap((tr) => [tr.name || '', tr.description || '', tr.material || ''])
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  return (
    <div className="bg-primary-bg min-h-screen pt-28 pb-12 text-text-light">
      <div className="container mx-auto px-4 max-w-6xl">
        <SectionHeading
          title={t('search_page.title', 'Axtarış')}
          subtitle={t('search_page.subtitle', 'Arzuladığınız gümüş bəzək əşyasını tapın')}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto relative mt-8 mb-12"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('search_page.placeholder', 'Məhsul adı və ya kateqoriya yazın...')}
            className="w-full p-4 pl-12 bg-[#0e121a] border border-secondary-bg text-text-light placeholder-text-muted rounded-full focus:outline-none focus:border-accent-gold transition-colors duration-300"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-muted" size={20} />
        </motion.div>

        <div>
          {searchQuery.trim() === '' ? (
            <div className="text-center text-text-muted py-12">
              <p className="text-lg">{t('search_page.prompt', 'Axtarmaq istədiyiniz məhsulun adını yuxarıdakı sahəyə daxil edin.')}</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <div className="text-center text-text-muted py-12">
              <p className="text-xl font-heading mb-2">{t('search_page.no_results', 'Uyğun məhsul tapılmadı.')}</p>
              <p className="text-sm">{t('search_page.try_again', 'Fərqli açar sözlərlə yenidən axtarmağı yoxlayın.')}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
