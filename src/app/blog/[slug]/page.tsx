'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  FaCalendarAlt,
  FaUser,
  FaClock,
  FaArrowLeft,
  FaBookOpen,
  FaTag,
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaLinkedinIn,
} from 'react-icons/fa';
import SectionHeading from '@/components/SectionHeading';
import BookAppointmentButton from '@/components/BookAppointmentButton';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/blogData';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const post = getBlogPostBySlug(slug) ?? BLOG_POSTS[0];
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const { t, isDevanagari } = useLanguage();

  const shareText = encodeURIComponent(`${post.title} - Shri Avadhoot Ayurved Clinic`);

  return (
    <main className={`min-h-screen ${isDevanagari ? 'font-devanagari' : ''}`}>
      {/* Hero / Header */}
      <section className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#4CAF50] py-16 md:py-24">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mx-auto"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-green-100 hover:text-white transition-colors mb-6 text-sm"
            >
              <FaArrowLeft className="text-xs" aria-hidden="true" />
              {t.blog.backToBlog}
            </Link>

            <div>
              <span className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm mb-4">
                <FaTag className="text-[10px]" aria-hidden="true" />
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-poppins mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-green-100 text-sm">
              <span className="flex items-center gap-1.5">
                <FaUser className="text-xs" aria-hidden="true" />
                {t.about.heroTitle}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <FaCalendarAlt className="text-xs" aria-hidden="true" />
                {post.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <FaClock className="text-xs" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image Placeholder */}
      <div className="container mx-auto px-4 -mt-8 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="aspect-[16/7] bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] rounded-2xl overflow-hidden shadow-xl flex items-center justify-center border border-[#4CAF50]/20"
        >
          <FaBookOpen className="text-white/25 text-7xl" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Blog Content */}
      <section className="py-12 md:py-16 bg-[#FFFDE7]">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {isDevanagari && (
              <div className="mb-6 bg-amber-50 border border-amber-200 text-amber-950 rounded-xl px-4 py-3 text-xs sm:text-sm text-center">
                {t.blog.languageNote}
              </div>
            )}

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-md p-6 md:p-10"
            >
              <div className="space-y-5 text-gray-700 leading-relaxed font-poppins">
                {post.sections.map((section, idx) => (
                  <div key={idx} className="space-y-3">
                    {section.heading && (
                      <h2 className="text-2xl font-bold text-[#1B5E20] pt-4">
                        {section.heading}
                      </h2>
                    )}
                    {section.subheading && (
                      <h3 className="text-xl font-semibold text-[#2E7D32] pt-2">
                        {section.subheading}
                      </h3>
                    )}
                    {section.paragraphs?.map((para, pIdx) => (
                      <p key={pIdx} className="text-base md:text-lg leading-relaxed">
                        {para}
                      </p>
                    ))}
                    {section.bullets && (
                      <ul className="list-disc pl-6 space-y-2 text-base">
                        {section.bullets.map((item, bIdx) => (
                          <li key={bIdx}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                <div className="bg-[#FFF8E1] border border-amber-300 rounded-xl p-5 mt-8">
                  <p className="text-gray-800 text-sm italic leading-relaxed">
                    <strong>{t.clinic.disclaimerLabel}</strong> {t.clinic.disclaimerText}
                  </p>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-4">
                  {t.blog.shareTitle}
                </h3>
                <div className="flex gap-3">
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?quote=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors"
                    aria-label="Share on Facebook"
                  >
                    <FaFacebookF aria-hidden="true" />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center transition-colors"
                    aria-label="Share on Twitter"
                  >
                    <FaTwitter aria-hidden="true" />
                  </a>
                  <a
                    href={`https://wa.me/?text=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center transition-colors"
                    aria-label="Share on WhatsApp"
                  >
                    <FaWhatsapp aria-hidden="true" />
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?summary=${shareText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-blue-700 hover:bg-blue-800 text-white flex items-center justify-center transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <FaLinkedinIn aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Author Box */}
              <div className="mt-10 pt-8 border-t border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#4CAF50] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                    BB
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">
                      {t.about.heroTitle}
                    </h3>
                    <p className="text-sm text-green-800 font-medium">
                      {t.about.heroQuals}
                    </p>
                    <p className="text-gray-700 text-sm mt-2 leading-relaxed">
                      {t.about.bioIntro}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>

            {/* Related Posts */}
            <div className="mt-12">
              <SectionHeading
                title={t.blog.relatedTitle}
                subtitle={t.blog.relatedSubtitle}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                {relatedPosts.map((rel, index) => (
                  <motion.div
                    key={rel.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link href={`/blog/${rel.slug}`} className="block group h-full">
                      <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden h-full">
                        <div className="aspect-[16/10] bg-gradient-to-br from-[#2E7D32]/20 to-[#4CAF50]/20 flex items-center justify-center">
                          <FaBookOpen className="text-[#4CAF50]/30 text-4xl" aria-hidden="true" />
                        </div>
                        <div className="p-4">
                          <span className="text-xs text-green-800 font-semibold">
                            {rel.category}
                          </span>
                          <h3 className="text-sm font-semibold text-gray-800 mt-1 group-hover:text-[#1B5E20] transition-colors line-clamp-2 font-poppins">
                            {rel.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-2">{rel.date}</p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            {t.blog.articleCtaTitle}
          </h2>
          <p className="text-green-100 max-w-xl mx-auto mb-8 text-lg">
            {t.blog.articleCtaSubtitle}
          </p>
          <BookAppointmentButton />
        </div>
      </section>
    </main>
  );
}
