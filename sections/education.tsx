import { Section } from "@/components/section";
import { Timeline } from "@/components/timeline";
import { sectionIds } from "@/constants";
import { getContent } from "@/lib/content/store";
import type { TimelineItem } from "@/types";

export async function EducationSection() {
  const { education } = await getContent();
  const educationItems: TimelineItem[] = education.map((item) => ({
    id: item.id,
    title: item.degree,
    subtitle: `${item.institution} · ${item.field}`,
    period: `${item.startDate} — ${item.endDate}`,
    description: item.description ?? "",
  }));

  return (
    <Section
      id={sectionIds.education}
      title="Education"
      description="Academic background."
    >
      <Timeline items={educationItems} variant="cards" />
    </Section>
  );
}
