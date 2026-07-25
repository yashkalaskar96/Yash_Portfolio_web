"use client";

import Link from "next/link";
import { BriefcaseBusiness, Code2, Mail, X } from "lucide-react";

import { Container } from "@/components/container";
import { Separator } from "@/components/ui/separator";
import { navItems } from "@/constants";
import { useContent } from "@/context/content-provider";
import { getSocialLinks } from "@/lib/content/social";

const iconMap = {
  github: Code2,
  linkedin: BriefcaseBusiness,
  twitter: X,
  email: Mail,
} as const;

export function Footer() {
  const content = useContent();
  const socialLinks = getSocialLinks(content);
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <p className="text-base font-semibold text-foreground">
              {content.site.name}
            </p>
            <p className="max-w-sm text-sm text-muted-foreground">
              {content.site.description}
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="mb-3 text-sm font-medium text-foreground">Pages</p>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    prefetch
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 text-sm font-medium text-foreground">Connect</p>
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.icon];
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.icon === "email" ? undefined : "_blank"}
                      rel={
                        link.icon === "email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:text-foreground"
                      aria-label={link.label}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          © {year} {content.site.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
