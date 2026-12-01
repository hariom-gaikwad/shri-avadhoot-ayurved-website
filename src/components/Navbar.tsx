'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaWhatsapp, FaPhone, FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  PHONE_PRIMARY,
  PHONE_PRIMARY_FORMATTED,
  PHONE_SECONDARY,
  PHONE_SECONDARY_FORMATTED,
  WHATSAPP_URL,
  CLINIC_NAME_MARATHI_SHORT,
} from '@/lib/constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t, isDevanagari } = useLanguage();

  const navItems = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.appointment, href: '/appointment' },
    { label: t.nav.branches, href: '/branches' },
    { label: t.nav.videos, href: '/videos' },
    { label: t.nav.testimonials, href: '/testimonials' },
    { label: t.nav.blog, href: '/blog' },
    { label: t.nav.faq, href: '/faq' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg'
            : 'bg-white shadow-sm'
        }`}
      >
        {/* Top Bar - Quick Actions + Language Switcher */}
        <div className="bg-green-900 text-cream hidden md:block">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center py-1.5 text-sm">
            <p className={`text-green-100 font-light ${isDevanagari ? 'font-devanagari' : ''}`}>
              &ldquo;{t.clinic.tagline}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <a
                href={`tel:+91${PHONE_PRIMARY}`}
                className="flex items-center gap-1.5 text-green-100 hover:text-yellow-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded px-1"
              >
                <FaPhone className="text-xs" aria-hidden="true" />
                <span>{PHONE_PRIMARY_FORMATTED}</span>
              </a>
              <a
                href={`tel:+91${PHONE_SECONDARY}`}
                className="flex items-center gap-1.5 text-green-100 hover:text-yellow-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded px-1"
              >
                <FaPhone className="text-xs" aria-hidden="true" />
                <span>{PHONE_SECONDARY_FORMATTED}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 bg-green-700 hover:bg-green-600 text-white px-3 py-0.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
              >
                <FaWhatsapp className="text-sm" aria-hidden="true" />
                <span>{t.nav.whatsapp}</span>
              </a>
              <LanguageSwitcher variant="dark" />
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo Area */}
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 min-w-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
            >
              <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-lg overflow-hidden shadow-md shrink-0 bg-white">
                <Image
                  src="/images/logo.png"
                  alt={t.clinic.shortName}
                  fill
                  sizes="44px"
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className={`text-green-900 font-bold text-sm md:text-base leading-tight tracking-tight truncate ${isDevanagari ? 'font-devanagari' : ''}`}>
                  {t.clinic.shortName}
                </span>
                <span className={`text-green-800 text-[10px] md:text-xs leading-tight truncate ${isDevanagari ? 'font-devanagari' : ''}`}>
                  {t.clinic.subtitle}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
              {navItems.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-2.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 relative group whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700 ${
                      isDevanagari ? 'font-devanagari' : ''
                    } ${
                      isActive
                        ? 'text-green-900 bg-green-50 font-semibold'
                        : 'text-green-900 hover:text-green-700 hover:bg-green-50'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-0.5 bg-amber-600 transition-all duration-300 rounded-full ${
                        isActive ? 'w-3/4' : 'w-0 group-hover:w-3/4'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-2">
              <a
                href={`tel:+91${PHONE_PRIMARY}`}
                className="p-2 text-green-800 hover:text-green-950 hover:bg-green-50 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                aria-label={`Call clinic at ${PHONE_PRIMARY_FORMATTED}`}
              >
                <FaPhone className="text-lg" aria-hidden="true" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-green-700 hover:text-green-900 hover:bg-green-50 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                aria-label={t.nav.chatOnWhatsApp}
              >
                <FaWhatsapp className="text-xl" aria-hidden="true" />
              </a>
            </div>

            {/* Mobile Actions */}
            <div className="flex items-center gap-1 lg:hidden shrink-0">
              <div className="hidden sm:block mr-1">
                <LanguageSwitcher variant="light" />
              </div>
              <a
                href={`tel:+91${PHONE_PRIMARY}`}
                className="w-11 h-11 flex items-center justify-center text-green-800 hover:bg-green-50 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                aria-label={`Call clinic at ${PHONE_PRIMARY_FORMATTED}`}
              >
                <FaPhone className="text-lg" aria-hidden="true" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 flex items-center justify-center text-green-700 hover:bg-green-50 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                aria-label={t.nav.chatOnWhatsApp}
              >
                <FaWhatsapp className="text-xl" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-expanded={isOpen}
                aria-controls="mobile-nav-drawer"
                className="w-11 h-11 flex items-center justify-center text-green-900 hover:bg-green-50 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                aria-label={t.nav.openMenu}
              >
                <FaBars className="text-xl" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />

            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
              className="fixed top-0 right-0 bottom-0 w-[280px] max-w-[85vw] bg-white z-50 shadow-2xl lg:hidden overflow-y-auto pb-20"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 border-b border-green-100">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-800 to-green-600 flex items-center justify-center">
                    <span className="text-yellow-300 font-bold text-base font-devanagari" aria-hidden="true">
                      अ
                    </span>
                  </div>
                  <span className="text-green-900 font-bold text-sm font-devanagari">
                    {CLINIC_NAME_MARATHI_SHORT}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 flex items-center justify-center text-green-900 hover:bg-green-50 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-700"
                  aria-label={t.nav.closeMenu}
                >
                  <FaTimes className="text-xl" aria-hidden="true" />
                </button>
              </div>

              {/* Language Switcher inside Mobile Drawer */}
              <div className="px-6 py-3 bg-green-50/70 border-b border-green-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-green-900">Language</span>
                <LanguageSwitcher variant="light" />
              </div>

              {/* Drawer Links */}
              <nav aria-label="Mobile navigation" className="py-3">
                {navItems.map((link, index) => {
                  const isActive =
                    link.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04, duration: 0.2 }}
                    >
                      <Link
                        href={link.href}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={() => setIsOpen(false)}
                        className={`block px-6 py-3 font-medium transition-colors border-l-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-700 ${
                          isDevanagari ? 'font-devanagari' : ''
                        } ${
                          isActive
                            ? 'bg-green-50 text-green-950 border-amber-600 font-semibold'
                            : 'text-green-900 hover:bg-green-50 hover:text-green-700 border-transparent hover:border-amber-600'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Drawer Footer */}
              <div className="border-t border-green-100 p-4 space-y-3">
                <a
                  href={`tel:+91${PHONE_PRIMARY}`}
                  className="flex items-center gap-3 text-green-900 hover:text-green-700 transition-colors py-2"
                >
                  <FaPhone className="text-green-700" aria-hidden="true" />
                  <span className="text-sm font-medium">{PHONE_PRIMARY_FORMATTED}</span>
                </a>
                <a
                  href={`tel:+91${PHONE_SECONDARY}`}
                  className="flex items-center gap-3 text-green-900 hover:text-green-700 transition-colors py-2"
                >
                  <FaPhone className="text-green-700" aria-hidden="true" />
                  <span className="text-sm font-medium">{PHONE_SECONDARY_FORMATTED}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white py-3 rounded-xl font-medium transition-colors"
                >
                  <FaWhatsapp className="text-lg" aria-hidden="true" />
                  <span>{t.nav.chatOnWhatsApp}</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
