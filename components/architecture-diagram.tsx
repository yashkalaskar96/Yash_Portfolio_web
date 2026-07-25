"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { registerGsap } from "@/lib/gsap";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { ArchitectureNode } from "@/types";

type ArchitectureDiagramProps = {
  title?: string;
  nodes: ArchitectureNode[];
  className?: string;
};

type LinePoint = { x1: number; y1: number; x2: number; y2: number; length: number };

/**
 * Node grid with animated SVG connection lines drawn between consecutive
 * nodes. Reused for the portfolio's own architecture (About) and per-project
 * tech-stack flows (Projects modal).
 */
export function ArchitectureDiagram({
  title = "Architecture",
  nodes,
  className,
}: ArchitectureDiagramProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref: inViewRef, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const containerRef = React.useRef<HTMLDivElement>(null);
  const nodeRefs = React.useRef<Array<HTMLLIElement | null>>([]);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const [lines, setLines] = React.useState<LinePoint[]>([]);
  const [box, setBox] = React.useState({ width: 0, height: 0 });

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      containerRef.current = node;
      inViewRef.current = node;
    },
    [inViewRef],
  );

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function measure() {
      const containerRect = container!.getBoundingClientRect();
      setBox({ width: containerRect.width, height: containerRect.height });

      const points = nodeRefs.current
        .filter((el): el is HTMLLIElement => Boolean(el))
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            x: rect.left - containerRect.left + rect.width / 2,
            y: rect.top - containerRect.top + rect.height / 2,
          };
        });

      const nextLines: LinePoint[] = [];
      for (let i = 0; i < points.length - 1; i += 1) {
        const a = points[i];
        const b = points[i + 1];
        nextLines.push({
          x1: a.x,
          y1: a.y,
          x2: b.x,
          y2: b.y,
          length: Math.hypot(b.x - a.x, b.y - a.y),
        });
      }
      setLines(nextLines);
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [nodes]);

  React.useEffect(() => {
    if (prefersReducedMotion || !inView || !svgRef.current) return;
    const gsapInstance = registerGsap();
    const paths = svgRef.current.querySelectorAll<SVGLineElement>("[data-connection-line]");

    const ctx = gsapInstance.context(() => {
      paths.forEach((path, index) => {
        gsapInstance.to(path, {
          strokeDashoffset: 0,
          duration: 0.6,
          ease: "power2.inOut",
          delay: index * 0.15,
        });
      });
    }, svgRef);

    return () => ctx.revert();
  }, [inView, lines, prefersReducedMotion]);

  return (
    <figure
      className={cn("rounded-xl border border-border bg-muted/30 p-6", className)}
    >
      <figcaption className="mb-4 text-sm font-medium text-foreground">{title}</figcaption>
      <div ref={setRefs} className="relative">
        <svg
          ref={svgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          width={box.width}
          height={box.height}
        >
          {lines.map((line, index) => (
            <line
              key={index}
              data-connection-line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="var(--neon-blue)"
              strokeWidth={1.5}
              strokeOpacity={0.6}
              strokeDasharray={line.length}
              strokeDashoffset={prefersReducedMotion ? 0 : line.length}
            />
          ))}
        </svg>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nodes.map((node, index) => (
            <li
              key={node.id}
              ref={(el) => {
                nodeRefs.current[index] = el;
              }}
              className="glow-border relative rounded-lg border border-border bg-background p-4 transition-shadow duration-300 hover:shadow-glow-sm"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Layer {index + 1}
              </p>
              <p className="mt-1 font-medium text-foreground">{node.label}</p>
              {node.description ? (
                <p className="mt-1 text-sm text-muted-foreground">{node.description}</p>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
