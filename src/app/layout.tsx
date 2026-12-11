import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Bricolage_Grotesque, IBM_Plex_Mono, Newsreader } from "next/font/google";

import "./globals.css";
import React from "react";

export const metadata: Metadata = {
  title: "Anurag Bhardwaj: Software Engineer",
  description:
    "Backend engineer at Freecharge. Portfolio of client and personal products: doc, DevTools, The Mango Travel, BarberBook, Master Miller, QuizMaster AI.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#151411" },
  ],
};

const serif = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  adjustFontFallback: false,
  variable: "--font-serif",
});

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth", "opsz"],
  variable: "--font-display",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  variable: "--font-mono",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
      <Analytics />
    </html>
  );
}
