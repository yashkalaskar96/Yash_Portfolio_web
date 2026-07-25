import type { Metadata } from "next";

import { PageHeader } from "@/layout/page-header";
import { ExperienceSection } from "@/sections/experience";
import { buildMetadata } from "@/lib/metadata";
import { getContent } from "@/lib/content/store";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return buildMetadata({
    site,
    title: "Experience",
    description: "Professional experience timeline and role highlights.",
    path: "/experience",
  });
}

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        title="Experience"
        description="Roles, impact, and the stacks used along the way."
      />
      <ExperienceSection showViewAll={false} hideHeading />
    </>
  );
}
