import { Project, SkillCategory, Education, Certification, NavItem } from './types';
import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/ParampreetSingh23',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/parampreet-singh-4a3396271/',
    icon: Linkedin,
  },
  {
    name: 'Email',
    url: 'mailto:parampreetsinghlall@gmail.com',
    icon: Mail,
  },
];

export const CONTACT_INFO = {
  phone: '+91-9517705655',
  location: 'Doraha, Punjab',
  email: 'parampreetsinghlall@gmail.com',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const SKILLS: SkillCategory[] = [
  {
    category: 'Web Development',
    skills: ['HTML/CSS', 'React.js', 'Next.js (Learning)', 'Node.js', 'Express.js', 'Spring Boot'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS (EC2, S3, RDS)', 'Docker', 'CI/CD Pipelines', 'n8n Automation', 'Linux', 'Bash Scripting'],
  },
  {
    category: 'Programming & DB',
    skills: ['Java', 'Data Structures (DSA)', 'C++', 'JavaScript', 'SQL', 'PostgreSQL', 'MongoDB', 'MySQL'],
  },
  {
    category: 'Tools & Workflow',
    skills: ['Git & GitHub', 'VS Code', 'Postman', 'Agile/Scrum', 'Prisma', 'Mongoose'],
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Student Attendance Tracker',
    type: 'Full Stack',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    description: 'A comprehensive attendance management system featuring automated email alerts. Integrated full CRUD operations with MongoDB and designed an intuitive UI using EJS templates for seamless user experience.',
  },
  {
    title: 'Campus Barter',
    type: 'Full Stack',
    tech: ['Spring Boot', 'React.js', 'REST API', 'Auth'],
    description: 'A secure, campus-exclusive barter platform enabling students to exchange items and services. Features robust authentication, dynamic product listings, and real-time chat functionality.',
  },
  {
    title: 'CLI Student Attendance System',
    type: 'Core Java',
    tech: ['Java', 'MySQL', 'DSA', 'Binary Search Tree'],
    description: 'Java-based CLI application with persistent MySQL storage. Optimized using Binary Search Trees for record operations and Stack/Queues for tracking attendance history efficiently.',
  },
];

export const EDUCATION: Education = {
  degree: 'Bachelor of Technology in Computer Science',
  institution: 'Chitkara University, Rajpura, Punjab',
  year: 'Expected 2027',
  details: [
    'Current Semester: 5th',
    'Relevant Coursework: Cloud Computing, AWS Cloud Architecture, Data Structures & Algorithms, Software Engineering, DBMS, Full Stack Web Development.',
  ],
};

export const CERTIFICATIONS: Certification[] = [
  { name: 'Introduction to Agile Development and Scrum', issuer: 'IBM' },
  { name: 'Introduction to DevOps', issuer: 'IBM' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', status: 'In Progress' },
];