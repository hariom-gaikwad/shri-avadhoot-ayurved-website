'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  FaUserMd,
  FaGraduationCap,
  FaLeaf,
  FaBookMedical,
  FaCertificate,
  FaIdCard,
  FaBriefcase,
} from 'react-icons/fa';
import { GiLotus } from 'react-icons/gi';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { CONSULTING_DOCTOR, DOCTOR } from '@/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.25, ease: 'easeOut' },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04 } },
};

const qualIcons = [
  <FaGraduationCap key="g" className="text-2xl text-[#2E7D32]" aria-hidden="true" />,
  <FaBookMedical key="b" className="text-2xl text-[#2E7D32]" aria-hidden="true" />,
  <FaCertificate key="c" className="text-2xl text-[#2E7D32]" aria-hidden="true" />,
];

export default function AboutPage() {
  const { t, isDevanagari } = useLanguage();

  return (
    <div className={isDevanagari ? 'font-devanagari' : ''}>
      {/* ============================================================ */}
      {/*  HERO BANNER                                                  */}
      {/* ============================================================ */}
      <section className="relative bg-[#1B5E20] py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#1B5E20]" />
        <motion.div
          className="hidden sm:block absolute top-10 right-10 text-[#4CAF50]/15 text-8xl"
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
        >
          <GiLotus aria-hidden="true" />
        </motion.div>
        <motion.div
          className="hidden sm:block absolute bottom-10 left-10 text-[#4CAF50]/10 text-7xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        >
          <FaLeaf aria-hidden="true" />
        </motion.div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="text-[#FDD835] font-semibold tracking-widest uppercase text-sm mb-3">
            {t.about.heroEyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            {DOCTOR.name}
          </h1>
          <p className="text-white/90 text-lg">
            {DOCTOR.qualifications}
          </p>
        </div>

        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 60" className="w-full text-[#FFFDE7]">
            <path
              fill="currentColor"
              d="M0,40L120,36C240,32,480,24,720,24C960,24,1200,32,1320,36L1440,40L1440,60L1320,60C1200,60,960,60,720,60C480,60,240,60,120,60L0,60Z"
            />
          </svg>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  DOCTOR PROFILE                                               */}
      {/* ============================================================ */}
      <section className="bg-[#FFFDE7] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex-shrink-0">
              <div className="relative">
                <div className="absolute -inset-3 rounded-2xl border-2 border-[#F9A825]/40 rotate-3" />
                <div className="absolute -inset-3 rounded-2xl border-2 border-[#2E7D32]/30 -rotate-2" />
                <div className="relative w-56 h-72 sm:w-64 sm:h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden bg-[#E8F5E9] shadow-2xl border-4 border-white">
                  <Image
                    src={DOCTOR.image}
                    alt={DOCTOR.name}
                    fill
                    sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, 320px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} custom={1} className="flex-1 w-full">
              <p className="text-amber-800 font-semibold tracking-wide uppercase text-sm mb-2 font-devanagari">
                श्री अवधूत आयुर्वेद क्लिनिक
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1B5E20] mb-2">
                {DOCTOR.name}
              </h2>
              <p className="text-[#2E7D32] font-semibold text-lg mb-5">
                {DOCTOR.qualifications}
              </p>

              {/* Visible Registration & Experience Placeholders */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-green-200 shadow-sm">
                  <FaIdCard className="text-green-700 shrink-0" aria-hidden="true" />
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold text-green-900">
                      {t.about.registrationLabel}
                    </span>{' '}
                    <span className="font-mono text-amber-900">
                      {DOCTOR.registrationNumber}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-green-200">
                  <FaBriefcase className="text-green-700 shrink-0" aria-hidden="true" />
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold text-green-900">
                      {t.about.experienceLabel}
                    </span>{' '}
                    <span className="text-gray-800 font-medium">
                      {t.about.experienceValue}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {t.about.qualifications.map((q, idx) => (
                  <div
                    key={q.title}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-[#E8F5E9]"
                  >
                    {qualIcons[idx]}
                    <span className="text-sm font-semibold text-[#1B5E20]">
                      {q.title}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CONSULTING DOCTOR                                            */}
      {/* ============================================================ */}
      <section className="bg-white py-14 md:py-20 border-t border-green-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-amber-800 font-semibold tracking-wide uppercase text-xs mb-2">
              {t.about.consultingDoctorSubtitle}
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1B5E20]">
              {t.about.consultingDoctorTitle}
            </h2>
          </div>

          <div className="bg-[#FFFDE7] rounded-2xl p-6 md:p-8 border border-green-200 shadow-sm flex flex-col sm:flex-row items-center gap-8">
            <div className="w-36 h-44 rounded-xl bg-[#E8F5E9] border-2 border-dashed border-green-300 flex flex-col items-center justify-center p-4 text-center shrink-0">
              <FaUserMd className="text-4xl text-[#2E7D32] mb-2" aria-hidden="true" />
              <p className="text-xs text-[#1B5E20]/80">
                {t.about.consultingDoctorPhotoPlaceholder}
              </p>
            </div>

            <div className="flex-1 w-full space-y-3 text-center sm:text-left">
              <h3 className="text-xl md:text-2xl font-bold text-[#1B5E20]">
                {CONSULTING_DOCTOR.name}
              </h3>
              <p className="text-[#2E7D32] font-semibold text-base">
                {CONSULTING_DOCTOR.qualifications}
              </p>
              <div className="space-y-2 pt-2">
                <p className="text-sm text-gray-800">
                  <span className="font-semibold text-green-900">
                    {t.about.registrationLabel}
                  </span>{' '}
                  <span className="font-mono text-amber-900">
                    {CONSULTING_DOCTOR.registrationNumber}
                  </span>
                </p>
                <p className="text-sm text-gray-800">
                  <span className="font-semibold text-green-900">
                    {t.about.experienceLabel}
                  </span>{' '}
                  <span className="text-gray-700">
                    {CONSULTING_DOCTOR.experience}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA SECTION                                                  */}
      {/* ============================================================ */}
      <section className="bg-[#FFFDE7] py-16 md:py-20 border-t border-green-100">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1B5E20] mb-4">
            {t.about.ctaTitle}
          </h2>
          <p className="text-gray-700 mb-8 max-w-lg mx-auto">
            {t.about.ctaSubtitle}
          </p>
          <BookAppointmentButton />
        </div>
      </section>
    </div>
  );
}
