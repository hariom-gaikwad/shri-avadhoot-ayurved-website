import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'About Dr. Bhushan Bhure | Ayurvedic Doctor in Nashik';
const description =
  'Dr. Bhushan Bhure (Ayurvedacharya, B.A.M.S.) at Shri Avadhoot Ayurved Clinic & Panchakarma Center, Nashik.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/about` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
