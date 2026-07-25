"use client";

import * as React from "react";

type UseInViewOptions = {
  once?: boolean;
  margin?: string;
  threshold?: number;
};

/**
 * IntersectionObserver-backed "has this element entered the viewport"
 * hook. Shared by scroll-reveal wrappers, the skills galaxy mount gate,
 * animated counters, and heatmap stagger entrances.
 */
export function useInView<T extends HTMLElement>({
  once = true,
  margin = "0px",
  threshold = 0.15,
}: UseInViewOptions = {}) {
  const ref = React.useRef<T>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin: margin, threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, margin, threshold]);

  return { ref, inView };
}
