import type { Metadata } from "next";
import dynamic from "next/dynamic";

import { GlassCard } from "@/components/glass-card";
import { Container } from "@/components/container";
import { PageHeader } from "@/layout/page-header";
import { buildMetadata } from "@/lib/metadata";
import { getContent } from "@/lib/content/store";

const ResumeViewer = dynamic(
  () =>
    import("@/components/resume-viewer").then((mod) => mod.ResumeViewer),
  {
    loading: () => (
      <div className="h-9 w-36 animate-pulse rounded-lg bg-muted" />
    ),
  },
);

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return buildMetadata({
    site,
    title: "Resume",
    description: `Resume and professional summary for ${site.name}.`,
    path: "/resume",
  });
}

export default async function ResumePage() {
  return (
    <>
      <PageHeader
        title="Resume"
        description="Preview or download the latest resume PDF."
      />
      <Container className="py-12 sm:py-16">
        <GlassCard className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-muted-foreground">
            Place your PDF at{" "}
            <code className="font-mono text-sm">/public/resume.pdf</code> to
            enable preview and download.
          </p>
          <div className="flex justify-center">
            <ResumeViewer />
          </div>
        </GlassCard>
      </Container>
    </>
  );
}
