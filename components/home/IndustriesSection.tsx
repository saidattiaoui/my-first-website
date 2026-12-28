import type { SiteStrings } from "@/data/i18n";
import { Reveal } from "@/components/ui/Reveal";

export function IndustriesSection({ s }: { s: SiteStrings }) {
  return (
    <section className="sec" id="industries">
      <div className="wrap">
        <Reveal className="sh">
          <span className="tag">{s.indBadge}</span>
          <h2>{s.indTitle}</h2>
          <p>{s.indDesc}</p>
        </Reveal>
        <div className="ind-grid">
          {s.ind.map((item, idx) => (
            <Reveal as="article" className="ind card glow" key={item.title}>
              <span className="num ph">0{idx + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="chips">
                {item.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
