import { getStrings } from "@/data/i18n";
import {
  getLocalePath,
  getWhatsAppUrl,
  SITE_CONFIG,
  type Lang,
} from "@/data/site";
import { ArrowIcon } from "@/components/icons/Icons";

const AGENCY_ANCHORS = ["about", "process", "why", "work"] as const;

export function Footer({ lang }: { lang: Lang }) {
  const s = getStrings(lang);
  const home = getLocalePath(lang);
  const prefix = home === "/" ? "" : home;
  const waUrl = getWhatsAppUrl();
  const year = 2027;

  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <img
              className="logo logo-dark"
              src={SITE_CONFIG.logoSrc}
              width={112}
              height={36}
              alt={s.brand}
              loading="lazy"
              decoding="async"
            />
            <img
              className="logo logo-light"
              src={"/images/adfy-light.svg"}
              width={112}
              height={36}
              alt={s.brand}
              loading="lazy"
              decoding="async"
            />
            <p>{s.fAbout}</p>
          </div>
          <div>
            <h3>{s.fH1}</h3>
            <ul>
              {s.fL1.map((label) => (
                <li key={label}>
                  <a href={`${prefix}#services`}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{s.fH2}</h3>
            <ul>
              {s.fL2.map((label, idx) => (
                <li key={label}>
                  <a href={`${prefix}#${AGENCY_ANCHORS[idx]}`}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{s.fH4}</h3>
            <ul>
              <li>
                <a
                  className="ph"
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr-b">
          <span>
            © {year} {s.brand}. {s.rights}
          </span>
          <a className="to-top" href="#top" aria-label={s.top}>
            <ArrowIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
