import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/constants';

const title = 'Clinic Branches — Dindori Road & Gangapur Road, Nashik';
const description =
  'Find directions, addresses, phone numbers, and clinic hours for Shri Avadhoot Ayurved Clinic on Dindori Road and Gangapur Road in Nashik.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${SITE_URL}/branches` },
  twitter: { card: 'summary_large_image', title, description },
};

export default function BranchesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
