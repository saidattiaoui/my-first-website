import type { SiteStrings } from "@/data/i18n";
import { getWhatsAppUrl } from "@/data/site";
import { ArrowIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSection({ s }: { s: SiteStrings }) {
  const waUrl = getWhatsAppUrl();

  return (
    <section className="sec" id="process">
      <div className="wrap">
        <Reveal className="sh">
          <span className="tag">{s.procBadge}</span>
          <h2>{s.procTitle}</h2>
          <p>{s.procDesc}</p>
        </Reveal>
        <div className="steps">
          {s.proc.map((step, idx) => (
            <Reveal as="article" className="step card glow" key={step.title}>
              <div className="big ph">0{idx + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="proc-cta">
          <a
            className="btn btn-pri"
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {s.procCta} <ArrowIcon />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
