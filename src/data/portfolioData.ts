export type SkillCategory = 'Programming' | 'Frontend' | 'Database';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  summary: string;
  focus: string;
}

export interface EducationEntry {
  id: string;
  collegeName: string;
  degreeAndDepartment: string;
  academicYear: string;
  graduationYear: string;
  notes: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web & Database' | 'Backend & Data' | 'Systems & Logic';
  stack: string[];
  summary: string;
  details: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_developer_workspace_1796402691769.jpg';

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'software-dev',
    title: 'Software Development',
    description:
      'Focused on writing clean, structured code across C, Python, and modern JavaScript to build dependable applications.',
  },
  {
    id: 'continuous-learning',
    title: 'Exploring New Technologies',
    description:
      'Driven by curiosity to pick up new frameworks, relational database patterns, and developer tooling through hands-on experimentation.',
  },
  {
    id: 'problem-solving',
    title: 'Real-World Problem Solving',
    description:
      'Drawn to practical challenges—breaking down complex requirements into clear, usable digital tools that work reliably.',
  },
  {
    id: 'beyond-code',
    title: 'Sports, Gym & Discovery',
    description:
      'Outside of coding, staying active through playing sports, consistent gym training, and discovering new ideas and experiences.',
  },
] as const;

export const DEFAULT_EDUCATION: EducationEntry[] = [
  {
    id: 'edu-primary',
    collegeName: '[College / University Name]',
    degreeAndDepartment: '[Degree and Department — e.g., B.Tech / B.Sc. in Computer Science]',
    academicYear: '[Academic Year — e.g., 2nd Year / 2024 – Present]',
    graduationYear: '[Expected Graduation Year — e.g., 2028]',
    notes:
      'Core coursework in computer programming, data structures, relational database management, and modern web engineering.',
  },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'c-lang',
    name: 'C',
    category: 'Programming',
    summary: 'Memory-aware procedural programming, pointers, file handling, and foundational algorithms.',
    focus: 'Systems & Core Logic',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary: 'Clean scripting, problem solving, data processing, and rapid application prototyping.',
    focus: 'Automation & Problem Solving',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    summary: 'Semantic document structure, accessible markup patterns, and clean content hierarchy.',
    focus: 'Semantic Structure',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
    summary: 'Responsive Grid and Flexbox layouts, modern visual styling, and smooth UI transitions.',
    focus: 'Responsive Styling',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    summary: 'Interactive client-side logic, DOM manipulation, asynchronous flows, and API integration.',
    focus: 'Interactive Logic',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    summary: 'Component-driven interfaces, state management, hooks, and modular single-page applications.',
    focus: 'Component Architecture',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Database',
    summary: 'Schema design, normalized relational tables, complex joins, and structured data querying.',
    focus: 'Relational Querying',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    summary: 'Relational database modeling, indexing fundamentals, transactions, and persistent data storage.',
    focus: 'Structured Storage',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Database',
    summary: 'Postgres-backed application data, authentication workflows, and real-time client integration.',
    focus: 'Cloud Postgres Platform',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'task-pulse-web',
    title: 'Campus Task & Study Planner',
    category: 'Web & Database',
    stack: ['React', 'JavaScript', 'CSS', 'Supabase'],
    summary:
      'A responsive web workspace for organizing coursework deadlines, daily study blocks, and personal goals backed by persistent cloud storage.',
    details:
      'Designed around a clean component architecture in React with Supabase Postgres persistence. Focuses on quick keyboard-friendly task entry, clear priority sorting, and distraction-free daily planning across desktop and mobile viewports.',
    highlights: [
      'Modular React component state with real-time filter views',
      'Structured Postgres schema and row-level data access via Supabase',
      'Responsive dark interface built with semantic HTML and modern CSS',
    ],
    image: '/src/assets/images/project_web_interface_1796402691696.jpg',
    imageAlt: 'Layered dark glass architectural planes illuminated by electric blue edge light',
  },
  {
    id: 'relational-inventory',
    title: 'Student Library & Resource Manager',
    category: 'Backend & Data',
    stack: ['Python', 'SQL', 'MySQL'],
    summary:
      'A structured Python application connected to a normalized MySQL database for tracking catalog records, checkouts, and return histories.',
    details:
      'Built to explore clean relational data modeling and parameterized SQL queries from Python. Implements multi-table joins across catalog items, borrower records, and transaction logs with strict input validation.',
    highlights: [
      'Normalized 3NF MySQL schema with foreign key constraints',
      'Parameterized SQL queries for fast search and checkout history',
      'Modular Python service layer separating CLI actions from database operations',
    ],
    image: '/src/assets/images/project_database_system_1796402691898.jpg',
    imageAlt: 'Interconnected obsidian data modules linked by cobalt and violet filaments',
  },
  {
    id: 'c-structures-kit',
    title: 'Algorithm & Data Structures Toolkit',
    category: 'Systems & Logic',
    stack: ['C', 'Memory Management', 'File I/O'],
    summary:
      'A lightweight C implementation of core data structures and sorting utilities built to strengthen low-level algorithmic thinking.',
    details:
      'Written from scratch in standard C without external libraries to deepen understanding of pointer arithmetic, dynamic memory allocation, and time complexity trade-offs across linked lists, stacks, queues, and binary trees.',
    highlights: [
      'Custom dynamic array, linked list, and binary search tree implementations',
      'Deterministic memory allocation and cleanup routines',
      'Persistent binary and text file serialization utilities',
    ],
    image: '/src/assets/images/project_systems_code_1796402693275.jpg',
    imageAlt: 'Dark brushed graphite blocks and circuit pathways with subtle violet rim light',
  },
];

export const CONTACT_EMAIL = 'jogith21@gmail.com';
