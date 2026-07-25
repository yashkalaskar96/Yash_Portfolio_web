"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

import { registerGsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type SmoothScrollProviderProps = {
  children: React.ReactNode;
};

/**
 * Drives smooth scrolling via Lenis and keeps GSAP ScrollTrigger in sync.
 * Resets scroll instantly on route changes so navigations feel snappy.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    if (prefersReducedMotion) return;

    const gsapInstance = registerGsap();
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsapInstance.ticker.add(tick);
    gsapInstance.ticker.lagSmoothing(0);

    return () => {
      gsapInstance.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  React.useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  return <>{children}</>;
}
