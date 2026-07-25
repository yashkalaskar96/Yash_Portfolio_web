import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/glass-card";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types";

type SkillCardProps = {
  skill: Skill;
  className?: string;
};

const levelLabel: Record<Skill["level"], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
};

export function SkillCard({ skill, className }: SkillCardProps) {
  return (
    <GlassCard
      className={cn(
        "glow-border group flex flex-col gap-3 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-sm",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-medium text-foreground transition-colors duration-300 group-hover:text-gradient-neon">
          {skill.name}
        </h3>
        <Badge variant="outline">{levelLabel[skill.level]}</Badge>
      </div>
      <p className="text-sm capitalize text-muted-foreground">
        {skill.category}
      </p>
    </GlassCard>
  );
}
