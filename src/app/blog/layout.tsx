import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Ayurveda Blog & Health Awareness Articles';
const description =
  'Educational articles on Panchakarma, stress management, seasonal detox, Prakriti, and pranayama by Dr. Bhushan Bhure.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/blog` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
