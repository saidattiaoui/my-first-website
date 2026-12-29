"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProjectGalleryImage } from "@/lib/projects";
import type { SiteStrings } from "@/data/i18n";
import type { Lang } from "@/data/site";

interface ProjectGalleryProps {
  images: ProjectGalleryImage[];
  projectTitle: string;
  lang: Lang;
  s: SiteStrings;
}

function ZoomIcon({ zoomed }: { zoomed?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
      <path d="M8 11h6" />
      {!zoomed && <path d="M11 8v6" />}
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function ChevronIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dir === "prev" ? (
        <path d="m15 18-6-6 6-6" />
      ) : (
        <path d="m9 18 6-6-6-6" />
      )}
    </svg>
  );
}

export function ProjectGallery({
  images,
  projectTitle,
  lang,
  s,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const total = images.length;
  const isRtl = lang === "ar";

  const openAt = useCallback((index: number) => {
    setZoomed(false);
    setActiveIndex(index);
  }, []);

  const close = useCallback(() => {
    setZoomed(false);
    setActiveIndex(null);
  }, []);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setActiveIndex((cur) => (cur === null ? 0 : (cur - 1 + total) % total));
  }, [total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setZoomed(false);
    setActiveIndex((cur) => (cur === null ? 0 : (cur + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
      } else if (e.key === "ArrowRight") {
        if (isRtl) goPrev();
        else goNext();
      } else if (e.key === "ArrowLeft") {
        if (isRtl) goNext();
        else goPrev();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, goNext, goPrev, isRtl]);

  const activeImage = activeIndex !== null ? images[activeIndex] : null;
  const heroImage = images[0];
  const restImages = images.slice(1);

  return (
    <>
      <div className="pj-gallery" aria-label={s.pjGalleryLabel}>
        {heroImage && (
          <button
            type="button"
            className="pj-shot pj-shot-hero card"
            onClick={() => openAt(0)}
            aria-label={`${projectTitle} — ${s.pjZoomIn} 1 / ${total}`}
          >
            <img
              src={heroImage.src}
              alt={`${projectTitle} — 1`}
              loading="eager"
              decoding="async"
            />
            <span className="pj-shot-badge ph">
              {String(1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="pj-shot-zoom" aria-hidden="true">
              <ZoomIcon />
            </span>
          </button>
        )}

        {restImages.length > 0 && (
          <div className="pj-gallery-grid">
            {restImages.map((img, i) => {
              const idx = i + 1;
              return (
                <button
                  type="button"
                  key={img.src}
                  className="pj-shot card"
                  onClick={() => openAt(idx)}
                  aria-label={`${projectTitle} — ${s.pjZoomIn} ${idx + 1} / ${total}`}
                >
                  <img
                    src={img.src}
                    alt={`${projectTitle} — ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="pj-shot-badge ph">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="pj-shot-zoom" aria-hidden="true">
                    <ZoomIcon />
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {activeImage && activeIndex !== null && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${s.pjGalleryLabel}`}
          onClick={close}
        >
          <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
            <span className="lb-count ph">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <span className="lb-title">{projectTitle}</span>
            <div className="lb-actions">
              <button
                type="button"
                className="lb-btn"
                onClick={() => setZoomed((z) => !z)}
                aria-pressed={zoomed}
                aria-label={zoomed ? s.pjZoomOut : s.pjZoomIn}
                title={zoomed ? s.pjZoomOut : s.pjZoomIn}
              >
                <ZoomIcon zoomed={zoomed} />
              </button>
              <button
                type="button"
                className="lb-btn"
                onClick={close}
                aria-label={s.pjClose}
                title={s.pjClose}
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          <div className="lb-stage" onClick={(e) => e.stopPropagation()}>
            {total > 1 && (
              <button
                type="button"
                className="lb-nav lb-prev"
                onClick={goPrev}
                aria-label={s.pjPrevImg}
              >
                <ChevronIcon dir={isRtl ? "next" : "prev"} />
              </button>
            )}

            <div
              className={`lb-img-wrap${zoomed ? " is-zoomed" : ""}`}
              onClick={() => setZoomed((z) => !z)}
            >
              <img
                src={activeImage.src}
                alt={`${projectTitle} — ${activeIndex + 1}`}
                decoding="async"
              />
            </div>

            {total > 1 && (
              <button
                type="button"
                className="lb-nav lb-next"
                onClick={goNext}
                aria-label={s.pjNextImg}
              >
                <ChevronIcon dir={isRtl ? "prev" : "next"} />
              </button>
            )}
          </div>

          {total > 1 && (
            <div
              className="lb-thumbs"
              onClick={(e) => e.stopPropagation()}
              aria-label={s.pjGalleryLabel}
            >
              {images.map((thumb, idx) => (
                <button
                  type="button"
                  key={thumb.src}
                  className={`lb-thumb${idx === activeIndex ? " is-active" : ""}`}
                  onClick={() => {
                    setZoomed(false);
                    setActiveIndex(idx);
                  }}
                  aria-label={`${projectTitle} — ${idx + 1}`}
                  aria-current={idx === activeIndex ? "true" : undefined}
                >
                  <img src={thumb.src} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
