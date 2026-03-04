import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Space_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

const monoFont = Space_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://emily-murotake-portfolio.vercel.app"),
  title: {
    default: "Emily Murotake | Producer Portfolio",
    template: "%s | Emily Murotake",
  },
  description:
    "Cinematic producer portfolio for Emily Murotake featuring film contributions, pilot development, and full-cycle production services.",
  keywords: [
    "Emily Murotake",
    "film portfolio",
    "tv producer",
    "video producer",
    "creative producing",
    "social media production",
  ],
  openGraph: {
    title: "Emily Murotake | Producer Portfolio",
    description:
      "Explore gritty, cinematic project work spanning narrative film, pilot development, and digital media production.",
    url: "https://emily-murotake-portfolio.vercel.app",
    siteName: "Emily Murotake Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Emily Murotake | Producer Portfolio",
    description:
      "Explore gritty, cinematic project work spanning narrative film, pilot development, and digital media production.",
  },
  alternates: {
    canonical: "https://emily-murotake-portfolio.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} bg-void text-silver antialiased`}
      >
        <Navbar />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
