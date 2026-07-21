export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Mobile"
  | "Desktop"
  | "Languages"
  | "Dev Tools"
  | "AI Tools";

export interface Skill {
  id?: string;
  name: string;
  /** simple-icons slug used by react-icons / shields.io */
  slug: string;
  category: SkillCategory;
  /** brand color hex, used for icon tint */
  color: string;
  order?: number;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org?: string;
  summary?: string;
  highlights?: string[];
  current?: boolean;
  mock?: boolean;
}

export interface RepoLink {
  label: string;
  url: string;
}

export interface CaseStudy {
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  databaseDesign: string;
  apiDesign: string;
  results: string[];
  lessons: string[];
  screenshots: { src: string; caption: string }[];
}

export interface Project {
  id?: string;
  slug: string;
  title: string;
  type: string;
  description: string;
  tech: string[];
  repoLinks: RepoLink[];
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
  image?: string;
  order?: number;
  caseStudy: CaseStudy;
}

export interface EducationItem {
  qualification: string;
  year: string;
  mock?: boolean;
}

export type CertStatus = "earned" | "in-progress" | "planned";

export interface Certification {
  id?: string;
  name: string;
  issuer: string;
  verifyUrl?: string;
  status: CertStatus;
  order?: number;
}

export interface Testimonial {
  id?: string;
  client: string;
  designation?: string;
  project: string;
  quote: string;
  mock?: boolean;
  order?: number;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
