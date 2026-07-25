import type {
  NavItem,
} from "@/types";

/** Static route chrome — not edited via admin. */
export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export const sectionIds = {
  hero: "hero",
  about: "about",
  skills: "skills",
  experience: "experience",
  projects: "projects",
  education: "education",
  certificates: "certificates",
  github: "github",
  contact: "contact",
} as const;
