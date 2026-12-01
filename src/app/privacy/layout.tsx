import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Privacy Policy';
const description =
  'Privacy Policy for Shri Avadhoot Ayurved Clinic & Panchakarma Center, Nashik regarding appointment booking information.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/privacy` },
  twitter: { card: 'summary', title, description },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
