'use client';

import Link from 'next/link';
import { FaShieldAlt, FaArrowLeft } from 'react-icons/fa';
import { PHONE_PRIMARY, PHONE_PRIMARY_DISPLAY } from '@/lib/constants';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function PrivacyPage() {
  const { t, isDevanagari } = useLanguage();

  return (
    <main className={`min-h-screen bg-[#FFFDE7] py-16 md:py-24 ${isDevanagari ? 'font-devanagari' : ''}`}>
      <div className="max-w-3xl mx-auto px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-green-800 hover:text-green-950 font-medium text-sm mb-6"
        >
          <FaArrowLeft className="text-xs" aria-hidden="true" /> {t.legal.backHome}
        </Link>

        <div className="bg-white rounded-2xl shadow-md p-6 md:p-10 border border-green-100">
          {/* Draft Notice */}
          <div className="mb-6 bg-amber-50 border border-amber-300 text-amber-950 rounded-xl px-4 py-3 text-sm font-semibold">
            {t.legal.privacyDraftBadge}
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
              <FaShieldAlt className="text-2xl text-green-800" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-green-900">
                {t.legal.privacyTitle}
              </h1>
              <p className="text-sm text-gray-600">{t.clinic.name}</p>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>{t.legal.privacyIntro}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.privacyCollectTitle}
            </h2>
            <p>{t.legal.privacyCollectText}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.privacyWhatsAppTitle}
            </h2>
            <p>{t.legal.privacyWhatsAppText}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.privacyStorageTitle}
            </h2>
            <p>{t.legal.privacyStorageText}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.privacyDeletionTitle}
            </h2>
            <p>{t.legal.privacyDeletionText}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.privacyContactTitle}
            </h2>
            <p>
              {t.legal.privacyContactText}{' '}
              <a
                href={`tel:+91${PHONE_PRIMARY}`}
                className="text-green-800 font-semibold hover:underline"
              >
                {PHONE_PRIMARY_DISPLAY}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
