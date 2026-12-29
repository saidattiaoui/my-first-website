import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { getStrings } from "@/data/i18n";
import { ArrowIcon } from "@/components/icons/Icons";

export const metadata: Metadata = {
  title: "404 — أدفي ميديا | Adfy Media",
  description: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
  robots: { index: false, follow: false },
};

const THEME_INIT_SCRIPT =
  "document.documentElement.classList.add('js');try{var t=localStorage.getItem('adfy-theme');var m=document.querySelector('meta[name=\"theme-color\"]');var l=t==='light';document.documentElement.setAttribute('data-theme',l?'light':'dark');if(m)m.setAttribute('content',l?'#f4f7f9':'#05070a')}catch(e){document.documentElement.setAttribute('data-theme','dark')}";

export default function GlobalNotFound() {
  const ar = getStrings("ar");
  const en = getStrings("en");

  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#05070a" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="lang-ar">
        <main id="main" className="page">
          <div className="wrap nf">
            <b className="ph">404</b>
            <h1>{ar.nfTitle}</h1>
            <p>{ar.nfText}</p>
            <div className="btns" style={{ justifyContent: "center" }}>
              <Link className="btn btn-pri" href="/">
                {ar.backHome} <ArrowIcon />
              </Link>
              <Link className="btn btn-ghost" href="/en" dir="ltr">
                {en.backHome}
              </Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
