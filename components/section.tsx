import { cn } from "@/lib/utils";

import { Container } from "@/components/container";

type SectionProps = React.ComponentProps<"section"> & {
  id?: string;
  title?: string;
  description?: string;
  containerSize?: "sm" | "md" | "lg" | "full";
  /** Visually hide the heading while keeping it available to assistive tech */
  hideHeading?: boolean;
};

export function Section({
  id,
  title,
  description,
  containerSize = "lg",
  hideHeading = false,
  className,
  children,
  ...props
}: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn("section-reveal scroll-mt-24 py-16 sm:py-20 lg:py-24", className)}
      {...props}
    >
      <Container size={containerSize}>
        {title ? (
          <header
            className={cn(
              "mb-10 max-w-2xl space-y-3",
              hideHeading && "sr-only",
            )}
          >
            <h2
              id={headingId}
              className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              {title}
            </h2>
            {description ? (
              <p className="text-base text-muted-foreground sm:text-lg">
                {description}
              </p>
            ) : null}
          </header>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
