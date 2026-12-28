import type { SiteStrings } from "@/data/i18n";
import { getWhatsAppUrl } from "@/data/site";
import { ArrowIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { ConversionSimulator } from "./ConversionSimulator";

export function HeroSection({ s }: { s: SiteStrings }) {
  const waUrl = getWhatsAppUrl();

  return (
    <section className="hero" id="top">
      <i className="orb o1" aria-hidden="true" />
      <i className="orb o2" aria-hidden="true" />
      <div className="wrap">
        <div className="hero-grid">
          <Reveal className="hero-copy">
            <span className="tag">
              <i className="dot" />
              {s.heroBadge}
            </span>
            <h1 className="hero-title">
              {s.heroT1} <span className="g-lime">{s.heroHl1}</span>{" "}
              <span className="g-teal">{s.heroHl2}</span>
            </h1>
            <p className="lead">{s.heroDesc}</p>
            <div className="btns">
              <a
                className="btn btn-pri"
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.heroCta1} <ArrowIcon />
              </a>
              <a className="btn btn-ghost" href="#work">
                {s.heroCta2}
              </a>
            </div>
            <div className="platforms">
              <span>{s.platforms}</span>
              <ul>
                {s.platformList.map((platform) => (
                  <li key={platform}>{platform}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="hero-visual">
            <i className="ring" aria-hidden="true" />
            <div className="holo">
              <img
                src="/images/hero-1000.webp"
                srcSet="/images/hero-560.webp 560w, /images/hero-1000.webp 1000w"
                sizes="(min-width: 960px) 480px, 90vw"
                width={1000}
                height={1000}
                alt={s.heroImgAlt}
                fetchPriority="high"
                decoding="async"
              />
              <i className="scan" aria-hidden="true" />
              <b className="hud a" aria-hidden="true" />
              <b className="hud b" aria-hidden="true" />
              <b className="hud c" aria-hidden="true" />
              <b className="hud d" aria-hidden="true" />
            </div>
            {s.kpis.map(([value, label], idx) => (
              <div className={`chip c${idx + 1} glass`} key={value}>
                <strong className="ph">{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <ConversionSimulator s={s} />
      </div>
    </section>
  );
}
