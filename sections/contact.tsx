import dynamic from "next/dynamic";

import { GlassCard } from "@/components/glass-card";
import { Section } from "@/components/section";
import { sectionIds } from "@/constants";
import { getContent } from "@/lib/content/store";

const ContactForm = dynamic(() =>
  import("@/components/contact-form").then((mod) => mod.ContactForm),
);

type ContactSectionProps = {
  hideHeading?: boolean;
};

export async function ContactSection({
  hideHeading = false,
}: ContactSectionProps) {
  const { site } = await getContent();

  return (
    <Section
      id={sectionIds.contact}
      title="Contact"
      description={`Prefer email? Reach out at ${site.links.email}.`}
      containerSize="md"
      hideHeading={hideHeading}
    >
      <div className="relative overflow-hidden rounded-2xl">
        <div
          aria-hidden="true"
          className="bg-grid absolute inset-0 opacity-70"
        />
        <GlassCard className="glow-border relative space-y-6 shadow-glow-md">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-1.5 animate-pulse rounded-full bg-emerald-500"
              />
              mission-control · uplink ready
            </span>
            <span>{site.links.email}</span>
          </div>
          <ContactForm />
        </GlassCard>
      </div>
    </Section>
  );
}
