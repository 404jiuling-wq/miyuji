import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://miyuji.com/",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1
    },
    {
      url: "https://miyuji.com/jobs",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.8
    },
    {
      url: "https://miyuji.com/post-job",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.6
    }
  ];
}
