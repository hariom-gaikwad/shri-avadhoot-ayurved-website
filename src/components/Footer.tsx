'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaEnvelope,
  FaWhatsapp,
} from 'react-icons/fa';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  BRANCHES,
  CLINIC_NAME,
  DOCTOR,
  EMAIL,
  SOCIAL_LINKS,
  WHATSAPP_URL,
} from '@/lib/constants';

function getSocialIcon(platform: string) {
  switch (platform) {
    case 'Instagram':
      return { Icon: FaInstagram, color: 'hover:text-pink-300' };
    case 'Facebook':
      return { Icon: FaFacebook, color: 'hover:text-blue-300' };
    case 'YouTube':
      return { Icon: FaYoutube, color: 'hover:text-red-300' };
    default:
      return { Icon: FaWhatsapp, color: 'hover:text-green-300' };
  }
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t, isDevanagari } = useLanguage();

  const quickLinks = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.services, href: '/services' },
    { label: t.footer.panchakarma, href: '/services#panchakarma' },
    { label: t.nav.bookAppointment, href: '/appointment' },
    { label: t.footer.ourBranches, href: '/branches' },
    { label: t.nav.videos, href: '/videos' },
    { label: t.nav.testimonials, href: '/testimonials' },
    { label: t.nav.blog, href: '/blog' },
    { label: t.nav.faq, href: '/faq' },
  ];

  return (
    <footer id="contact" className={`bg-green-950 text-green-100 ${isDevanagari ? 'font-devanagari' : ''}`}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: About Clinic */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-11 h-11 rounded-lg overflow-hidden shadow-lg shrink-0 bg-white">
                <Image
                  src="/images/logo.png"
                  alt={CLINIC_NAME}
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-base leading-tight">
                  {CLINIC_NAME}
                </h3>
                <p className="text-green-200 text-xs leading-tight mt-0.5">
                  {t.clinic.subtitle}
                </p>
              </div>
            </div>
            <p className="text-green-100/85 text-sm leading-relaxed mb-4">
              {t.clinic.description}
            </p>
            <p className="text-yellow-300 text-sm italic font-medium">
              &quot;{t.clinic.tagline}&quot;
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-5">
              {SOCIAL_LINKS.map((social) => {
                const { Icon, color } = getSocialIcon(social.platform);
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-full bg-green-800/70 flex items-center justify-center text-green-100 ${color} hover:bg-green-800 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400`}
                    aria-label={`Visit us on ${social.platform}`}
                  >
                    <Icon className="text-lg" aria-hidden="true" />
                  </a>
                );
              })}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-green-800/70 flex items-center justify-center text-green-100 hover:text-green-300 hover:bg-green-800 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400"
                aria-label={t.nav.chatOnWhatsApp}
              >
                <FaWhatsapp className="text-lg" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-yellow-400 rounded-full" aria-hidden="true" />
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-green-100/85 hover:text-yellow-300 text-sm transition-colors duration-200 hover:translate-x-1 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Branches */}
          <div>
            {BRANCHES.map((branch, idx) => (
              <div key={branch.id} className={idx > 0 ? 'mt-6' : ''}>
                <h4 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
                  <span className="w-8 h-0.5 bg-yellow-400 rounded-full" aria-hidden="true" />
                  {idx === 0 ? t.footer.dindoriBranch : t.footer.gangapurBranch}
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <FaMapMarkerAlt className="text-yellow-400 mt-1 shrink-0" aria-hidden="true" />
                    <span className="text-green-100/85 text-sm leading-relaxed">
                      {branch.address}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaPhone className="text-yellow-400 shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:+91${branch.phone}`}
                      className="text-green-100/90 hover:text-yellow-300 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
                    >
                      {branch.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <FaClock className="text-yellow-400 shrink-0" aria-hidden="true" />
                    <span className="text-green-100/85 text-sm">
                      {t.appointment.branchHours[branch.id] || branch.timings}
                    </span>
                  </li>
                </ul>
              </div>
            ))}
          </div>

          {/* Column 4: Contact Info & Email */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 flex items-center gap-2">
              <span className="w-8 h-0.5 bg-yellow-400 rounded-full" aria-hidden="true" />
              {t.footer.getInTouch}
            </h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-yellow-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-green-100/85 hover:text-yellow-300 text-sm transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
                >
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="text-yellow-400 shrink-0" aria-hidden="true" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-100/85 hover:text-yellow-300 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
                >
                  {t.nav.chatOnWhatsApp}
                </a>
              </li>
            </ul>

            {/* Book Appointment CTA */}
            <Link
              href="/appointment"
              className="inline-flex items-center justify-center w-full gap-2 bg-yellow-400 hover:bg-yellow-300 text-green-950 font-semibold py-3 px-5 rounded-xl transition-all duration-200 hover:shadow-lg text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300"
            >
              {t.nav.bookAppointment}
            </Link>

            {/* Doctor Info */}
            <div className="mt-6 p-4 bg-green-900/60 rounded-xl border border-green-800/60">
              <p className="text-yellow-300 text-xs font-semibold uppercase tracking-wider mb-1">
                {t.footer.consultingDoctor}
              </p>
              <p className="text-white font-semibold text-sm">{DOCTOR.name}</p>
              <p className="text-green-200 text-xs mt-0.5">
                {DOCTOR.qualifications}
              </p>
              <p className="text-green-100 text-xs mt-1.5">
                <span className="text-yellow-300 font-medium">
                  {t.about.registrationLabel}
                </span>{' '}
                {DOCTOR.registrationNumber}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer & Bottom Bar */}
      <div className="border-t border-green-800/60">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-green-200/85 text-xs text-center leading-relaxed">
            <span className="font-semibold text-yellow-300">
              {t.clinic.disclaimerLabel}
            </span>{' '}
            {t.clinic.disclaimerText}
          </p>
        </div>

        <div className="border-t border-green-800/40">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-green-200/80 text-xs text-center sm:text-left">
              © {currentYear} {t.clinic.name}, {t.clinic.copyrightSuffix}
            </p>
            <div className="flex items-center gap-4 text-xs text-green-200/85">
              <Link
                href="/privacy"
                className="hover:text-yellow-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
              >
                {t.footer.privacyPolicy}
              </Link>
              <span aria-hidden="true">|</span>
              <Link
                href="/terms"
                className="hover:text-yellow-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
              >
                {t.footer.termsOfUse}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
