import type { SiteStrings } from "@/data/i18n";
import { ServiceIcon } from "@/components/icons/Icons";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesSection({ s }: { s: SiteStrings }) {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <Reveal className="sh">
          <span className="tag">{s.svcBadge}</span>
          <h2>{s.svcTitle}</h2>
          <p>{s.svcDesc}</p>
        </Reveal>
        <div className="svc-grid">
          {s.svc.map((item, idx) => (
            <Reveal as="article" className="svc card glow" key={item.tag}>
              <div className="svc-top">
                <span className="ico">
                  <ServiceIcon index={idx} />
                </span>
                <span className="num">0{idx + 1}</span>
              </div>
              <small>{item.tag}</small>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="metric">
                <b className="ph">{item.metricValue}</b>
                <span>{item.metricLabel}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
