'use client';

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/SectionHeading';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaClock,
  FaDirections,
  FaLeaf,
} from 'react-icons/fa';
import { BRANCHES } from '@/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.25, ease: 'easeOut' },
  }),
};

const fadeIn = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export default function BranchesPage() {
  const { t, isDevanagari } = useLanguage();

  return (
    <main className={`bg-[#FFFDE7] min-h-screen ${isDevanagari ? 'font-devanagari' : ''}`}>
      {/* ============ HERO ============ */}
      <section className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#4CAF50] text-white py-20 md:py-28">
        <div className="absolute inset-0 opacity-10 bg-[url('/pattern.svg')] bg-repeat" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <FaMapMarkerAlt className="text-5xl mx-auto mb-4 text-green-200" aria-hidden="true" />
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              {t.branches.heroTitle}
            </h1>
            <p className="text-lg text-green-100 max-w-xl mx-auto">
              {t.branches.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============ BRANCH CARDS ============ */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.branches.sectionTitle}
            subtitle={t.branches.sectionSubtitle}
          />

          <div className="mt-12 space-y-12 max-w-5xl mx-auto">
            {BRANCHES.map((branch, i) => (
              <motion.div
                key={branch.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                variants={fadeUp}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-green-100"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative h-64 lg:h-auto min-h-[280px] bg-green-50">
                    <iframe
                      title={`Google Map location for ${branch.name}`}
                      src={branch.mapsEmbedSrc}
                      className="absolute inset-0 w-full h-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <div className="p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold bg-green-100 text-green-900 px-3 py-1 rounded-full uppercase tracking-wide">
                          {t.branches.branchLabel} {i + 1}
                        </span>
                      </div>

                      <h2 className="text-2xl md:text-3xl font-bold text-green-900 mt-2 mb-4">
                        {i === 0 ? t.footer.dindoriBranch : t.footer.gangapurBranch}
                      </h2>

                      <div className="flex items-start gap-3 mb-4">
                        <FaMapMarkerAlt className="text-green-700 mt-1 shrink-0" aria-hidden="true" />
                        <p className="text-gray-700 leading-relaxed">
                          {branch.address}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <FaPhone className="text-green-700 shrink-0" aria-hidden="true" />
                        <a
                          href={`tel:+91${branch.phone}`}
                          className="text-gray-800 font-semibold hover:text-green-800 transition-colors"
                        >
                          {branch.phoneDisplay}
                        </a>
                      </div>

                      <div className="flex items-start gap-3 mb-6">
                        <FaClock className="text-green-700 mt-0.5 shrink-0" aria-hidden="true" />
                        <div className="text-sm text-gray-700">
                          <p>{t.appointment.branchHours[branch.id] || branch.timings}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={branch.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] text-white font-semibold rounded-full hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        <FaDirections aria-hidden="true" />
                        {t.branches.getDirections}
                      </a>
                      <a
                        href={`tel:+91${branch.phone}`}
                        className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-green-700 text-green-800 font-semibold rounded-full hover:bg-green-50 transition-colors"
                      >
                        <FaPhone aria-hidden="true" />
                        {t.branches.callNow}
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OPERATING HOURS ============ */}
      <section className="py-16 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center max-w-2xl mx-auto"
          >
            <FaLeaf className="text-4xl mx-auto mb-4 text-green-200" aria-hidden="true" />
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              {t.branches.visitTitle}
            </h2>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 mb-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center justify-center gap-2">
                <FaClock aria-hidden="true" />
                {t.branches.hoursTitle}
              </h3>
              <div className="space-y-3 text-green-100">
                <div className="flex justify-between gap-4 max-w-md mx-auto text-sm sm:text-base">
                  <span>{t.footer.dindoriBranch}</span>
                  <span className="font-semibold text-white text-right">
                    {t.appointment.branchHours['dindori-road']}
                  </span>
                </div>
                <div className="flex justify-between gap-4 max-w-md mx-auto text-sm sm:text-base">
                  <span>{t.footer.gangapurBranch}</span>
                  <span className="font-semibold text-white text-right">
                    {t.appointment.branchHours['gangapur-road']}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-green-100 mb-8 leading-relaxed">
              {t.branches.note}
            </p>

            <BookAppointmentButton variant="light" />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
