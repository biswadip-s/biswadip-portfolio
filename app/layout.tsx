import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Biswadip Samadder | Software Developer",
  description:
    "Portfolio of Biswadip Samadder — Entry-Level Software Developer and MCA candidate specializing in Java, web development, UI/UX, SQL and modern software development.",
  keywords: [
    "Biswadip Samadder",
    "Software Developer",
    "Java Developer",
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "UI UX",
    "Web Developer",
    "MCA",
    "Portfolio",
  ],
  authors: [
    {
      name: "Biswadip Samadder",
    },
  ],
  creator: "Biswadip Samadder",
  metadataBase: new URL(
    "http://localhost:3000"
  ),
  openGraph: {
    title:
      "Biswadip Samadder | Software Developer",
    description:
      "Entry-Level Software Developer portfolio showcasing projects, technical skills, UI/UX work and development experience.",
    type: "website",
    locale: "en_IN",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}