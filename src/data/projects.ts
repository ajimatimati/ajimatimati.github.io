const base = import.meta.env.BASE_URL;

export interface MarqueeProject {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  description: string;
  stack: string[];
  image: string;
  alt: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const MARQUEE_PROJECTS: MarqueeProject[] = [
  {
    id: 'stemulus-live',
    title: 'STEMulus Kids Tech',
    image: `${base}projects/stemulus-live.webp`,
    alt: 'STEMulus Kids Tech live EdTech platform hero with 3D robotics scrub showcase',
  },
  {
    id: 'wetag',
    title: 'weTag Mobility & Real Estate',
    image: `${base}projects/wetag.webp`,
    alt: 'weTag Nigerian urban corridor carpooling and real estate co-ownership platform',
  },
  {
    id: 'kiposetou',
    title: "KiPoseTou' Menuiserie",
    image: `${base}projects/kiposetou.webp`,
    alt: "KiPoseTou' Menuiserie luxury bespoke architectural joinery landing page",
  },
  {
    id: 'vice-frame',
    title: 'Vice Frame Cover Studio',
    image: `${base}projects/vice-frame.webp`,
    alt: 'Vice Frame 100% offline multi-panel canvas cover art studio with painterly cel-ink shaders',
  },
  {
    id: 'toonhub',
    title: 'TOONHUB 3D Figurines',
    image: `${base}projects/toonhub.webp`,
    alt: 'TOONHUB 3D character figurines interactive storefront hero',
  },
  {
    id: 'stemulus-studio',
    title: 'STEMulus Robotics IDE',
    image: `${base}projects/stemulus-studio.webp`,
    alt: 'STEMulus Studio interactive Mars Rover block-to-Python coding simulation IDE',
  },
  {
    id: 'olamartin',
    title: 'OLa Martin AI Engine',
    image: `${base}projects/olamartin.webp`,
    alt: 'OLa Martin futuristic AI website and custom business email generator',
  },
  {
    id: 'interactive-lessons',
    title: 'STEMulus Interactive Learning Portal',
    image: `${base}projects/interactive-lessons.webp`,
    alt: 'STEMulus Interactive Coding Slide Decks portal with 7 tracks and 46 slide decks',
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'stemulus-live',
    name: 'STEMulus Kids Tech',
    description:
      'Production EdTech web platform serving families across the US, UK, Canada, and Nigeria — featuring scroll-driven 3D hardware visuals, Student/Tutor/Parent/Affiliate dashboards, and dynamic certificate verification.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Role Dashboards'],
    image: `${base}projects/stemulus-live.webp`,
    alt: 'STEMulus Kids Tech live production hero showing exploded 3D robotics visual and enrollment CTAs',
    liveUrl: 'https://stemuluskidstech.com/',
    repoUrl: 'https://github.com/ajimatimati/stemulus-web-platform',
  },
  {
    id: 'wetag',
    name: 'weTag',
    description:
      'Real-time Nigerian corridor carpooling, direct-landlord residences, and SPV real-estate co-ownership platform with live Naira fare estimation and 2 Hz spatial telemetry.',
    stack: ['React', 'TypeScript', 'Node.js', 'Leaflet', 'WebSockets'],
    image: `${base}projects/wetag.webp`,
    alt: 'weTag landing page showing the Live Naira Estimator and corridor carpool calculator',
    liveUrl: 'https://ajimatimati.github.io/wetag/',
    repoUrl: 'https://github.com/ajimatimati/wetag',
  },
  {
    id: 'kiposetou',
    name: "KiPoseTou' Menuiserie",
    description:
      'Architectural editorial web platform for bespoke French wood, PVC, and aluminium joinery — crafted with Cormorant Garamond typography, villa case showcases, and an 11-range filterable catalogue.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Editorial UI'],
    image: `${base}projects/kiposetou.webp`,
    alt: "KiPoseTou' Menuiserie dark obsidian and gold architectural hero showcase",
  },
  {
    id: 'stemulus-studio',
    name: 'STEMulus Studio & Interactive Portal',
    description:
      'Interactive coding workspace and live curriculum portal pairing a 60 FPS Mars Rover robotics simulator and dual Blocks/Python IDE with 7 live engineering tracks, 46 slide decks, and 322 knowledge quests.',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Canvas Simulation'],
    image: `${base}projects/stemulus-studio.webp`,
    alt: 'STEMulus Studio Mars Rover coding simulation IDE with telemetry log and mission checklist',
    liveUrl: 'https://ajimatimati.github.io/interactive-lessons/',
    repoUrl: 'https://github.com/ajimatimati/interactive-lessons',
  },
  {
    id: 'vice-frame',
    name: 'Vice Frame Cover Studio',
    description:
      '100% offline browser-based multi-panel graphic cover studio featuring interactive drag-to-pan photo cropping, real-time painterly cel-ink poster shaders, multi-aspect presets, and 1-click high-res PNG export.',
    stack: ['TypeScript', 'HTML5 Canvas', 'Image Shaders', 'Zero-Backend'],
    image: `${base}projects/vice-frame.webp`,
    alt: 'Vice Frame offline multi-panel neon cover studio workspace with shader controls',
    repoUrl: 'https://github.com/ajimatimati/vice-cover-art-studio',
  },
  {
    id: 'toonhub',
    name: 'TOONHUB',
    description:
      'Bold 3D character figurines storefront engineered with layered kinetic display typography, smooth Framer Motion showcase transitions, and razor-sharp product staging.',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion'],
    image: `${base}projects/toonhub.webp`,
    alt: 'TOONHUB terracotta and teal 3D character figurines interactive product hero',
  },
  {
    id: 'olamartin',
    name: 'OLa Martin',
    description:
      'Futuristic AI SaaS engine for instant 3D business websites and custom-domain email provisioning with live DNS handshake previews and an interactive configuration studio.',
    stack: ['React 19', 'TypeScript', 'Tailwind v4', 'GSAP', 'Framer Motion'],
    image: `${base}projects/olamartin.webp`,
    alt: 'OLa Martin AI SaaS dark neon hero for 3D website and custom domain business email synthesis',
  },
  {
    id: 'errand-global',
    name: 'Errand Global Real Estate',
    description:
      'Full-stack Ibadan real estate investment portal with verified property listings, dynamic multi-filter search, consultation booking, and a Supabase-powered admin dashboard.',
    stack: ['JavaScript', 'Supabase', 'SQL', 'Responsive UI'],
    image: `${base}projects/errand-global.webp`,
    alt: 'Errand Global Real Estate navy and gold hero showcasing verified properties in Ibadan',
  },
];
