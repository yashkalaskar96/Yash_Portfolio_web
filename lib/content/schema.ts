import { z } from "zod";

const architectureNodeSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  description: z.string().optional(),
});

const projectSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  longDescription: z.string().optional(),
  image: z.string().min(1),
  tags: z.array(z.string()),
  liveUrl: z.string().optional(),
  repoUrl: z.string().optional(),
  featured: z.boolean().optional(),
  architecture: z.array(architectureNodeSchema).optional(),
});

const experienceSchema = z.object({
  id: z.string().min(1),
  company: z.string().min(1),
  role: z.string().min(1),
  location: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  description: z.array(z.string()),
  technologies: z.array(z.string()),
});

const educationSchema = z.object({
  id: z.string().min(1),
  institution: z.string().min(1),
  degree: z.string().min(1),
  field: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  description: z.string().optional(),
});

const certificateSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1),
  date: z.string().optional(),
  credentialUrl: z.string().optional(),
  image: z.string().optional(),
});

const skillSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: z.enum([
    "frontend",
    "backend",
    "database",
    "devops",
    "tools",
    "other",
  ]),
  level: z.enum(["beginner", "intermediate", "advanced", "expert"]),
});

export const portfolioContentSchema = z.object({
  site: z.object({
    name: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    url: z.string().min(1),
    ogImage: z.string().min(1),
    profileImage: z.string().min(1),
    profilePortraitImage: z.string().min(1),
    links: z.object({
      github: z.string().min(1),
      linkedin: z.string().min(1),
      twitter: z.string().min(1),
      email: z.string().email(),
    }),
  }),
  copy: z.object({
    heroRole: z.string().min(1),
    heroSummary: z.string().min(1),
    about: z.array(z.string()).min(1),
  }),
  projects: z.array(projectSchema),
  experiences: z.array(experienceSchema),
  education: z.array(educationSchema),
  certificates: z.array(certificateSchema),
  skills: z.array(skillSchema),
  github: z.object({
    username: z.string().min(1),
    repositories: z.number().int().nonnegative(),
    followers: z.number().int().nonnegative(),
    following: z.number().int().nonnegative(),
    contributions: z.number().int().nonnegative(),
  }),
});
