export const PERSONAL_INFO = {
  initials: 'DM',
  name: 'Dhanush M',
  primaryRole: 'Java Developer',
  secondaryRole: 'Software Developer',
  animatedRoles: [
    'Java Developer',
    'Software Developer',
    'Backend & REST API Builder',
    'Problem Solver',
  ],
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'dhanushm0105@gmail.com',
  phone: '+91 8838477746',
  phoneHref: 'tel:+918838477746',
  github: 'https://github.com/dhanush0105',
  linkedin: 'https://www.linkedin.com/in/dhanushm0105/',
  heroTagline:
    'I build practical software solutions with Java, modern web technologies, and a passion for problem-solving.',
  resumeFileName: 'Dhanush_M_Java_Developer_Resume.pdf',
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
  'I have a strong foundation in Java programming, object-oriented programming, data structures, and software development. I am interested in Java development, backend engineering, and full-stack application development.',
  'I enjoy solving programming problems, building practical applications, and continuously improving my technical skills.',
  'My goal is to become a skilled Java Developer and contribute to developing reliable, scalable software applications.',
];

export const JAVA_SPOTLIGHT = {
  title: 'Core Java & Backend Engineering',
  subtitle: 'Primary Technical Focus',
  description:
    'Building structured, maintainable software grounded in Object-Oriented Programming, Data Structures, RESTful service design, and Spring Boot.',
  pillars: [
    {
      label: 'Object-Oriented Design',
      detail: 'Encapsulation, inheritance, polymorphism, and clean modular architecture in Java.',
    },
    {
      label: 'Data Structures & Logic',
      detail: 'Algorithmic problem solving, structured collections, and efficient complexity trade-offs.',
    },
    {
      label: 'Spring Boot & REST APIs',
      detail: 'Layered backend controllers, services, database integration, and clean API contracts.',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    group: 'java-backend',
    title: 'Programming',
    featured: true,
    items: [
      { name: 'Java', primary: true },
      { name: 'Python', primary: false },
      { name: 'C', primary: false },
      { name: 'JavaScript', primary: false },
    ],
  },
  {
    id: 'backend',
    group: 'java-backend',
    title: 'Backend',
    featured: true,
    items: [
      { name: 'Spring Boot', primary: true },
      { name: 'Node.js', primary: false },
    ],
  },
  {
    id: 'concepts',
    group: 'concepts',
    title: 'Core Concepts',
    featured: false,
    items: [
      { name: 'OOP', primary: true },
      { name: 'Data Structures', primary: true },
      { name: 'Problem Solving', primary: false },
      { name: 'SDLC', primary: false },
      { name: 'REST APIs', primary: true },
    ],
  },
  {
    id: 'frontend',
    group: 'frontend',
    title: 'Frontend',
    featured: false,
    items: [
      { name: 'HTML', primary: false },
      { name: 'CSS', primary: false },
      { name: 'React.js', primary: false },
    ],
  },
  {
    id: 'database',
    group: 'data-tools',
    title: 'Database',
    featured: false,
    items: [
      { name: 'MySQL', primary: false },
      { name: 'MongoDB', primary: false },
    ],
  },
  {
    id: 'tools',
    group: 'data-tools',
    title: 'Tools',
    featured: false,
    items: [
      { name: 'VS Code', primary: false },
      { name: 'Git', primary: false },
      { name: 'GitHub', primary: false },
    ],
  },
  {
    id: 'os',
    group: 'data-tools',
    title: 'Operating Systems',
    featured: false,
    items: [
      { name: 'Windows', primary: false },
      { name: 'Linux', primary: false },
    ],
  },
];

export const EDUCATION = {
  institution: 'Sri Krishna College of Engineering & Technology (SKCET)',
  degree: 'M.Tech CSE Integrated (5-Year Program)',
  period: '2023-2028',
  location: 'Coimbatore, Tamil Nadu',
  highlights: [
    'Focused on Java Programming, Data Structures, and Object-Oriented Software Design',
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
    category: 'Java Spring Boot Full-Stack Application',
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
  },
  {
    title: 'Agile Scrum in Practice',
    issuer: 'Agile Methodology',
    focus: 'Iterative Delivery, Sprint Planning & SDLC',
  },
  {
    title: 'Data Structure Using Java',
    issuer: 'Java & Algorithms',
    focus: 'Arrays, Linked Structures, Trees, Stacks & Queues in Java',
  },
  {
    title: 'Introduction to Git & GitHub',
    issuer: 'GitHub Learning Lab',
    focus: 'Version Control, Branching & Collaborative Workflows',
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
