import type { Metadata } from "next";
import { getStrings } from "@/data/i18n";
import { PROJECTS } from "@/data/projects";
import {
  getLocalePath,
  getOgLocale,
  getProjectPath,
  SITE_CONFIG,
  type Lang,
} from "@/data/site";
import type { ProjectItem } from "@/data/projects";

export function buildLandingMetadata(lang: Lang): Metadata {
  const s = getStrings(lang);
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${getLocalePath(lang)}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImage}`;

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title: s.seoTitle,
    description: s.seoDesc,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: `${SITE_CONFIG.siteUrl}${getLocalePath("ar")}`,
        en: `${SITE_CONFIG.siteUrl}${getLocalePath("en")}`,
        "x-default": `${SITE_CONFIG.siteUrl}/`,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.brandName,
      locale: getOgLocale(lang),
      title: s.seoTitle,
      description: s.seoDesc,
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1000,
          height: 1000,
          alt: s.heroImgAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: s.seoTitle,
      description: s.seoDesc,
      images: [ogImageUrl],
    },
  };
}

export function buildLandingJsonLd(lang: Lang) {
  const s = getStrings(lang);
  const pageUrl = `${SITE_CONFIG.siteUrl}${getLocalePath(lang)}`;
  const heroImageUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImage}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.siteUrl}/#agency`,
      name: SITE_CONFIG.brandName,
      alternateName: SITE_CONFIG.alternateName,
      url: `${SITE_CONFIG.siteUrl}/`,
      image: heroImageUrl,
      description: s.seoDesc,
      telephone: `+${SITE_CONFIG.whatsappNumber.replace(/\D+/g, "")}`,
      areaServed: [...SITE_CONFIG.areaServed],
      knowsLanguage: [...SITE_CONFIG.knowsLanguage],
      foundingDate: SITE_CONFIG.foundingDate,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
      url: `${SITE_CONFIG.siteUrl}/`,
      name: SITE_CONFIG.brandName,
      inLanguage: lang,
      publisher: { "@id": `${SITE_CONFIG.siteUrl}/#agency` },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: s.seoTitle,
      inLanguage: lang,
      isPartOf: { "@id": `${SITE_CONFIG.siteUrl}/#website` },
    },
  ];

  if (PROJECTS.length > 0) {
    graph.push({
      "@type": "ItemList",
      name: s.workBadge,
      itemListElement: PROJECTS.map((project, index) => {
        const node: Record<string, unknown> = {
          "@type": "CreativeWork",
          name: project.title,
          image: `${SITE_CONFIG.siteUrl}${project.image}`,
        };
        if (project.link) {
          node.url = project.link;
        }
        return {
          "@type": "ListItem",
          position: index + 1,
          item: node,
        };
      }),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function buildProjectMetadata(
  lang: Lang,
  project: ProjectItem
): Metadata {
  const s = getStrings(lang);
  const title = `${project.title} — ${s.workBadge} | ${s.brand}`;
  const description = `${s.pjSeoDescPrefix} ${project.title} — ${s.brand}.`;
  const arPath = getProjectPath("ar", project.id);
  const enPath = getProjectPath("en", project.id);
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${lang === "ar" ? arPath : enPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${project.image}`;

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: `${SITE_CONFIG.siteUrl}${arPath}`,
        en: `${SITE_CONFIG.siteUrl}${enPath}`,
        "x-default": `${SITE_CONFIG.siteUrl}${arPath}`,
      },
    },
    openGraph: {
      type: "article",
      siteName: SITE_CONFIG.brandName,
      locale: getOgLocale(lang),
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: ogImageUrl,
          width: project.width,
          height: project.height,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
