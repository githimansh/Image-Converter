
import type { Metadata } from "next";
import "./globals.css";

import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "SmartFileTools - Free Online Image Tools",
    template: "%s | SmartFileTools",
  },

  description:
    "Convert, resize, compress, crop and edit images online with SmartFileTools. Simple tools for JPG, PNG, WebP and other image formats.",

  applicationName: siteConfig.name,

  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "SmartFileTools - Free Online Image Tools",
    description: siteConfig.description,
    url: siteConfig.url,
  },

  twitter: {
    card: "summary_large_image",
    title: "SmartFileTools - Free Online Image Tools",
    description: siteConfig.description,
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
