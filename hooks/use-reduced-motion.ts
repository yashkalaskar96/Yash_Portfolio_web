"use client";

import { useMediaQuery } from "@/hooks/use-media-query";

/**
 * Central accessibility gate for cinematic effects.
 * Every heavy/decorative animation (3D, particles, scroll-scrub) checks
 * this and falls back to a calm, static presentation when true.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
