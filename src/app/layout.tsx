import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://argentinafanstore.vercel.app"),
  title: {
    default: "Velron Store",
    template: "%s | Velron Store"
  },
  description:
    "Premium Argentina Jersey landing page built for WhatsApp-first conversions with trusted delivery across India.",
  applicationName: "Velron Store",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Argentina Home Jersey 2026",
    description:
      "World Champions inspired collection with premium fabric, HD printing, COD, and all India delivery.",
    url: "/",
    siteName: "Velron Store",
    images: [
      {
        url: "/logo/og-cover.svg",
        width: 1200,
        height: 630,
        alt: "Argentina Home Jersey 2026"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Argentina Home Jersey 2026",
    description:
      "Premium Argentina jersey landing page with WhatsApp ordering, COD, and all India delivery.",
    images: ["/logo/og-cover.svg"]
  },
  robots: {
    index: true,
    follow: true
  },
  icons: {
    icon: "/logo/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
