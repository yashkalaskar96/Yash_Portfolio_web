import type {
  Certificate,
  EducationItem,
  ExperienceItem,
  GitHubStats,
  Project,
  SiteConfig,
  Skill,
} from "@/types";

export type SiteCopy = {
  heroRole: string;
  heroSummary: string;
  about: string[];
};

export type PortfolioContent = {
  site: SiteConfig;
  copy: SiteCopy;
  projects: Project[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certificates: Certificate[];
  skills: Skill[];
  github: GitHubStats;
};

export type ContentSectionKey = keyof Omit<PortfolioContent, "site" | "copy">;
