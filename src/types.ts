export type SkillCategory = 'frontend' | 'languages' | 'tools';
export type SkillFilter = 'all' | SkillCategory;

export type ProjectCategory = 'web' | 'programming';
export type ProjectFilter = 'all' | ProjectCategory;

export type ThemeMode = 'light' | 'dark';

export interface Skill {
    name: string;
    category: SkillCategory;
    level: number; // 0 - 100
    description: string;
}

export interface Project {
    id: string;
    title: string;
    category: ProjectCategory;
    summary: string;
    details: string;
    technologies: string[];
    featured?: boolean;
}
