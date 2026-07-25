import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { ThemeProvider } from "@/context/theme-provider";
import { SmoothScrollProvider } from "@/context/smooth-scroll-provider";
import { ContentProvider } from "@/context/content-provider";
import { SiteShell } from "@/layout/site-shell";
import { LoadingScreen } from "@/components/loading-screen";
import { Cursor } from "@/components/cursor";
import { RoutePrefetcher } from "@/components/route-prefetcher";
import { NavigationProgressBoundary } from "@/components/navigation-progress-boundary";
import { buildMetadata } from "@/lib/metadata";
import { getContent } from "@/lib/content/store";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    ...buildMetadata({ site }),
    applicationName: site.name,
    authors: [{ name: site.name }],
    creator: site.name,
    keywords: [
      "software engineer",
      "portfolio",
      "next.js",
      "react",
      "typescript",
    ],
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getContent();

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ContentProvider value={content}>
            <LoadingScreen />
            <NavigationProgressBoundary />
            <RoutePrefetcher />
            <Cursor />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-noise"
            >
              <div className="absolute inset-0 bg-grid" />
              <div className="animate-blob-drift absolute -left-32 top-[-10%] size-[32rem] rounded-full bg-neon-blue/20 blur-[120px]" />
              <div className="animate-blob-drift-slow absolute -right-32 top-1/3 size-[28rem] rounded-full bg-neon-purple/20 blur-[120px]" />
            </div>
            <SmoothScrollProvider>
              <div className="flex min-h-screen flex-col">
                <SiteShell>{children}</SiteShell>
              </div>
            </SmoothScrollProvider>
          </ContentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
