import jetbiteImg from '../assets/images/jetbite.jpg';
import weatherImg from '../assets/images/weather.jpg';
import calculatorImg from '../assets/images/calculator.jpg';
import profileImg from '../assets/images/profile.png';
import flickoraImg from '../assets/images/flickoraImg.jpg';

export type SkillCategory =
  | 'All'
  | 'Frontend'
  | 'Backend & Java'
  | 'Databases'
  | 'Tools & Core';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  glyph: string;
  accent: 'purple' | 'sky';
  summary: string;
}

export type ProjectCategory =
  | 'All'
  | 'React & Frontend'
  | 'Java & Backend'
  | 'Full-Stack & Web';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  highlights: string[];
  stack: string[];
  image?: string;
  previewType?: 'desk-master' | 'faq-admin';
  liveUrl?: string;
  githubUrl?: string;
  isInternal?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  durationBadge: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  metric: string;
  kind: 'degree' | 'certification' | 'leadership';
  description: string;
}

export const PROFILE = {
  firstName: 'Sarankumar',
  fullName: 'Sarankumar M',
  brand: 'Saran.dev',
  email: 'sarankumar2603@gmail.com',
  phone: '+91 90946 56457',
  location: 'Tiruppur, Tamil Nadu, India',
  resumeUrl: '/saran-resume.pdf',
  portrait: profileImg,
  availability: 'Open to Frontend, Backend & Full-Stack Roles',
  headlineTagline: 'Building modern, responsive, and meaningful web experiences.',
  heroDescription:
    'Web Developer with hands-on industry experience in PHP and full-stack web applications, now crafting scalable React.js interfaces and modular Java backend solutions.',
  roles: [
    'React.js Developer',
    'Java Developer',
    'Frontend Developer',
    'Full-Stack Developer',
  ],
  socials: {
    github: 'https://github.com/Sa-ran23',
    linkedin: 'https://www.linkedin.com/in/saran-kumar-2603s',
    leetcode: 'https://leetcode.com/u/sarankumarM/',
    x: 'https://x.com/DevilSaran2',
    instagram: 'https://www.instagram.com/s__ran_',
  },
  languages: [
    { name: 'Tamil', level: 'Native', percent: 100 },
    { name: 'English', level: 'Intermediate', percent: 72 },
  ],
  aboutParagraphs: [
    'I am Sarankumar M, a Bachelor of Computer Applications (BCA) graduate from Erode Arts and Science College (Bharathiar University) with a passion for building clean, practical, and user-centered software.',
    'I began my professional career as a Junior PHP Developer at AV7 SCM HO, contributing to both front-end development and back-end SQL operations for internal business applications. Later, I enhanced my technical skills by completing the Junior Software Developer program at CADD Technologies under the Vetri Nichayam Government Scheme, achieving a score of 93%.',
    'Today, I work on freelance frontend projects with React.js and Tailwind CSS while deepening my expertise in Core Java, Node.js, and full-stack architecture — always excited to solve real-world problems and grow alongside collaborative engineering teams.',
  ],
};

export const SKILLS: SkillItem[] = [
  {
    name: 'React.js',
    category: 'Frontend',
    glyph: 'Rx',
    accent: 'sky',
    summary: 'Component-based UIs, hooks & state-driven web apps',
  },
  {
    name: 'Java (Core)',
    category: 'Backend & Java',
    glyph: 'Jv',
    accent: 'purple',
    summary: 'OOP, modular CRUD systems & backend problem solving',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Frontend',
    glyph: 'JS',
    accent: 'sky',
    summary: 'Async REST integration, DOM logic & interactive UX',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    glyph: 'Tw',
    accent: 'sky',
    summary: 'Responsive utility-first design systems',
  },
  {
    name: 'Redux Toolkit',
    category: 'Frontend',
    glyph: 'Rd',
    accent: 'purple',
    summary: 'Predictable client state & cart/order workflows',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Frontend',
    glyph: '</>',
    accent: 'sky',
    summary: 'Semantic markup, accessibility & modern layouts',
  },
  {
    name: 'PHP',
    category: 'Backend & Java',
    glyph: 'PHP',
    accent: 'purple',
    summary: 'Production full-stack internal company applications',
  },
  {
    name: 'Node.js',
    category: 'Backend & Java',
    glyph: 'Nd',
    accent: 'sky',
    summary: 'Server-side JavaScript & REST API services',
  },
  {
    name: 'REST APIs',
    category: 'Backend & Java',
    glyph: 'API',
    accent: 'purple',
    summary: 'Real-time data fetching, JSON integration & error handling',
  },
  {
    name: 'MySQL & SQL',
    category: 'Databases',
    glyph: 'SQL',
    accent: 'purple',
    summary: 'Relational schemas, CRUD queries & database optimization',
  },
  {
    name: 'MongoDB',
    category: 'Databases',
    glyph: 'DB',
    accent: 'sky',
    summary: 'Document-oriented NoSQL data modeling',
  },
  {
    name: 'Bootstrap & jQuery',
    category: 'Frontend',
    glyph: 'Bs',
    accent: 'purple',
    summary: 'Rapid UI scaffolding & legacy web app maintenance',
  },
  {
    name: 'Git & GitHub',
    category: 'Tools & Core',
    glyph: 'Git',
    accent: 'purple',
    summary: 'Branching workflows, version control & Vercel CI/CD',
  },
  {
    name: 'Vite, VS Code & IntelliJ',
    category: 'Tools & Core',
    glyph: 'IDE',
    accent: 'sky',
    summary: 'Fast modern bundling & Java/JS development tooling',
  },
  {
    name: 'OOP & Data Structures',
    category: 'Tools & Core',
    glyph: 'DSA',
    accent: 'purple',
    summary: 'Clean architecture, modular code & LeetCode practice',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'jetbite',
    title: 'JetBite — Food Delivery App',
    subtitle: 'Responsive React & Redux Ordering Experience',
    date: 'Jun 2026',
    category: 'React & Frontend',
    image: jetbiteImg,
    description:
      'A responsive food delivery web application enabling restaurant discovery, menu exploration, cart management, and dynamic order summaries powered by real-time REST API data.',
    highlights: [
      'Built reusable React.js components with responsive Tailwind CSS styling.',
      'Managed cart items, quantities, and order totals cleanly with Redux Toolkit.',
      'Integrated live restaurant and menu API data with smooth Vite bundling.',
    ],
    stack: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'JavaScript', 'Vite'],
    liveUrl: 'https://jet-bite.vercel.app/',
    githubUrl: 'https://github.com/Sa-ran23/JetBite',
  },
  {
    id: 'faq-admin',
    title: 'FAQ Admin Management System',
    subtitle: 'Core Java Backend & SQL CRUD Architecture',
    date: 'Feb 2026',
    category: 'Java & Backend',
    previewType: 'faq-admin',
    description:
      'A back-end FAQ Admin Management System engineered in Core Java with full CRUD operations, SQL database integration, and a dynamic status toggle workflow.',
    highlights: [
      'Designed structured, modular Core Java classes for maintainable CRUD operations.',
      'Connected directly to an SQL database for persistent FAQ management.',
      'Implemented a Toggle Status feature to dynamically activate or deactivate FAQs.',
    ],
    stack: ['Core Java', 'SQL', 'OOP', 'JDBC / CRUD'],
    githubUrl: 'https://github.com/Sa-ran23/FAQ-Admin',
  },
  {
    id: 'desk-master',
    title: 'Desk Master',
    subtitle: 'Enterprise Employee Seating & Assignment Portal',
    date: '2025',
    category: 'Full-Stack & Web',
    previewType: 'desk-master',
    isInternal: true,
    description:
      'An internal full-stack seating management portal created during my tenure at AV7 SCM HO to organize, track, and assign employee workstations across the company.',
    highlights: [
      'Delivered end-to-end across PHP backend logic, SQL storage, and interactive UI.',
      'Built responsive administrative views with Bootstrap, JavaScript, and jQuery.',
      'Streamlined internal workspace allocation for organization-wide operations.',
    ],
    stack: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'Bootstrap', 'HTML', 'CSS'],
  },
  {
    id: 'Flickora',
    title: 'Flickora – Entertainment Discovery Platform',
    subtitle: 'Discover Movies, Anime, TV Series & Asian Dramas',
    date: '2026',
    category: 'React & Frontend',
    image: flickoraImg,
    description:
      'A modern, responsive entertainment discovery platform for exploring movies, anime, TV series, K-Dramas, C-Dramas and J-Dramas. Powered by TMDB and Jikan APIs, Flickora delivers real-time entertainment data, dynamic details pages and a seamless cinematic browsing experience.',
    highlights: [
      'Integrated TMDB and Jikan REST APIs to fetch trending, upcoming, ongoing and top-rated entertainment content.',
      'Implemented dynamic details pages, category filtering, sorting, pagination and debounced search.',
      'Developed a persistent watchlist using React Context API and localStorage.',
      'Designed a responsive cinematic interface with animated hero sliders, Shimmer UI and smooth transitions.',
      'Implemented API caching, error handling and reusable React components for improved performance.',
    ],
    stack: ['React.js','Tailwind CSS','JavaScript','React Router','Context API','TMDB API','Jikan API'],
    liveUrl: 'https://flickora-psi.vercel.app',
    githubUrl: 'https://github.com/Sa-ran23/Flickora',
  },
  {
    id: 'weather-app',
    title: 'Weather Forecast Web App',
    subtitle: 'Live OpenWeatherMap Telemetry Dashboard',
    date: '2025',
    category: 'React & Frontend',
    image: weatherImg,
    description:
      'A clean, glassmorphic weather dashboard providing real-time city lookup with live temperature, humidity, and wind speed updates from the OpenWeatherMap API.',
    highlights: [
      'Fetched real-time meteorological telemetry using async JavaScript and REST APIs.',
      'Designed an intuitive sky-inspired interface responsive across desktop and mobile.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeatherMap API'],
    liveUrl: 'https://sa-ran23.github.io/Weather-App/',
    githubUrl: 'https://github.com/Sa-ran23/Weather-App',
  },
  {
    id: 'calculator',
    title: 'Modern Calculator App',
    subtitle: 'Interactive Arithmetic Engine & Tactile UI',
    date: '2025',
    category: 'Full-Stack & Web',
    image: calculatorImg,
    description:
      'A responsive web-based arithmetic calculator focused on crisp visual hierarchy, instant button feedback, and clean JavaScript evaluation logic.',
    highlights: [
      'Implemented dynamic button states, clear/backspace controls, and calculation flow.',
      'Crafted a clean, distraction-free interface optimized for desktop and mobile touch.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://sa-ran23.github.io/Calculator/',
    githubUrl: 'https://github.com/Sa-ran23/Calculator',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'freelance-fe',
    role: 'Freelance Frontend Developer',
    company: 'Independent / Freelance',
    location: 'Remote · Tiruppur, TN',
    period: 'Jan 2026 – Present',
    durationBadge: 'Current',
    summary:
      'Building responsive, user-friendly web applications with React.js, modern JavaScript, and Tailwind CSS for clean component-driven experiences.',
    highlights: [
      'Developed reusable React.js UI components with scalable state and clean styling.',
      'Integrated REST APIs for dynamic, real-time data rendering.',
      'Optimized web interfaces for fast loading performance and cross-device compatibility.',
    ],
    stack: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'REST APIs'],
  },
  {
    id: 'av7-scm',
    role: 'Junior Developer (PHP Developer)',
    company: 'AV7 SCM HO',
    location: 'Tiruppur, Tamil Nadu',
    period: 'Jan 2025 – Sep 2025',
    durationBadge: '8+ Months',
    summary:
      'Contributed across the full web development lifecycle for internal company applications, bridging responsive front-end interfaces with reliable PHP & SQL backends.',
    highlights: [
      'Developed and maintained internal full-stack applications using PHP, HTML, CSS, JavaScript, jQuery, and SQL.',
      'Built clean user interfaces and optimized back-end database CRUD operations.',
      'Collaborated with cross-functional teams from requirement gathering and design through deployment and support.',
    ],
    stack: ['PHP', 'JavaScript', 'jQuery', 'SQL', 'HTML5', 'CSS3', 'Bootstrap'],
  },
];

export const EDUCATION_AND_CERTS: EducationItem[] = [
  {
    id: 'bca',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Erode Arts and Science College · Bharathiar University, Erode, TN',
    period: 'Aug 2021 – May 2024',
    metric: 'CGPA: 7.435',
    kind: 'degree',
    description:
      'Built core foundations in programming, database systems, object-oriented design, and web application development.',
  },
  {
    id: 'cadd',
    title: 'Junior Software Developer Certificate',
    institution: 'CADD Technologies · Vetri Nichayam Government Scheme',
    period: 'Certification',
    metric: 'Score: 93%',
    kind: 'certification',
    description:
      'Completed intensive software engineering training covering modern programming workflows, databases, and application architecture.',
  },
  {
    id: 'ai-training',
    title: 'State Level Hands-on Training on AI Tools & ChatGPT',
    institution: 'State-Level Technical Workshop',
    period: 'Certification',
    metric: 'Completed',
    kind: 'certification',
    description:
      'Practical training on prompt engineering, AI-assisted development workflows, and modern productivity tooling.',
  },
  {
    id: 'vice-chairman',
    title: 'Department Vice Chairman',
    institution: 'Erode Arts and Science College — Computer Applications',
    period: '2022 – 2023',
    metric: 'Leadership',
    kind: 'leadership',
    description:
      'Organized department technical events and student activities while coordinating between students and faculty to resolve academic and campus needs.',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
