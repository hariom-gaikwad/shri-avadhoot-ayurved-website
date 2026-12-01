'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaQuestionCircle, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import SectionHeading from '@/components/SectionHeading';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  PHONE_PRIMARY,
  PHONE_PRIMARY_FORMATTED,
  WHATSAPP_URL,
} from '@/lib/constants';

function FAQAccordionItem({
  question,
  answer,
  isOpen,
  onToggle,
  index,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const answerId = `faq-answer-${index}`;
  const buttonId = `faq-question-${index}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow"
    >
      <button
        type="button"
        id={buttonId}
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B5E20] focus-visible:ring-inset"
        aria-expanded={isOpen}
        aria-controls={answerId}
      >
        <div className="flex items-start gap-3">
          <span className="w-8 h-8 rounded-lg bg-[#4CAF50]/15 text-[#1B5E20] flex items-center justify-center flex-shrink-0 font-bold text-sm mt-0.5">
            {index + 1}
          </span>
          <h3 className="text-base md:text-lg font-semibold text-gray-800">
            {question}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <FaChevronDown
            className={`text-sm transition-colors ${
              isOpen ? 'text-[#1B5E20]' : 'text-gray-500'
            }`}
            aria-hidden="true"
          />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={answerId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-5 sm:pl-16 md:pl-[4.25rem] pb-5 md:pb-6">
              <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t, isDevanagari } = useLanguage();

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className={`min-h-screen ${isDevanagari ? 'font-devanagari' : ''}`}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#4CAF50] py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <FaQuestionCircle className="text-5xl md:text-6xl text-[#FDD835] mx-auto mb-4" aria-hidden="true" />
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {t.faq.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
              {t.faq.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 md:py-20 bg-[#FFFDE7]">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.faq.sectionTitle}
            subtitle={t.faq.sectionSubtitle}
          />
          <div className="max-w-3xl mx-auto mt-12 space-y-4">
            {t.faq.items.map((item, index) => (
              <FAQAccordionItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <FaQuestionCircle className="text-5xl text-[#2E7D32] mx-auto mb-6" aria-hidden="true" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              {t.faq.stillQuestionsTitle}
            </h2>
            <p className="text-gray-700 mb-8 text-lg">
              {t.faq.stillQuestionsSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={`tel:+91${PHONE_PRIMARY}`}
                className="inline-flex items-center gap-2 bg-[#1B5E20] hover:bg-[#2E7D32] text-white px-6 py-3 rounded-full font-semibold transition-colors shadow-lg"
              >
                <FaPhoneAlt className="text-sm" aria-hidden="true" />
                {t.faq.callPrefix} {PHONE_PRIMARY_FORMATTED}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-semibold transition-colors shadow-lg"
              >
                <FaWhatsapp className="text-lg" aria-hidden="true" />
                {t.faq.whatsappUs}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Book Appointment CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            {t.faq.ctaTitle}
          </h2>
          <p className="text-green-100 max-w-xl mx-auto mb-8 text-lg">
            {t.faq.ctaSubtitle}
          </p>
          <BookAppointmentButton />
        </div>
      </section>
    </main>
  );
}
