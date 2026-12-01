import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Patient Testimonials & Google Reviews';
const description =
  'Patient consent notice and Google Reviews link for Shri Avadhoot Ayurved Clinic & Panchakarma Center, Nashik.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/testimonials` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
