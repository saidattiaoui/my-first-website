import type { ReactNode } from "react";
import { getStrings } from "@/data/i18n";
import type { Lang } from "@/data/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ClientEnhancements } from "@/components/ui/ClientEnhancements";

const THEME_INIT_SCRIPT =
  "document.documentElement.classList.add('js');try{var t=localStorage.getItem('adfy-theme');var m=document.querySelector('meta[name=\"theme-color\"]');var l=t==='light';document.documentElement.setAttribute('data-theme',l?'light':'dark');if(m)m.setAttribute('content',l?'#f4f7f9':'#05070a')}catch(e){document.documentElement.setAttribute('data-theme','dark')}";

export function LocaleShell({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  const s = getStrings(lang);
  const preloadFont =
    lang === "ar"
      ? "/fonts/cairo-arabic-wght-normal.woff2"
      : "/fonts/space-grotesk-latin-wght-normal.woff2";

  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#05070a" />
        <link
          rel="preload"
          href={preloadFont}
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={`lang-${lang}`}>
        <a className="skip" href="#main">
          {s.skip}
        </a>
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
        <ClientEnhancements />
      </body>
    </html>
  );
}
