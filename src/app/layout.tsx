import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import { TopProgressBar } from "@/components/ui/TopProgressBar";
import { Suspense } from "react";
import "./globals.css";
import "./marketing.css";

function getMetadataBase() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL || "https://rankved-gmb.vercel.app";
  const clean = raw.includes("localhost") ? "https://rankved-gmb.vercel.app" : raw.replace(/\/+$/, "");
  return new URL(clean);
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Local Panda | GMB Manager",
    template: "%s",
  },
  description:
    "Local Panda GMB Manager helps local businesses, clinics, and agencies automate Google Business Profile posts, geo-tagged photos, AI review replies, local rank tracking, and WhatsApp client reports.",
  keywords: [
    "Local Panda GMB Manager",
    "Google Business Profile manager",
    "AI GMB automation tool",
    "Google review auto reply",
    "local SEO rank grid",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/local-panda-icon.png",
    shortcut: "/local-panda-icon.png",
    apple: "/local-panda-icon.png",
  },
  openGraph: {
    siteName: "Local Panda GMB Manager",
    type: "website",
    title: "Local Panda GMB Manager: Automated AI Google Business Profile Growth",
    description:
      "Schedule geo-tagged GBP posts, automate crisp AI review replies safely, protect ratings from spam removals, and share monthly reports.",
    images: [
      {
        url: "/showcase/local-panda-gmb-manager-dashboard-overview.png",
        width: 1280,
        height: 800,
        alt: "Local Panda GMB Manager Dashboard Overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Local Panda GMB Manager",
    description:
      "AI-powered Google Business Profile scheduling, review auto-replies, local rank tracking, and automated reporting.",
    images: ["/showcase/local-panda-gmb-manager-dashboard-overview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Local Panda GMB Manager",
    url: "https://gmb.rankved.com",
    logo: "https://gmb.rankved.com/local-panda-logo.png",
    email: "rankved.business@gmail.com",
    parentOrganization: {
      "@type": "Organization",
      name: "RankVed Healthcare Martech Agency",
      url: "https://rankved.com/",
    },
    founder: {
      "@type": "Person",
      name: "Sarthak Jain",
      url: "https://rankved.com/3-3-framework-sarthak-jain/",
    },
    sameAs: ["https://rankved.com/"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Q-13 Shatabdipuram",
      addressLocality: "Gwalior",
      addressRegion: "MP",
      postalCode: "477005",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Suspense fallback={null}>
          <TopProgressBar />
        </Suspense>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
