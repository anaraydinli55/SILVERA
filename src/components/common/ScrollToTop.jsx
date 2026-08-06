// src/components/common/ScrollToTop.jsx
import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  // useLayoutEffect, brauzer ekranı boyamazdan (paint) ONCE işə düşür.
  // Beləliklə Framer Motion-un "whileInView" yoxlaması səhv (köhnə) scroll
  // mövqeyinə görə deyil, düzgün (yuxarı) mövqeyə görə aparılır.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;

