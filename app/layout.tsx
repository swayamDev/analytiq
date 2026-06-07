import type { Metadata, Viewport } from "next";
import { Ysabeau_Infant, Ysabeau } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const ysabeauInfant = Ysabeau_Infant({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const ysabeau = Ysabeau({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Analytiq | AI Resume Analyzer",

  description:
    "Get an honest, AI-powered breakdown of your resume. ATS readiness scores, job description matching, skill gap analysis, and a concrete action plan.",

  keywords: [
    "resume analyzer",
    "ATS score checker",
    "job match AI",
    "resume feedback",
    "skill gap analysis",
    "career coach AI",
    "resume optimizer",
    "Analytiq",
  ],

  authors: [{ name: "Swayam", url: "https://swayam.io" }],

  creator: "Swayam",

  metadataBase: new URL("http://resume.swayam.io"),

  openGraph: {
    title: "Analytiq | AI Resume Analyzer",

    description:
      "Honest AI resume analysis. ATS scores, job match, skill gaps, and an action plan.",

    url: "http://resume.swayam.io",

    siteName: "Analytiq",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Analytiq AI Resume Analyzer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Analytiq | AI Resume Analyzer",

    description:
      "Honest AI resume analysis. ATS scores, job match, skill gaps, and an action plan.",

    images: ["/og-image.png"],
  },

  robots: {
    index: true,

    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  appleWebApp: {
    title: "Analytiq",
  },

  icons: {
    icon: [
      {
        url: "/favicon-96x96.png",
        sizes: "96x96",
        type: "image/png",
      },
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/favicon.ico",
      },
    ],

    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
      },
    ],

    shortcut: ["/favicon.ico"],
  },

  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${ysabeauInfant.variable} ${ysabeau.variable}`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
