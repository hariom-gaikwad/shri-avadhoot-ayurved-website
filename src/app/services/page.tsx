'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  GiMedicines,
  GiHerbsBundle,
  GiNoseSide,
  GiDroplets,
  GiStomach,
} from 'react-icons/gi';
import {
  FaLeaf,
  FaHeartbeat,
  FaBrain,
  FaSpa,
  FaCut,
  FaAppleAlt,
  FaBone,
  FaFire,
  FaChild,
} from 'react-icons/fa';
import { MdSelfImprovement } from 'react-icons/md';

const panchakarmaIconMap: Record<string, React.ReactNode> = {
  vamana: <GiMedicines className="text-4xl text-green-700" aria-hidden="true" />,
  virechana: <GiHerbsBundle className="text-4xl text-green-700" aria-hidden="true" />,
  basti: <GiStomach className="text-4xl text-green-700" aria-hidden="true" />,
  nasya: <GiNoseSide className="text-4xl text-green-700" aria-hidden="true" />,
  raktamokshana: <GiDroplets className="text-4xl text-green-700" aria-hidden="true" />,
};

const otherIconMap: Record<string, React.ReactNode> = {
  'lifestyle-chronic': <FaHeartbeat className="text-3xl text-green-700" aria-hidden="true" />,
  'yoga-pranayama': <MdSelfImprovement className="text-3xl text-green-700" aria-hidden="true" />,
  'diet-nutrition': <FaAppleAlt className="text-3xl text-green-700" aria-hidden="true" />,
  'stress-sleep': <FaBrain className="text-3xl text-green-700" aria-hidden="true" />,
  'skin-hair': <FaSpa className="text-3xl text-green-700" aria-hidden="true" />,
  'joint-digestive': <FaBone className="text-3xl text-green-700" aria-hidden="true" />,
  'agnikarma-viddhakarma': <FaFire className="text-3xl text-green-700" aria-hidden="true" />,
  'garbhasanskar-wellness': <FaChild className="text-3xl text-green-700" aria-hidden="true" />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.03, duration: 0.25, ease: 'easeOut' },
  }),
};

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export default function ServicesPage() {
  const { t, isDevanagari } = useLanguage();

  return (
    <main className={`bg-[#FFFDE7] min-h-screen ${isDevanagari ? 'font-devanagari' : ''}`}>
      {/* ============ HERO ============ */}
      <section className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#4CAF50] text-white py-20 md:py-28">
        <div className="absolute inset-0 opacity-10 bg-[url('/pattern.svg')] bg-repeat" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold font-poppins mb-4"
          >
            {t.services.heroTitle}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto"
          >
            {t.services.heroSubtitle}
          </motion.p>
        </div>
      </section>

      {/* ============ PANCHAKARMA ============ */}
      <section id="panchakarma" className="py-16 md:py-24 scroll-mt-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.services.panchakarmaTitle}
            subtitle={t.services.panchakarmaSubtitle}
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            className="mt-6 mb-12 max-w-3xl mx-auto text-center"
          >
            <motion.p variants={fadeIn} className="text-gray-700 leading-relaxed">
              {t.services.panchakarmaIntro}
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {t.services.panchakarmaCards.map((card, i) => (
              <motion.div
                key={card.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-green-100 flex flex-col"
              >
                {card.image && (
                  <div className="relative h-44 w-full bg-green-50 overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                    {panchakarmaIconMap[card.id] || panchakarmaIconMap.vamana}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-green-900">
                      {card.name}
                    </h3>
                    <p className="text-sm text-amber-800 font-medium">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-grow">
                  {card.description}
                </p>

                <div>
                  <p className="text-xs font-semibold text-green-900 uppercase tracking-wide mb-2">
                    {t.services.keyBenefitsLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {card.benefits.map((b) => (
                      <span
                        key={b}
                        className="text-xs bg-green-50 text-green-800 px-3 py-1 rounded-full border border-green-200"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BROCHURE THERAPIES ============ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.services.brochureTitle}
            subtitle={t.services.brochureSubtitle}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {t.services.brochureTherapies.map((therapy, i) => (
              <motion.div
                key={therapy.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                className="bg-[#FFFDE7] rounded-2xl overflow-hidden border border-green-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                {therapy.image ? (
                  <div className="relative h-44 w-full bg-green-50 overflow-hidden">
                    <Image
                      src={therapy.image}
                      alt={therapy.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-24 w-full bg-gradient-to-r from-green-50 to-amber-50 flex items-center justify-center border-b border-green-100">
                    <FaLeaf className="text-3xl text-green-700" aria-hidden="true" />
                  </div>
                )}
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="text-base font-bold text-green-900 leading-snug">
                    {therapy.name}
                  </h3>
                  <p className="text-xs text-amber-800 font-medium mt-0.5 mb-3">
                    {therapy.marathiName}
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed mb-2">
                    <span className="font-semibold text-green-900">
                      {t.services.procedureLabel}:{' '}
                    </span>
                    {therapy.procedure}
                  </p>
                  <p className="text-gray-700 text-sm leading-relaxed mt-auto pt-2 border-t border-green-100/80">
                    <span className="font-semibold text-green-900">
                      {t.services.focusLabel}:{' '}
                    </span>
                    {therapy.focus}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ KSHAR SUTRA ============ */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-[#FFF8E1]">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-green-100"
          >
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-16 h-16 rounded-full bg-[#FFF8E1] flex items-center justify-center shrink-0 mx-auto md:mx-0">
                <FaCut className="text-3xl text-amber-800" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-green-900 mb-2 text-center md:text-left">
                  {t.services.ksharTitle}
                </h2>
                <p className="text-sm text-amber-800 font-semibold mb-4 text-center md:text-left">
                  {t.services.ksharSubtitle}
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.services.ksharParagraph1}
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  {t.services.ksharParagraph2}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {t.services.ksharTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-yellow-50 text-amber-900 px-3 py-1 rounded-full border border-amber-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <BookAppointmentButton />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ OTHER TREATMENTS ============ */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.services.otherTitle}
            subtitle={t.services.otherSubtitle}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-10">
            {t.services.otherTreatments.map((item, i) => (
              <motion.div
                key={item.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 border border-green-100 group"
              >
                <div className="w-14 h-14 rounded-xl bg-green-50 flex items-center justify-center mb-4 group-hover:bg-green-100 transition-colors">
                  {otherIconMap[item.id] || otherIconMap['lifestyle-chronic']}
                </div>
                <h3 className="text-lg font-bold text-green-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ BOTTOM CTA ============ */}
      <section className="py-16 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <FaLeaf className="text-4xl mx-auto mb-4 text-green-300" aria-hidden="true" />
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              {t.services.bottomCtaTitle}
            </h2>
            <p className="text-green-100 max-w-xl mx-auto mb-8 leading-relaxed">
              {t.services.bottomCtaSubtitle}
            </p>
            <BookAppointmentButton variant="light" />
          </motion.div>
        </div>
      </section>

      {/* ============ DISCLAIMER ============ */}
      <section className="py-8 bg-[#FFF8E1]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs text-gray-700 leading-relaxed">
              {t.services.disclaimerLong}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}