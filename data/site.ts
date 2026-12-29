export type Lang = "ar" | "en";

export const SITE_CONFIG = {
  brandName: "Adfy Media",
  alternateName: "أدفي ميديا",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://adfymedia.com").replace(/\/$/, ""),
  defaultLang: "ar" as Lang,
  whatsappNumber: "212622759099",
  phoneDisplay: "+212 622 759 099",
  logoHeightPx: 34,
  foundingDate: "2018",
  areaServed: ["Morocco", "Saudi Arabia", "United Arab Emirates"],
  knowsLanguage: ["ar", "en"],
  ogImage: "/images/hero-1000.webp",
  logoSrc: "/images/adfy.svg",
} as const;

export function getWhatsAppUrl(): string {
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D+/g, "");
  return `https://wa.me/${digits}`;
}

export function getLocalePath(lang: Lang): string {
  return lang === SITE_CONFIG.defaultLang ? "/" : `/${lang}`;
}

export function getProjectPath(lang: Lang, slug: string): string {
  return `/${lang}/projects/${encodeURIComponent(slug)}`;
}

export function getOtherLang(lang: Lang): Lang {
  return lang === "ar" ? "en" : "ar";
}

export function getOgLocale(lang: Lang): string {
  return lang === "ar" ? "ar_AR" : "en_US";
}
