'use client';

import Link from 'next/link';
import { FaFileContract, FaArrowLeft } from 'react-icons/fa';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import { BRANCHES, CLINIC_NAME, DOCTOR } from '@/lib/constants';

export default function TermsPage() {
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
              <FaFileContract className="text-2xl text-green-800" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-green-900">
                {t.legal.termsTitle}
              </h1>
              <p className="text-sm text-gray-600">{CLINIC_NAME}</p>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.termsDisclaimerTitle}
            </h2>
            <p>{t.legal.termsDisclaimerText}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.termsApptTitle}
            </h2>
            <p>{t.legal.termsApptText}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.termsResultsTitle}
            </h2>
            <p>{t.legal.termsResultsText}</p>

            <h2 className="text-lg font-semibold text-green-900 pt-2">
              {t.legal.termsClinicTitle}
            </h2>
            <div className="bg-[#FFFDE7] rounded-xl p-4 border border-green-200 space-y-2 text-sm">
              <p>
                <strong>Clinic Legal Name:</strong> {CLINIC_NAME}
              </p>
              <p>
                <strong>{t.footer.consultingDoctor}:</strong> {DOCTOR.name} ({DOCTOR.qualifications})
              </p>
              <p>
                <strong>{t.about.registrationLabel}</strong> {DOCTOR.registrationNumber}
              </p>
              {BRANCHES.map((branch) => (
                <p key={branch.id}>
                  <strong>{branch.name}:</strong> {branch.address} |{' '}
                  <a
                    href={`tel:+91${branch.phone}`}
                    className="text-green-800 font-semibold hover:underline"
                  >
                    {branch.phoneDisplay}
                  </a>
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
