// ===== Clinic Information Constants =====

export interface Branch {
  id: string;
  name: string;
  shortName: string;
  address: string;
  shortAddress: string;
  mapUrl: string;
  mapsEmbedSrc: string;
  phone: string;
  phoneDisplay: string;
  phoneFormatted: string;
  timings: string;
  sundayTimings: string;
  opens: string;
  closes: string;
}

export interface DoctorInfo {
  name: string;
  qualifications: string;
  qualificationsFull: string[];
  registrationNumber: string;
  experiencePlaceholder: string;
  membershipsPlaceholder: string;
  image: string;
  bio: string;
}

export interface Service {
  id: string;
  title: string;
  titleMarathi: string;
  description: string;
  icon: string;
  slug: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

// TODO: Domain TBD — set NEXT_PUBLIC_SITE_URL when final domain is confirmed
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

// ===== Clinic Details =====

export const CLINIC_NAME = "Shri Avadhoot Ayurved Clinic & Panchakarma Center";
export const CLINIC_NAME_SHORT = "Shri Avadhoot Ayurved";
export const CLINIC_NAME_MARATHI =
  "श्री अवधूत आयुर्वेद क्लिनिक आणि पंचकर्म केंद्र";
export const CLINIC_NAME_MARATHI_SHORT = "श्री अवधूत";

export const TAGLINE = "Prevention is better than cure";
export const TAGLINE_MARATHI = "उपचारापेक्षा प्रतिबंध श्रेष्ठ";

export const CLINIC_DESCRIPTION =
  "Shri Avadhoot Ayurved Clinic & Panchakarma Center offers authentic Ayurvedic consultations and Panchakarma therapies in Nashik. Under the guidance of Dr. Bhushan Bhure, we focus on holistic, preventive healthcare rooted in classical Ayurveda.";

// TODO: Format of registration number is unconfirmed
export const REGISTRATION_NUMBER = "I 50228 A";

// ===== Doctor Info =====

export const DOCTOR: DoctorInfo = {
  name: "Dr. Bhushan Bhure",
  qualifications: "Ayurvedacharya (B.A.M.S.)",
  qualificationsFull: [
    "Ayurvedacharya (B.A.M.S. — Bachelor of Ayurvedic Medicine & Surgery)",
  ],
  registrationNumber: REGISTRATION_NUMBER,
  experiencePlaceholder: "19 Years of Experience",
  membershipsPlaceholder: "[MEMBERSHIPS]",
  image: "/images/doctor.jpg",
  bio: "Dr. Bhushan Bhure (Ayurvedacharya, B.A.M.S.).",
};

// TODO: Replace remaining placeholders with confirmed consulting doctor details
export const CONSULTING_DOCTOR = {
  name: "Dr. Mrs. Jayshri Bhure",
  qualifications: "Ayurvedacharya",
  registrationNumber: "[CONSULTING DOCTOR REGISTRATION NUMBER]",
  experience: "[CONSULTING DOCTOR EXPERIENCE]",
};

// ===== Contact Info (Single Source of Truth) =====

export const PHONE_PRIMARY = "9923888431";
export const PHONE_SECONDARY = "9923888431";
export const PHONE_PRIMARY_DISPLAY = "+91 99238 88431";
export const PHONE_SECONDARY_DISPLAY = "+91 99238 88431";
export const PHONE_PRIMARY_FORMATTED = "99238 88431";
export const PHONE_SECONDARY_FORMATTED = "99238 88431";

export const WHATSAPP_PHONE = "8767710381";
export const WHATSAPP_PHONE_DISPLAY = "+91 87677 10381";
export const WHATSAPP_NUMBER = `91${WHATSAPP_PHONE}`;
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  "Namaste, I would like to book an appointment at Shri Avadhoot Ayurved Clinic."
)}`;

export const EMAIL = "drbhurebhushan@rediffmail.com";

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=Shri+Avadhoot+Ayurved+Clinic+Nashik";

// Set to true once real patient reviews / consented video testimonials are added
export const SHOW_TESTIMONIALS = false;

// ===== Clinic Timings =====

export const CLINIC_TIMINGS = {
  weekdaysLabel: "Days: [TO CONFIRM]",
  weekdaysHours: "Dindori Rd: 10:00 AM – 2:00 PM | Gangapur Rd: 6:00 PM – 9:00 PM",
  sundayLabel: "Days",
  sundayHours: "[TO CONFIRM]",
  note: "Prior appointment preferred. Please call to confirm branch days and timings before visiting.",
} as const;

// ===== Branches =====

export const BRANCHES: Branch[] = [
  {
    id: "dindori-road",
    name: "Dindori Road Branch",
    shortName: "Dindori Road",
    address:
      "Yamuna Apartment, opposite Akash Petrol Pump, Dindori Road, Nashik",
    shortAddress: "Dindori Road, Nashik",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Yamuna+Apartment+opposite+Akash+Petrol+Pump+Dindori+Road+Nashik",
    mapsEmbedSrc:
      "https://www.google.com/maps?q=Yamuna+Apartment+opposite+Akash+Petrol+Pump+Dindori+Road+Nashik&output=embed",
    phone: PHONE_PRIMARY,
    phoneDisplay: PHONE_PRIMARY_DISPLAY,
    phoneFormatted: PHONE_PRIMARY_FORMATTED,
    timings: "10:00 AM – 2:00 PM (Days: [TO CONFIRM])",
    sundayTimings: "Days: [TO CONFIRM]",
    opens: "10:00",
    closes: "14:00",
  },
  {
    id: "gangapur-road",
    name: "Gangapur Road Branch",
    shortName: "Gangapur Road",
    address:
      "12 New Rohini Apartment, KBT College Circle, Thatte Nagar Corner, Gangapur Road, Nashik",
    shortAddress: "Gangapur Road, Nashik",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=12+New+Rohini+Apartment+KBT+College+Circle+Thatte+Nagar+Gangapur+Road+Nashik",
    mapsEmbedSrc:
      "https://www.google.com/maps?q=12+New+Rohini+Apartment+KBT+College+Circle+Thatte+Nagar+Gangapur+Road+Nashik&output=embed",
    phone: PHONE_PRIMARY,
    phoneDisplay: PHONE_PRIMARY_DISPLAY,
    phoneFormatted: PHONE_PRIMARY_FORMATTED,
    timings: "6:00 PM – 9:00 PM (Days: [TO CONFIRM])",
    sundayTimings: "Days: [TO CONFIRM]",
    opens: "18:00",
    closes: "21:00",
  },
];

// ===== Social Links (Placeholders — update with exact clinic profile URLs) =====

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "Instagram",
    url: "https://www.instagram.com/shriavadhootayurved",
    icon: "FaInstagram",
  },
  {
    platform: "Facebook",
    url: "https://www.facebook.com/shriavadhootayurved",
    icon: "FaFacebookF",
  },
  {
    platform: "YouTube",
    url: "https://www.youtube.com/@shriavadhootayurved",
    icon: "FaYoutube",
  },
];

// ===== Navigation Links =====

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Appointment", href: "/appointment" },
  { label: "Branches", href: "/branches" },
  { label: "Videos", href: "/videos" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
] as const;

// ===== Services (Confirm exact treatment list with Dr. Bhure) =====

export const SERVICES: Service[] = [
  {
    id: "panchakarma",
    title: "Panchakarma & Ayurvedic Therapies",
    titleMarathi: "पंचकर्म चिकित्सा",
    description:
      "Ayurvedic consultations and Panchakarma therapies including Snehana/Abhyanga, Swedana, Vamana, Virechana, Basti, Nasya, Raktamokshana, Shirodhara, Janubasti, Katibasti, Manya Basti, and Pindaswedana, planned after doctor evaluation.",
    icon: "GiLotusFlower",
    slug: "panchakarma-therapy",
  },
  {
    id: "lifestyle",
    title: "Lifestyle & Chronic Care",
    titleMarathi: "जीवनशैली समुपदेशन",
    description:
      "Holistic Ayurvedic consultation and lifestyle support for long-term wellness and chronic condition management.",
    icon: "GiMeditation",
    slug: "lifestyle-disorders",
  },
  {
    id: "diet-counseling",
    title: "Diet & Nutrition (Ahar-Vihar)",
    titleMarathi: "आहार आणि पोषण समुपदेशन",
    description:
      "Personalized dietary and daily routine guidance aligned with your Prakriti and seasonal changes.",
    icon: "GiFruitBowl",
    slug: "diet-nutrition-counseling",
  },
  {
    id: "stress-management",
    title: "Stress, Sleep & Mental Wellness",
    titleMarathi: "ताण व्यवस्थापन",
    description:
      "Supportive Ayurvedic therapies, yoga, and pranayama guidance for managing stress and improving sleep quality.",
    icon: "GiBrain",
    slug: "stress-mental-wellness",
  },
  {
    id: "joint-muscle",
    title: "Joint & Muscle Care",
    titleMarathi: "सांधे व स्नायूंची काळजी",
    description:
      "Ayurvedic consultation and supportive care for joint and muscle problems (knee joint pain, frozen shoulder, sciatica, spondylitis) using therapies such as Snehana/Abhyanga, Swedana, Janubasti, Katibasti, Manya Basti, Prishthabasti, and Patrapinda/Churna Pindaswedana.",
    icon: "FaBone",
    slug: "joint-muscle-care",
  },
];
