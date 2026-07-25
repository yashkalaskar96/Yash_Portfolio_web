import type { Metadata } from "next";

import { PageHeader } from "@/layout/page-header";
import { ContactSection } from "@/sections/contact";
import { buildMetadata } from "@/lib/metadata";
import { getContent } from "@/lib/content/store";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return buildMetadata({
    site,
    title: "Contact",
    description: "Get in touch about collaborations, roles, or consulting.",
    path: "/contact",
  });
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Send a message using the form below. Submission is a local placeholder."
      />
      <ContactSection hideHeading />
    </>
  );
}
