import type { Translations } from './types';

export const en: Translations = {
  langLabel: 'EN',
  clinic: {
    name: 'Shri Avadhoot Ayurved Clinic & Panchakarma Center',
    shortName: 'Shri Avadhoot',
    subtitle: 'Ayurved Clinic & Panchakarma',
    tagline: 'Prevention is better than cure',
    taglineSecondary: 'रोकथाम इलाज से बेहतर है',
    description:
      'Providing authentic Ayurvedic consultations and Panchakarma therapies under the guidance of Dr. Bhushan Bhure (Ayurvedacharya, B.A.M.S.). Focused on prevention, lifestyle balance, and holistic wellness.',
    disclaimerLabel: 'Medical Disclaimer:',
    disclaimerText:
      'The information on this website is for awareness only and is not a substitute for medical advice. Please consult the doctor before starting any treatment. Results vary from person to person.',
    copyrightSuffix: 'Nashik. All rights reserved.',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    appointment: 'Appointment',
    branches: 'Branches',
    videos: 'Videos',
    testimonials: 'Testimonials',
    blog: 'Blog',
    faq: 'FAQ',
    bookAppointment: 'Book Appointment',
    callNow: 'Call Now',
    whatsapp: 'WhatsApp',
    chatOnWhatsApp: 'Chat on WhatsApp',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  mobileBar: {
    call: 'Call',
    whatsapp: 'WhatsApp',
    bookNow: 'Book Now',
  },
  whatsappTooltip: 'Chat with us',
  footer: {
    quickLinks: 'Quick Links',
    panchakarma: 'Panchakarma',
    ourBranches: 'Our Branches',
    getInTouch: 'Get in Touch',
    consultingDoctor: 'Consulting Doctor',
    privacyPolicy: 'Privacy Policy',
    termsOfUse: 'Terms of Use',
    dindoriBranch: 'Dindori Road Branch',
    gangapurBranch: 'Gangapur Road Branch',
  },
  home: {
    quickServices: [
      'Panchakarma',
      'Kshar Sutra',
      'Yoga & Pranayama',
      'Diet Counselling',
      'Stress Management',
      'Chronic Disease',
    ],
    meetDoctorLabel: 'Ayurvedic Doctor in Nashik',
    learnMoreDoctor: 'Learn more about Dr. Bhure',
    whyChooseTitle: 'Why Choose Us',
    whyChooseSubtitle: 'A healing tradition you can trust',
    whyChooseItems: [
      {
        title: 'Qualified Ayurvedic Physician',
        desc: 'Consultations led by Dr. Bhushan Bhure (Ayurvedacharya, B.A.M.S.) with classical Ayurvedic training.',
      },
      {
        title: 'Authentic Panchakarma in Nashik',
        desc: 'Traditional five-fold detoxification procedures planned individually following classical Ayurvedic protocols.',
      },
      {
        title: 'Two Convenient Locations',
        desc: 'Visit us at Dindori Road or Gangapur Road — two branches across Nashik for easier local access.',
      },
      {
        title: 'Preventive & Holistic Approach',
        desc: 'Focused on balancing body, mind, and soul through diet (Ahar-Vihar), yoga, pranayama, and lifestyle care.',
      },
    ],
    branchesTitle: 'Our Branches',
    branchesSubtitle: 'Visit us at two convenient locations in Nashik',
    getDirections: 'Get Directions',
    reviewsTitle: 'Patient Reviews & Feedback',
    reviewsSubtitle: 'Authentic experiences shared with written patient consent',
    reviewsNotice:
      'Verified patient reviews and consented video feedback are being collected by the clinic. In the meantime, you can check patient feedback directly on Google or visit our testimonials page.',
    viewGoogleReviews: 'View Google Reviews',
    testimonialsPageLink: 'Patient Testimonials Page',
    ctaTitle: 'Start Your Healing Journey Today',
    ctaSubtitle:
      'Experience the timeless wisdom of Ayurveda. Book a consultation with Dr. Bhushan Bhure and take the first step towards holistic wellness.',
  },
  about: {
    heroEyebrow: 'About the Doctor',
    heroTitle: 'Dr. Bhushan Bhure',
    heroQuals: 'Ayurvedacharya (B.A.M.S.)',
    registrationLabel: 'Registration No:',
    experienceLabel: 'Experience:',
    experienceValue: '19 Years',
    bioIntro: 'Dr. Bhushan Bhure — Ayurvedacharya (B.A.M.S.).',
    bioPlaceholder: '[DOCTOR BIO - to be confirmed by the doctor]',
    qualifications: [
      { title: 'Ayurvedacharya (B.A.M.S.)', desc: 'Bachelor of Ayurvedic Medicine & Surgery' },
    ],
    journeyTitle: 'Professional Background',
    journeyPlaceholder: '[PROFESSIONAL JOURNEY - to be confirmed by the doctor]',
    membershipsTitle: 'Memberships',
    membershipsPlaceholder: '[MEMBERSHIPS]',
    consultingDoctorTitle: 'Consulting Doctor',
    consultingDoctorSubtitle: 'Associate Ayurvedic Physician',
    consultingDoctorPhotoPlaceholder: '[CONSULTING DOCTOR PHOTO]',
    ctaTitle: 'Book a Consultation',
    ctaSubtitle:
      'Schedule a consultation with Dr. Bhushan Bhure at our Dindori Road or Gangapur Road clinic in Nashik.',
  },
  services: {
    heroTitle: 'Our Services & Treatments',
    heroSubtitle:
      'Holistic Ayurvedic care and Panchakarma in Nashik — focused on prevention, lifestyle balance, and root-cause wellness.',
    panchakarmaTitle: 'Panchakarma in Nashik',
    panchakarmaSubtitle:
      'The five classical detoxification procedures of Ayurveda — planned individually after doctor consultation.',
    panchakarmaIntro:
      'Panchakarma (पंचकर्म) literally means "five actions" and forms a core part of classical Ayurvedic purification. Every procedure is advised and supervised by Dr. Bhushan Bhure after evaluating your Prakriti and current health.',
    keyBenefitsLabel: 'Traditional Focus',
    panchakarmaCards: [
      {
        id: 'vamana',
        name: 'Vamana',
        subtitle: 'Therapeutic Emesis',
        description:
          'A supervised classical procedure aimed at eliminating excess Kapha dosha from the upper respiratory and digestive tracts.',
        benefits: ['Kapha balance', 'Respiratory support', 'Doctor supervised'],
        image: '/images/therapies/vamana.jpg',
      },
      {
        id: 'virechana',
        name: 'Virechana',
        subtitle: 'Purgation Therapy',
        description:
          'A controlled herbal purgation procedure to help clear excess Pitta dosha and support digestive and liver balance.',
        benefits: ['Pitta balance', 'Digestive support', 'Skin wellness'],
        image: '/images/therapies/virechana.jpg',
      },
      {
        id: 'basti',
        name: 'Basti',
        subtitle: 'Medicated Enema',
        description:
          'A classical Panchakarma therapy using herbal decoctions and medicated oils primarily aimed at balancing Vata dosha.',
        benefits: ['Vata balance', 'Joint comfort', 'Bowel regularity'],
      },
      {
        id: 'nasya',
        name: 'Nasya',
        subtitle: 'Nasal Therapy',
        description:
          'Nasal administration of medicated oils or herbal preparations for wellness of the head, sinuses, and neck region.',
        benefits: ['Sinus comfort', 'Head & neck care', 'Clarity'],
        image: '/images/therapies/nasya.jpg',
      },
      {
        id: 'raktamokshana',
        name: 'Raktamokshana',
        subtitle: 'Blood Purification',
        description:
          'A specialised classical procedure advised selectively by the physician for specific skin and localized inflammatory conditions.',
        benefits: ['Rakta cleansing', 'Skin care', 'Selective indication'],
        image: '/images/therapies/raktamokshana.jpg',
      },
    ],
    ksharTitle: 'Kshar Sutra Therapy',
    ksharSubtitle:
      'क्षार सूत्र — Specialised Para-surgical Procedure (Confirm availability with Dr. Bhure)',
    ksharParagraph1:
      'Kshar Sutra is a classical Ayurvedic para-surgical technique traditionally used in the management of anorectal conditions such as Fistula-in-Ano (Bhagandara), Piles (Arsha), and Pilonidal Sinus.',
    ksharParagraph2:
      'Please consult Dr. Bhushan Bhure directly to confirm suitability and treatment protocols for your specific condition.',
    ksharTags: ['Fistula-in-Ano', 'Piles / Arsha', 'Pilonidal Sinus', 'Ayurvedic para-surgery'],
    brochureTitle: 'Additional Panchakarma & Ayurvedic Therapies',
    brochureSubtitle:
      'Classical preparatory, localised oil-retention, and fomentation procedures offered after doctor consultation',
    procedureLabel: 'Method',
    focusLabel: 'Traditional Focus',
    brochureTherapies: [
      {
        name: 'Snehana / Abhyanga (Body Massage)',
        marathiName: 'स्नेहन / अभ्यंग',
        procedure:
          'Full-body massage with warm medicated herbal oils (approx. 30–45 minutes) to help nourish skin and support circulation.',
        focus: 'Supports relief from skin dryness, body aches, fatigue, and sleeplessness.',
        image: '/images/therapies/snehana-abhyanga.jpg',
      },
      {
        name: 'Swedana (Medicated Steam Bath)',
        marathiName: 'स्वेदन',
        procedure:
          'Herbal decoction steam given in a steam chamber after oil/ghee application so medicated oils are absorbed well.',
        focus: 'Supports relief from joint/muscle stiffness, heaviness, and serves as preparatory Panchakarma care.',
        image: '/images/therapies/swedana.jpg',
      },
      {
        name: 'Shirodhara',
        marathiName: 'शिरोधारा',
        procedure:
          'Continuous gentle pouring of warm medicated oil, decoction, milk (Kshiradhara), or buttermilk (Takradhara) over the forehead (typically 7 days).',
        focus: 'Supports relaxation, sleep quality, stress balance, and hair/scalp care.',
        image: '/images/therapies/shirodhara.jpg',
      },
      {
        name: 'Netratarpanam',
        marathiName: 'नेत्रतर्पणम्',
        procedure:
          'Holding lukewarm medicated ghee gently around the eyes inside a herbal dough ring or eye-cup.',
        focus: 'Supports comfort from eye strain, redness, watering, and eye tiredness.',
        image: '/images/therapies/netratarpanam.jpg',
      },
      {
        name: 'Janubasti',
        marathiName: 'जानुबस्ती',
        procedure:
          'Retaining warm medicated oil or herbal decoction over the knee joint inside a dough ring.',
        focus: 'Supports knee strength, local circulation, and comfort in knee stiffness or joint discomfort.',
        image: '/images/therapies/janubasti.jpg',
      },
      {
        name: 'Shirobasti / Shiropichu',
        marathiName: 'शिरोबस्ती / शिरोपिचु',
        procedure:
          'Keeping medicated oil in contact with the scalp using a Shirobasti cap or oil-soaked cotton pad (Pichu).',
        focus: 'Supports relief from mental stress, irritability, headaches, and scalp wellness.',
        image: '/images/therapies/shirobasti.jpg',
      },
      {
        name: 'Manya Basti / Pichu',
        marathiName: 'मन्याबस्ती / पिचु',
        procedure:
          'Applying warm medicated oil in a dough ring or cotton pad over the neck region, followed by gentle massage and steam.',
        focus: 'Supportive care for neck pain, neck stiffness, and cervical spondylitis.',
        image: '/images/therapies/manya-basti.jpg',
      },
      {
        name: 'Prishthabasti / Prishthapichu',
        marathiName: 'पृष्ठबस्ती / पृष्ठपिचु',
        procedure:
          'Retaining warm medicated oil in a dough ring over the back, followed by soothing massage and herbal steam.',
        focus: 'Supports back comfort, spinal flexibility, and muscle strength.',
        image: '/images/therapies/prishthabasti.jpg',
      },
      {
        name: 'Katibasti / Katipichu',
        marathiName: 'कटीबस्ती / कटीपिचु',
        procedure:
          'Retaining warm medicated oil over the lower back (lumbar region) followed by gentle massage and steam.',
        focus: 'Supportive care for lower back pain, lumbar strain, and work-related back discomfort.',
        image: '/images/therapies/katibasti.jpg',
      },
      {
        name: 'Udvartanam',
        marathiName: 'उद्वर्तनम्',
        procedure:
          'Full-body dry or paste massage using herbal powders (ubtan).',
        focus: 'Supports skin radiance, circulation, and healthy weight management.',
        image: '/images/therapies/udvartanam.jpg',
      },
      {
        name: 'Yonidhavana / Dhupana / Yonipichu',
        marathiName: 'योनीधावन / धूपन / योनीपिचु',
        procedure:
          'Cleansing wash with herbal decoction and placement of a sterile medicated oil-soaked Pichu after doctor evaluation.',
        focus: 'Supportive women’s local hygiene and comfort care.',
      },
      {
        name: 'Patrapindaswedana',
        marathiName: 'पत्रपिंडस्वेदन',
        procedure:
          'Medicinal leaves tied in a cloth bolus, warmed in medicated oil, and used for rhythmic massage and steam.',
        focus: 'Supports comfort in Vata-related stiffness and joint tightness.',
        image: '/images/therapies/patrapindaswedana.jpg',
      },
      {
        name: 'Churnapindaswedana',
        marathiName: 'चूर्णपिंडस्वेदन',
        procedure:
          'Herbal powders processed in oil, tied in a cloth bolus, dipped in warm oil for massage and steam.',
        focus: 'Supportive care for joint pain and localized stiffness.',
        image: '/images/therapies/churnapindaswedana.jpg',
      },
      {
        name: 'Shashtikshali Pindaswedana',
        marathiName: 'षष्टिकशाली पिंडस्वेदन',
        procedure:
          'Medicated rice cooked in herbal decoction and cow’s milk, tied in boluses, and applied warmly after oil massage.',
        focus: 'Supportive nourishment for degenerative joint changes and physical weakness.',
        image: '/images/therapies/shashtikshali.jpg',
      },
      {
        name: 'Shirolepanam',
        marathiName: 'शिरोलेपनम्',
        procedure:
          'Applying a herbal powder paste processed with medicated decoction onto the scalp.',
        focus: 'Supports scalp health, dandruff care, and hair nourishment.',
        image: '/images/therapies/shirolepanam.jpg',
      },
      {
        name: 'Karnapuranam',
        marathiName: 'कर्णपूरण',
        procedure:
          'Instilling lukewarm medicated oil gently into the ear canal under supervision.',
        focus: 'Supports comfort in earache and ear-ringing sensations.',
        image: '/images/therapies/karnapuranam.jpg',
      },
      {
        name: 'Detoxification & Garbhadhan Purva Chikitsa',
        marathiName: 'डिटॉक्सीफिकेशन / गर्भधान पूर्व चिकित्सा',
        procedure:
          'Abhyanga, Swedana, and Prakriti-based decoction/oil Basti routines, plus personalised pre-conception wellness guidance.',
        focus: 'Supports natural toxin elimination, cycle balance, and pre-conception readiness.',
        image: '/images/therapies/detoxification.jpg',
      },
    ],
    otherTitle: 'Other Services & Wellness Care',
    otherSubtitle: 'Confirm exact treatment availability during consultation',
    otherTreatments: [
      {
        id: 'lifestyle-chronic',
        title: 'Lifestyle & Chronic Disease Management',
        description:
          'Supportive Ayurvedic care and routine planning alongside regular medical monitoring for long-term health.',
      },
      {
        id: 'yoga-pranayama',
        title: 'Yoga & Pranayama Guidance',
        description:
          'Practical breathing and posture guidance to build resilience, reduce stress, and support daily vitality.',
      },
      {
        id: 'diet-nutrition',
        title: 'Diet & Nutrition Counselling (Ahar-Vihar)',
        description:
          'Personalised food and daily routine recommendations aligned with your Prakriti and seasonal needs.',
      },
      {
        id: 'stress-sleep',
        title: 'Stress, Sleep & Mental Wellness',
        description:
          'Calming Ayurvedic practices, relaxation guidance, and lifestyle adjustments for better sleep and mental balance.',
      },
      {
        id: 'skin-hair',
        title: 'Skin & Hair Care',
        description:
          'Classical Ayurvedic evaluation and herbal/dietary support for common skin and scalp concerns.',
      },
      {
        id: 'joint-digestive',
        title: 'Joint, Muscle & Digestive Care',
        description:
          'Ayurvedic consultation and supportive care for knee joint pain, frozen shoulder, tingling/numbness in hands and feet, sciatica, spondylitis, neck/lower back discomfort, and acidity (Amlapitta), evaluated individually by the doctor. Therapies include Snehana/Abhyanga, Swedana, Janubasti, Katibasti, Manya Basti, Prishthabasti, and Patrapinda/Churna Pindaswedana.',
      },
      {
        id: 'agnikarma-viddhakarma',
        title: 'Agnikarma & Viddhakarma',
        description:
          'Classical Ayurvedic para-surgical procedures (Agnikarma and Viddhakarma) advised selectively after doctor evaluation for localised joint, shoulder, neck, back, and nerve-related discomfort.',
      },
      {
        id: 'garbhasanskar-wellness',
        title: 'Garbhasanskar, Women’s & Child Wellness',
        description:
          'Holistic Ayurvedic consultations for women’s health, child wellness, Garbhasanskar guidance, and daily routines supporting children’s focus and concentration.',
      },
    ],
    bottomCtaTitle: 'Find the Right Care for You',
    bottomCtaSubtitle:
      'Book an in-person consultation with Dr. Bhushan Bhure to understand your Prakriti and receive personalised guidance.',
    disclaimerLong:
      'Medical Disclaimer: Information on this page is for general awareness only and does not substitute medical diagnosis or guarantee any cure. Please consult Dr. Bhushan Bhure before starting any therapy or changing prescribed medications.',
  },
  appointment: {
    heroTitle: 'Book Your Appointment',
    heroSubtitle:
      'Schedule your consultation with Dr. Bhushan Bhure at our Dindori Road or Gangapur Road branch in Nashik.',
    formTitle: 'Appointment Details',
    submittedTitle: 'Redirecting to WhatsApp!',
    submittedDesc:
      "Your appointment request has been prepared for WhatsApp. If the window didn't open, please use the options below to contact the clinic.",
    bookAnother: 'Book Another Appointment',
    callLabel: 'Call',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Enter your full name',
    phoneLabel: 'Phone Number (10 digits)',
    phonePlaceholder: 'e.g. 9876543210',
    phoneError: 'Please enter a valid 10-digit mobile number.',
    branchLabel: 'Select Branch',
    branchPlaceholder: 'Choose a branch',
    dateLabel: 'Preferred Date',
    timeLabel: 'Preferred Time',
    timePlaceholder: 'Select time',
    concernLabel: 'Your Concern / Symptoms',
    concernPlaceholder: 'Briefly describe your health concern or symptoms...',
    consentLabel:
      'I agree to share these details with the clinic so they can contact me about my appointment.',
    consentError:
      'Please tick the consent box above before booking your appointment.',
    privacyPolicyLink: 'Read our Privacy Policy',
    submitButton: 'Book via WhatsApp',
    privacyNote:
      'Details are sent directly via WhatsApp and are not stored in any website database.',
    whyBookTitle: 'Why Book With Us?',
    whyBookReasons: [
      'Consultation with Dr. Bhushan Bhure (Ayurvedacharya, B.A.M.S.)',
      'Personalised Ayurvedic & Panchakarma assessment',
      'Holistic focus on prevention, diet & lifestyle',
      '2 convenient branches across Nashik',
    ],
    timingsTitle: 'Clinic Timings',
    weekdaysLabel: 'Days: [TO CONFIRM]',
    weekdaysHours: 'Dindori Rd: 10:00 AM – 2:00 PM | Gangapur Rd: 6:00 PM – 9:00 PM',
    branchHours: {
      'dindori-road': '10:00 AM – 2:00 PM (Days: [TO CONFIRM])',
      'gangapur-road': '6:00 PM – 9:00 PM (Days: [TO CONFIRM])',
    },
    sundayLabel: 'Days',
    sundayHours: '[TO CONFIRM]',
    directContactTitle: 'Contact Us Directly',
    messageUs: 'Message Us',
  },
  branches: {
    heroTitle: 'Our Branches in Nashik',
    heroSubtitle:
      'Visit us at Dindori Road or Gangapur Road in Nashik for Ayurvedic consultations and Panchakarma therapies.',
    sectionTitle: 'Visit Our Clinics',
    sectionSubtitle: 'Dindori Road & Gangapur Road, Nashik',
    branchLabel: 'Branch',
    getDirections: 'Get Directions',
    callNow: 'Call Now',
    visitTitle: 'Visit Us Today',
    hoursTitle: 'Operating Hours',
    note: 'Prior appointment preferred. Please call to confirm branch timings before visiting.',
  },
  videos: {
    heroTitle: 'Health Tips & Videos',
    heroSubtitle:
      'Explore Ayurvedic awareness videos, seasonal health tips (Ritucharya), and daily routine guidance (Dinacharya) by Dr. Bhushan Bhure.',
    videosTitle: 'Awareness Reels & Videos',
    videosSubtitle: 'Educational reels and lifestyle tips (Placeholder gallery until YouTube links are added)',
    videos: [
      {
        title: 'Introduction to Panchakarma',
        description:
          'Overview of classical Ayurvedic cleansing procedures and when they are advised.',
      },
      {
        title: 'Pranayama for Daily Health',
        description:
          'Simple breathing practices to support calm, energy, and daily stress management.',
      },
      {
        title: 'Ayurvedic Diet Tips',
        description:
          'Understanding Ahar-Vihar and eating mindfully according to season and digestion.',
      },
      {
        title: 'Managing Stress Naturally',
        description:
          'Lifestyle habits, sleep hygiene, and calming Ayurvedic routines for busy schedules.',
      },
      {
        title: 'Seasonal Detox Guide',
        description:
          'Adjusting food and routines gently with changing seasons (Ritucharya).',
      },
      {
        title: 'Morning Dinacharya Routine',
        description:
          'Foundational morning habits recommended in classical Ayurveda.',
      },
    ],
    seasonsTitle: 'Ayurveda Tips by Season',
    seasonsSubtitle: 'Ritucharya — Seasonal guidance for balanced living throughout the year',
    seasons: [
      {
        name: 'Summer (Grishma)',
        tips: [
          'Favor cooling, hydrating, and freshly prepared foods',
          'Stay well-hydrated with plain or lightly infused water',
          'Avoid overly spicy, salty, and fried meals',
          'Rest in cool shade during peak afternoon heat',
          'Practice gentle exercise early in the morning',
        ],
      },
      {
        name: 'Monsoon (Varsha)',
        tips: [
          'Eat light, warm, and freshly cooked food to support digestion',
          'Prefer boiled and cooled drinking water',
          'Avoid heavy, raw, or stale street foods',
          'Avoid sleeping during the daytime',
          'Keep living spaces dry and clean',
        ],
      },
      {
        name: 'Winter (Hemant/Shishir)',
        tips: [
          'Include warm, nourishing, wholesome foods suited to your digestion',
          'Practice regular Abhyanga (warm oil massage) before bathing',
          'Maintain consistent morning exercise and yoga',
          'Get adequate restful sleep',
        ],
      },
      {
        name: 'Spring (Vasant)',
        tips: [
          'Favor lighter, warm meals and seasonal vegetables',
          'Limit overly heavy, cold, or sugary foods',
          'Include regular physical activity and Pranayama',
          'Consult an Ayurvedic doctor before any cleansing therapy',
        ],
      },
    ],
    dinacharyaTitle: 'Dinacharya (Daily Routine)',
    dinacharyaSubtitle: 'A simple classical daily rhythm for balanced body, mind, and soul',
    dinacharyaSteps: [
      {
        time: 'Early Morning',
        title: 'Wake Before Sunrise',
        description: 'Starting the day calmly helps set a steady rhythm for digestion and focus.',
      },
      {
        time: 'Morning',
        title: 'Tongue Scraping & Oral Care',
        description: 'Gentle oral hygiene and warm water hydration to start the morning fresh.',
      },
      {
        time: 'Morning',
        title: 'Pranayama & Meditation',
        description: '15–20 minutes of calm breathing and mindfulness for mental clarity.',
      },
      {
        time: 'Morning',
        title: 'Exercise / Yoga',
        description: 'Moderate daily movement suited to your age, fitness, and Prakriti.',
      },
      {
        time: 'Morning',
        title: 'Abhyanga & Bath',
        description: 'Gentle warm oil massage followed by a warm bath as advised.',
      },
      {
        time: 'Breakfast',
        title: 'Wholesome Warm Meal',
        description: 'Fresh, balanced meals eaten calmly at regular times.',
      },
    ],
    youtubeCtaTitle: 'Subscribe to Our YouTube Channel',
    youtubeCtaSubtitle:
      'Follow wellness reels, pranayama tips, and lifestyle awareness videos from Dr. Bhushan Bhure.',
    subscribeNow: 'Visit YouTube Channel',
  },
  testimonials: {
    heroTitle: 'Patient Testimonials',
    heroSubtitle:
      'Patient feedback for Shri Avadhoot Ayurved Clinic & Panchakarma Center, Nashik — published only with written patient consent.',
    sectionTitle: 'Patient Reviews',
    sectionSubtitle: 'Real patient reviews will be published here once written consent is received',
    placeholderBadge: 'Placeholder',
    placeholderPending: '[Patient name, with written consent, to be added]',
    placeholderSlots: [
      {
        category: 'Panchakarma Consultation',
        note: '[Real patient review, with written consent, to be added]',
      },
      {
        category: 'Lifestyle & Diet Guidance',
        note: '[Real patient review, with written consent, to be added]',
      },
      {
        category: 'General Ayurvedic Care',
        note: '[Real patient review, with written consent, to be added]',
      },
    ],
    ethicsTitle: 'Patient Consent Notice:',
    ethicsText:
      'In accordance with medical ethics and advertising rules, patient reviews and video testimonials are only published after obtaining explicit written patient consent. No sample or unverified ratings are displayed. Individual results may vary.',
    videoTitle: 'Video Testimonials (Hidden Until Consented)',
    videoSubtitle:
      '[Real consented patient video testimonials to be added once written consent is obtained.]',
    googlePrompt: 'Check patient reviews directly on Google',
    googleButton: 'View Google Reviews',
    ctaTitle: 'Book a Consultation',
    ctaSubtitle:
      'Schedule an in-person consultation with Dr. Bhushan Bhure at our Dindori Road or Gangapur Road clinic in Nashik.',
  },
  blog: {
    heroTitle: 'Ayurveda Knowledge & Insights',
    heroSubtitle:
      'Explore awareness articles on Panchakarma, stress management, seasonal wellness, and daily habits.',
    allCategory: 'All',
    readMore: 'Read More',
    noResults: 'No articles found in this category.',
    ctaTitle: 'Have Questions About Ayurveda?',
    ctaSubtitle:
      'Consult with Dr. Bhushan Bhure to get personalised Ayurvedic guidance for your health.',
    backToBlog: 'Back to Blog',
    shareTitle: 'Share this article',
    relatedTitle: 'Related Articles',
    relatedSubtitle: 'Continue exploring Ayurvedic awareness',
    articleCtaTitle: 'Want to Learn More About Panchakarma?',
    articleCtaSubtitle:
      'Book a consultation with Dr. Bhushan Bhure to discuss suitable Ayurvedic care for your needs.',
    languageNote:
      'Note: Full blog articles are currently written in English and awaiting doctor review for Marathi/Hindi versions.',
  },
  faq: {
    heroTitle: 'Frequently Asked Questions',
    heroSubtitle:
      'Common awareness questions about Ayurvedic consultations and Panchakarma at our Nashik clinic.',
    sectionTitle: 'Common Questions',
    sectionSubtitle: 'Please consult Dr. Bhushan Bhure for advice tailored to your health',
    items: [
      {
        question: 'Is Panchakarma safe?',
        answer:
          'When planned and supervised by a qualified Ayurvedic physician after checking your health history and Prakriti, classical Panchakarma procedures are designed to be safe and tailored to your tolerance. Please discuss any existing health conditions with Dr. Bhure beforehand.',
      },
      {
        question: 'How long does Panchakarma treatment take?',
        answer:
          'Duration depends on your individual condition and the procedures recommended — typically ranging from a few days up to 1–3 weeks, including preparatory (Poorvakarma) and post-care phases.',
      },
      {
        question: 'Do I need to follow a special diet during treatment?',
        answer:
          'Yes. Light, warm, freshly cooked food (Pathya Ahara) is usually advised during Ayurvedic and Panchakarma care to support digestion and recovery.',
      },
      {
        question: 'Are there any side effects?',
        answer:
          'Mild temporary changes such as fatigue or shifts in appetite can occasionally happen during cleansing. The doctor monitors your response and adjusts care as needed. Report any discomfort immediately.',
      },
      {
        question: 'What should I bring for my first visit?',
        answer:
          'Please bring your recent medical reports, blood tests or scans, and a complete list of any medicines or supplements you are currently taking.',
      },
      {
        question: 'Can I combine Ayurvedic care with ongoing allopathic medicine?',
        answer:
          'Inform Dr. Bhure about all current medications. Never stop or change any prescribed medication without consulting your treating physicians.',
      },
      {
        question: 'Are online consultations available?',
        answer:
          'Yes, online consultations via WhatsApp can be requested for initial discussion, follow-ups, and diet/lifestyle guidance. In-clinic therapies such as Panchakarma require an in-person visit.',
      },
    ],
    stillQuestionsTitle: 'Still Have Questions?',
    stillQuestionsSubtitle:
      'Reach out to our clinic via phone or WhatsApp and we will be glad to assist you.',
    callPrefix: 'Call:',
    whatsappUs: 'WhatsApp Us',
    ctaTitle: 'Ready to Start Your Wellness Journey?',
    ctaSubtitle:
      'Book a consultation with Dr. Bhushan Bhure at our Dindori Road or Gangapur Road clinic.',
  },
  legal: {
    backHome: 'Back to Home',
    privacyDraftBadge: "Draft - to be reviewed by the clinic's lawyer",
    privacyTitle: 'Privacy Policy',
    privacyIntro:
      'This Privacy Policy explains what information you provide when using the appointment form on the Shri Avadhoot Ayurved Clinic & Panchakarma Center website.',
    privacyCollectTitle: '1. Information You Share',
    privacyCollectText:
      'When you fill out the appointment form, you enter your name, phone number, preferred clinic branch, preferred date and time, and your health concern or symptoms.',
    privacyWhatsAppTitle: '2. How It Is Sent',
    privacyWhatsAppText:
      'When you submit the form, your browser opens WhatsApp with a pre-filled message containing those details so they are sent directly from you to the clinic on WhatsApp to coordinate your appointment.',
    privacyStorageTitle: '3. No Website Database',
    privacyStorageText:
      'This website has no backend server or database and stores nothing. Your submitted appointment details are not saved, logged, or kept on the website.',
    privacyDeletionTitle: '4. Requesting Deletion of Your Details',
    privacyDeletionText:
      'Once you message the clinic on WhatsApp, your chat details remain in WhatsApp and the clinic’s phone/clinic records. You can contact the clinic at any time to ask for your details to be deleted.',
    privacyContactTitle: '5. Contact the Clinic',
    privacyContactText:
      'To ask questions about your details or request deletion, contact [CLINIC CONTACT NAME] at drbhurebhushan@rediffmail.com or call the clinic at',
    termsTitle: 'Terms of Use',
    termsDisclaimerTitle: 'Medical Disclaimer',
    termsDisclaimerText:
      'The information on this website is for awareness only and is not a substitute for medical advice. Please consult the doctor before starting any treatment. Results vary from person to person.',
    termsClinicTitle: 'Clinic & Registration Details',
    termsApptTitle: 'Appointments',
    termsApptText:
      'Submitting an appointment request initiates a WhatsApp message to the clinic desk. Appointment confirmation is subject to doctor availability at your chosen branch.',
    termsResultsTitle: 'Individual Variation',
    termsResultsText:
      'Ayurvedic care is personalised according to individual Prakriti and clinical evaluation. Results vary from person to person.',
  },
};
