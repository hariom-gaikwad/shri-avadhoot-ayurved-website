import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Frequently Asked Questions — Panchakarma & Ayurveda';
const description =
  'Answers to common questions about Panchakarma safety, duration, diet, first-visit preparation, and online consultations in Nashik.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/faq` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
