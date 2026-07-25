"use client";

import dynamic from "next/dynamic";
import { motion } from "motion/react";

import type { Project } from "@/types";

const ProjectCard = dynamic(() =>
  import("@/components/project-card").then((mod) => mod.ProjectCard),
);

type ProjectGridProps = {
  projects: Project[];
  className?: string;
};

/** Staggered-entrance project grid, shared by the home preview and /projects. */
export function ProjectGrid({ projects, className }: ProjectGridProps) {
  return (
    <ul className={className ?? "grid gap-6 sm:grid-cols-2"}>
      {projects.map((project, index) => (
        <motion.li
          key={project.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
        >
          <ProjectCard project={project} priority={index < 2} />
        </motion.li>
      ))}
    </ul>
  );
}
