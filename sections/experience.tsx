import Link from "next/link";

import { Section } from "@/components/section";
import { Timeline } from "@/components/timeline";
import { buttonVariants } from "@/components/ui/button-variants";
import { sectionIds } from "@/constants";
import { getContent } from "@/lib/content/store";
import { cn } from "@/lib/utils";
import type { TimelineItem } from "@/types";

type ExperienceSectionProps = {
  limit?: number;
  showViewAll?: boolean;
  hideHeading?: boolean;
};

export async function ExperienceSection({
  limit,
  showViewAll = true,
  hideHeading = false,
}: ExperienceSectionProps) {
  const { experiences } = await getContent();
  const timelineItems: TimelineItem[] = experiences.map((item) => ({
    id: item.id,
    title: item.role,
    subtitle: `${item.company} · ${item.location}`,
    period: `${item.startDate} — ${item.endDate}`,
    description: item.description,
    tags: item.technologies,
  }));
  const items =
    typeof limit === "number" ? timelineItems.slice(0, limit) : timelineItems;

  return (
    <Section
      id={sectionIds.experience}
      title="Experience"
      description="Career timeline. Full history lives on the Experience page."
      hideHeading={hideHeading}
    >
      <Timeline items={items} />
      {showViewAll ? (
        <div className="mt-8">
          <Link
            href="/experience"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            View full experience
          </Link>
        </div>
      ) : null}
    </Section>
  );
}
