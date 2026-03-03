import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://emily-murotake-portfolio.vercel.app";

  const pages = ["", "/about", "/work", "/services", "/contact"];

  return pages.map((page, index) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
