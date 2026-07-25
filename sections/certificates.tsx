import { ExternalLink } from "lucide-react";

import { GlassCard } from "@/components/glass-card";
import { Section } from "@/components/section";
import { sectionIds } from "@/constants";
import { getContent } from "@/lib/content/store";

export async function CertificatesSection() {
  const { certificates } = await getContent();

  return (
    <Section
      id={sectionIds.certificates}
      title="Certificates"
      description="Credentials, certifications, and recognitions."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {certificates.map((certificate) => (
          <li key={certificate.id}>
            <GlassCard className="glow-border h-full space-y-2 transition-shadow duration-300 hover:shadow-glow-sm">
              <h3 className="font-medium text-foreground">
                {certificate.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {certificate.issuer}
                {certificate.date ? ` · ${certificate.date}` : ""}
              </p>
              {certificate.credentialUrl ? (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:underline"
                >
                  View credential
                  <ExternalLink aria-hidden="true" className="size-3.5" />
                </a>
              ) : null}
            </GlassCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
