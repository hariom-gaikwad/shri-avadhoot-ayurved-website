import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Ayurveda Videos, Ritucharya & Dinacharya Guide';
const description =
  'Watch wellness reels, seasonal Ritucharya tips, and Dinacharya daily routine guidance from Dr. Bhushan Bhure in Nashik.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/videos` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function VideosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
