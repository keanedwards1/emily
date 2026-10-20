import type { Metadata } from "next";

export const SITE_URL = "https://www.emilymurotake.com";
export const SITE_TITLE = "Emily Murotake | Director, Writer & Producer";
export const SITE_DESCRIPTION =
  "Emily Murotake is a director, actor, writer, producer, and editor in the San Francisco Bay Area. Explore her film and TV work, acting credits, and biography.";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      siteName: "Emily Murotake",
      locale: "en_US",
      type: "website",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Emily Murotake, director, writer, and producer" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}
