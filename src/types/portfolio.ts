export interface NavItem {
  label: string;
  href: string;
  code: string;
}

export interface FocusArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  domains: string[];
  accent: 'cyan' | 'purple' | 'blue';
}

export type TechCategoryKey = 'All' | 'Frontend' | 'Backend' | 'Database' | 'AI & Data' | 'Tools';

export interface TechItem {
  name: string;
  category: Exclude<TechCategoryKey, 'All'>;
  tag: string;
  accent: 'cyan' | 'purple' | 'blue';
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  techSpecified: boolean;
  visualType: 'clientflow' | 'kickmatch' | 'aiclipper' | 'weather' | 'ecommerce';
  accent: 'cyan' | 'purple' | 'blue';
  githubPlaceholder: string;
  liveDemoPlaceholder: string;
}

export interface JourneyMilestone {
  id: string;
  code: string;
  title: string;
  organization: string;
  statement: string;
  type: 'academic' | 'internship' | 'program';
  accent: 'cyan' | 'purple' | 'blue';
}
