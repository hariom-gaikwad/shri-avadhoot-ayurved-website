'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalendarAlt, FaArrowRight, FaBookOpen, FaTag } from 'react-icons/fa';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/lib/blogData';
import { useLanguage } from '@/lib/i18n/LanguageContext';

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

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { t, isDevanagari } = useLanguage();

  const filteredPosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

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
            <FaBookOpen className="text-5xl md:text-6xl text-[#FDD835] mx-auto mb-4" aria-hidden="true" />
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {t.blog.heroTitle}
            </h1>
            <p className="text-lg md:text-xl text-green-100 max-w-2xl mx-auto">
              {t.blog.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter + Blog Grid */}
      <section className="py-16 md:py-20 bg-[#FFFDE7]">
        <div className="container mx-auto px-4">
          {isDevanagari && (
            <div className="max-w-3xl mx-auto mb-8 bg-amber-50 border border-amber-200 text-amber-950 rounded-xl px-4 py-3 text-xs sm:text-sm text-center">
              {t.blog.languageNote}
            </div>
          )}

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {BLOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#1B5E20] text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-[#4CAF50]/10 hover:text-[#1B5E20] border border-gray-200'
                }`}
              >
                {category === 'All' ? t.blog.allCategory : category}
              </button>
            ))}
          </motion.div>

          {/* Blog Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {filteredPosts.map((post) => (
                <motion.div key={post.slug} variants={itemVariants} layout>
                  <Link href={`/blog/${post.slug}`} className="block group h-full">
                    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
                      <div className="aspect-[16/10] bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] relative overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <FaBookOpen className="text-white/20 text-6xl" aria-hidden="true" />
                        </div>
                        <div className="absolute top-3 left-3">
                          <span className="inline-flex items-center gap-1 bg-white/95 text-[#1B5E20] text-xs font-semibold px-3 py-1 rounded-full">
                            <FaTag className="text-[10px]" aria-hidden="true" />
                            {post.category}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 md:p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <FaCalendarAlt aria-hidden="true" />
                            {post.date}
                          </span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                        </div>

                        <h2 className="text-lg font-bold text-gray-800 group-hover:text-[#1B5E20] transition-colors mb-2">
                          {post.title}
                        </h2>

                        <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center gap-2 text-[#1B5E20] font-semibold text-sm group-hover:text-amber-800 transition-colors">
                          {t.blog.readMore}
                          <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">{t.blog.noResults}</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            {t.blog.ctaTitle}
          </h2>
          <p className="text-green-100 max-w-xl mx-auto mb-8 text-lg">
            {t.blog.ctaSubtitle}
          </p>
          <BookAppointmentButton />
        </div>
      </section>
    </main>
  );
}
