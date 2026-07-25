export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "email";
};

export type ArchitectureNode = {
  id: string;
  label: string;
  description?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  architecture?: ArchitectureNode[];
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string[];
  technologies: string[];
};

export type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  description?: string;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  image?: string;
};

export type Skill = {
  id: string;
  name: string;
  category: SkillCategory;
  level: "beginner" | "intermediate" | "advanced" | "expert";
};

export type SkillCategory =
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "tools"
  | "other";

export type TimelineItem = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string | string[];
  tags?: string[];
};

export type GitHubStats = {
  username: string;
  repositories: number;
  followers: number;
  following: number;
  contributions: number;
};

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  profileImage: string;
  profilePortraitImage: string;
  links: {
    github: string;
    linkedin: string;
    twitter: string;
    email: string;
  };
};
