'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import {
  GiLotus,
  GiMeditation,
  GiHerbsBundle,
  GiStomach,
} from 'react-icons/gi';
import {
  FaUserMd,
  FaClinicMedical,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaLeaf,
  FaHandHoldingHeart,
  FaDirections,
  FaGoogle,
} from 'react-icons/fa';
import { MdSelfImprovement, MdFoodBank } from 'react-icons/md';
import { BsArrowRight } from 'react-icons/bs';
import SectionHeading from '@/components/SectionHeading';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  BRANCHES,
  DOCTOR,
  GOOGLE_REVIEWS_URL,
  PHONE_PRIMARY,
  SHOW_TESTIMONIALS,
} from '@/lib/constants';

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

const serviceIcons = [
  <GiHerbsBundle key="pk" className="text-3xl" aria-hidden="true" />,
  <GiStomach key="ks" className="text-3xl" aria-hidden="true" />,
  <MdSelfImprovement key="yg" className="text-3xl" aria-hidden="true" />,
  <MdFoodBank key="dt" className="text-3xl" aria-hidden="true" />,
  <GiMeditation key="st" className="text-3xl" aria-hidden="true" />,
  <FaClinicMedical key="ch" className="text-3xl" aria-hidden="true" />,
];

const whyIcons = [
  <FaUserMd key="doc" className="text-4xl text-[#2E7D32]" aria-hidden="true" />,
  <GiLotus key="pk" className="text-4xl text-[#2E7D32]" aria-hidden="true" />,
  <FaMapMarkerAlt key="loc" className="text-4xl text-[#2E7D32]" aria-hidden="true" />,
  <FaHandHoldingHeart key="hol" className="text-4xl text-[#2E7D32]" aria-hidden="true" />,
];

export default function HomePage() {
  const { t, isDevanagari } = useLanguage();

  return (
    <div className={isDevanagari ? 'font-devanagari' : ''}>
      {/* ============================================================ */}
      {/*  HERO SECTION                                                 */}
      {/* ============================================================ */}
      <section className="relative min-h-[78vh] sm:min-h-[85vh] py-16 sm:py-20 flex items-center justify-center overflow-hidden bg-[#1B5E20]">
        <div className="absolute inset-0 opacity-10 bg-[url('/pattern.svg')] bg-repeat" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B5E20]/90 via-[#2E7D32]/75 to-[#1B5E20]/95" />

        <motion.div
          className="hidden sm:block absolute top-20 left-10 text-[#4CAF50]/20 text-7xl"
          animate={{ y: [0, -20, 0], rotate: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        >
          <FaLeaf aria-hidden="true" />
        </motion.div>
        <motion.div
          className="hidden sm:block absolute bottom-32 right-14 text-[#4CAF50]/15 text-9xl"
          animate={{ y: [0, 15, 0], rotate: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        >
          <GiLotus aria-hidden="true" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-4 sm:space-y-5"
          >
            <motion.p
              variants={fadeUp}
              custom={0}
              className="font-devanagari text-[#FDD835] text-base sm:text-lg md:text-xl tracking-widest"
            >
              श्री अवधूत आयुर्वेद क्लिनिक
            </motion.p>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
            >
              {t.clinic.shortName}
              <span className="block text-lg sm:text-2xl md:text-3xl font-medium mt-2 text-[#FDD835]">
                {t.clinic.subtitle}
              </span>
            </motion.h1>

            <motion.div variants={fadeUp} custom={2} className="space-y-1">
              <p className="text-white/95 text-sm sm:text-base md:text-lg italic">
                &ldquo;{t.clinic.tagline}&rdquo;
              </p>
              <p className="font-devanagari text-white/80 text-xs sm:text-sm md:text-base">
                &ldquo;{t.clinic.taglineSecondary}&rdquo;
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-3 sm:pt-4 max-w-xs sm:max-w-none mx-auto"
            >
              <BookAppointmentButton className="w-full sm:w-auto" />
              <a
                href={`tel:+91${PHONE_PRIMARY}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3.5 sm:px-8 sm:py-3.5 rounded-xl font-semibold hover:bg-white hover:text-[#1B5E20] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
              >
                <FaPhoneAlt className="text-sm" aria-hidden="true" />
                {t.nav.callNow}
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 right-0" aria-hidden="true">
          <svg viewBox="0 0 1440 80" className="w-full text-[#FFFDE7]">
            <path
              fill="currentColor"
              d="M0,64L80,58.7C160,53,320,43,480,42.7C640,43,800,53,960,56C1120,59,1280,53,1360,50.7L1440,48L1440,80L1360,80C1280,80,1120,80,960,80C800,80,640,80,480,80C320,80,160,80,80,80L0,80Z"
            />
          </svg>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  QUICK SERVICES STRIP                                         */}
      {/* ============================================================ */}
      <section className="bg-[#FFFDE7] py-8 -mt-1">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {t.home.quickServices.map((label, idx) => (
              <motion.div key={idx} variants={fadeUp}>
                <Link
                  href="/services"
                  className="flex flex-col items-center justify-center gap-2 bg-white rounded-2xl shadow-sm hover:shadow-lg px-3 py-4 sm:px-4 sm:py-5 h-full transition-all duration-300 hover:-translate-y-1 border border-[#E8F5E9] active:scale-95"
                >
                  <span className="text-[#2E7D32]">{serviceIcons[idx]}</span>
                  <span className="text-xs font-semibold text-[#1B5E20] text-center leading-tight">
                    {label}
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  ABOUT PREVIEW                                                */}
      {/* ============================================================ */}
      <section className="bg-[#FFFDE7] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="flex flex-col md:flex-row items-center gap-10 md:gap-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex-shrink-0">
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full border-4 border-[#2E7D32] overflow-hidden bg-[#E8F5E9] shadow-xl">
                <Image
                  src={DOCTOR.image}
                  alt={DOCTOR.name}
                  fill
                  sizes="(max-width: 768px) 224px, 288px"
                  className="object-cover object-top"
                  priority
                />
              </div>
            </motion.div>

            <motion.div variants={fadeUp} custom={1} className="text-center md:text-left">
              <p className="text-amber-800 font-semibold tracking-wide uppercase text-sm mb-2">
                {t.home.meetDoctorLabel}
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#1B5E20] mb-1">
                {DOCTOR.name}
              </h2>
              <p className="text-[#2E7D32] font-medium mb-3">
                {DOCTOR.qualifications}
              </p>
              <p className="text-sm text-gray-700 mb-2">
                <span className="font-semibold text-[#1B5E20]">
                  {t.about.registrationLabel}
                </span>{' '}
                {DOCTOR.registrationNumber}
              </p>
              <p className="text-sm text-gray-600 italic mb-6">
                {DOCTOR.experiencePlaceholder}
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[#1B5E20] font-semibold hover:text-[#2E7D32] transition-colors group"
              >
                {t.home.learnMoreDoctor}
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  WHY CHOOSE US                                                */}
      {/* ============================================================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            title={t.home.whyChooseTitle}
            subtitle={t.home.whyChooseSubtitle}
          />

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
          >
            {t.home.whyChooseItems.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -6, boxShadow: '0 12px 32px rgba(0,0,0,0.1)' }}
                className="bg-[#FFFDE7] rounded-2xl p-6 text-center border border-[#E8F5E9] shadow-sm transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-full bg-[#E8F5E9] flex items-center justify-center mx-auto mb-4">
                  {whyIcons[idx]}
                </div>
                <h3 className="text-lg font-bold text-[#1B5E20] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  BRANCHES PREVIEW                                             */}
      {/* ============================================================ */}
      <section className="bg-[#F1F8E9] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <SectionHeading
            title={t.home.branchesTitle}
            subtitle={t.home.branchesSubtitle}
          />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            {BRANCHES.map((b, idx) => (
              <motion.div
                key={b.id}
                variants={fadeUp}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-md border border-[#C8E6C9] hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#E8F5E9] flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-xl text-[#2E7D32]" aria-hidden="true" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#1B5E20] mb-2">
                      {idx === 0 ? t.footer.dindoriBranch : t.footer.gangapurBranch}
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed mb-3">
                      {b.address}
                    </p>
                    <a
                      href={`tel:+91${b.phone}`}
                      className="inline-flex items-center gap-2 text-[#1B5E20] font-semibold text-sm hover:text-[#2E7D32] transition-colors mb-4"
                    >
                      <FaPhoneAlt className="text-xs" aria-hidden="true" />
                      {b.phoneFormatted}
                    </a>
                    <div>
                      <a
                        href={b.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#1B5E20] text-white text-sm px-5 py-2.5 rounded-full hover:bg-[#2E7D32] transition-colors"
                      >
                        <FaDirections aria-hidden="true" />
                        {t.home.getDirections}
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TESTIMONIALS PREVIEW (Hidden when SHOW_TESTIMONIALS=false)  */}
      {/* ============================================================ */}
      {SHOW_TESTIMONIALS && (
        <section className="bg-white py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <SectionHeading
              title={t.home.reviewsTitle}
              subtitle={t.home.reviewsSubtitle}
            />

            <div className="bg-[#FFFDE7] rounded-2xl p-6 md:p-8 border border-[#C8E6C9] shadow-sm">
              <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
                {t.home.reviewsNotice}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border-2 border-green-200 px-6 py-3 rounded-full font-semibold transition-colors shadow-sm text-sm"
                >
                  <FaGoogle className="text-base text-green-700" aria-hidden="true" />
                  {t.home.viewGoogleReviews}
                </a>
                <Link
                  href="/testimonials"
                  className="inline-flex items-center gap-2 text-[#1B5E20] font-semibold hover:text-[#2E7D32] transition-colors group text-sm"
                >
                  {t.home.testimonialsPageLink}
                  <BsArrowRight className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/*  CTA BANNER                                                   */}
      {/* ============================================================ */}
      <section className="bg-gradient-to-r from-[#1B5E20] to-[#2E7D32] py-16">
        <motion.div
          className="max-w-4xl mx-auto px-4 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
        >
          <motion.div variants={fadeUp}>
            <GiLotus className="text-5xl text-[#FDD835]/40 mx-auto mb-4" aria-hidden="true" />
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-2xl md:text-4xl font-bold text-white mb-3"
          >
            {t.home.ctaTitle}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-white/90 mb-8 max-w-xl mx-auto"
          >
            {t.home.ctaSubtitle}
          </motion.p>
          <motion.div variants={fadeUp} custom={3}>
            <BookAppointmentButton />
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
