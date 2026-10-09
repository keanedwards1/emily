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
  metadataBase: new URL("https://emilymurotake.com"),
  title: {
    default: "Emily Murotake | Film & TV Portfolio",
    template: "%s | Emily Murotake",
  },
  description:
    "Portfolio of Emily Murotake — writer, director, and film & TV production professional, with credits across narrative film, TV, and digital work.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  keywords: [
    "Emily Murotake",
    "film portfolio",
    "tv producer",
    "video producer",
    "creative producing",
    "social media production",
  ],
  openGraph: {
    title: "Emily Murotake | Film & TV Portfolio",
    description:
      "Explore gritty, cinematic project work spanning narrative film, pilot development, and digital media production.",
    url: "https://emilymurotake.com",
    siteName: "Emily Murotake Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Emily Murotake, writer, director, and producer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Emily Murotake | Film & TV Portfolio",
    description:
      "Explore gritty, cinematic project work spanning narrative film, pilot development, and digital media production.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://emilymurotake.com",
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
