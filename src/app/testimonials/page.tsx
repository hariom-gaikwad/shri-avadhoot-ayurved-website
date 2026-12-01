'use client';

import { motion } from 'framer-motion';
import { FaGoogle, FaQuoteLeft, FaShieldAlt, FaVideo } from 'react-icons/fa';
import SectionHeading from '@/components/SectionHeading';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { GOOGLE_REVIEWS_URL, SHOW_TESTIMONIALS } from '@/lib/constants';

export default function TestimonialsPage() {
  const { t, isDevanagari } = useLanguage();

  return (
    <main className={`min-h-screen ${isDevanagari ? 'font-devanagari' : ''}`}>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#4CAF50] py-20 md:py-28">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <FaQuoteLeft className="text-5xl md:text-6xl text-[#FDD835] mx-auto mb-4" aria-hidden="true" />
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {t.testimonials.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
              {t.testimonials.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Written Testimonials (Clearly marked placeholders + Patient Consent Notice, NO star ratings) */}
      <section className="py-16 md:py-20 bg-[#FFFDE7]">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.testimonials.sectionTitle}
            subtitle={t.testimonials.sectionSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
            {t.testimonials.placeholderSlots.map((slot, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-sm border border-dashed border-green-300 p-6 md:p-7 relative"
              >
                <span className="inline-block bg-[#FFF8E1] text-amber-900 border border-amber-200 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                  {slot.category} — {t.testimonials.placeholderBadge}
                </span>
                <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">
                  {slot.note}
                </p>
                <p className="text-xs text-gray-600 font-medium">
                  {t.testimonials.placeholderPending}
                </p>
              </div>
            ))}
          </div>

          {/* Patient Consent Notice */}
          <div className="max-w-2xl mx-auto mt-8 bg-white rounded-xl p-5 border border-green-200 flex items-start gap-3">
            <FaShieldAlt className="text-green-700 mt-0.5 shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              <strong>{t.testimonials.ethicsTitle}</strong>{' '}
              {t.testimonials.ethicsText}
            </p>
          </div>
        </div>
      </section>

      {/* Video Testimonials Section (Hidden unless SHOW_TESTIMONIALS = true) */}
      {SHOW_TESTIMONIALS && (
        <section className="py-14 bg-white">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <div className="bg-[#F1F8E9] rounded-2xl p-8 border border-green-200">
              <FaVideo className="text-4xl text-green-700 mx-auto mb-3" aria-hidden="true" />
              <h2 className="text-xl md:text-2xl font-bold text-green-900 mb-2">
                {t.testimonials.videoTitle}
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {t.testimonials.videoSubtitle}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Google Reviews CTA */}
      <section className="py-12 bg-[#FFF8E1]">
        <div className="container mx-auto px-4 text-center">
          <div className="flex flex-col items-center gap-4">
            <p className="text-gray-800 text-lg font-medium">
              {t.testimonials.googlePrompt}
            </p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-900 border-2 border-green-200 px-6 py-3 rounded-full font-semibold transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
            >
              <FaGoogle className="text-xl text-green-700" aria-hidden="true" />
              {t.testimonials.googleButton}
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            {t.testimonials.ctaTitle}
          </h2>
          <p className="text-green-100 max-w-xl mx-auto mb-8 text-lg">
            {t.testimonials.ctaSubtitle}
          </p>
          <BookAppointmentButton />
        </div>
      </section>
    </main>
  );
}
