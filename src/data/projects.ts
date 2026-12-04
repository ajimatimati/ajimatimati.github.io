const base = import.meta.env.BASE_URL;

export interface MarqueeProject {
  id: string;
  title: string;
  video: string;
  poster: string;
  alt: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  description: string;
  stack: string[];
  video: string;
  poster: string;
  alt: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const MARQUEE_PROJECTS: MarqueeProject[] = [
  {
    id: 'sore',
    title: 'ṢỌRẸ́ — Yoruba Fashion Maison',
    video: `${base}videos/sore.mp4`,
    poster: `${base}projects/sore.webp`,
    alt: 'ṢỌRẸ́ ready-to-wear Yoruba fashion maison editorial lookbook motion hero',
  },
  {
    id: 'pagestack',
    title: 'PageStack — 3D Monograph Bookstore',
    video: `${base}videos/pagestack.mp4`,
    poster: `${base}projects/pagestack.webp`,
    alt: 'PageStack interactive 3D floating orbital book globe and dual-currency bookstore',
  },
  {
    id: 'stemulus-kids-tech',
    title: 'STEMulus Kids Tech',
    video: `${base}videos/stemulus.mp4`,
    poster: `${base}projects/stemulus.webp`,
    alt: 'STEMulus Kids Tech live platform showcasing interactive 3D robot assembly hero and curriculum sections',
  },
  {
    id: 'incognicare',
    title: 'IncogniCare — Private Telehealth PWA',
    video: `${base}videos/incognicare.mp4`,
    poster: `${base}projects/incognicare.webp`,
    alt: 'IncogniCare confidential telehealth platform with live biometric privacy telemetry',
  },
  {
    id: 'wetag',
    title: 'weTag — Mobility & Property Tech',
    video: `${base}videos/wetag.mp4`,
    poster: `${base}projects/wetag.webp`,
    alt: 'weTag Nigerian corridor carpooling, verified housing, and SPV co-ownership platform',
  },
  {
    id: 'cubani',
    title: 'CUBANI — Culinary & Baking Institute',
    video: `${base}videos/cubani.mp4`,
    poster: `${base}projects/cubani.webp`,
    alt: 'CUBANI Culinary, Baking and Nutrition Institute cinematic gallery platform',
  },
  {
    id: 'errand-global',
    title: 'Errand Global Real Estate',
    video: `${base}videos/errand-global.mp4`,
    poster: `${base}projects/errand-global.webp`,
    alt: 'Errand Global Real Estate architectural property investment platform in Ibadan',
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'sore',
    name: 'ṢỌRẸ́',
    description:
      'Luxury ready-to-wear Yoruba fashion maison celebrating Abeokuta Adire craftsmanship, sculptural editorial lookbooks, and private Lagos studio fittings.',
    stack: ['Editorial Commerce', 'Motion Lookbook', 'Responsive UI'],
    video: `${base}videos/sore.mp4`,
    poster: `${base}projects/sore.webp`,
    alt: 'ṢỌRẸ́ Nigerian fashion maison motion hero showcasing Adire couture volumes',
    liveUrl: 'https://sore.ellomas.com/',
  },
  {
    id: 'pagestack',
    name: 'PageStack',
    description:
      'Curated digital monograph bookstore engineered around a live interactive 3D floating orbital book globe, shelf scrubber, and instant dual-currency NGN / USD checkout.',
    stack: ['Interactive 3D UI', 'JavaScript', 'Dual Currency', 'Editorial Systems'],
    video: `${base}videos/pagestack.mp4`,
    poster: `${base}projects/pagestack.webp`,
    alt: 'PageStack 3D floating monograph globe rotating in real time',
    liveUrl: 'https://pagestack.netlify.app/',
  },
  {
    id: 'stemulus-kids-tech',
    name: 'STEMulus Kids Tech',
    description:
      'Live 1-on-1 online coding, robotics, and AI mentorship platform for kids aged 5–17 — featuring a scroll-reactive 3D assembling robot hero, interactive curriculum carousel, and student project showcase.',
    stack: ['Motion Architecture', '3D Video Scrub', 'Curriculum UI', 'Brand Systems'],
    video: `${base}videos/stemulus.mp4`,
    poster: `${base}projects/stemulus.webp`,
    alt: 'STEMulus Kids Tech live platform showcasing interactive 3D robot assembly hero and curriculum sections',
    liveUrl: 'https://stemuluskidstech.com/',
    repoUrl: 'https://github.com/ajimatimati/stemulus-web-platform',
  },
  {
    id: 'incognicare',
    name: 'IncogniCare',
    description:
      'Privacy-first digital healthcare PWA built on stateless hashed-PIN identity, encrypted specialist consultations, real-time clinical telemetry, and discreet unmarked pharmacy fulfillment.',
    stack: ['PWA Architecture', 'Canvas Telemetry', 'Stateless Auth', 'HealthTech'],
    video: `${base}videos/incognicare.mp4`,
    poster: `${base}projects/incognicare.webp`,
    alt: 'IncogniCare calm dark-clinical motion hero with rotating privacy enclave rings',
    liveUrl: 'https://ajimatimati.github.io/incognicare/',
    repoUrl: 'https://github.com/ajimatimati/IncorgniHealth',
  },
  {
    id: 'wetag',
    name: 'weTag',
    description:
      'Mobility, verified direct-landlord housing, and trustee-backed SPV property co-ownership platform built for Ibadan, Lagos, and Abuja with live Shapley Naira fare estimation and corridor telemetry.',
    stack: ['React', 'TypeScript', 'Canvas Telemetry', 'PropTech & Mobility'],
    video: `${base}videos/wetag.mp4`,
    poster: `${base}projects/wetag.webp`,
    alt: 'weTag architectural motion hero with live Naira corridor estimator and vector map',
    liveUrl: 'https://ajimatimati.github.io/wetag/',
    repoUrl: 'https://github.com/ajimatimati/wetag',
  },
  {
    id: 'cubani',
    name: 'CUBANI',
    description:
      'Culinary, artisanal baking, and clinical nutrition institute crafted as a slow-motion chiaroscuro gallery experience with interactive discipline ateliers and structured cohort admissions.',
    stack: ['Editorial Motion', 'Canvas Atmosphere', 'Brand Identity', 'Admissions UI'],
    video: `${base}videos/cubani.mp4`,
    poster: `${base}projects/cubani.webp`,
    alt: 'CUBANI Culinary, Baking and Nutrition Institute cinematic hero with artisan photography',
    liveUrl: 'https://ajimatimati.github.io/cubani/',
  },
  {
    id: 'errand-global',
    name: 'Errand Global Real Estate',
    description:
      'Architectural Ibadan real estate investment platform featuring continuous estate showcase choreography, verified C-of-O title transparency, filterable listings, and site inspection scheduling.',
    stack: ['JavaScript', 'Supabase', 'Architectural UI', 'Property Filtering'],
    video: `${base}videos/errand-global.mp4`,
    poster: `${base}projects/errand-global.webp`,
    alt: 'Errand Global Real Estate architectural cross-dissolve motion hero',
    liveUrl: 'https://ajimatimati.github.io/errand-global/',
  },
];
