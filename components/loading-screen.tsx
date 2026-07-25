"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useContent } from "@/context/content-provider";

const BOOT_LINES = [
  "Loading Java Runtime...",
  "Loading Spring Boot...",
  "Loading Angular...",
  "Connecting Database...",
  "Portfolio Ready",
];

const SESSION_KEY = "portfolio:booted";

export function LoadingScreen() {
  const pathname = usePathname();
  const { site } = useContent();
  const prefersReducedMotion = useReducedMotion();
  const [skip, setSkip] = React.useState(true);
  const [visible, setVisible] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const lineRefs = React.useRef<Array<HTMLLIElement | null>>([]);

  React.useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    const alreadyBooted = window.sessionStorage.getItem(SESSION_KEY) === "1";
    if (!alreadyBooted) {
      setSkip(false);
      setVisible(true);
    }
  }, [pathname]);

  React.useEffect(() => {
    if (pathname.startsWith("/admin") || skip || !visible) return;

    if (prefersReducedMotion) {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      setVisible(false);
      return;
    }

    const gsapInstance = registerGsap();
    const originalOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const ctx = gsapInstance.context(() => {
      const tl = gsapInstance.timeline({
        onComplete: () => {
          window.sessionStorage.setItem(SESSION_KEY, "1");
          gsapInstance.to(rootRef.current, {
            opacity: 0,
            scale: 1.02,
            duration: 0.6,
            ease: "power2.inOut",
            onComplete: () => setVisible(false),
          });
        },
      });

      lineRefs.current.forEach((line, index) => {
        if (!line) return;
        tl.fromTo(
          line,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
          index === 0 ? 0 : "+=0.18",
        );
      });

      tl.to(
        barRef.current,
        { scaleX: 1, duration: 1.6, ease: "power2.inOut" },
        0,
      );
      tl.to({}, { duration: 0.5 });
    }, rootRef);

    return () => {
      ctx.revert();
      document.documentElement.style.overflow = originalOverflow;
    };
  }, [pathname, skip, visible, prefersReducedMotion]);

  if (pathname.startsWith("/admin") || skip || !visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
    >
      <div className="w-full max-w-sm px-6 font-mono">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {site.name.split(" ")[0]}
          <span className="text-primary">.</span>boot
        </p>
        <ul className="space-y-2 text-sm text-foreground">
          {BOOT_LINES.map((line, index) => (
            <li
              key={line}
              ref={(el) => {
                lineRefs.current[index] = el;
              }}
              className="flex items-center gap-2 opacity-0"
            >
              <span aria-hidden="true" className="text-primary">
                {index === BOOT_LINES.length - 1 ? "✓" : "$"}
              </span>
              {line}
            </li>
          ))}
        </ul>
        <div className="mt-6 h-px w-full overflow-hidden bg-border">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-primary"
          />
        </div>
      </div>
    </div>
  );
}
