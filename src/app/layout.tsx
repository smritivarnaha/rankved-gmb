import type { Metadata } from "next";
import { Providers } from "@/components/providers";
import { TopProgressBar } from "@/components/ui/TopProgressBar";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local Panda | GMB Manager",
  description:
    "Local Panda GMB Manager — Manage, schedule, and publish Google Business Profile posts, reviews, and performance insights across all your clients from one dashboard.",
  icons: {
    icon: "/local-panda-icon.png",
    shortcut: "/local-panda-icon.png",
    apple: "/local-panda-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Suspense fallback={null}>
          <TopProgressBar />
        </Suspense>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
