export interface SkillItem {
  id: string;
  index: string;
  name: string;
  shortMark: string;
  category: string;
  focus: string;
  context: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'Systems & Apps' | 'Web & UI';
  year: string;
  featured: boolean;
  summary: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  imageUrl: string;
  imageAlt: string;
  aspectClass: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export interface EducationHighlight {
  label: string;
  value: string;
}

export const PROFILE = {
  name: 'Sagar',
  fullTitle: 'Computer Science Engineering Student | AI & ML',
  shortRole: 'B.Tech CSE (AI & ML)',
  university: 'REVA University',
  location: 'Bengaluru, India',
  srn: 'R25EA196',
  yearStanding: 'Second Year',
  academicTimeline: '2025 – 2029 (Expected)',
  heroIntro:
    "I'm a passionate technology student who enjoys building projects, learning new technologies and solving problems through code.",
  aboutParagraphs: [
    'I am a second-year B.Tech Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning at REVA University, Bengaluru. My academic journey centers on pairing strong computer science fundamentals with practical software engineering.',
    'From writing structured logic in C, C++, and Java to experimenting with Python workflows and crafting clean, responsive web interfaces with HTML and CSS, I enjoy breaking complex everyday problems down into reliable, readable code.',
    'Right now, I am deepening my understanding of data structures, object-oriented design, algorithms, and applied web systems while building campus-focused tools that solve real student needs.',
  ],
  portraitUrl: '/src/assets/images/sagar_profile_portrait_1796486542393.jpg',
  portraitAlt: 'Editorial studio portrait of Sagar, Computer Science Engineering student',
  heroImageUrl: '/src/assets/images/hero_abstract_neural_1796486540818.jpg',
  heroImageAlt: 'Abstract fluted glass prism refracting deep blue and violet light over dark navy backdrop',
  resumeFilename: 'Sagar_R25EA196_Resume_Placeholder.pdf',
  contact: {
    email: 'sagar.dev@example.com',
    emailNote: 'Placeholder email — update in src/data/portfolio.ts',
    githubHandle: 'github.com/sagar-r25ea196',
    githubUrl: 'https://github.com/sagar-r25ea196',
    linkedinHandle: 'linkedin.com/in/sagar-r25ea196',
    linkedinUrl: 'https://linkedin.com/in/sagar-r25ea196',
  },
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const HERO_SUMMARY_STRIP = [
  { label: 'Institution', value: 'REVA University' },
  { label: 'Specialization', value: 'CSE · AI & ML' },
  { label: 'Academic Year', value: 'Second Year' },
  { label: 'Student ID (SRN)', value: 'R25EA196', mono: true },
] as const;

export const EDUCATION = {
  institution: 'REVA University',
  location: 'Bengaluru, Karnataka',
  degree: 'Bachelor of Technology (B.Tech)',
  program: 'Computer Science Engineering (AI & ML)',
  standing: 'Second Year Undergraduate',
  srn: 'R25EA196',
  duration: '2025 – 2029',
  description:
    'Building a disciplined foundation in computing theory, programming paradigms, discrete mathematics, and early artificial intelligence principles through lab coursework and collaborative student projects.',
  coreCoursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Structured Programming in C',
    'Discrete Mathematics',
    'Web Technologies Fundamentals',
    'Foundations of AI & Machine Learning',
  ],
  highlights: [
    { label: 'Program', value: 'B.Tech CSE (AI & ML)' },
    { label: 'Current Standing', value: 'Second Year' },
    { label: 'University SRN', value: 'R25EA196' },
    { label: 'Campus', value: 'Bengaluru, India' },
  ] satisfies EducationHighlight[],
};

export const SKILLS: SkillItem[] = [
  {
    id: 'c',
    index: '01',
    name: 'C',
    shortMark: 'C',
    category: 'Systems & Core Logic',
    focus: 'Structured programming & memory',
    context: 'Pointers, arrays, modular functions, file handling, and low-level problem solving.',
  },
  {
    id: 'cpp',
    index: '02',
    name: 'C++',
    shortMark: 'C++',
    category: 'Algorithms & OOP',
    focus: 'Data structures & performance',
    context: 'Classes, templates, STL containers, and algorithmic exercises for clean execution.',
  },
  {
    id: 'java',
    index: '03',
    name: 'Java',
    shortMark: 'Jv',
    category: 'Object-Oriented Systems',
    focus: 'Application architecture',
    context: 'Encapsulation, inheritance, collections, exception handling, and structured console apps.',
  },
  {
    id: 'python',
    index: '04',
    name: 'Python',
    shortMark: 'Py',
    category: 'AI & ML Foundation',
    focus: 'Scripting & data workflows',
    context: 'Rapid prototyping, automation utilities, clean algorithmic code, and ML foundations.',
  },
  {
    id: 'html',
    index: '05',
    name: 'HTML',
    shortMark: 'H5',
    category: 'Web Foundations',
    focus: 'Semantic document structure',
    context: 'Accessible markup, landmark regions, forms, and SEO-friendly page hierarchy.',
  },
  {
    id: 'css',
    index: '06',
    name: 'CSS',
    shortMark: 'C3',
    category: 'Interface Styling',
    focus: 'Responsive visual layouts',
    context: 'Flexbox, Grid, fluid typography, dark-theme aesthetics, and smooth transitions.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'attendease',
    index: '01',
    title: 'AttendEase',
    subtitle: 'Smart Student Attendance Management System',
    category: 'Systems & Apps',
    year: '2026',
    featured: true,
    summary:
      'A streamlined student attendance management workflow built to reduce manual roll-call friction, organize class records reliably, and help track subject-wise attendance eligibility at a glance.',
    overview:
      'AttendEase addresses a recurring classroom challenge: paper sheets and fragmented spreadsheets make tracking attendance error-prone for both faculty and students. Designed with clarity first, it organizes course rosters, marks daily sessions quickly, calculates live attendance thresholds, and surfaces concise summary reports.',
    highlights: [
      'Structured student and course record management designed around university SRN identifiers.',
      'Automated percentage calculation with clear early-warning visibility for minimum attendance rules.',
      'Clean, fast dashboard layout prioritizing single-click session recording and readable tables.',
      'Modular codebase structured for future expansion into CSV exports and automated analytics.',
    ],
    technologies: ['Python', 'HTML', 'CSS', 'Data Structures'],
    githubUrl: 'https://github.com/sagar-r25ea196/attendease',
    imageUrl: '/src/assets/images/project_attendease_1796486543261.jpg',
    imageAlt: 'Space-black laptop on dark slate desk displaying AttendEase analytics interface',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'dandiya-festival-booking',
    index: '02',
    title: 'Dandiya Festival Online Ticket Booking System',
    subtitle: 'Campus Event Pass & Registration Platform',
    category: 'Systems & Apps',
    year: '2026',
    featured: false,
    summary:
      'An online ticket booking system for campus Dandiya night celebrations allowing attendees to pick pass tiers, verify seat counts, and generate instant booking confirmations.',
    overview:
      'Built to bring order to high-demand cultural festival registrations, this project models the end-to-end event pass booking experience. Attendees browse event schedule details, choose single or group passes, validate attendee information, and receive an organized booking summary without long offline queues.',
    highlights: [
      'Guided pass selection supporting solo, duo, and group ticket categories with clear pricing.',
      'Client-side input validation preventing incomplete attendee details or invalid quantities.',
      'Structured booking summary reference designed for quick gate check-in verification.',
    ],
    technologies: ['Java', 'HTML', 'CSS', 'OOP'],
    githubUrl: 'https://github.com/sagar-r25ea196/dandiya-ticket-booking',
    imageUrl: '/src/assets/images/project_dandiya_tickets_1796486544157.jpg',
    imageAlt: 'Night editorial photograph of wooden Dandiya sticks illuminated against festive lights',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'my-first-git-project',
    index: '03',
    title: 'MyFirstGitProject',
    subtitle: 'Personal Introduction Website',
    category: 'Web & UI',
    year: '2025',
    featured: false,
    summary:
      'My foundational web development and Git workflow project—a clean personal introduction webpage exploring semantic HTML, responsive CSS layout patterns, and version control.',
    overview:
      'MyFirstGitProject marks my starting milestone with Git, GitHub repositories, and hand-written frontend code. It focuses on writing crisp, readable semantic markup, structuring reusable CSS rules, and practicing disciplined commits, branching, and README documentation.',
    highlights: [
      'Hand-crafted semantic HTML5 structure with accessible headings and landmark navigation.',
      'Responsive stylesheet adapting cleanly across desktop, tablet, and mobile viewports.',
      'Version-controlled with clean commit history and beginner-friendly GitHub repository setup.',
    ],
    technologies: ['HTML', 'CSS', 'Git'],
    githubUrl: 'https://github.com/sagar-r25ea196/MyFirstGitProject',
    imageUrl: '/src/assets/images/project_first_git_1796486544141.jpg',
    imageAlt: 'Overhead view of minimalist dark developer desk with laptop, mechanical keyboard, and grid notebook',
    aspectClass: 'aspect-[4/3]',
  },
];

export const RESUME_SUMMARY = {
  headline: 'Curriculum Vitae',
  statusNote: 'Placeholder PDF ready — replace with your finalized resume PDF anytime.',
  lastUpdated: 'Academic Year 2026',
  sections: [
    {
      title: 'Education',
      detail: 'B.Tech CSE (AI & ML) · REVA University · Second Year · SRN: R25EA196',
    },
    {
      title: 'Core Languages',
      detail: 'C · C++ · Java · Python · HTML · CSS',
    },
    {
      title: 'Selected Projects',
      detail: 'AttendEase · Dandiya Ticket Booking System · MyFirstGitProject',
    },
  ],
};
