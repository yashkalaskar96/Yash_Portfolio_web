"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

import { Container } from "@/components/container";
import { Terminal } from "@/components/terminal";
import { ParticlesCanvas } from "@/components/particles-canvas";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMagnetic } from "@/hooks/use-magnetic";
import { useContent } from "@/context/content-provider";

function SplitHeading({ text, id }: { text: string; id: string }) {
  const chars = React.useMemo(() => Array.from(text), [text]);
  return (
    <h1 id={id} className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
      {chars.map((char, index) =>
        char === " " ? (
          <span key={index} style={{ whiteSpace: "pre" }}>
            {" "}
          </span>
        ) : (
          <span
            key={index}
            data-hero-char
            className="inline-block will-change-transform"
          >
            {char}
          </span>
        ),
      )}
    </h1>
  );
}

function FloatingBadge({
  children,
  className,
  depth,
  smoothX,
  smoothY,
}: {
  children: React.ReactNode;
  className: string;
  depth: number;
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(smoothX, (v) => v * depth);
  const y = useTransform(smoothY, (v) => v * depth);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className={cn(
        "glow-border hidden select-none rounded-lg border border-border/60 bg-card/70 px-3 py-2 font-mono text-xs text-muted-foreground shadow-glow-sm backdrop-blur-md lg:block",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

function HeroAvatar({
  smoothX,
  smoothY,
}: {
  smoothX: ReturnType<typeof useSpring>;
  smoothY: ReturnType<typeof useSpring>;
}) {
  const { site, copy } = useContent();
  const x = useTransform(smoothX, (v) => v * 0.25);
  const y = useTransform(smoothY, (v) => v * 0.25);

  return (
    <motion.div
      style={{ x, y }}
      initial={{ opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
      className="avatar-ring inline-block rounded-full p-[3px]"
    >
      <div className="rounded-full bg-background p-1">
        <Image
          src={site.profileImage}
          alt={`${site.name} — ${copy.heroRole}`}
          width={160}
          height={160}
          priority
          quality={90}
          sizes="(max-width: 640px) 112px, 160px"
          className="size-28 rounded-full object-cover object-top sm:size-40"
        />
      </div>
    </motion.div>
  );
}

export function HeroSection() {
  const { site, copy } = useContent();
  const headingRef = React.useRef<HTMLDivElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20, mass: 0.4 });

  const primaryCtaRef = useMagnetic<HTMLAnchorElement>({ strength: 0.4 });
  const secondaryCtaRef = useMagnetic<HTMLAnchorElement>({ strength: 0.4 });

  React.useEffect(() => {
    if (prefersReducedMotion || !headingRef.current) return;

    const gsapInstance = registerGsap();
    const ctx = gsapInstance.context(() => {
      gsapInstance.fromTo(
        "[data-hero-char]",
        { opacity: 0, y: 24, rotateX: -40 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.025,
        },
      );
      gsapInstance.fromTo(
        "[data-hero-reveal]",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.1, delay: 0.3 },
      );
    }, headingRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left - rect.width / 2);
    mouseY.set(event.clientY - rect.top - rect.height / 2);
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden border-b border-border py-20 sm:py-28"
    >
      <div aria-hidden="true" className="absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-neon-blue/10 blur-[140px]" />
        <ParticlesCanvas />
      </div>

      <Container className="relative z-10 grid items-center gap-10 lg:grid-cols-2">
        <div ref={headingRef} className="space-y-6">
          <HeroAvatar smoothX={smoothX} smoothY={smoothY} />
          <p
            data-hero-reveal
            className="text-sm font-medium uppercase tracking-wide text-muted-foreground"
          >
            {copy.heroRole}
          </p>
          <SplitHeading text={site.name} id="hero-heading" />
          <p data-hero-reveal className="max-w-xl text-lg text-muted-foreground">
            {copy.heroSummary}
          </p>
          <div data-hero-reveal className="flex flex-wrap gap-3">
            <Link
              ref={primaryCtaRef}
              data-magnetic
              href="/projects"
              className={cn(buttonVariants({ variant: "default", size: "lg" }))}
            >
              View Projects
            </Link>
            <Link
              ref={secondaryCtaRef}
              data-magnetic
              href="/contact"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="relative">
          <FloatingBadge
            depth={0.6}
            smoothX={smoothX}
            smoothY={smoothY}
            className="absolute -left-6 -top-8 -rotate-3"
          >
            git push origin main
          </FloatingBadge>
          <FloatingBadge
            depth={-0.5}
            smoothX={smoothX}
            smoothY={smoothY}
            className="absolute -bottom-6 -right-4 rotate-2"
          >
            {"{ status: \"online\" }"}
          </FloatingBadge>

          <Terminal
            title="~/portfolio"
            interactive
            lines={[
              { type: "comment", content: "Portfolio bootstrap ready" },
              { type: "command", content: "whoami" },
              { type: "output", content: `${site.name} — ${copy.heroRole}` },
              { type: "command", content: "cat stack.txt" },
              {
                type: "output",
                content: "Java · Spring Boot · Angular · Node.js · Python",
              },
              { type: "comment", content: "Type 'help' to explore this site" },
            ]}
          />
        </div>
      </Container>
    </section>
  );
}
