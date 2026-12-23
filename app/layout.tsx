import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { PROFILE } from "./data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: {
    default: "Biswadip Samadder | Software & Shopify Developer",
    template: "%s | Biswadip Samadder",
  },
  description:
    "Portfolio of Biswadip Samadder — Software Developer, MCA candidate, and freelance web/Shopify builder specializing in Java, SQL, JavaScript, responsive UI, and Liquid theme optimization.",
  keywords: [
    "Biswadip Samadder",
    "Software Developer",
    "Freelance Web Developer",
    "Shopify Developer",
    "Liquid Developer",
    "Java Developer",
    "Full Stack Developer",
    "Frontend Developer",
    "Kolkata Developer",
    "MCA Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.siteUrl }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Biswadip Samadder | Software & Shopify Developer",
    description:
      "Freelance web & Shopify development and entry-level software engineering portfolio. Built with Java, SQL, JavaScript, and clean responsive design.",
    url: PROFILE.siteUrl,
    siteName: "Biswadip Samadder",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Biswadip Samadder | Software & Shopify Developer",
    description:
      "Freelance web & Shopify development and entry-level software engineering portfolio. Java, SQL, JavaScript, and Liquid.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
