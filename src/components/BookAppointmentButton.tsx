'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface BookAppointmentButtonProps {
  /** 'large' for hero sections, 'small' for inline use, 'light' for dark green backgrounds */
  variant?: 'large' | 'small' | 'light';
  /** Custom button text */
  text?: string;
  /** Custom href - defaults to /appointment */
  href?: string;
  /** Additional CSS classes */
  className?: string;
}

export default function BookAppointmentButton({
  variant = 'large',
  text,
  href = '/appointment',
  className = '',
}: BookAppointmentButtonProps) {
  const { t, isDevanagari } = useLanguage();
  const isSmall = variant === 'small';
  const label = text ?? t.nav.bookAppointment;

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={className.includes('w-full') ? 'block w-full sm:w-auto' : 'inline-block'}
    >
      <Link
        href={href}
        className={`
          inline-flex items-center justify-center font-semibold
          bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500
          text-green-900
          rounded-xl
          shadow-lg shadow-yellow-500/25
          hover:shadow-xl hover:shadow-yellow-500/40
          hover:from-yellow-300 hover:via-yellow-400 hover:to-amber-400
          transition-all duration-300
          focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2
          active:shadow-md
          ${
            !isSmall
              ? 'px-6 py-3.5 sm:px-8 sm:py-4 text-base md:text-lg gap-2.5 tracking-wide'
              : 'px-5 py-2.5 text-sm gap-2'
          }
          ${isDevanagari ? 'font-devanagari' : ''}
          ${className}
        `}
      >
        {/* Calendar icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className={!isSmall ? 'w-5 h-5' : 'w-4 h-4'}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"
          />
        </svg>
        {label}
      </Link>
    </motion.div>
  );
}
