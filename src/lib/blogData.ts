export interface BlogSection {
  heading?: string;
  subheading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  sections: BlogSection[];
}

export const BLOG_CATEGORIES = [
  'All',
  'Panchakarma',
  'Lifestyle',
  'Diet',
  'Yoga',
  'Seasonal Health',
] as const;

// NOTE: All educational articles below should be reviewed and approved by
// Dr. Bhushan Bhure before final launch. Phrasing is kept strictly neutral
// and educational to avoid unverified efficacy or medical claims.
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-is-panchakarma-complete-guide',
    title: 'What is Panchakarma? An Introductory Guide',
    excerpt:
      'Learn the meaning of the five classical Ayurvedic purification procedures — Vamana, Virechana, Basti, Nasya, and Raktamokshana — and why doctor assessment comes first.',
    date: 'November 15, 2024',
    category: 'Panchakarma',
    readTime: '6 min read',
    sections: [
      {
        paragraphs: [
          'Panchakarma, which literally translates to "five actions" in Sanskrit, is a classical Ayurvedic regimen of five cleansing procedures. In Ayurveda, these procedures are planned individually to support Dosha balance alongside proper diet and daily routines.',
        ],
      },
      {
        heading: 'The Five Classical Procedures',
        paragraphs: [
          'Before any main procedure is advised, Ayurveda describes preparatory steps called Poorvakarma (including Snehana and Swedana). A qualified Ayurvedic physician decides whether any of these steps are suitable for an individual.',
        ],
      },
      {
        subheading: '1. Vamana',
        paragraphs: [
          'Vamana is a supervised classical procedure traditionally described in Ayurveda for balancing excess Kapha Dosha, performed only after thorough physician assessment.',
        ],
      },
      {
        subheading: '2. Virechana',
        paragraphs: [
          'Virechana is a supervised classical cleansing procedure traditionally used to support Pitta Dosha balance and digestive regularity under medical guidance.',
        ],
      },
      {
        subheading: '3. Basti',
        paragraphs: [
          'Basti is a classical procedure described in Ayurvedic texts primarily in relation to balancing Vata Dosha, planned individually by the consulting doctor.',
        ],
      },
      {
        subheading: '4. Nasya',
        paragraphs: [
          'Nasya refers to classical nasal administration practices described in Ayurveda for general wellness of the head and upper respiratory passages.',
        ],
      },
      {
        subheading: '5. Raktamokshana',
        paragraphs: [
          'Raktamokshana is a specialised classical procedure described in Ayurvedic literature and considered only selectively by a qualified physician.',
        ],
      },
      {
        heading: 'Key Principles',
        bullets: [
          'Always planned after evaluating Prakriti (constitution) and current health status',
          'Paired with simple, warm meals (Pathya Ahara) and adequate rest',
          'Focused on supporting Dosha balance and mindful lifestyle habits',
        ],
      },
    ],
  },
  {
    slug: 'ayurveda-for-stress-relief',
    title: 'Ayurveda & Mindful Stress Management',
    excerpt:
      'Explore how daily routines, restful sleep habits, pranayama, and calming Ayurvedic wellness practices fit into a balanced lifestyle.',
    date: 'October 28, 2024',
    category: 'Lifestyle',
    readTime: '5 min read',
    sections: [
      {
        paragraphs: [
          'Busy modern schedules often disrupt sleep, meal timings, and mental calm. Classical Ayurveda emphasises steady daily habits (Dinacharya) and calming lifestyle practices to support overall balance.',
        ],
      },
      {
        heading: 'Traditional Supportive Practices',
        bullets: [
          'Shirodhara: A classical relaxation procedure involving a gentle, steady stream of warm oil on the forehead as advised by a physician',
          'Abhyanga: Gentle warm oil massage traditionally used to relax tired muscles and unwind',
          'Pranayama & Meditation: Calm breathing exercises such as Anulom Vilom and Bhramari',
        ],
      },
      {
        heading: 'Everyday Lifestyle Habits',
        paragraphs: [
          'Keeping regular sleep hours, eating freshly cooked warm meals, limiting late-night screen exposure, and spending quiet time outdoors all support mental clarity and everyday balance.',
        ],
      },
    ],
  },
  {
    slug: 'seasonal-detox-cleanse-body-naturally',
    title: 'Seasonal Living (Ritucharya): Adjusting With the Seasons',
    excerpt:
      'Ayurveda highlights Ritucharya — adjusting food and daily habits with each season. Learn simple seasonal lifestyle awareness tips.',
    date: 'October 10, 2024',
    category: 'Seasonal Health',
    readTime: '6 min read',
    sections: [
      {
        paragraphs: [
          'As weather and seasons change, digestion, energy, and daily comfort naturally shift. Ritucharya is the Ayurvedic concept of adapting diet and daily habits gently to match each season.',
        ],
      },
      {
        heading: 'General Seasonal Awareness',
        bullets: [
          'Spring (Vasant): Lighter, warm meals and regular morning activity',
          'Monsoon (Varsha): Freshly cooked, warm, easy-to-digest food and boiled cooled water',
          'Autumn (Sharad): Cooling, mild foods and avoiding excessive midday heat',
          'Winter (Hemant/Shishir): Wholesome warm meals, regular exercise, and Abhyanga before bathing',
        ],
      },
      {
        heading: 'Consult Before Any Cleansing Regimen',
        paragraphs: [
          'Always consult a qualified Ayurvedic physician to understand which seasonal routines or procedures are appropriate for your Prakriti and current health.',
        ],
      },
    ],
  },
  {
    slug: 'science-behind-kshar-sutra',
    title: 'Understanding Kshar Sutra: An Overview',
    excerpt:
      'An educational introduction to Kshar Sutra, a classical para-surgical concept described in Ayurvedic texts. Consult Dr. Bhushan Bhure for clinical guidance.',
    date: 'September 22, 2024',
    category: 'Panchakarma',
    readTime: '5 min read',
    sections: [
      {
        paragraphs: [
          'Kshar Sutra is a classical para-surgical method described in traditional Ayurvedic surgical texts (Sushruta Samhita). Any decision regarding suitability or clinical care requires an in-person examination by a qualified physician.',
        ],
      },
      {
        heading: 'What to Discuss During Consultation',
        bullets: [
          'Your complete symptom history and any prior diagnostic reports',
          'Whether Kshar Sutra or another line of care is appropriate in your case',
          'Expected recovery timeline, hygiene, and dietary guidance (Pathya)',
        ],
      },
      {
        heading: 'Doctor Review Note',
        paragraphs: [
          '[Placeholder: Additional clinical overview to be reviewed and approved by Dr. Bhushan Bhure based on exact clinic services offered.]',
        ],
      },
    ],
  },
  {
    slug: 'understanding-your-prakriti',
    title: 'Understanding Your Prakriti (Body Constitution)',
    excerpt:
      'In Ayurveda, Prakriti describes your natural mind-body constitution across Vata, Pitta, and Kapha. Learn the basics of Ahar-Vihar.',
    date: 'September 5, 2024',
    category: 'Diet',
    readTime: '7 min read',
    sections: [
      {
        paragraphs: [
          'In Ayurveda, every person has a unique mind-body constitution known as Prakriti, described through the balance of three Doshas: Vata, Pitta, and Kapha.',
        ],
      },
      {
        heading: 'Overview of the Three Doshas',
        bullets: [
          'Vata: Associated with movement and lightness; traditionally balanced with warm, nourishing foods and regular routines',
          'Pitta: Associated with digestion and heat; traditionally balanced with cooling, mildly spiced meals and calm pacing',
          'Kapha: Associated with stability and structure; traditionally balanced with light, warm meals and regular physical activity',
        ],
      },
      {
        heading: 'Diet & Lifestyle (Ahar-Vihar)',
        paragraphs: [
          'Understanding your Prakriti during an Ayurvedic consultation helps tailor everyday food choices and daily routines to support long-term wellness.',
        ],
      },
    ],
  },
  {
    slug: '5-pranayama-techniques-better-health',
    title: '5 Foundational Pranayama Practices for Daily Wellness',
    excerpt:
      'Learn about five classic breathing techniques — Anulom Vilom, Kapalbhati, Bhramari, Ujjayi, and Sheetali — and safe practice tips.',
    date: 'August 18, 2024',
    category: 'Yoga',
    readTime: '5 min read',
    sections: [
      {
        paragraphs: [
          'Pranayama refers to mindful breath awareness and regulation. Practiced gently and consistently, it is widely used alongside yoga and balanced daily routines to support calm focus and respiratory awareness.',
        ],
      },
      {
        heading: 'Five Classic Practices',
        bullets: [
          'Anulom Vilom (Alternate Nostril Breathing): Slow, alternate nostril breathing to encourage calm and steady focus',
          'Kapalbhati: Rhythmic abdominal exhalations practiced gently on an empty stomach',
          'Bhramari (Humming Bee Breath): Gentle humming exhalation often practiced to unwind before rest',
          'Ujjayi (Victorious Breath): Steady, audible throat breath often paired with gentle yoga postures',
          'Sheetali (Cooling Breath): Slow inhalation through the rolled tongue practiced during warmer weather',
        ],
      },
      {
        heading: 'Practice Safely',
        paragraphs: [
          'People with high blood pressure, heart conditions, pregnancy, or recent surgery should consult their physician or a qualified yoga instructor before practicing vigorous breathwork such as Kapalbhati.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
