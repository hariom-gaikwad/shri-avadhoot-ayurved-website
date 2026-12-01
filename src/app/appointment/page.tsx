'use client';

import React, { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaPhone,
  FaWhatsapp,
  FaCalendarCheck,
  FaUserMd,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaClock,
  FaLeaf,
} from 'react-icons/fa';
import { useLanguage } from '@/lib/i18n/LanguageContext';
import {
  BRANCHES,
  WHATSAPP_BASE_URL,
  WHATSAPP_URL,
} from '@/lib/constants';

interface FormData {
  fullName: string;
  phone: string;
  branch: string;
  date: string;
  time: string;
  concern: string;
}

const timeSlots: string[] = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
  '05:00 PM',
  '05:30 PM',
  '06:00 PM',
  '06:30 PM',
  '07:00 PM',
];

const whyIcons = [
  <FaUserMd key="u" className="text-green-700 text-xl" aria-hidden="true" />,
  <FaLeaf key="l" className="text-green-700 text-xl" aria-hidden="true" />,
  <FaShieldAlt key="s" className="text-green-700 text-xl" aria-hidden="true" />,
  <FaMapMarkerAlt key="m" className="text-green-700 text-xl" aria-hidden="true" />,
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function AppointmentPage() {
  const { t, isDevanagari } = useLanguage();

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    branch: '',
    date: '',
    time: '',
    concern: '',
  });

  const [phoneError, setPhoneError] = useState('');
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      if (phoneError) setPhoneError('');
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const cleanedPhone = formData.phone.replace(/\D/g, '');
    if (!/^\d{10}$/.test(cleanedPhone)) {
      setPhoneError(t.appointment.phoneError);
      hasError = true;
    }

    if (!consent) {
      setConsentError(t.appointment.consentError);
      hasError = true;
    }

    if (hasError) {
      return;
    }

    const { fullName, branch, date, time, concern } = formData;

    const message =
      `*New Appointment Request*%0A` +
      `━━━━━━━━━━━━━━━━━━━━%0A` +
      `*Name:* ${encodeURIComponent(fullName.trim())}%0A` +
      `*Phone:* ${encodeURIComponent(cleanedPhone)}%0A` +
      `*Branch:* ${encodeURIComponent(branch)}%0A` +
      `*Date:* ${encodeURIComponent(date)}%0A` +
      `*Time:* ${encodeURIComponent(time)}%0A` +
      `*Concern:* ${encodeURIComponent(concern.trim() || 'Not specified')}%0A` +
      `━━━━━━━━━━━━━━━━━━━━%0A` +
      `Sent via Shri Avadhoot Ayurved Clinic Website`;

    window.open(`${WHATSAPP_BASE_URL}?text=${message}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <main className={`bg-[#FFFDE7] min-h-screen ${isDevanagari ? 'font-devanagari' : ''}`}>
      {/* ============ HERO ============ */}
      <section className="relative bg-gradient-to-br from-[#1B5E20] via-[#2E7D32] to-[#4CAF50] text-white py-20 md:py-28">
        <div className="absolute inset-0 opacity-10 bg-[url('/pattern.svg')] bg-repeat" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <FaCalendarCheck className="text-5xl mx-auto mb-4 text-yellow-300" aria-hidden="true" />
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              {t.appointment.heroTitle}
            </h1>
            <p className="text-lg text-green-100 max-w-xl mx-auto">
              {t.appointment.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ============ FORM + SIDE PANEL ============ */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="lg:col-span-2"
            >
              <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 border border-green-100">
                <h2 className="text-2xl font-bold text-green-900 mb-6">
                  {t.appointment.formTitle}
                </h2>

                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FaWhatsapp className="text-4xl text-green-700" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-green-900 mb-2">
                      {t.appointment.submittedTitle}
                    </h3>
                    <p className="text-gray-700 mb-6 max-w-md mx-auto">
                      {t.appointment.submittedDesc}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-3 bg-green-700 text-white rounded-full font-semibold hover:bg-green-800 transition-colors"
                      >
                        {t.appointment.bookAnother}
                      </button>
                      <a
                        href={`tel:+91${BRANCHES[0].phone}`}
                        className="px-6 py-3 border-2 border-green-700 text-green-800 rounded-full font-semibold hover:bg-green-50 transition-colors inline-flex items-center justify-center gap-2"
                      >
                        <FaPhone aria-hidden="true" /> {t.appointment.callLabel} {BRANCHES[0].phoneFormatted}
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-semibold text-gray-800 mb-1"
                      >
                        {t.appointment.fullNameLabel} <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder={t.appointment.fullNamePlaceholder}
                        className="w-full min-h-[48px] px-4 py-3 text-base border-2 border-green-200 rounded-xl focus:border-green-700 focus:ring-2 focus:ring-green-200 outline-none transition-colors text-gray-900 placeholder:text-gray-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-gray-800 mb-1"
                      >
                        {t.appointment.phoneLabel} <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        inputMode="numeric"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.appointment.phonePlaceholder}
                        aria-invalid={Boolean(phoneError)}
                        aria-describedby={phoneError ? 'phone-error' : undefined}
                        className={`w-full min-h-[48px] px-4 py-3 text-base border-2 rounded-xl focus:ring-2 outline-none transition-colors text-gray-900 placeholder:text-gray-400 ${
                          phoneError
                            ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                            : 'border-green-200 focus:border-green-700 focus:ring-green-200'
                        }`}
                      />
                      {phoneError && (
                        <p id="phone-error" role="alert" className="text-red-700 text-xs font-medium mt-1.5">
                          {phoneError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="branch"
                        className="block text-sm font-semibold text-gray-800 mb-1"
                      >
                        {t.appointment.branchLabel} <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="branch"
                        name="branch"
                        required
                        value={formData.branch}
                        onChange={handleChange}
                        className="w-full min-h-[48px] px-4 py-3 text-base border-2 border-green-200 rounded-xl focus:border-green-700 focus:ring-2 focus:ring-green-200 outline-none transition-colors text-gray-900 bg-white"
                      >
                        <option value="" disabled>
                          {t.appointment.branchPlaceholder}
                        </option>
                        <option value={BRANCHES[0].name}>
                          {t.footer.dindoriBranch}
                        </option>
                        <option value={BRANCHES[1].name}>
                          {t.footer.gangapurBranch}
                        </option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="date"
                          className="block text-sm font-semibold text-gray-800 mb-1"
                        >
                          {t.appointment.dateLabel}{' '}
                          <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          required
                          min={today}
                          value={formData.date}
                          onChange={handleChange}
                          className="w-full min-h-[48px] px-4 py-3 text-base border-2 border-green-200 rounded-xl focus:border-green-700 focus:ring-2 focus:ring-green-200 outline-none transition-colors text-gray-900 bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="time"
                          className="block text-sm font-semibold text-gray-800 mb-1"
                        >
                          {t.appointment.timeLabel}{' '}
                          <span className="text-red-600">*</span>
                        </label>
                        <select
                          id="time"
                          name="time"
                          required
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full min-h-[48px] px-4 py-3 text-base border-2 border-green-200 rounded-xl focus:border-green-700 focus:ring-2 focus:ring-green-200 outline-none transition-colors text-gray-900 bg-white"
                        >
                          <option value="" disabled>
                            {t.appointment.timePlaceholder}
                          </option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="concern"
                        className="block text-sm font-semibold text-gray-800 mb-1"
                      >
                        {t.appointment.concernLabel}
                      </label>
                      <textarea
                        id="concern"
                        name="concern"
                        rows={4}
                        value={formData.concern}
                        onChange={handleChange}
                        placeholder={t.appointment.concernPlaceholder}
                        className="w-full px-4 py-3 text-base border-2 border-green-200 rounded-xl focus:border-green-700 focus:ring-2 focus:ring-green-200 outline-none transition-colors text-gray-900 placeholder:text-gray-400 resize-none"
                      />
                    </div>

                    {/* Required Consent Checkbox */}
                    <div
                      className={`rounded-xl p-4 border-2 transition-colors ${
                        consentError
                          ? 'bg-red-50/70 border-red-400'
                          : 'bg-[#FFFDE7] border-green-200'
                      }`}
                    >
                      <label
                        htmlFor="appointment-consent"
                        className="flex items-start gap-3 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          id="appointment-consent"
                          checked={consent}
                          onChange={(e) => {
                            setConsent(e.target.checked);
                            if (e.target.checked && consentError) {
                              setConsentError('');
                            }
                          }}
                          aria-invalid={Boolean(consentError)}
                          aria-describedby={consentError ? 'consent-error' : undefined}
                          className="mt-1 h-5 w-5 rounded border-green-400 text-green-700 focus:ring-2 focus:ring-green-700 shrink-0 cursor-pointer"
                        />
                        <span className="text-sm text-gray-800 leading-relaxed">
                          {t.appointment.consentLabel}{' '}
                          <span className="text-red-600" aria-hidden="true">*</span>{' '}
                          <Link
                            href="/privacy"
                            className="text-green-800 font-semibold underline hover:text-green-950"
                          >
                            {t.appointment.privacyPolicyLink}
                          </Link>
                        </span>
                      </label>
                      {consentError && (
                        <p
                          id="consent-error"
                          role="alert"
                          className="text-red-700 text-xs font-semibold mt-2 ml-8"
                        >
                          {consentError}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#F9A825] to-[#FDD835] text-green-950 font-bold rounded-full text-lg hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-800"
                    >
                      <FaWhatsapp className="text-xl" aria-hidden="true" />
                      {t.appointment.submitButton}
                    </button>

                    <div className="flex items-start gap-2 mt-4">
                      <FaShieldAlt className="text-green-700 mt-0.5 shrink-0" aria-hidden="true" />
                      <p className="text-xs text-gray-600">
                        {t.appointment.privacyNote}
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>

            {/* ---------- SIDE PANEL ---------- */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="space-y-6"
            >
              <div className="bg-white rounded-2xl shadow-md p-6 border border-green-100">
                <h3 className="text-lg font-bold text-green-900 mb-4">
                  {t.appointment.whyBookTitle}
                </h3>
                <ul className="space-y-4">
                  {t.appointment.whyBookReasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 shrink-0">{whyIcons[i]}</span>
                      <span className="text-sm text-gray-700">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-md p-6 border border-green-100">
                <h3 className="text-lg font-bold text-green-900 mb-4 flex items-center gap-2">
                  <FaClock className="text-green-700" aria-hidden="true" />
                  {t.appointment.timingsTitle}
                </h3>
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex justify-between gap-2">
                    <span>{t.footer.dindoriBranch}</span>
                    <span className="font-semibold text-green-900 text-right">
                      {t.appointment.branchHours['dindori-road']}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span>{t.footer.gangapurBranch}</span>
                    <span className="font-semibold text-green-900 text-right">
                      {t.appointment.branchHours['gangapur-road']}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] rounded-2xl shadow-md p-6 text-white">
                <h3 className="text-lg font-bold mb-4">
                  {t.appointment.directContactTitle}
                </h3>
                <div className="space-y-4">
                  {BRANCHES.map((branch, idx) => (
                    <a
                      key={branch.id}
                      href={`tel:+91${branch.phone}`}
                      className="flex items-center gap-3 hover:text-yellow-300 transition-colors"
                    >
                      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                        <FaPhone className="text-sm" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs text-green-100">
                          {idx === 0 ? t.footer.dindoriBranch : t.footer.gangapurBranch}
                        </p>
                        <p className="font-semibold">{branch.phoneFormatted}</p>
                      </div>
                    </a>
                  ))}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-yellow-300 transition-colors"
                  >
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                      <FaWhatsapp aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs text-green-100">{t.nav.whatsapp}</p>
                      <p className="font-semibold">{t.appointment.messageUs}</p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
