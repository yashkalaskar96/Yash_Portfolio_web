"use client";

import * as React from "react";

import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { registerGsap } from "@/lib/gsap";

type AnimatedCounterProps = {
  value: number;
  duration?: number;
  className?: string;
  formatter?: (value: number) => string;
};

/** Counts up from 0 once scrolled into view. Shows the final value immediately under reduced motion. */
export function AnimatedCounter({
  value,
  duration = 1.4,
  className,
  formatter,
}: AnimatedCounterProps) {
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [display, setDisplay] = React.useState(prefersReducedMotion ? value : 0);

  React.useEffect(() => {
    if (!inView) return;

    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }

    const gsapInstance = registerGsap();
    const counter = { value: 0 };
    const tween = gsapInstance.to(counter, {
      value,
      duration,
      ease: "power2.out",
      onUpdate: () => setDisplay(Math.round(counter.value)),
    });

    return () => {
      tween.kill();
    };
  }, [inView, value, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {formatter ? formatter(display) : display.toLocaleString()}
    </span>
  );
}
