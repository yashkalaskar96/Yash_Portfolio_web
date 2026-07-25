"use client";

import { usePathname } from "next/navigation";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

type SiteShellProps = {
  children: React.ReactNode;
};

/**
 * Application chrome: skip link, sticky navbar, main landmark, footer.
 * Admin routes render without marketing chrome.
 */
export function SiteShell({ children }: SiteShellProps) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <main id="main-content">{children}</main>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-sm focus:ring-2 focus:ring-ring"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="min-h-[calc(100vh-8rem)] flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
