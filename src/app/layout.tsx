import type { Metadata, Viewport } from "next";
import { Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileBottomBar from "@/components/MobileBottomBar";
import ClinicJsonLd from "@/components/ClinicJsonLd";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import { CLINIC_NAME, SITE_URL } from "@/lib/constants";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-devanagari",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1B5E20",
};

const defaultTitle =
  "Shri Avadhoot Ayurved Clinic & Panchakarma Center | Ayurvedic Doctor in Nashik";
const defaultDescription =
  "Dr. Bhushan Bhure (Ayurvedacharya, B.A.M.S.) offers Ayurvedic consultations and Panchakarma in Nashik at Dindori Road & Gangapur Road. Prevention is better than cure.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${CLINIC_NAME}`,
  },
  description: defaultDescription,
  keywords: [
    "Ayurvedic doctor in Nashik",
    "Panchakarma in Nashik",
    "Ayurvedic clinic Nashik",
    "Dr. Bhushan Bhure",
    "Dindori Road Ayurvedic clinic",
    "Gangapur Road Ayurvedic clinic",
    "Shri Avadhoot Ayurved",
    "श्री अवधूत आयुर्वेद",
    "आयुर्वेदिक क्लिनिक नाशिक",
    "पंचकर्म केंद्र नाशिक",
  ],
  authors: [{ name: "Dr. Bhushan Bhure" }],
  creator: CLINIC_NAME,
  openGraph: {
    title: defaultTitle,
    description: defaultDescription,
    url: SITE_URL,
    siteName: CLINIC_NAME,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${notoSansDevanagari.variable}`}
    >
      <body className="font-poppins antialiased bg-cream text-warmBrown-900 min-h-screen flex flex-col pb-[60px] md:pb-0">
        <LanguageProvider>
          <ClinicJsonLd />
          <Navbar />
          <div className="flex-1 pt-16 md:pt-24">{children}</div>
          <Footer />
          <WhatsAppButton />
          <MobileBottomBar />
        </LanguageProvider>
      </body>
    </html>
  );
}
