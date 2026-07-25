import Link from "next/link";

import { ProjectGrid } from "@/components/project-grid";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button-variants";
import { sectionIds } from "@/constants";
import { getContent } from "@/lib/content/store";
import { cn } from "@/lib/utils";

type ProjectsSectionProps = {
  featuredOnly?: boolean;
  showViewAll?: boolean;
};

export async function ProjectsSection({
  featuredOnly = true,
  showViewAll = true,
}: ProjectsSectionProps) {
  const { projects } = await getContent();
  const items = featuredOnly
    ? projects.filter((project) => project.featured)
    : projects;

  return (
    <Section
      id={sectionIds.projects}
      title="Projects"
      description="Real projects, shipped end to end. Click a card for the architecture behind it."
    >
      <ProjectGrid projects={items} />
      {showViewAll ? (
        <div className="mt-8">
          <Link
            href="/projects"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            View all projects
          </Link>
        </div>
      ) : null}
    </Section>
  );
}
