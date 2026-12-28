import type { SiteStrings } from "@/data/i18n";
import { CLIENT_LOGOS } from "@/data/projects";

export function ClientsSection({ s }: { s: SiteStrings }) {
  return (
    <section className="trust" aria-label={s.trust}>
      <p>{s.trust}</p>
      <div className="marq">
        <div className="marq-t">
          {[0, 1].map((dup) =>
            CLIENT_LOGOS.map((logo, idx) => (
              <img
                key={`${dup}-${logo.src}`}
                src={logo.src}
                width={130}
                height={65}
                alt={dup === 0 ? `${s.clientAlt} ${idx + 1}` : ""}
                loading="lazy"
                decoding="async"
                aria-hidden={dup === 1 ? true : undefined}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}
