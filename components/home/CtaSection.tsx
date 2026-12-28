import type { SiteStrings } from "@/data/i18n";
import { getWhatsAppUrl } from "@/data/site";
import { ArrowIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function CtaSection({ s }: { s: SiteStrings }) {
  const waUrl = getWhatsAppUrl();

  return (
    <section className="cta" id="contact">
      <div className="wrap">
        <Reveal className="cta-box">
          <span className="tag">
            <i className="dot" />
            {s.ctaBadge}
          </span>
          <h2>{s.ctaTitle}</h2>
          <p>{s.ctaDesc}</p>
          <div className="btns">
            <a
              className="btn btn-pri"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.cta1} <ArrowIcon />
            </a>
            <a
              className="btn btn-ghost"
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {s.cta2}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
