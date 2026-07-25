import { Code2 } from "lucide-react";

import { AnimatedCounter } from "@/components/animated-counter";
import { ContributionHeatmap } from "@/components/contribution-heatmap";
import { GlassCard } from "@/components/glass-card";
import { Section } from "@/components/section";
import { sectionIds } from "@/constants";
import { getContent } from "@/lib/content/store";

export async function GitHubSection() {
  const { github, site } = await getContent();
  const stats = [
    { label: "Repositories", value: github.repositories },
    { label: "Followers", value: github.followers },
    { label: "Following", value: github.following },
    { label: "Contributions", value: github.contributions },
  ] as const;

  return (
    <Section
      id={sectionIds.github}
      title="GitHub"
      description="Public activity snapshot."
    >
      <GlassCard className="glow-border space-y-6 shadow-glow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Code2 aria-hidden="true" className="size-5 text-primary" />
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:underline"
            >
              @{github.username}
            </a>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-emerald-500"
            />
            activity snapshot
          </span>
        </div>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-2xl font-semibold tabular-nums text-foreground">
                <AnimatedCounter value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-border/60 pt-6">
          <p className="mb-3 text-sm text-muted-foreground">
            Contribution activity
          </p>
          <ContributionHeatmap />
        </div>
      </GlassCard>
    </Section>
  );
}
