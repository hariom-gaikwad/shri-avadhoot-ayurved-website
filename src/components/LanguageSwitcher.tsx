'use client';

import { useLanguage } from '@/lib/i18n/LanguageContext';
import type { Locale } from '@/lib/i18n/types';

const OPTIONS: { code: Locale; label: string; ariaLabel: string }[] = [
  { code: 'en', label: 'EN', ariaLabel: 'Switch language to English' },
  { code: 'mr', label: 'मराठी', ariaLabel: 'Switch language to Marathi' },
  { code: 'hi', label: 'हिंदी', ariaLabel: 'Switch language to Hindi' },
];

export default function LanguageSwitcher({
  variant = 'light',
}: {
  variant?: 'light' | 'dark';
}) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center rounded-full p-0.5 text-xs font-semibold border ${
        variant === 'dark'
          ? 'bg-green-950/60 border-green-700 text-green-100'
          : 'bg-green-50 border-green-200 text-green-900'
      }`}
    >
      {OPTIONS.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLocale(opt.code)}
            aria-label={opt.ariaLabel}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full transition-colors font-devanagari focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
              active
                ? variant === 'dark'
                  ? 'bg-yellow-400 text-green-950 shadow-sm'
                  : 'bg-green-800 text-white shadow-sm'
                : variant === 'dark'
                  ? 'text-green-100 hover:text-yellow-300'
                  : 'text-green-900 hover:bg-green-100'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
