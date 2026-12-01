'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaPhoneAlt, FaWhatsapp, FaCalendarCheck } from 'react-icons/fa';
import { PHONE_PRIMARY, WHATSAPP_URL } from '@/lib/constants';
import { useLanguage } from '@/lib/i18n/LanguageContext';

export default function MobileBottomBar() {
  const pathname = usePathname();
  const isAppointmentPage = pathname === '/appointment';
  const { t, isDevanagari } = useLanguage();

  return (
    <div
      className={`md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-green-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)] ${isDevanagari ? 'font-devanagari' : ''
        }`}
      role="navigation"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2">
        <a
          href={`tel:+91${PHONE_PRIMARY}`}
          className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-green-50 text-green-900 font-semibold text-xs active:scale-95 transition-transform border border-green-200"
        >
          <FaPhoneAlt className="text-green-700 text-sm" aria-hidden="true" />
          <span>{t.mobileBar.call}</span>
        </a>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl bg-green-700 text-white font-semibold text-xs active:scale-95 transition-transform shadow-sm"
        >
          <FaWhatsapp className="text-base" aria-hidden="true" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>

        <Link
          href="/appointment"
          className={`flex items-center justify-center gap-1.5 min-h-[44px] rounded-xl font-semibold text-xs active:scale-95 transition-transform shadow-sm ${isAppointmentPage
              ? 'bg-green-900 text-yellow-300'
              : 'bg-gradient-to-r from-yellow-400 to-amber-500 text-green-950'
            }`}
        >
          <FaCalendarCheck className="text-sm" aria-hidden="true" />
          <span>{t.mobileBar.bookNow}</span>
        </Link>
      </div>
    </div>
  );
}
