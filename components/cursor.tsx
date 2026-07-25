"use client";

import * as React from "react";

import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, [data-magnetic], [data-cursor-hover]';

export function Cursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = React.useState(false);
  const dotRef = React.useRef<HTMLDivElement>(null);
  const ringRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    setEnabled(isFinePointer);
  }, [prefersReducedMotion]);

  React.useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("cursor-none-custom");

    const gsapInstance = registerGsap();
    const dotX = gsapInstance.quickTo(dotRef.current, "x", { duration: 0.08, ease: "power3.out" });
    const dotY = gsapInstance.quickTo(dotRef.current, "y", { duration: 0.08, ease: "power3.out" });
    const ringX = gsapInstance.quickTo(ringRef.current, "x", { duration: 0.35, ease: "power3.out" });
    const ringY = gsapInstance.quickTo(ringRef.current, "y", { duration: 0.35, ease: "power3.out" });

    const handleMove = (event: PointerEvent) => {
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const handleOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      const isInteractive = target?.closest(INTERACTIVE_SELECTOR);
      ringRef.current?.classList.toggle("scale-150", Boolean(isInteractive));
      ringRef.current?.classList.toggle("opacity-60", Boolean(isInteractive));
    };

    const handleLeaveWindow = () => {
      gsapInstance.to([dotRef.current, ringRef.current], { opacity: 0, duration: 0.2 });
    };
    const handleEnterWindow = () => {
      gsapInstance.to([dotRef.current, ringRef.current], { opacity: 1, duration: 0.2 });
    };

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerover", handleOver);
    document.documentElement.addEventListener("mouseleave", handleLeaveWindow);
    document.documentElement.addEventListener("mouseenter", handleEnterWindow);

    return () => {
      document.documentElement.classList.remove("cursor-none-custom");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      document.documentElement.removeEventListener("mouseleave", handleLeaveWindow);
      document.documentElement.removeEventListener("mouseenter", handleEnterWindow);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={dotRef}
        className="fixed left-0 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/50 opacity-40 transition-[scale,opacity] duration-200 ease-out"
      />
    </div>
  );
}
