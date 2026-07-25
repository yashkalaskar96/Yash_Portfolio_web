import {
  AboutSection,
  CertificatesSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  GitHubSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from "@/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection limit={2} />
      <ProjectsSection featuredOnly />
      <EducationSection />
      <CertificatesSection />
      <GitHubSection />
      <ContactSection />
    </>
  );
}
