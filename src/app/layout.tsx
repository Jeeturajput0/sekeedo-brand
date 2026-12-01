import type { Metadata } from "next";
import type { ReactNode } from "react";

import { SiteShell } from "@/components/site/SiteShell";

import "@/styles.css";

export const metadata: Metadata = {
  title: "SKEEDO | Industrial Safety Footwear",
  description:
    "SKEEDO supplies its own range of industrial safety shoes and boots to businesses, bulk buyers and distributors.",
  applicationName: "SKEEDO",
  authors: [{ name: "SKEEDO" }],
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "SKEEDO | Industrial Safety Footwear",
    description:
      "SKEEDO supplies its own range of industrial safety shoes and boots to businesses, bulk buyers and distributors.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap"
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
