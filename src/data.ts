import type { Project, Skill } from './types';

export const ROLES: string[] = [
    'Computer Science Student',
    'Frontend & TypeScript Developer',
    'Problem Solver in C & Java',
    'Web Design Enthusiast',
];

export const SKILLS: Skill[] = [
    {
        name: 'HTML5',
        category: 'frontend',
        level: 90,
        description: 'Semantic markup, accessibility landmarks, and SEO-friendly structure.',
    },
    {
        name: 'CSS3',
        category: 'frontend',
        level: 85,
        description: 'Responsive Flexbox/Grid layouts, custom properties, and smooth animations.',
    },
    {
        name: 'TypeScript',
        category: 'languages',
        level: 78,
        description: 'Static typing, interfaces, and modular architecture for reliable web apps.',
    },
    {
        name: 'JavaScript',
        category: 'languages',
        level: 82,
        description: 'DOM manipulation, async programming, and interactive browser features.',
    },
    {
        name: 'C Programming',
        category: 'languages',
        level: 80,
        description: 'Memory fundamentals, pointers, data structures, and algorithmic logic.',
    },
    {
        name: 'Java',
        category: 'languages',
        level: 76,
        description: 'Object-oriented programming, collections, and structured problem solving.',
    },
    {
        name: 'Git & VS Code',
        category: 'tools',
        level: 75,
        description: 'Version control workflows, debugging, and modern developer tooling.',
    },
];

export const PROJECTS: Project[] = [
    {
        id: 'portfolio-website',
        title: 'Developer Portfolio',
        category: 'web',
        summary: 'A responsive personal portfolio built with semantic HTML5, modern CSS3, and TypeScript.',
        details:
            'Designed and engineered a multi-theme portfolio featuring typed data models, interactive category filters, scroll-reveal animations, and client-side form validation.',
        technologies: ['HTML5', 'CSS3', 'TypeScript'],
        featured: true,
    },
    {
        id: 'photo-gallery',
        title: 'Interactive Photo Gallery',
        category: 'web',
        summary: 'A clean, responsive photo gallery website with CSS Grid layout and lightbox preview.',
        details:
            'Built an adaptive grid gallery using CSS Grid and Flexbox with smooth hover transitions, responsive breakpoints, and keyboard-accessible image previews.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
        id: 'student-management',
        title: 'Student Record System',
        category: 'programming',
        summary: 'A foundational console project to practice structured programming and data handling.',
        details:
            'Implemented core CRUD operations, input validation, and sorting algorithms to strengthen fundamentals in C and Java.',
        technologies: ['C', 'Java', 'Algorithms'],
    },
];
