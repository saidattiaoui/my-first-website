import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { POSTS } from "@/data/posts";
import { getProjectPath, SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const arUrl = SITE_CONFIG.siteUrl;
  const enUrl = `${SITE_CONFIG.siteUrl}/en`;

  const baseEntries: MetadataRoute.Sitemap = [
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

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.flatMap((project) => {
    const arProj = `${SITE_CONFIG.siteUrl}${getProjectPath("ar", project.id)}`;
    const enProj = `${SITE_CONFIG.siteUrl}${getProjectPath("en", project.id)}`;
    const alternates = {
      languages: {
        ar: arProj,
        en: enProj,
        "x-default": arProj,
      },
    };
    return [
      {
        url: arProj,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates,
      },
      {
        url: enProj,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates,
      },
    ];
  });

  return [
    ...baseEntries,
    { url: `${SITE_CONFIG.siteUrl}/travel-marketing`, changeFrequency: "monthly", priority: 0.9 },
    ...projectEntries,
    { url: `${SITE_CONFIG.siteUrl}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...POSTS.map((p) => ({ url: `${SITE_CONFIG.siteUrl}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
