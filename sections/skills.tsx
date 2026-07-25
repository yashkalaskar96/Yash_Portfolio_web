"use client";

import * as React from "react";
import dynamic from "next/dynamic";

import { Section } from "@/components/section";
import { sectionIds } from "@/constants";
import { useInView } from "@/hooks/use-in-view";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useContent } from "@/context/content-provider";

const SkillCard = dynamic(() =>
  import("@/components/skill-card").then((mod) => mod.SkillCard),
);

const SkillGalaxy = dynamic(
  () => import("@/components/skill-galaxy").then((mod) => mod.SkillGalaxy),
  { ssr: false },
);

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")),
    );
  } catch {
    return false;
  }
}

export function SkillsSection() {
  const { skills } = useContent();
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const [webglSupported, setWebglSupported] = React.useState(false);

  React.useEffect(() => {
    setWebglSupported(hasWebGL());
  }, []);

  const showGalaxy = inView && webglSupported && !prefersReducedMotion;

  return (
    <Section
      id={sectionIds.skills}
      title="Skills"
      description="A Java-centered stack. Hover a node in the galaxy to see what orbits it."
    >
      <div
        ref={ref}
        className="relative mb-10 h-[26rem] overflow-hidden rounded-2xl border border-border/60 bg-card/30 shadow-glow-sm sm:h-[30rem]"
      >
        {showGalaxy ? (
          <SkillGalaxy skills={skills} className="h-full w-full" />
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center text-sm text-muted-foreground">
            {prefersReducedMotion
              ? "Skills galaxy paused — reduced motion is enabled."
              : "Skills galaxy loading…"}
          </div>
        )}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <li key={skill.id}>
            <SkillCard skill={skill} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
