import React from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getLangFromPath, translatePath } from '../../utils/routes';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const currentLang = getLangFromPath(pathname);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    navigate(translatePath(pathname, lng));
  };

  const languages = [
    { code: 'az', label: 'AZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div className="flex space-x-2">
      {languages.map((lang) => (
        <motion.button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`text-sm font-body uppercase px-2 py-1 rounded
                      ${currentLang === lang.code
                        ? 'bg-accent-gold text-primary-bg'
                        : 'text-text-muted hover:text-accent-gold hover:bg-secondary-bg'
                      }
                      transition-all duration-300 ease-in-out`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {lang.label}
        </motion.button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
