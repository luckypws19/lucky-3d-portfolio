import {
  FocusArea,
  JourneyMilestone,
  NavItem,
  ProjectItem,
  TechCategoryKey,
  TechItem,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  name: 'Lucky Pujiono Wahyu Santiko',
  shortName: 'LUCKY',
  title: 'Fullstack Developer | AI & Machine Learning Enthusiast',
  shortDescription:
    'I build digital experiences by combining modern web technologies, automation, and artificial intelligence.',
  location: 'Indonesia',
  portfolioFocus: [
    'Fullstack Web Development',
    'Artificial Intelligence & Machine Learning',
    'Python Development',
    'Automation & AI Agents',
    'Database Management',
  ],
  hero: {
    headline: 'BUILDING THE FUTURE, ONE LINE AT A TIME.',
    supportingText:
      "I'm Lucky — a developer exploring the intersection of web engineering, AI, and intelligent automation.",
    primaryCta: 'EXPLORE MY WORK',
    secondaryCta: "LET'S CONNECT",
  },
  about: {
    title: 'BEYOND THE CODE.',
    description:
      "I'm an IT student passionate about building practical digital solutions. My interests include fullstack development, machine learning, AI-powered applications, and workflow automation.",
  },
  contact: {
    headline: "HAVE AN IDEA? LET'S BUILD IT.",
    ctaLabel: 'START A PROJECT',
    emailPlaceholder: 'lucky.contact@placeholder.dev',
    githubUsername: 'luckypws19',
    githubUrl: 'https://github.com/luckypws19',
    linkedinPlaceholder: 'https://linkedin.com/in/your-profile-placeholder',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { code: '01', label: 'About', href: '#about' },
  { code: '02', label: 'Tech Stack', href: '#tech-stack' },
  { code: '03', label: 'Projects', href: '#projects' },
  { code: '04', label: 'Journey', href: '#journey' },
  { code: '05', label: 'Contact', href: '#contact' },
];

export const ABOUT_FOCUS_CARDS: FocusArea[] = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Fullstack Development',
    summary:
      'Designing and building end-to-end web applications covering responsive frontend interfaces, backend APIs, and relational databases.',
    domains: ['React & TypeScript', 'Node.js & PHP', 'SQL Architecture'],
    accent: 'cyan',
  },
  {
    id: 'ai-ml',
    index: '02',
    title: 'AI & Machine Learning',
    summary:
      'Exploring data-driven models, Python machine learning workflows, and practical AI integration inside modern web applications.',
    domains: ['Python ML', 'Data Analysis', 'Model Integration'],
    accent: 'purple',
  },
  {
    id: 'automation',
    index: '03',
    title: 'Intelligent Automation',
    summary:
      'Orchestrating automated pipelines and AI agent workflows that reduce repetitive manual tasks and connect software systems.',
    domains: ['AI Agents', 'n8n Workflows', 'Task Pipelines'],
    accent: 'blue',
  },
  {
    id: 'software-eng',
    index: '04',
    title: 'Software Engineering',
    summary:
      'Structuring maintainable, modular codebases with clean component boundaries, version control discipline, and user-focused design.',
    domains: ['Modular Architecture', 'Clean TypeScript', 'API Testing'],
    accent: 'cyan',
  },
];

export const TECH_CATEGORIES: TechCategoryKey[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'AI & Data',
  'Tools',
];

export const TECH_STACK_ITEMS: TechItem[] = [
  // Frontend
  { name: 'HTML', category: 'Frontend', tag: 'MARKUP', accent: 'cyan' },
  { name: 'CSS', category: 'Frontend', tag: 'STYLING', accent: 'cyan' },
  { name: 'JavaScript', category: 'Frontend', tag: 'ES2024', accent: 'cyan' },
  { name: 'TypeScript', category: 'Frontend', tag: 'TYPED JS', accent: 'cyan' },
  { name: 'React', category: 'Frontend', tag: 'UI LIBRARY', accent: 'cyan' },
  { name: 'Next.js', category: 'Frontend', tag: 'REACT FRAMEWORK', accent: 'cyan' },
  { name: 'Vite', category: 'Frontend', tag: 'BUILD TOOL', accent: 'cyan' },
  { name: 'Tailwind CSS', category: 'Frontend', tag: 'UTILITY CSS', accent: 'cyan' },

  // Backend
  { name: 'Node.js', category: 'Backend', tag: 'RUNTIME', accent: 'purple' },
  { name: 'Express.js', category: 'Backend', tag: 'WEB SERVER', accent: 'purple' },
  { name: 'PHP', category: 'Backend', tag: 'SERVER SCRIPT', accent: 'purple' },
  { name: 'Laravel', category: 'Backend', tag: 'PHP FRAMEWORK', accent: 'purple' },

  // Database
  { name: 'MySQL', category: 'Database', tag: 'RELATIONAL DB', accent: 'blue' },
  { name: 'PostgreSQL', category: 'Database', tag: 'RELATIONAL DB', accent: 'blue' },

  // AI & Data
  { name: 'Python', category: 'AI & Data', tag: 'CORE LANGUAGE', accent: 'purple' },
  { name: 'Machine Learning', category: 'AI & Data', tag: 'PREDICTIVE MODELS', accent: 'purple' },
  { name: 'Data Analysis', category: 'AI & Data', tag: 'INSIGHTS & PIPELINES', accent: 'purple' },
  { name: 'AI Agents', category: 'AI & Data', tag: 'AUTONOMOUS WORKFLOWS', accent: 'cyan' },
  { name: 'n8n', category: 'AI & Data', tag: 'WORKFLOW AUTOMATION', accent: 'cyan' },

  // Tools
  { name: 'GitHub', category: 'Tools', tag: 'VERSION CONTROL', accent: 'blue' },
  { name: 'Postman', category: 'Tools', tag: 'API TESTING', accent: 'blue' },
  { name: 'Figma', category: 'Tools', tag: 'UI/UX DESIGN', accent: 'blue' },
  { name: 'VS Code', category: 'Tools', tag: 'CODE EDITOR', accent: 'blue' },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'clientflow',
    number: '01',
    title: 'CLIENTFLOW',
    category: 'CLIENT & PROJECT MANAGEMENT',
    description: 'A web-based client and project management system.',
    technologies: ['PHP', 'MariaDB', 'JavaScript'],
    techSpecified: true,
    visualType: 'clientflow',
    accent: 'cyan',
    githubPlaceholder: 'GitHub repository URL placeholder — update when ready',
    liveDemoPlaceholder: 'Live demo URL placeholder — update when deployed',
  },
  {
    id: 'kickmatch',
    number: '02',
    title: 'KICKMATCH',
    category: 'SPORTS MATCHMAKING CONCEPT',
    description: 'A futsal matchmaking platform concept.',
    technologies: ['React', 'Vite', 'Node.js', 'Express'],
    techSpecified: true,
    visualType: 'kickmatch',
    accent: 'purple',
    githubPlaceholder: 'GitHub repository URL placeholder — update when ready',
    liveDemoPlaceholder: 'Live demo URL placeholder — update when deployed',
  },
  {
    id: 'ai-clipper',
    number: '03',
    title: 'AI CLIPPER',
    category: 'AI MEDIA PROCESSING',
    description: 'An AI-assisted video clipping application.',
    technologies: ['Node.js', 'FFmpeg', 'Whisper'],
    techSpecified: true,
    visualType: 'aiclipper',
    accent: 'cyan',
    githubPlaceholder: 'GitHub repository URL placeholder — update when ready',
    liveDemoPlaceholder: 'Live demo URL placeholder — update when deployed',
  },
  {
    id: 'weather-application',
    number: '04',
    title: 'WEATHER APPLICATION',
    category: 'ENVIRONMENTAL TELEMETRY UI',
    description: 'A weather application displaying weather information.',
    technologies: ['Stack Placeholder'],
    techSpecified: false,
    visualType: 'weather',
    accent: 'blue',
    githubPlaceholder: 'GitHub repository URL placeholder — update when ready',
    liveDemoPlaceholder: 'Live demo URL placeholder — update when deployed',
  },
  {
    id: 'ecommerce-platform',
    number: '05',
    title: 'E-COMMERCE PLATFORM',
    category: 'DIGITAL COMMERCE SYSTEM',
    description: 'A web-based shopping platform.',
    technologies: ['Stack Placeholder'],
    techSpecified: false,
    visualType: 'ecommerce',
    accent: 'purple',
    githubPlaceholder: 'GitHub repository URL placeholder — update when ready',
    liveDemoPlaceholder: 'Live demo URL placeholder — update when deployed',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'esa-unggul',
    code: 'NODE // 01',
    title: 'Information Technology Student',
    organization: 'Universitas Esa Unggul',
    statement: 'Information Technology student at Universitas Esa Unggul.',
    type: 'academic',
    accent: 'cyan',
  },
  {
    id: 'kui-internship',
    code: 'NODE // 02',
    title: 'International Office / KUI Internship',
    organization: 'International Office (KUI)',
    statement: 'International Office / KUI internship experience.',
    type: 'internship',
    accent: 'blue',
  },
  {
    id: 'vinix7',
    code: 'NODE // 03',
    title: 'Python Machine Learning & AI Engineer Program',
    organization: 'VINIX7',
    statement: 'VINIX7 — Python Machine Learning and AI Engineer program.',
    type: 'program',
    accent: 'purple',
  },
];
