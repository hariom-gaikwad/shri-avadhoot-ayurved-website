import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Book Appointment | Ayurvedic Consultation in Nashik';
const description =
  'Book an Ayurvedic consultation with Dr. Bhushan Bhure at Dindori Road or Gangapur Road, Nashik via WhatsApp or phone.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/appointment` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function AppointmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
