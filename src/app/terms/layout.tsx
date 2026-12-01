import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Terms of Use & Medical Disclaimer';
const description =
  'Terms of Use and medical awareness disclaimer for Shri Avadhoot Ayurved Clinic & Panchakarma Center, Nashik.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/terms` },
  twitter: { card: 'summary', title, description },
};

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
