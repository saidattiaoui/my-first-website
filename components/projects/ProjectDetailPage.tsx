import Link from "next/link";
import { getStrings } from "@/data/i18n";
import {
  getLocalePath,
  getProjectPath,
  getWhatsAppUrl,
  type Lang,
} from "@/data/site";
import type { ProjectGalleryImage, ProjectNeighbors } from "@/lib/projects";
import { ArrowIcon } from "@/components/icons/Icons";
import { ProjectGallery } from "./ProjectGallery";

interface ProjectDetailPageProps {
  lang: Lang;
  data: ProjectNeighbors;
  images: ProjectGalleryImage[];
}

export function ProjectDetailPage({
  lang,
  data,
  images,
}: ProjectDetailPageProps) {
  const s = getStrings(lang);
  const { project, index, prev, next } = data;
  const home = getLocalePath(lang);
  const backHref = home === "/" ? "/#work" : `${home}#work`;
  const num = String(index + 1).padStart(2, "0");
  const waUrl = getWhatsAppUrl();

  return (
    <main id="main" className="pj-page">
      <div className="pj-bg-orb" aria-hidden="true" />
      <div className="wrap">
        <div className="pj-topbar">
          <Link className="btn btn-ghost btn-sm pj-back" href={backHref}>
            <span className="pj-back-arr" aria-hidden="true">
              <ArrowIcon />
            </span>
            <span>{s.pjBack}</span>
          </Link>
        </div>

        <header className="pj-head">
          <span className="tag">
            <i className="dot" />
            {s.workBadge} · {num}
          </span>
          <h1>{project.title}</h1>
          <div className="pj-meta">
            <span className="pj-pill">
              <strong className="ph">{images.length}</strong> {s.pjImagesWord}
            </span>
            <span className="pj-hint">{s.pjZoomHint}</span>
            {project.link && (
              <a
                className="btn btn-ghost btn-sm"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.pjOpenExternal} <ArrowIcon />
              </a>
            )}
          </div>
        </header>

        <ProjectGallery
          images={images}
          projectTitle={project.title}
          lang={lang}
          s={s}
        />

        {(prev || next) && (
          <nav className="pj-neighbors" aria-label={s.workBadge}>
            {prev && (
              <Link
                className="pj-nb pj-nb-prev card glow"
                href={getProjectPath(lang, prev.project.id)}
              >
                <span className="pj-nb-thumb">
                  <img
                    src={prev.project.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="pj-nb-copy">
                  <small>
                    <span className="pj-back-arr" aria-hidden="true">
                      <ArrowIcon />
                    </span>
                    {s.pjPrev}
                  </small>
                  <strong>
                    <span className="pj-nb-num ph">
                      {String(prev.index + 1).padStart(2, "0")}
                    </span>{" "}
                    {prev.project.title}
                  </strong>
                </span>
              </Link>
            )}

            {next && (
              <Link
                className="pj-nb pj-nb-next card glow"
                href={getProjectPath(lang, next.project.id)}
              >
                <span className="pj-nb-copy">
                  <small>
                    {s.pjNext}
                    <ArrowIcon />
                  </small>
                  <strong>
                    <span className="pj-nb-num ph">
                      {String(next.index + 1).padStart(2, "0")}
                    </span>{" "}
                    {next.project.title}
                  </strong>
                </span>
                <span className="pj-nb-thumb">
                  <img
                    src={next.project.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
              </Link>
            )}
          </nav>
        )}

        <section className="cta pj-cta">
          <div className="cta-box">
            <span className="tag">
              <i className="dot" />
              {s.ctaBadge}
            </span>
            <h2>{s.pjCtaTitle}</h2>
            <p>{s.pjCtaDesc}</p>
            <div className="btns">
              <a
                className="btn btn-pri"
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.pjCtaBtn} <ArrowIcon />
              </a>
              <Link className="btn btn-ghost" href={backHref}>
                {s.pjBack}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
