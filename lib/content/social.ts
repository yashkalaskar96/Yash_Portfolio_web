import type { PortfolioContent } from "@/types/content";
import type { SocialLink } from "@/types";

export function getSocialLinks(content: PortfolioContent): SocialLink[] {
  const { links } = content.site;
  return [
    { label: "GitHub", href: links.github, icon: "github" },
    { label: "LinkedIn", href: links.linkedin, icon: "linkedin" },
    { label: "Twitter", href: links.twitter, icon: "twitter" },
    {
      label: "Email",
      href: `mailto:${links.email}`,
      icon: "email",
    },
  ];
}
