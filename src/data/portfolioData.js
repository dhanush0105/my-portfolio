export const PERSONAL_INFO = {
  name: 'Dhanush M',
  primaryRole: 'Software Developer',
  secondaryRole: 'Full-Stack & Backend Engineer',
  animatedRoles: [
    'Software Developer',
    'Full-Stack Web Developer',
    'Backend & REST API Builder',
    'Problem Solver',
  ],
  location: 'Salem, Tamil Nadu, India',
  email: 'dhanushm0105@gmail.com',
  github: 'https://github.com/dhanush0105',
  linkedin: 'https://www.linkedin.com/in/dhanushm0105/',
  heroTagline:
    'I build practical software solutions across backend systems, modern web technologies, and structured problem-solving.',
  resumeFileName: 'Dhanush_M_Software_Developer_Resume.pdf',
  resumePath: `${import.meta.env.BASE_URL}Dhanush_M_Resume.pdf`,
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS = [
  'I am an enthusiastic Integrated M.Tech Computer Science and Engineering student at Sri Krishna College of Engineering & Technology, Coimbatore.',
  'I have a strong foundation in programming, object-oriented design, data structures, and software development. I enjoy working across backend services, databases, and full-stack web applications.',
  'I like solving programming problems, building practical applications with modern frameworks, and continuously expanding my technical skill set.',
  'My goal is to grow as a skilled Software Developer and contribute to building reliable, scalable software applications.',
];

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    items: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'C' },
      { name: 'JavaScript' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      { name: 'Spring Boot' },
      { name: 'Node.js' },
    ],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    items: [
      { name: 'OOP' },
      { name: 'Data Structures' },
      { name: 'Problem Solving' },
      { name: 'SDLC' },
      { name: 'REST APIs' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'React.js' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    items: [
      { name: 'MySQL' },
      { name: 'MongoDB' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'VS Code' },
      { name: 'Git' },
      { name: 'GitHub' },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    items: [
      { name: 'Windows' },
      { name: 'Linux' },
    ],
  },
];

export const EDUCATION = {
  institution: 'Sri Krishna College of Engineering & Technology (SKCET)',
  degree: 'M.Tech CSE Integrated (5-Year Program)',
  period: '2023-2028',
  location: 'Coimbatore, Tamil Nadu',
  highlights: [
    'Focused on Programming Languages, Data Structures, and Object-Oriented Software Design',
    'Coursework spanning Software Development Life Cycle (SDLC), Database Systems, and Web Technologies',
    'Applying engineering principles across full-stack academic and practical software projects',
  ],
};

export const PROJECTS = [
  {
    id: 'livestocare',
    year: '2026',
    title: 'LivestoCare - Digital Livestock Health & MRL Monitoring System',
    category: 'Full-Stack Web Platform',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'CSS'],
    description:
      'A web-based platform designed to track livestock treatments, antimicrobial usage, and MRL compliance.',
    features: [
      'Treatment tracking',
      'AMU monitoring',
      'MRL compliance',
      'Withdrawal-period tracking',
      'Role-based access',
      'Compliance alerts',
      'Analytics dashboards',
    ],
    architecture: {
      client: 'React.js + CSS Dashboard',
      server: 'Node.js API & Access Layer',
      database: 'MongoDB Collections',
      flowLabel: 'AMU & MRL Validation Pipeline',
    },
    githubUrl: 'https://github.com/dhanush0105',
  },
  {
    id: 'ticket-management',
    year: '2025',
    title: 'Customer Support Ticket Management System',
    category: 'Spring Boot Full-Stack Application',
    technologies: ['React.js', 'Spring Boot', 'MySQL'],
    description:
      'A full-stack application to manage customer support issues with real-time status updates and priority-based handling.',
    features: [
      'Ticket management',
      'Real-time status updates',
      'Priority handling',
      'Role-based access',
      'RESTful APIs',
    ],
    architecture: {
      client: 'React.js Ticket Workspace',
      server: 'Spring Boot RESTful APIs',
      database: 'MySQL Relational Schema',
      flowLabel: 'Priority & Role-Based Lifecycle',
    },
    githubUrl: 'https://github.com/dhanush0105',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services',
    focus: 'Cloud Foundations & Core AWS Architecture',
    url: 'https://drive.google.com/file/d/18sj3aF0x3bXCv2vd3J5igqeLPRaZowM6/view?usp=drive_link',
  },
  {
    title: 'Agile Scrum in Practice',
    issuer: 'Agile Methodology',
    focus: 'Iterative Delivery, Sprint Planning & SDLC',
    url: 'https://drive.google.com/file/d/1A0ymA74HkFN399FyK4573TKlgsLMl5yv/view?usp=drive_link',
  },
  {
    title: 'Data Structure Using Java',
    issuer: 'Algorithms & Structures',
    focus: 'Arrays, Linked Structures, Trees, Stacks & Queues',
    url: 'https://drive.google.com/file/d/1-sCR4TNQqZzRDaHDnjr83SdtZP8ioiY5/view?usp=drive_link',
  },
  {
    title: 'Cybersecurity Analyst',
    issuer: 'Cybersecurity',
    focus: 'Threat Analysis, Security Fundamentals & Risk Assessment',
    url: 'https://drive.google.com/file/d/1TF_oyoJBzt0vFSaSO4L8x7w4iIGogewa/view?usp=drive_link',
  },
];

export const SOFT_SKILLS = [
  'Analytical Thinking',
  'Logical Thinking',
  'Team Collaboration',
  'Communication',
  'Quick Learning',
  'Time Management',
  'Adaptability',
];

export const LANGUAGES = [
  { name: 'Tamil', note: 'Native / Fluent' },
  { name: 'English', note: 'Professional Working Proficiency' },
];

export const CONTACT_SECTION = {
  heading: "Let's Build Something Together.",
  description:
    "I'm open to connecting with developers, exploring software development opportunities, and discussing interesting technical projects.",
};
