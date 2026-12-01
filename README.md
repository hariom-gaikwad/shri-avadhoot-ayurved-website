# Shri Avadhoot Ayurved Clinic & Panchakarma Center — Website Documentation

Official website for **Shri Avadhoot Ayurved Clinic & Panchakarma Center, Nashik**, led by **Dr. Bhushan Bhure** (`B.A.M.S, M.D. (Ayu), PG Cert. in K&P`).

---

## 1. Project Overview

- **Clinic Name:** Shri Avadhoot Ayurved Clinic & Panchakarma Center (`श्री अवधूत आयुर्वेद क्लिनिक आणि पंचकर्म केंद्र`)
- **Tagline:** *"Prevention is better than cure"* (`उपचारापेक्षा प्रतिबंध श्रेष्ठ`)
- **Primary Contact:** `+91 83299 60935` / `+91 99238 88431` (WhatsApp: `918329960935`)
- **Branches:**
  1. **Dindori Road Branch:** Yamuna Apartment, opposite Akash Petrol Pump, Dindori Road, Nashik
  2. **Gangapur Road Branch:** 12 New Rohini Apartment, KBT College Circle, Thatte Nagar Corner, Gangapur Road, Nashik
- **Architecture:** Frontend-only Next.js 14 (App Router) web application. Appointment bookings format patient details into a WhatsApp message (`wa.me/918329960935`) without a backend server or database.

---

## 2. Tech Stack

| Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Next.js** | `^14.2.21` (installed `14.2.35`) | React framework, App Router, SSG/SSR, SEO metadata |
| **React / React DOM** | `^18.3.1` | UI rendering |
| **TypeScript** | `^5.7.2` | Type safety |
| **Tailwind CSS** | `^3.4.17` | Responsive, mobile-first styling |
| **Framer Motion** | `^11.15.0` | Scroll reveals, drawer transitions, accordion animations |
| **React Icons** | `^5.4.0` | UI, medical, and social icons |
| **Google Fonts** | `next/font/google` | `Poppins` (English) & `Noto Sans Devanagari` (Marathi/Hindi) |

---

## 3. Folder Structure

```text
website/
├── public/
│   └── pattern.svg                  # Subtle Ayurvedic background pattern
├── src/
│   ├── app/
│   │   ├── about/page.tsx           # Doctor profile, timeline, philosophy, memberships
│   │   ├── appointment/page.tsx     # WhatsApp appointment booking form & timings
│   │   ├── blog/
│   │   │   ├── page.tsx             # Filterable Ayurveda blog listing
│   │   │   └── [slug]/page.tsx      # Dynamic blog article view
│   │   ├── branches/page.tsx        # Branch cards with embedded Google Maps
│   │   ├── faq/page.tsx             # Expandable FAQ accordion
│   │   ├── privacy/page.tsx         # Privacy Policy page
│   │   ├── services/page.tsx        # Panchakarma, Kshar Sutra & other treatments
│   │   ├── terms/page.tsx           # Terms of Use & Medical Disclaimer page
│   │   ├── testimonials/page.tsx    # Patient written & video reviews
│   │   ├── videos/page.tsx          # Video gallery, Ritucharya & Dinacharya guides
│   │   ├── globals.css              # Tailwind setup & custom utility classes
│   │   ├── icon.svg                 # Site favicon
│   │   ├── layout.tsx               # Root layout (fonts, SEO metadata, Navbar, Footer, Mobile bar)
│   │   └── page.tsx                 # Home page
│   ├── components/
│   │   ├── BookAppointmentButton.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileBottomBar.tsx      # Mobile sticky Call / WhatsApp / Book bar
│   │   ├── Navbar.tsx               # Responsive header & mobile drawer
│   │   ├── SectionHeading.tsx       # Reusable heading with Ayurvedic leaf divider
│   │   └── WhatsAppButton.tsx       # Desktop floating WhatsApp CTA
│   └── lib/
│       ├── blogData.ts              # Blog categories, posts, and lookup helper
│       └── constants.ts             # Clinic info, branches, services, timings, FAQs
├── .gitignore
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── start-website.bat                # One-click Windows local server launcher
├── tailwind.config.ts
└── tsconfig.json
```

---

## 4. Pages & Features

1. **Home (`/`)**
   - Hero section with Marathi & English clinic titles, tagline, **Book Appointment**, and **Call Now** CTAs.
   - Quick Services strip (Panchakarma, Kshar Sutra, Yoga & Pranayama, Diet Counselling, Stress Management, Chronic Disease).
   - Doctor preview, Why Choose Us grid, Branches preview with Google Maps links, Testimonials preview, and bottom CTA.
2. **About the Doctor (`/about`)**
   - Qualifications (`B.A.M.S`, `M.D. (Ayu)`, `PG Cert. in K&P`), philosophy, professional journey timeline, memberships, and quote.
3. **Services & Treatments (`/services`)**
   - Detailed **Panchakarma** therapies (`#panchakarma`): Vamana, Virechana, Basti, Nasya, Raktamokshana.
   - **Kshar Sutra Therapy** overview.
   - Supporting treatments: Lifestyle & Chronic Disease Management, Yoga & Pranayama, Diet Counselling (Ahar-Vihar), Stress/Sleep/Mental Wellness, Skin & Hair Care, Joint & Digestive Problems.
   - Includes a medical disclaimer.
4. **Book Appointment (`/appointment`)**
   - Form fields: Full Name, 10-digit Phone Number, Branch selector, Preferred Date, Preferred Time slot, and Health Concern.
   - Submits directly to WhatsApp (`https://wa.me/918329960935`) with a formatted message.
   - Side panel with clinic timings, direct phone links, and confidentiality notice.
5. **Branches (`/branches`)**
   - Cards for Dindori Road and Gangapur Road with embedded Google Maps iframes, **Get Directions**, and **Call Now** buttons.
6. **Videos & Health Tips (`/videos`)**
   - 6 educational video cards, **Ritucharya** (seasonal tips for Summer, Monsoon, Winter, Spring), and **Dinacharya** (daily routine timeline).
7. **Testimonials (`/testimonials`)**
   - Patient written reviews with ratings, video testimonial placeholders, patient consent notice, and Google Reviews CTA.
8. **Blog (`/blog` & `/blog/[slug]`)**
   - Category filtering (`All`, `Panchakarma`, `Lifestyle`, `Diet`, `Yoga`, `Seasonal Health`) and dynamic article pages with social share buttons and related posts.
9. **FAQ (`/faq`)**
   - 10 expandable Q&A items covering Panchakarma safety, duration, diet, side effects, first visit prep, insurance, combining medications, and online consultations.
10. **Legal (`/privacy` & `/terms`)**
    - Privacy Policy and Terms of Use / Medical Disclaimer pages linked from the footer.

---

## 5. Mobile Responsiveness

- **Mobile Sticky Bottom Bar (`MobileBottomBar`):** Visible below `768px` (`md:hidden`) with 44px+ touch targets for **Call**, **WhatsApp**, and **Book Now**, respecting iOS safe-area insets.
- **Mobile Navigation:** Hamburger menu opening an animated slide-in drawer (`max-w-[85vw]`).
- **Form & Readability:** `16px` (`text-base`) inputs/selects to prevent iOS Safari auto-zoom on focus; `overflow-x-hidden` on root elements to prevent sideways scrolling.

---

## 6. Running Locally (Windows)

> **Note:** Do **not** use the IDE "Go Live" (Live Server) extension — it only serves static `index.html` files and will show a directory listing. Use the Next.js server instead.

### Quick Launch
Double-click **`start-website.bat`** in the project folder. It clears `.next` (preventing OneDrive `readlink EINVAL` file-lock errors), starts Next.js on port `3000`, and opens `http://localhost:3000`.

### Manual Commands (PowerShell)
If PowerShell blocks `npm.ps1` due to execution policy, use `npm.cmd` and `npx.cmd`:

```powershell
$env:PATH = "$env:LOCALAPPDATA\Programs\nodejs;$env:PATH"

# Install dependencies (first time only)
npm.cmd install

# Start development server (accessible on localhost and LAN)
npm.cmd run dev

# Type-check TypeScript
.\node_modules\.bin\tsc.cmd --noEmit

# Production build
npm.cmd run build

# Start production server
npm.cmd run start
```

- **PC URL:** `http://localhost:3000`
- **Mobile Preview (same Wi-Fi):** `http://<your-pc-ipv4>:3000` (e.g., `http://10.61.180.249:3000`)

---

## 7. Deployment Guide (Vercel)

1. Push the repository to GitHub (`.gitignore` already excludes `node_modules` and `.next`).
2. Sign in to [vercel.com](https://vercel.com), click **Add New → Project**, and import the GitHub repo.
3. Keep the default Next.js build settings and click **Deploy**.
4. *(Optional)* Add your custom domain in **Project Settings → Domains**.

Or deploy directly via CLI:
```powershell
npx.cmd vercel
```

---

## 8. Pre-Launch Content Checklist

Before sharing with patients, replace placeholder content in the codebase:
- [ ] Confirm which phone number (`8329960935` vs `9923888431`) is used for WhatsApp or per-branch routing
- [ ] Add clinic logo image and Dr. Bhushan Bhure's photograph (`src/app/page.tsx`, `src/app/about/page.tsx`, `src/components/Navbar.tsx`)
- [ ] Fill in MCIM Registration Number, verified bio, timeline, and memberships in `src/app/about/page.tsx`
- [ ] Add real patient reviews and video testimonials (only with written patient consent) in `src/app/testimonials/page.tsx`
- [ ] Confirm clinic timings across `src/lib/constants.ts`
- [ ] Update social media URLs, clinic email, and Google Reviews link in `src/lib/constants.ts`
- [ ] Embed real YouTube video IDs in `src/app/videos/page.tsx`
- [ ] Set `NEXT_PUBLIC_SITE_URL` in your Vercel/deployment environment variables to your live domain
