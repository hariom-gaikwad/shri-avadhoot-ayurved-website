'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  /** Use light text colors for dark backgrounds */
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`flex flex-col ${alignClass} mb-10 md:mb-14`}
    >
      {/* Title */}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-bold leading-tight ${
          light ? 'text-white' : 'text-green-900'
        }`}
      >
        {title}
      </h2>

      {/* Decorative Ayurvedic Divider */}
      <div className={`flex items-center gap-2 mt-4 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        {/* Left leaf */}
        <svg
          width="28"
          height="14"
          viewBox="0 0 28 14"
          fill="none"
          className={`${light ? 'text-yellow-400' : 'text-green-600'} transform scale-x-[-1]`}
        >
          <path
            d="M2 12C4 8 10 2 26 2C22 4 16 10 14 12C12 10 6 6 2 12Z"
            fill="currentColor"
            opacity="0.7"
          />
          <path
            d="M2 12C4 8 10 2 26 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Center lotus dot */}
        <div className="relative">
          <div
            className={`w-2.5 h-2.5 rounded-full ${
              light ? 'bg-yellow-400' : 'bg-yellow-500'
            }`}
          />
          <div
            className={`absolute inset-[-3px] rounded-full border-2 ${
              light ? 'border-yellow-400/40' : 'border-yellow-500/40'
            }`}
          />
        </div>

        {/* Right leaf */}
        <svg
          width="28"
          height="14"
          viewBox="0 0 28 14"
          fill="none"
          className={light ? 'text-yellow-400' : 'text-green-600'}
        >
          <path
            d="M2 12C4 8 10 2 26 2C22 4 16 10 14 12C12 10 6 6 2 12Z"
            fill="currentColor"
            opacity="0.7"
          />
          <path
            d="M2 12C4 8 10 2 26 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Horizontal lines */}
      <div className={`flex items-center gap-1 mt-2 ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
        <span
          className={`block w-12 h-[1.5px] rounded-full ${
            light ? 'bg-yellow-400/40' : 'bg-green-300/60'
          }`}
        />
        <span
          className={`block w-6 h-[1.5px] rounded-full ${
            light ? 'bg-yellow-400/25' : 'bg-green-300/40'
          }`}
        />
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base max-w-2xl leading-relaxed ${
            light ? 'text-green-100' : 'text-green-800'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
