export interface Project {
  title: string;
  description: string;
  tech: string[];
  type: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  details: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  status?: string;
}

export interface NavItem {
  label: string;
  href: string;
}