import type { MetadataRoute } from "next";
import { CREATIVE_CATEGORIES } from "@/data/gallery/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://xportfolio-sigma.vercel.app";
  const lastModified = new Date();

  const staticRoutes = [
    { url: baseUrl, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/ux`, priority: 0.95, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/gallery`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${baseUrl}/photoshop`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/motion`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/journey`, priority: 0.9, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/about`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/recruiter`, priority: 0.85, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/experiments`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${baseUrl}/contact`, priority: 0.8, changeFrequency: "monthly" as const },
  ].map((r) => ({ ...r, lastModified }));

  const galleryRoutes = CREATIVE_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/gallery/${cat.id}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...galleryRoutes];
}
