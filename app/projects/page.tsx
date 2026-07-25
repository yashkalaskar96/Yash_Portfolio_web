import type { Metadata } from "next";
import dynamic from "next/dynamic";

import { PageHeader } from "@/layout/page-header";
import { Container } from "@/components/container";
import { buildMetadata } from "@/lib/metadata";
import { getContent } from "@/lib/content/store";

const ProjectGrid = dynamic(() =>
  import("@/components/project-grid").then((mod) => mod.ProjectGrid),
);

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return buildMetadata({
    site,
    title: "Projects",
    description: "Selected software projects and case studies.",
    path: "/projects",
  });
}

export default async function ProjectsPage() {
  const { projects } = await getContent();

  return (
    <>
      <PageHeader
        title="Projects"
        description="A growing collection of product and platform work."
      />
      <Container className="py-12 sm:py-16">
        <ProjectGrid projects={projects} />
      </Container>
    </>
  );
}
