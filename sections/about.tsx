"use client";

import Image from "next/image";

import { Section } from "@/components/section";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { sectionIds } from "@/constants";
import { useContent } from "@/context/content-provider";

export function AboutSection() {
  const { site, copy } = useContent();

  return (
    <Section
      id={sectionIds.about}
      title="About"
      description="Background, focus areas, and how this site is put together."
    >
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,280px)_1fr]">
        <figure className="mx-auto w-full max-w-[280px] lg:mx-0">
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-muted shadow-sm">
            <Image
              src={site.profilePortraitImage}
              alt={`Professional portrait of ${site.name}`}
              width={560}
              height={700}
              quality={90}
              sizes="(max-width: 1024px) 280px, 280px"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 text-center text-sm text-muted-foreground lg:text-left">
            {site.name}
          </figcaption>
        </figure>

        <div className="space-y-8">
          <div className="space-y-4 text-muted-foreground">
            {copy.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
          <ArchitectureDiagram
            title="Portfolio architecture"
            nodes={[
              {
                id: "app",
                label: "App Router",
                description: "Pages, metadata, and route segments",
              },
              {
                id: "sections",
                label: "Sections",
                description: "Composable page blocks with semantic HTML",
              },
              {
                id: "components",
                label: "Components",
                description: "Reusable UI primitives and patterns",
              },
            ]}
          />
        </div>
      </div>
    </Section>
  );
}
