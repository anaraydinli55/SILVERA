import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react'; // Whatsapp yerine MessageSquare
import { useTranslation } from 'react-i18next';

const FloatingWhatsApp = () => {
  const { t } = useTranslation();
  const prefilledMessage = encodeURIComponent(t('contact_page.whatsapp_message_prefill'));
  const whatsappNumber = '+994554828424'; // Replace with your actual WhatsApp number

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${prefilledMessage}`;

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 md:bottom-8 right-6 z-40 p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center bg-[#E1E4E6] text-[#131110]"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 1 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Contact us on WhatsApp"
    >
      {/* Əgər Lucide ikonu istifadə edirsinizsə (rəngini düyməyə uyğun olaraq tünd edirik) */}
      <MessageSquare size={24} className="text-[#131110]" />
    </a>
  );
};

export default FloatingWhatsApp;
