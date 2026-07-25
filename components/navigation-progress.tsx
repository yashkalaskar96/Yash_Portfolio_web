"use client";

import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { cn } from "@/lib/utils";

/**
 * Thin top progress bar for soft navigations. Gives immediate feedback
 * while the next route's RSC payload / chunk compiles or loads.
 */
export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const timersRef = React.useRef<number[]>([]);
  const isFirstRender = React.useRef(true);

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    clearTimers();
    setVisible(true);
    setProgress(12);

    timersRef.current.push(
      window.setTimeout(() => setProgress(55), 80),
      window.setTimeout(() => setProgress(78), 220),
      window.setTimeout(() => {
        setProgress(100);
        timersRef.current.push(
          window.setTimeout(() => {
            setVisible(false);
            setProgress(0);
          }, 180),
        );
      }, 360),
    );

    return clearTimers;
  }, [pathname, searchParams, clearTimers]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-0.5 bg-transparent"
    >
      <div
        className={cn(
          "h-full bg-primary transition-[width] duration-200 ease-out",
          progress >= 100 && "w-full",
          progress >= 78 && progress < 100 && "w-4/5",
          progress >= 55 && progress < 78 && "w-1/2",
          progress >= 12 && progress < 55 && "w-1/6",
          progress < 12 && "w-0",
        )}
      />
    </div>
  );
}
