
import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { siteConfig } from "@/config/site";

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const adsensePublisherId = "ca-pub-7727252016579580";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "Free Online Image Converter & Image Tools | SmartFileTools",
    template: "%s",
  },

  description: siteConfig.description,
  applicationName: siteConfig.name,

  // Google AdSense site verification
  other: {
    "google-adsense-account": adsensePublisherId,
  },

  alternates: { canonical: "/" },

  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Free Online Image Converter & Image Tools | SmartFileTools",
    description: siteConfig.description,
    url: siteConfig.url,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SmartFileTools online image tools",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Free Online Image Converter & Image Tools | SmartFileTools",
    description: siteConfig.description,
    images: ["/og-image.png"],
  },

  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/og-image.png`,
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
  };

  return (
    <html lang="en">
      <body>
        {/* Google AdSense script for ad serving */}
        <Script
          id="google-adsense"
          async
          strategy="beforeInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsensePublisherId}`}
          crossOrigin="anonymous"
        />

        {/* Organization and Website structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              organizationJsonLd,
              websiteJsonLd,
            ]).replace(/</g, "\\u003c"),
          }}
        />

        {/* Google Analytics */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />

            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}

        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
