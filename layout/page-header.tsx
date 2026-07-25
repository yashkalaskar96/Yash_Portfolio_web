import { Container } from "@/components/container";

type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-border bg-muted/20 py-12 sm:py-16">
      <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-70" />
      <Container className="relative">
        <h1 className="page-header-reveal text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="page-header-reveal-delay mt-3 max-w-2xl text-base text-muted-foreground sm:text-lg">
            {description}
          </p>
        ) : null}
      </Container>
    </header>
  );
}
