// src/pages/CollectionsPage.jsx
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';

import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';
import { products, collections } from '../data/products';

const CollectionsPage = () => {
  const { t } = useTranslation();
  const { collectionId } = useParams();

  const [activeCategory, setActiveCategory] = useState(collectionId ? collectionId.toLowerCase() : 'all');

  useEffect(() => {
    if (collectionId) {
      setActiveCategory(collectionId.toLowerCase());
    } else {
      setActiveCategory('all');
    }
  }, [collectionId]);

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(product => product.category.toLowerCase() === activeCategory);

  return (
    <div className="bg-primary-bg min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <SectionHeading title={t('header.collections')} subtitle={t('product_showcase.subtitle')} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center flex-wrap gap-4 mb-12"
        >
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-6 py-2 uppercase text-sm font-bold tracking-wide-sm border border-accent-gold transition-all duration-300
                        ${activeCategory === 'all' ? 'bg-accent-gold text-primary-bg' : 'text-accent-gold hover:bg-accent-gold hover:text-primary-bg'}`}
          >
            {t('featured_collections.view_all')}
          </button>

          {collections.map((collection) => (
            <button
              key={collection.id}
              onClick={() => setActiveCategory(collection.id)}
              className={`px-6 py-2 uppercase text-sm font-bold tracking-wide-sm border border-text-muted transition-all duration-300
                          ${activeCategory === collection.id ? 'bg-secondary-bg text-accent-gold border-accent-gold' : 'text-text-muted hover:text-text-light hover:border-text-light'}`}
            >
              {t(`featured_collections.${collection.id}`)}
            </button>
          ))}
        </motion.div>

        {/*
          DÜZƏLİŞ: Əvvəlki kodda burada <AnimatedSection> (whileInView + viewport once:true)
          istifadə olunurdu. Kateqoriya dəyişəndə komponent yenidən mount olunmadığı üçün
          (React Router eyni instance-ı saxlayır), scroll mövqeyi səhv olanda bu grid
          "once" şərtini heç vaxt keçə bilmirdi və opacity:0 halında qalıb qara/boş ekran
          kimi görünürdü. İndi isə key={activeCategory} sayəsində hər kateqoriya
          dəyişəndə grid təzədən mount olunur və heç bir scroll-a bağlı gizli animasiya
          şərti olmadan birbaşa görünür.
        */}
        <div
          key={activeCategory}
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

