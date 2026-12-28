import type { SiteStrings } from "@/data/i18n";
import { getWhatsAppUrl } from "@/data/site";
import { ArrowIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection({ s }: { s: SiteStrings }) {
  const waUrl = getWhatsAppUrl();

  return (
    <section className="sec" id="about">
      <div className="wrap about-grid">
        <Reveal as="figure" className="about-fig">
          <div className="frame">
            <img
              src="/images/team-900.webp"
              srcSet="/images/team-520.webp 520w, /images/team-900.webp 900w"
              sizes="(min-width: 980px) 560px, 90vw"
              width={900}
              height={900}
              alt={s.aboutImgAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <span className="est glass">{s.est}</span>
        </Reveal>
        <Reveal className="about-copy">
          <div className="sh">
            <span className="tag">{s.aboutBadge}</span>
            <h2>{s.aboutTitle}</h2>
          </div>
          {s.aboutP.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="stats">
            {s.stats.map(([val, label]) => (
              <div className="stat card" key={val + label}>
                <b className="ph">{val}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="roster card">
            <b className="ph">{s.rosterN}</b>
            <p>{s.rosterT}</p>
            <a
              className="btn btn-ghost btn-sm"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.rosterCta} <ArrowIcon />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
