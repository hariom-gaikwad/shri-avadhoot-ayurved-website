'use client';

import { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { WHATSAPP_URL } from '@/lib/constants';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (window.innerWidth < 768) {
          setIsVisible(!entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    const timer = setTimeout(() => {
      setShowTooltip(true);
      hideTimer = setTimeout(() => setShowTooltip(false), 4000);
    }, 3000);
    return () => {
      clearTimeout(timer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-3"
        >
          {/* Tooltip */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="relative bg-white text-green-900 text-sm font-medium px-4 py-2 rounded-xl shadow-lg border border-green-100 whitespace-nowrap"
              >
                {t.whatsappTooltip}
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[8px] border-l-white" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* WhatsApp Button */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2"
            aria-label="Chat with us on WhatsApp"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25" aria-hidden="true" />
            <span className="absolute inset-[-4px] rounded-full bg-green-400/20 animate-pulse" aria-hidden="true" />

            <div className="relative w-14 h-14 md:w-16 md:h-16 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center shadow-xl shadow-green-600/30 transition-all duration-300 group-hover:scale-110">
              <FaWhatsapp className="text-white text-2xl md:text-3xl" aria-hidden="true" />
            </div>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
