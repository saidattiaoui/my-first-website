import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const arUrl = SITE_CONFIG.siteUrl;
  const enUrl = `${SITE_CONFIG.siteUrl}/en`;

  return [
    {
      url: arUrl,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          ar: arUrl,
          en: enUrl,
          "x-default": arUrl,
        },
      },
    },
    {
      url: enUrl,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          ar: arUrl,
          en: enUrl,
          "x-default": arUrl,
        },
      },
    },
  ];
}
