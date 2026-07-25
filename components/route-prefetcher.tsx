"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { navItems } from "@/constants";

/**
 * Warms App Router segments in the background so the first click
 * on Projects / Experience / Resume / Contact does not wait on compile.
 */
export function RoutePrefetcher() {
  const router = useRouter();

  React.useEffect(() => {
    const routes = navItems
      .map((item) => item.href)
      .filter((href) => href !== "/");

    const prefetchAll = () => {
      for (const href of routes) {
        void router.prefetch(href);
      }
    };

    const idleWindow = window as Window & {
      requestIdleCallback?: (
        callback: IdleRequestCallback,
        options?: IdleRequestOptions,
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      const idleId = idleWindow.requestIdleCallback(prefetchAll, {
        timeout: 1500,
      });
      return () => idleWindow.cancelIdleCallback?.(idleId);
    }

    const timeoutId = window.setTimeout(prefetchAll, 400);
    return () => window.clearTimeout(timeoutId);
  }, [router]);

  return null;
}
