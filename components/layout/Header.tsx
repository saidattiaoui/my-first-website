"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getStrings } from "@/data/i18n";
import {
  getLocalePath,
  getOtherLang,
  getWhatsAppUrl,
  SITE_CONFIG,
  type Lang,
} from "@/data/site";
import { ArrowIcon, MoonIcon, SunIcon } from "@/components/icons/Icons";

export function Header({ lang }: { lang: Lang }) {
  const s = getStrings(lang);
  const home = getLocalePath(lang);
  const other = getOtherLang(lang);
  const pathname = usePathname() || "";
  const projectMatch = pathname.match(/^\/(?:ar|en)\/projects\/([^/]+)\/?$/);
  const otherHref = projectMatch
    ? `/${other}/projects/${projectMatch[1]}`
    : getLocalePath(other);
  const waUrl = getWhatsAppUrl();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncThemeState = () => {
      const light = document.documentElement.getAttribute("data-theme") === "light";
      setIsLight(light);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", light ? "#f4f7f9" : "#05070a");
      }
    };
    syncThemeState();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = isLight ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("adfy-theme", next);
    } catch {
      // ignore storage errors
    }
    const nextLight = next === "light";
    setIsLight(nextLight);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", nextLight ? "#f4f7f9" : "#05070a");
    }
  };

  return (
    <header className={`hdr${scrolled ? " sc" : ""}`} id="hdr">
      <div className="hdr-in glass">
        <Link className="brand" href={home} aria-label={s.brand}>
          <img
            className="logo logo-dark"
            src={SITE_CONFIG.logoSrc}
            width={112}
            height={36}
            alt={s.brand}
            loading="eager"
            decoding="async"
          />
          <img
            className="logo logo-light"
            src={"/images/adfy-light.svg"}
            width={112}
            height={36}
            alt={s.brand}
            loading="eager"
            decoding="async"
          />
        </Link>

        <nav
          className={`nav${menuOpen ? " open" : ""}`}
          id="nav"
          aria-label={s.menu}
        >
          <ul>
            {s.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`${home === "/" ? "" : home}#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="btn btn-pri btn-sm nav-cta"
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            {s.navCta} <ArrowIcon />
          </a>
        </nav>

        <div className="hdr-act">
          <button
            className="theme-toggle"
            type="button"
            aria-pressed={isLight}
            aria-label={s.themeLabel}
            title={s.themeLabel}
            onClick={toggleTheme}
          >
            <SunIcon />
            <MoonIcon />
          </button>
          <a
            className="lang"
            href={otherHref}
            hrefLang={other}
            lang={other}
            aria-label={s.langSwitchLabel}
          >
            {s.langSwitch}
          </a>
          <button
            className="burger"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav"
            aria-label={s.menu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
