export type ProjectCategory = 'All' | 'Games & Interactive' | 'AI & ML' | 'Full-Stack & Web';

export type ModelPreset = 'torusKnot' | 'icosahedron' | 'octahedron' | 'dnaHelix' | 'cyberCube' | 'orbitalRings';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  longDescription: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  githubUrl: string;
  liveUrl: string;
  accentColor: string;
  secondaryColor: string;
  modelPreset: ModelPreset;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Web & Tools' | 'Core Concepts';
  level: number;
  years: string;
  color: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  resume: string;
  email: string;
  phone: string;
}

export const DEVELOPER_PROFILE = {
  name: 'Kush Radadiya',
  handle: '@kushradadiya',
  avatar: 'https://github.com/kushradadiya.png?size=460',
  title: 'MCA Student | Aspiring Software Developer',
  roles: [
    'Software Developer',
    'React.js & Frontend Builder',
    'Python & AI/ML Enthusiast',
    'MCA Final Year Student',
  ],
  location: 'Ahmedabad, Gujarat, India',
  availability: 'Seeking Full-Time Role in IT Services Industry',
  bio: 'I am Kush Radadiya, a motivated and detail-oriented Software Developer and Computer Applications graduate with proven experience seeking a full-time role in the IT Services industry. Skilled in React.js, JavaScript, Python, Core Java, C/C++, HTML, CSS, Tailwind CSS, Vite, and Firebase.',
  languagesSpoken: ['English', 'Hindi', 'Gujarati'],
  stats: [
    { label: 'BCA CGPA', value: 8.56, suffix: '' },
    { label: 'Degree', value: 'MCA', suffix: '' },
    { label: 'Core Skills', value: 12, suffix: '+' },
    { label: 'Languages', value: 3, suffix: '' },
  ],
  socials: {
    github: 'https://github.com/kushradadiya',
    linkedin: 'https://www.linkedin.com/in/kush-radadiya-02b827269/',
    resume: '/resume.pdf',
    email: 'kushradadiya234@gmail.com',
    phone: '9313025336',
  } satisfies SocialLinks,
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jetops-arena',
    title: 'JetOps Arena',
    subtitle: 'Browser Action Game • Cloudflare Workers',
    category: 'Games & Interactive',
    description:
      'Fast-paced browser-based aerial combat & arena game deployed on Cloudflare Workers edge network.',
    longDescription:
      'Built and deployed JetOps Arena as an interactive, responsive web game hosted on Cloudflare Workers for low-latency global delivery, smooth gameplay loops, and instant browser play on desktop and mobile.',
    tech: ['JavaScript', 'HTML5', 'CSS3', 'Cloudflare Workers', 'Game Logic'],
    metrics: [
      { label: 'Hosting', value: 'CF Workers' },
      { label: 'Platform', value: 'Web & Mobile' },
      { label: 'Status', value: 'Live' },
    ],
    githubUrl: 'https://github.com/kushradadiya/jetops-arena',
    liveUrl: 'https://jetopsarena.kushradadiya.workers.dev',
    accentColor: '#f59e0b',
    secondaryColor: '#ef4444',
    modelPreset: 'orbitalRings',
    featured: true,
  },
  {
    id: 'ludo-royale',
    title: 'Ludo Royale',
    subtitle: 'Interactive Board Game • Cloudflare Workers',
    category: 'Games & Interactive',
    description:
      'Modern digital Ludo board game with turn-based mechanics, responsive board UI, and edge deployment.',
    longDescription:
      'Engineered Ludo Royale with interactive dice & token state management, clean responsive board styling for mobile and desktop screens, and global edge hosting on Cloudflare Workers.',
    tech: ['JavaScript', 'React / Web UI', 'CSS3', 'Cloudflare Workers', 'State Logic'],
    metrics: [
      { label: 'Hosting', value: 'CF Workers' },
      { label: 'Genre', value: 'Board Game' },
      { label: 'Status', value: 'Live' },
    ],
    githubUrl: 'https://github.com/kushradadiya/ludo-royale',
    liveUrl: 'https://ludo-royale.kushradadiya.workers.dev',
    accentColor: '#a855f7',
    secondaryColor: '#22d3ee',
    modelPreset: 'octahedron',
    featured: true,
  },
  {
    id: 'disease-prediction-ai',
    title: 'Disease Prediction System using AI/ML',
    subtitle: 'Random Forest | Three.js 3D | Clinical Triage | CF Workers',
    category: 'AI & ML',
    description:
      '3D AI/ML disease prediction & clinical triage platform across 30 conditions with live vitals modifiers, deployed on Cloudflare.',
    longDescription:
      'Built and deployed MedPredict AI—a 3D Disease Prediction & Clinical Triage platform featuring interactive 3D DNA, Neural & Molecular models (Three.js), ensemble Random Forest symptom scoring across 30 diseases, live vitals risk modifiers (Temp, HR, SpO2), a 30-disease encyclopedia, diagnostic history, and JSON/print export on Cloudflare Workers.',
    tech: ['Python', 'Random Forest', 'React.js', 'Three.js', 'Cloudflare Workers'],
    metrics: [
      { label: 'Hosting', value: 'CF Workers' },
      { label: 'Diseases', value: '30+' },
      { label: 'Status', value: 'Live' },
    ],
    githubUrl: 'https://github.com/kushradadiya/disease-prediction',
    liveUrl: 'https://medpredict-ai.kushradadiya.workers.dev',
    accentColor: '#22d3ee',
    secondaryColor: '#8b5cf6',
    modelPreset: 'dnaHelix',
    featured: true,
  },
  {
    id: 'physio-hospital-ms',
    title: 'Physiotherapy Hospital Management System',
    subtitle: 'React.js | Three.js 3D | Tailwind | Firebase | CF Workers',
    category: 'Full-Stack & Web',
    description:
      'Full-stack physiotherapy clinic & 3D biomechanical rehab platform deployed on Cloudflare Workers with real-time tracking.',
    longDescription:
      'Built and deployed a physiotherapy hospital management system featuring interactive 3D Spine, Joint ROM & Electrotherapy models (Three.js), Framer Motion animations, patient recovery & mobility tracking, appointment scheduling, Firebase/cloud sync, and CSV/print billing on Cloudflare Workers.',
    tech: ['React.js', 'Three.js', 'Framer Motion', 'Cloudflare Workers', 'Firebase'],
    metrics: [
      { label: 'Hosting', value: 'CF Workers' },
      { label: '3D Models', value: 'Spine & ROM' },
      { label: 'Status', value: 'Live' },
    ],
    githubUrl: 'https://github.com/kushradadiya/physiocare-hospital',
    liveUrl: 'https://physiocare-hospital.kushradadiya.workers.dev',
    accentColor: '#10b981',
    secondaryColor: '#22d3ee',
    modelPreset: 'cyberCube',
    featured: true,
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'React.js & JavaScript',
    category: 'Web & Tools',
    level: 92,
    years: 'Web Tech',
    color: '#22d3ee',
    description: 'Component-based UI architecture, state management, and modern ES6+ JavaScript.',
  },
  {
    name: 'HTML, CSS & Tailwind CSS',
    category: 'Web & Tools',
    level: 94,
    years: 'Frontend',
    color: '#38bdf8',
    description: 'Responsive mobile-first layouts, utility-first styling, and clean UI design.',
  },
  {
    name: 'Vite & Firebase',
    category: 'Web & Tools',
    level: 88,
    years: 'Tools & Cloud',
    color: '#f59e0b',
    description: 'Fast Vite build tooling, Firebase cloud storage, real-time sync, auth, and security.',
  },
  {
    name: 'Python & Machine Learning',
    category: 'Languages',
    level: 89,
    years: 'AI / ML',
    color: '#a855f7',
    description: 'Python scripting and Machine Learning with the Random Forest algorithm.',
  },
  {
    name: 'Core Java',
    category: 'Languages',
    level: 87,
    years: 'OOP',
    color: '#ec4899',
    description: 'Object-Oriented Programming, data structures, and backend problem solving.',
  },
  {
    name: 'C & C++',
    category: 'Languages',
    level: 85,
    years: 'Systems',
    color: '#818cf8',
    description: 'Strong programming fundamentals, memory concepts, and algorithmic thinking.',
  },
  {
    name: 'SQL & Databases',
    category: 'Languages',
    level: 86,
    years: 'Database',
    color: '#10b981',
    description: 'Relational database querying, schema design, and structured data management.',
  },
  {
    name: 'OOP & Problem Solving',
    category: 'Core Concepts',
    level: 90,
    years: 'Core CS',
    color: '#34d399',
    description: 'Object-Oriented Programming, Frontend Development, and analytical problem solving.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'edu-mca',
    role: 'Master of Computer Applications (MCA) — Final Year',
    company: 'Silver Oak University',
    period: 'Final Year (Current)',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Advancing software engineering, machine learning, and full-stack web application development skills while building real-world projects.',
    highlights: [
      'Delivered a Disease Prediction System using AI/ML and the Random Forest algorithm.',
      'Built a Physiotherapy Hospital Management System with React.js, Vite, Tailwind CSS, and Firebase.',
      'Seeking a full-time Software Developer role in the IT Services industry.',
    ],
    stack: ['React.js', 'Python', 'Machine Learning', 'Firebase', 'Tailwind CSS'],
  },
  {
    id: 'edu-bca',
    role: 'Bachelor of Computer Applications (BCA) — CGPA: 8.56',
    company: 'Silver Oak University',
    period: 'Graduated (8.56 CGPA)',
    location: 'Ahmedabad, Gujarat',
    summary:
      'Built a strong foundation in computer science, programming languages, databases, and object-oriented software design.',
    highlights: [
      'Achieved 8.56 CGPA with strong academic performance across core computer science subjects.',
      'Mastered C, C++, Core Java, Python, SQL, HTML, CSS, and JavaScript.',
    ],
    stack: ['C', 'C++', 'Core Java', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
];
