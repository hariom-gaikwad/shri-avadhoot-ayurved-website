'use client';

import { motion } from 'framer-motion';
import { FaPlay, FaYoutube, FaSun, FaCloudRain, FaSnowflake, FaLeaf, FaClock } from 'react-icons/fa';
import { GiMeditation, GiMeal, GiToothbrush } from 'react-icons/gi';
import { MdSelfImprovement, MdDirectionsRun, MdWbSunny } from 'react-icons/md';
import SectionHeading from '@/components/SectionHeading';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { SOCIAL_LINKS } from '@/lib/constants';

const seasonStyles = [
  {
    icon: FaSun,
    color: 'from-orange-400 to-yellow-400',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
    dotColor: '#F97316',
  },
  {
    icon: FaCloudRain,
    color: 'from-blue-500 to-teal-400',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    dotColor: '#3B82F6',
  },
  {
    icon: FaSnowflake,
    color: 'from-indigo-500 to-blue-400',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    dotColor: '#6366F1',
  },
  {
    icon: FaLeaf,
    color: 'from-green-500 to-emerald-400',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    dotColor: '#22C55E',
  },
];

const dinacharyaIcons = [
  MdWbSunny,
  GiToothbrush,
  MdSelfImprovement,
  MdDirectionsRun,
  GiMeditation,
  GiMeal,
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export default function VideosPage() {
  const { t, isDevanagari } = useLanguage();
  const youtubeUrl =
    SOCIAL_LINKS.find((s) => s.platform === 'YouTube')?.url ||
    'https://www.youtube.com';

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
            <FaYoutube className="text-5xl md:text-6xl text-red-400 mx-auto mb-4" aria-hidden="true" />
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {t.videos.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
              {t.videos.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* YouTube Video Grid */}
      <section className="py-16 md:py-20 bg-[#FFFDE7]">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.videos.videosTitle}
            subtitle={t.videos.videosSubtitle}
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {t.videos.videos.map((video, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
              >
                <div className="relative aspect-video bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                  <div className="relative z-10 w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-lg">
                    <FaPlay className="text-white text-xl ml-1" aria-hidden="true" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[#1B5E20] group-hover:text-amber-800 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-700 text-sm mt-2 leading-relaxed">
                    {video.description}
                  </p>
                  <div className="flex items-center mt-3 text-xs text-gray-600">
                    <FaYoutube className="text-red-600 mr-1" aria-hidden="true" />
                    <span>{t.about.heroTitle}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Ayurveda Tips by Season */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.videos.seasonsTitle}
            subtitle={t.videos.seasonsSubtitle}
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mt-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {t.videos.seasons.map((season, index) => {
              const style = seasonStyles[index];
              const IconComponent = style.icon;
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`${style.bgColor} ${style.borderColor} border rounded-2xl p-6 md:p-8 hover:shadow-lg transition-shadow duration-300`}
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${style.color} flex items-center justify-center shadow-md`}>
                      <IconComponent className="text-white text-2xl" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {season.name}
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {season.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="flex items-start gap-3">
                        <span
                          className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                          style={{ background: style.dotColor }}
                          aria-hidden="true"
                        />
                        <span className="text-gray-700 text-sm leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Dinacharya (Daily Routine) */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-[#FFF8E1] to-[#FFFDE7] overflow-hidden">
        <div className="container mx-auto px-4">
          <SectionHeading
            title={t.videos.dinacharyaTitle}
            subtitle={t.videos.dinacharyaSubtitle}
          />
          <div className="mt-12 max-w-3xl mx-auto">
            {t.videos.dinacharyaSteps.map((step, index) => {
              const IconComponent = dinacharyaIcons[index] || MdWbSunny;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex gap-4 md:gap-6 mb-6 last:mb-0"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] flex items-center justify-center shadow-lg flex-shrink-0 z-10">
                      <IconComponent className="text-white text-xl md:text-2xl" aria-hidden="true" />
                    </div>
                    {index < t.videos.dinacharyaSteps.length - 1 && (
                      <div className="w-0.5 flex-1 bg-gradient-to-b from-[#4CAF50] to-[#4CAF50]/30 mt-1" />
                    )}
                  </div>
                  <div className="bg-white rounded-xl shadow-md p-5 md:p-6 flex-1 mb-2 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-flex items-center gap-1 bg-[#FFF8E1] text-amber-900 border border-amber-200 text-xs font-semibold px-3 py-1 rounded-full">
                        <FaClock className="text-xs" aria-hidden="true" />
                        {step.time}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#1B5E20]">
                      {step.title}
                    </h3>
                    <p className="text-gray-700 text-sm mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* YouTube CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <FaYoutube className="text-6xl text-red-400 mx-auto mb-6" aria-hidden="true" />
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              {t.videos.youtubeCtaTitle}
            </h2>
            <p className="text-green-100 max-w-xl mx-auto mb-8 text-lg">
              {t.videos.youtubeCtaSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold text-lg transition-colors shadow-lg"
              >
                <FaYoutube className="text-xl" aria-hidden="true" />
                {t.videos.subscribeNow}
              </a>
              <BookAppointmentButton />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
