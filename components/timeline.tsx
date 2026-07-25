"use client";

import * as React from "react";

import { GlassCard } from "@/components/glass-card";
import { cn } from "@/lib/utils";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { TimelineItem } from "@/types";

type TimelineProps = {
  items: TimelineItem[];
  className?: string;
  /** "glow" = scroll-scrubbed glowing line timeline (Experience). "cards" = glass card grid (Education). */
  variant?: "glow" | "cards";
};

function TimelineBody({ item }: { item: TimelineItem }) {
  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
        <time className="text-sm text-muted-foreground">{item.period}</time>
      </div>
      <p className="text-sm font-medium text-muted-foreground">{item.subtitle}</p>
      {Array.isArray(item.description) ? (
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {item.description.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">{item.description}</p>
      )}
      {item.tags?.length ? (
        <ul className="flex flex-wrap gap-2 pt-1" aria-label="Tags">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function Timeline({ items, className, variant = "glow" }: TimelineProps) {
  const containerRef = React.useRef<HTMLElement>(null);
  const lineRef = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    const container = containerRef.current;
    if (prefersReducedMotion || !container) return;

    const gsapInstance = registerGsap();

    const ctx = gsapInstance.context(() => {
      const nodeEls = container.querySelectorAll<HTMLElement>("[data-timeline-item]");
      nodeEls.forEach((el) => {
        gsapInstance.fromTo(
          el,
          { opacity: 0, y: 28, scale: 0.96, filter: "blur(6px)" },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          },
        );
      });

      if (variant === "glow" && lineRef.current) {
        gsapInstance.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top 75%",
              end: "bottom 60%",
              scrub: 0.6,
            },
          },
        );
      }
    }, container);

    return () => ctx.revert();
  }, [prefersReducedMotion, variant, items.length]);

  if (variant === "cards") {
    return (
      <ul
        ref={containerRef as React.RefObject<HTMLUListElement>}
        className={cn("grid gap-4 sm:grid-cols-2", className)}
      >
        {items.map((item) => (
          <li key={item.id} data-timeline-item>
            <GlassCard className="glow-border h-full space-y-2">
              <TimelineBody item={item} />
            </GlassCard>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ol
      ref={containerRef as React.RefObject<HTMLOListElement>}
      className={cn("relative space-y-8 pl-6", className)}
    >
      <div aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-border" />
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-neon-blue via-neon-purple to-neon-blue shadow-glow-sm"
        style={{ transform: prefersReducedMotion ? undefined : "scaleY(0)" }}
      />
      {items.map((item) => (
        <li key={item.id} data-timeline-item className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[1.625rem] top-1.5 size-3 rounded-full border-2 border-background bg-primary shadow-glow-sm"
          />
          <TimelineBody item={item} />
        </li>
      ))}
    </ol>
  );
}
