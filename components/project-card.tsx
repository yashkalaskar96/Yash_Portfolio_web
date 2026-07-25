"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Code2, ExternalLink, Maximize2 } from "lucide-react";
import { motion, useMotionValue, useSpring } from "motion/react";

import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Modal } from "@/components/modal";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
  className?: string;
  priority?: boolean;
};

export function ProjectCard({ project, className, priority = false }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = React.useState(false);

  const rotateXValue = useMotionValue(0);
  const rotateYValue = useMotionValue(0);
  const rotateX = useSpring(rotateXValue, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(rotateYValue, { stiffness: 200, damping: 20 });

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    rotateYValue.set(relX * 10);
    rotateXValue.set(relY * -10);
  }

  function handlePointerLeave() {
    rotateXValue.set(0);
    rotateYValue.set(0);
  }

  return (
    <>
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn("group h-full", className)}
      >
        <Card className="glow-border flex h-full flex-col overflow-hidden border-border/60 bg-card/80 backdrop-blur-xl transition-shadow duration-300 hover:shadow-glow-md">
          <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-4 py-2">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-red-500/80" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-yellow-500/80" />
            <span aria-hidden="true" className="size-2.5 rounded-full bg-green-500/80" />
            <p className="ml-2 truncate font-mono text-xs text-muted-foreground">
              {project.title}
            </p>
          </div>

          <div className="relative aspect-video w-full overflow-hidden bg-muted">
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              priority={priority}
            />
          </div>
          <CardHeader>
            <CardTitle>{project.title}</CardTitle>
            <CardDescription>{project.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Badge variant="secondary">{tag}</Badge>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter className="flex-wrap gap-2">
            {project.liveUrl ? (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "default" }))}
              >
                <ExternalLink aria-hidden="true" />
                Live
                <span className="sr-only"> demo for {project.title}</span>
              </Link>
            ) : null}
            {project.repoUrl ? (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline" }))}
              >
                <Code2 aria-hidden="true" />
                Code
                <span className="sr-only"> repository for {project.title}</span>
              </Link>
            ) : null}
            <Button type="button" variant="ghost" onClick={() => setOpen(true)}>
              <Maximize2 aria-hidden="true" />
              Details
            </Button>
          </CardFooter>
        </Card>
      </motion.div>

      <Modal
        open={open}
        onOpenChange={setOpen}
        title={project.title}
        description={project.description}
        className="sm:max-w-2xl"
      >
        <div className="space-y-6">
          {project.longDescription ? (
            <p className="text-sm text-muted-foreground">{project.longDescription}</p>
          ) : null}
          <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Badge variant="secondary">{tag}</Badge>
              </li>
            ))}
          </ul>
          {project.architecture?.length ? (
            <ArchitectureDiagram title="Architecture" nodes={project.architecture} />
          ) : null}
        </div>
      </Modal>
    </>
  );
}
