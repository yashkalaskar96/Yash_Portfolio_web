import type { Metadata } from "next";

import type { SiteConfig } from "@/types";

type BuildMetadataOptions = {
  site: SiteConfig;
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
};

export function buildMetadata({
  site,
  title,
  description = site.description,
  path = "",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const pageTitle = title ? `${title} | ${site.name}` : site.title;
  const url = `${site.url}${path}`;

  return {
    title: pageTitle,
    description,
    metadataBase: new URL(site.url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: site.name,
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          alt: site.title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [site.ogImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
