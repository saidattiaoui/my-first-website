import type { SiteStrings } from "@/data/i18n";
import { Reveal } from "@/components/ui/Reveal";

export function WhySection({ s }: { s: SiteStrings }) {
  return (
    <section className="sec why" id="why">
      <div className="wrap why-grid">
        <Reveal className="sh">
          <span className="tag">{s.whyBadge}</span>
          <h2>{s.whyTitle}</h2>
          <p>{s.whyDesc}</p>
        </Reveal>
        <div className="why-list">
          {s.why.map((item, idx) => (
            <Reveal as="article" className="why-i card glow" key={item.title}>
              <span className="num ph">0{idx + 1}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
