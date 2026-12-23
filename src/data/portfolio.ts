export type ProjectCategory = 'live' | 'fullstack';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  role: string;
  liveUrl?: string;
  repoUrl: string;
  coverImage: string;
  gallery?: string[];
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
}

export const PROFILE = {
  name: 'Prathamesh Deshmukh',
  fullName: 'Prathamesh Deshmukh',
  handle: 'parthameshdeshmukh',
  domain: 'prathameshdev.in',
  role: 'Frontend & Full-Stack Developer',
  location: 'Mumbai, Maharashtra',
  airportCode: 'BOM',
  email: 'prathameshdeshmukh480@gmail.com',
  phone: '+91 9321284257',
  githubUrl: 'https://github.com/parthameshdeshmukh',
  linkedinUrl: 'https://www.linkedin.com/in/prathamesh-deshmukh-297a81259/',
  resumePath: '/assets/Prathamesh_Deshmukh_Resume.pdf',
  resumeFilename: 'Prathamesh_Deshmukh_Resume.pdf',
  profileImage: '/assets/profile.jpg',
  web3formsKey: 'd6a1036d-fe66-4183-8a93-c1ef5002a674',
  experience: [
    {
      role: 'Jr. Website Developer Intern — AI Recruitment Automation',
      company: 'JP IT Staffing',
      mode: 'Remote',
      period: 'Mar 2026 – Jun 2026',
      points: [
        'Developed and maintained responsive web interfaces using HTML, CSS, JavaScript, React.js, and TypeScript.',
        'Built an automation platform managing candidates, job descriptions, recruiters, and recruitment workflows.',
        'Implemented Node.js REST APIs and LinkedIn data extraction pipelines powered by Playwright.',
        'Integrated AI-based ATS resume generation and automated personalized recruiter outreach emails.',
      ],
    },
  ],
  education: [
    {
      degree: 'B.E. in Computer Engineering',
      institution: 'Chhatrapati Shivaji Maharaj Institute of Technology, University of Mumbai',
      period: '2026 · 7.0 CGPA',
      note: 'Final-year project: 1Shift Down — full-stack used car marketplace & PDI consultancy platform.',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Maharashtra State Board — Science Stream',
      period: '2022',
      note: 'Foundational coursework in Physics, Chemistry, and Mathematics.',
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Maharashtra State Board',
      period: '2020 · 76%',
      note: 'Strong analytical and academic groundwork.',
    },
  ],
};

// Curated top 6 projects — focused & high-signal
export const PROJECTS: ProjectItem[] = [
  {
    id: 'fiio-jd1',
    index: '01',
    title: 'FiiO JD1 — IEM Scrollytelling',
    tagline: 'Mechanical exploded-view product reveal engineered for smooth scroll.',
    category: 'live',
    categoryLabel: 'Live Site · Motion',
    year: '2026',
    role: 'Design Engineering & Motion',
    liveUrl: 'https://music.prathameshdev.in/',
    repoUrl: 'https://github.com/parthameshdeshmukh/iemExplode',
    coverImage: '/assets/projects/fiio-jd1.jpg',
    summary:
      'An Apple-grade interactive product landing page for the FiiO JD1 Dynamic In-Ear Monitors. Scrolling physically separates faceplates, acoustic chambers, driver coils, and housings in a high-DPI HTML5 Canvas mechanical explosion.',
    challenge:
      'Delivering cinema-grade frame-by-frame hardware disassembly on the web without frame drops, layout shifts, or blurry assets across retina displays.',
    solution:
      'Architected a sticky viewport Canvas scrollytelling engine synced 1-to-1 with Framer Motion scroll progress, paired with devicePixelRatio scaling and symmetrical 180° deconstruction.',
    highlights: [
      'Hardware-accelerated HTML5 Canvas frame scrubbing synced with scroll',
      'Retina HiDPI scaling with responsive sticky pin architecture',
      'Symmetrical acoustic chamber & driver reveal choreography',
      'Minimal audiophile editorial typography on matte obsidian staging',
    ],
    stack: ['Next.js 14', 'TypeScript', 'HTML5 Canvas', 'Framer Motion', 'Tailwind CSS'],
    metrics: [
      { label: 'Frame Target', value: '60 FPS' },
      { label: 'Reveal Mode', value: 'Scroll 1:1' },
      { label: 'Hosting', value: 'Custom Domain' },
    ],
  },
  {
    id: 'css-visualizer',
    index: '02',
    title: 'CSS Learning Playground',
    tagline: 'Interactive visual lab to master Flexbox, Grid, Positioning & Z-Index live.',
    category: 'live',
    categoryLabel: 'Live Site · DevTool',
    year: '2025',
    role: 'Full-Stack & UI Architecture',
    liveUrl: 'https://css-visualizer-nine.vercel.app/',
    repoUrl: 'https://github.com/parthameshdeshmukh/CSS-Learning-Playground',
    coverImage: '/assets/projects/css-visualizer.jpg',
    summary:
      'An interactive CSS learning platform featuring real-time visualizations for Flexbox, CSS Grid, Positioning, and Z-Index concepts — built with modular React components and live state updates.',
    challenge:
      'Abstract layout rules like axis alignment, stacking contexts, and grid tracks are hard to grasp purely from static text tutorials.',
    solution:
      'Created reusable React control panels wired to instant CSS preview stages, backed by an Express.js + WebSocket server for real-time communication.',
    highlights: [
      'Real-time Flexbox, Grid, Positioning & Z-Index visualizations',
      'Reusable React components with state-driven UI updates',
      'Express.js backend integrated with WebSockets',
      'Live deployed on Vercel with clean Tailwind styling',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Express.js', 'WebSockets'],
    metrics: [
      { label: 'Core Labs', value: '4+ Modules' },
      { label: 'Feedback', value: 'Real-Time' },
      { label: 'Deployment', value: 'Vercel' },
    ],
  },
  {
    id: 'srikem-labs',
    index: '03',
    title: 'Srikem Laboratories',
    tagline: 'Corporate pharma redesign serving Active Pharmaceutical Ingredients to 40+ countries.',
    category: 'live',
    categoryLabel: 'Live Site · Client',
    year: '2026',
    role: 'Lead Frontend & Redesign',
    liveUrl: 'https://srikem-web.vercel.app/',
    repoUrl: 'https://github.com/parthameshdeshmukh/Srikem-s',
    coverImage: '/assets/projects/srikem.jpg',
    summary:
      'A ground-up corporate web redesign for Srikem Laboratories Pvt. Ltd. (founded 1994), migrating from legacy WordPress to a fast, SEO-focused Next.js 15 statically generated application.',
    challenge:
      'Modernizing a heritage pharma manufacturer’s web presence with scientific credibility, clear global export reach, and crisp performance.',
    solution:
      'Rebuilt with Next.js 15 App Router SSG, Instrument Serif + Plus Jakarta Sans typography, Framer Motion, and an interactive Natural Earth vector map built with d3-geo.',
    highlights: [
      'Migrated legacy WordPress into fast Next.js 15 static site generation',
      'Custom d3-geo & topojson world map covering 40+ export markets',
      'Reduced-motion-safe Framer Motion choreography',
      'High-contrast editorial typography & structured SEO metadata',
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'd3-geo'],
    metrics: [
      { label: 'Export Reach', value: '40+ Countries' },
      { label: 'Rendering', value: 'App Router SSG' },
      { label: 'Heritage', value: 'Est. 1994' },
    ],
  },
  {
    id: 'discover-japan',
    index: '04',
    title: 'Discover Japan',
    tagline: 'Luxury editorial travel showcase — ancient shrines meet neon skylines.',
    category: 'live',
    categoryLabel: 'Live Site · Editorial',
    year: '2026',
    role: 'Creative Frontend & Art Direction',
    liveUrl: 'https://assignment-css-lemon.vercel.app/',
    repoUrl: 'https://github.com/parthameshdeshmukh/assignment-css',
    coverImage: '/assets/projects/discover-japan.jpg',
    summary:
      'An atmospheric luxury travel landing page celebrating the blend of ancient Kyoto shrines, serene mountain sanctuaries, and neon-lit cityscapes with curated itineraries and responsive CSS craft.',
    challenge:
      'Delivering magazine-caliber visual storytelling, spacing discipline, and smooth polish using pure frontend fundamentals.',
    solution:
      'Engineered an editorial layout with responsive CSS grids, flexible travel package sections, and layered photography depth.',
    highlights: [
      'Editorial pacing balancing serene heritage & modern city energy',
      'Flexible travel package comparison & luxury concierge sections',
      'Clean semantic HTML & modern responsive CSS architecture',
      'Fast, dependency-free load deployed on Vercel',
    ],
    stack: ['HTML5', 'Modern CSS', 'Responsive Grid', 'Editorial UI'],
    metrics: [
      { label: 'Focus', value: 'CSS Craft' },
      { label: 'Style', value: 'Editorial Luxury' },
      { label: 'Deployment', value: 'Vercel' },
    ],
  },
  {
    id: '1shift-down',
    index: '05',
    title: '1Shift Down',
    tagline: 'Full-stack used car marketplace & PDI consultancy with JWT multi-role access.',
    category: 'fullstack',
    categoryLabel: 'Full-Stack · Capstone',
    year: '2026',
    role: 'Creator & Full-Stack Developer',
    repoUrl: 'https://github.com/parthameshdeshmukh/1shiftDown',
    coverImage: '/assets/1shift_down/img13.jpg',
    gallery: [
      '/assets/1shift_down/img13.jpg',
      '/assets/1shift_down/img22.jpg',
      '/assets/1shift_down/img16.jpg',
      '/assets/1shift_down/img4.jpg',
      '/assets/1shift_down/img10.jpg',
    ],
    summary:
      'Final-year engineering project bringing transparency to India’s pre-owned car market. Combines a dynamic vehicle marketplace, match-score consultancy, and hybrid Pre-Delivery Inspection (PDI) booking.',
    challenge:
      'Used-car buyers face opaque histories while sellers and inspectors need clean multi-role workflows across listings and bookings.',
    solution:
      'Built a responsive React.js + Tailwind frontend backed by Node.js, Express, MongoDB, RESTful APIs, and JWT role-based access control.',
    highlights: [
      'RESTful APIs for user, vehicle listing, and marketplace operations',
      'JWT-based authentication with role-based access across user types',
      'MongoDB data modeling for users, listings, and inspection bookings',
      'Dynamic multi-facet filters & 60/90+ point PDI inspection tiers',
    ],
    stack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    metrics: [
      { label: 'PDI Tiers', value: '60 / 90+ Pt' },
      { label: 'Auth', value: 'Multi-Role JWT' },
      { label: 'Scope', value: 'Major Project' },
    ],
  },
  {
    id: 'certdapp',
    index: '06',
    title: 'CertDapp — Blockchain Credentials',
    tagline: 'Tamper-proof certificate issuance & QR verification DApp on Ethereum Sepolia.',
    category: 'fullstack',
    categoryLabel: 'Web3 · Smart Contract',
    year: '2026',
    role: 'Team H2edge · CodeAutomata',
    repoUrl: 'https://github.com/parthameshdeshmukh/team_H2edge_codeautomata',
    coverImage: '/assets/projects/certdapp.jpg',
    summary:
      'A decentralized credential issuance and verification platform built by Team H2edge for CodeAutomata. Enables authorized issuers to mint tamper-proof certificates on Ethereum Sepolia (Solidity Cert.sol) with QR code verification, PDF generation, bulk Excel uploads, and automated email delivery.',
    challenge:
      'Paper and standard PDF certificates are trivially forged and slow for recruiters or institutions to authenticate across organizations.',
    solution:
      'Paired a Solidity smart contract (Cert.sol) connected via Ethers.js v6 and MetaMask with a React + Tailwind frontend offering single/bulk Excel issuance, scannable QR verification, jsPDF exports, and EmailJS delivery.',
    highlights: [
      'On-chain certificate issuance & lookup via Solidity (Cert.sol) on Ethereum Sepolia',
      'MetaMask wallet auth & Ethers.js v6 smart contract integration for admin-only minting',
      'QR code generation & live camera verification using react-qr-code and html5-qrcode',
      'Bulk Excel (xlsx) batch issuing, PDF export (jsPDF / html2canvas), and EmailJS dispatch',
    ],
    stack: ['React', 'Solidity', 'Ethers.js v6', 'MetaMask', 'Tailwind CSS', 'QR / PDF'],
    metrics: [
      { label: 'Network', value: 'Sepolia' },
      { label: 'Contract', value: 'Cert.sol' },
      { label: 'Build', value: 'Hackathon' },
    ],
  },
];

export { TORQUE_ARTICLES } from './torqueTalk';
export type { TorqueArticle } from './torqueTalk';

export const CAPABILITIES = [
  {
    id: '01',
    title: 'Frontend Systems',
    subtitle: 'Interfaces built to feel crisp',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5 / CSS3', 'React Hooks', 'Context API'],
  },
  {
    id: '02',
    title: 'Backend & Data',
    subtitle: 'Clean APIs & reliable storage',
    items: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'MongoDB', 'PostgreSQL', 'SQL / Oracle', 'JWT Auth'],
  },
  {
    id: '03',
    title: 'Automation & AI',
    subtitle: 'Real-world workflow engineering',
    items: ['Playwright', 'Puppeteer', 'Data Extraction', 'AI Resume Pipelines', 'Email Automation', 'Core Java', 'Python (Basic)'],
  },
  {
    id: '04',
    title: 'Tools & Foundations',
    subtitle: 'Engineering discipline',
    items: ['Git & GitHub', 'Vite', 'Postman', 'VS Code', 'OOP', 'Data Structures', 'API Integration', 'Responsive UI'],
  },
];

export const MARQUEE_ITEMS = [
  'REACT.JS',
  'NEXT.JS',
  'TYPESCRIPT',
  'JAVASCRIPT ES6+',
  'TAILWIND CSS',
  'NODE.JS',
  'EXPRESS.JS',
  'MONGODB',
  'POSTGRESQL',
  'PLAYWRIGHT',
  'JWT AUTH',
  'FRAMER MOTION',
];
