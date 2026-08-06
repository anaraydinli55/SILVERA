// src/components/common/FloatingWhatsApp.jsx
import React from 'react';
import { useTranslation } from 'react-i18next';
import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const FloatingWhatsApp = () => {
  const { t } = useTranslation();
  const prefilledWhatsAppMessage = encodeURIComponent(t('contact_page.whatsapp_message_prefill', 'Salam, Silvera ilə əlaqə saxlamaq istəyirəm.'));
  const whatsappLink = `https://wa.me/+994554828424?text=${prefilledWhatsAppMessage}`;

  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      /* bottom-20 md:bottom-8 sinifləri ilə mobildə yuxarı qaldırıldı, arxa planı gümüşü (bg-[#E1E4E6]) edildi */
      className="fixed bottom-20 md:bottom-8 right-6 z-40 p-4 rounded-full shadow-lg flex items-center justify-center bg-[#E1E4E6] text-[#131110] transition-colors duration-300"
    >
      {/* İkonun rəngini düyməyə uyğun olaraq tünd edirik */}
      <MessageSquare size={24} className="text-[#131110]" />
    </motion.a> /* Bağlanış teqi </motion.a> olaraq düzəldildi */
  );
};

export default FloatingWhatsApp;
