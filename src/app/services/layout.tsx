import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Services & Panchakarma in Nashik';
const description =
  'Explore Panchakarma therapies (Vamana, Virechana, Basti, Nasya, Raktamokshana), Kshar Sutra, yoga, diet counselling, and lifestyle wellness in Nashik.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/services` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
