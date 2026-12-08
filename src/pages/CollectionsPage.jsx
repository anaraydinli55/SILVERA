import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';

import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';
import { products, collections } from '../data/products';
import { getRoutePath, resolveCollectionId, useLang } from '../utils/routes';

const CollectionsPage = ({ mode = 'all' }) => {
  const { t } = useTranslation();
  const { collectionId } = useParams();
  const navigate = useNavigate();
  const lang = useLang();

  const resolvedId = collectionId ? resolveCollectionId(collectionId) || collectionId.toLowerCase() : 'all';
  const [activeCategory, setActiveCategory] = useState(resolvedId);

  useEffect(() => {
    if (mode !== 'all') {
      setActiveCategory('all');
    } else if (collectionId) {
      setActiveCategory(resolveCollectionId(collectionId) || collectionId.toLowerCase());
    } else {
      setActiveCategory('all');
    }
  }, [collectionId, mode]);

  const baseProducts =
    mode === 'best-sellers'
      ? products.filter((p) => p.isBestSeller)
      : mode === 'new-arrivals'
      ? products.filter((p) => p.isNewArrival)
      : products;

  const filteredProducts =
    activeCategory === 'all'
      ? baseProducts
      : baseProducts.filter((product) => product.category.toLowerCase() === activeCategory);

  const pageTitle =
    mode === 'best-sellers'
      ? t('best_sellers.title')
      : mode === 'new-arrivals'
      ? t('new_arrivals.title')
      : t('header.collections');

  const handleSelect = (catId) => {
    setActiveCategory(catId);
    if (mode === 'all') {
      navigate(catId === 'all' ? getRoutePath('collections', lang) : getRoutePath('collection', lang, catId));
    }
  };

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <SectionHeading title={pageTitle} subtitle={t('product_showcase.subtitle')} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center flex-wrap gap-4 mb-12"
        >
          <button
            onClick={() => handleSelect('all')}
            className={`px-6 py-2 uppercase text-sm font-bold tracking-wide-sm border border-accent-gold transition-all duration-300
                        ${activeCategory === 'all' ? 'bg-accent-gold text-primary-bg' : 'text-accent-gold hover:bg-accent-gold hover:text-primary-bg'}`}
          >
            {t('featured_collections.view_all')}
          </button>

          {collections.map((collection) => (
            <button
              key={collection.id}
              onClick={() => handleSelect(collection.id)}
              className={`px-6 py-2 uppercase text-sm font-bold tracking-wide-sm border border-text-muted transition-all duration-300
                          ${activeCategory === collection.id ? 'bg-secondary-bg text-accent-gold border-accent-gold' : 'text-text-muted hover:text-text-light hover:border-text-light'}`}
            >
              {t(`featured_collections.${collection.id}`)}
            </button>
          ))}
        </motion.div>

        <div
          key={`${mode}-${activeCategory}`}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full text-center text-text-muted text-xl py-10">
              {t('common.no_products_found')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollectionsPage;
