import { Suspense } from "react";

import { NavigationProgress } from "@/components/navigation-progress";

/** Suspense boundary required because NavigationProgress reads search params. */
export function NavigationProgressBoundary() {
  return (
    <Suspense fallback={null}>
      <NavigationProgress />
    </Suspense>
  );
}
