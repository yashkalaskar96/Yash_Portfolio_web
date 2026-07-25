"use client";

import * as React from "react";

import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type UseMagneticOptions = {
  strength?: number;
};

/**
 * Pulls the referenced element toward the pointer while hovered, springs
 * back on leave. GPU-cheap (transform only). No-ops under reduced motion
 * or on touch/coarse pointers.
 */
export function useMagnetic<T extends HTMLElement>({
  strength = 0.35,
}: UseMagneticOptions = {}) {
  const ref = React.useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();

  React.useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const gsapInstance = registerGsap();
    const xTo = gsapInstance.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsapInstance.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const handlePointerMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = event.clientX - (rect.left + rect.width / 2);
      const relY = event.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handlePointerLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", handlePointerMove);
    el.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [prefersReducedMotion, strength]);

  return ref;
}
