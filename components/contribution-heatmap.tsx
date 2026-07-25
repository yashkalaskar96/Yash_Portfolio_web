"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const WEEKS = 20;
const DAYS = 7;

const LEVEL_CLASSES = [
  "bg-muted",
  "bg-neon-blue/20",
  "bg-neon-blue/40",
  "bg-neon-blue/70",
  "bg-neon-blue",
];

/** Deterministic pseudo-random level so server and client render identical output. */
function levelFor(index: number) {
  const x = Math.sin((index + 1) * 12.9898) * 43758.5453;
  const roll = x - Math.floor(x);
  if (roll < 0.35) return 0;
  if (roll < 0.6) return 1;
  if (roll < 0.8) return 2;
  if (roll < 0.93) return 3;
  return 4;
}

type ContributionHeatmapProps = {
  className?: string;
};

export function ContributionHeatmap({ className }: ContributionHeatmapProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const animate = inView && !prefersReducedMotion;

  const cells = React.useMemo(
    () => Array.from({ length: WEEKS * DAYS }, (_, index) => levelFor(index)),
    [],
  );

  return (
    <div ref={ref} className={cn("space-y-2", className)}>
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${WEEKS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${DAYS}, minmax(0, 1fr))`,
          gridAutoFlow: "column",
        }}
      >
        {cells.map((level, index) => (
          <div
            key={index}
            aria-hidden="true"
            className={cn(
              "size-2.5 rounded-sm sm:size-3",
              LEVEL_CLASSES[level],
              animate && "animate-in fade-in zoom-in-50",
            )}
            style={
              animate
                ? {
                    animationDelay: `${Math.min(index * 4, 600)}ms`,
                    animationDuration: "400ms",
                    animationFillMode: "backwards",
                  }
                : undefined
            }
          />
        ))}
      </div>
      <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
        <span>Less</span>
        {LEVEL_CLASSES.map((levelClass, index) => (
          <span key={index} aria-hidden="true" className={cn("size-2.5 rounded-sm", levelClass)} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
