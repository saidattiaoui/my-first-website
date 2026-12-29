import type { SiteStrings } from "@/data/i18n";
import type { Lang } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { WorkMarquee } from "./WorkMarquee";

export function WorkSection({ s, lang }: { s: SiteStrings; lang: Lang }) {
  if (PROJECTS.length === 0) return null;

  return (
    <section className="sec" id="work">
      <div className="wrap">
        <Reveal className="sh">
          <span className="tag">{s.workBadge}</span>
          <h2>{s.workTitle}</h2>
          <p>{s.workDesc}</p>
        </Reveal>
      </div>
      <WorkMarquee projects={PROJECTS} viewLabel={s.workView} lang={lang} />
    </section>
  );
}
