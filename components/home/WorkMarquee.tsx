"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ProjectItem } from "@/data/projects";
import { ArrowIcon } from "@/components/icons/Icons";

const SPEED = 55; // px per second (exact match with original main.js)

interface WorkMarqueeProps {
  projects: ProjectItem[];
  viewLabel: string;
}

function ProjectCard({
  project,
  index,
  viewLabel,
  eager,
  hidden,
}: {
  project: ProjectItem;
  index: number;
  viewLabel: string;
  eager: boolean;
  hidden?: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");
  const isExternal =
    Boolean(project.link) && /^https?:\/\//i.test(project.link || "");

  const inner = (
    <>
      <img
        src={project.image}
        width={project.width}
        height={project.height}
        sizes="(min-width: 1000px) 40vw, (min-width: 640px) 50vw, 100vw"
        alt={hidden ? "" : project.title}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
      <span className="pj-n">{num}</span>
      <span className="pj-in">
        {hidden ? (
          <span className="pj-title">{project.title}</span>
        ) : (
          <h3>{project.title}</h3>
        )}
        {project.link && (
          <span className="pj-go">
            <span>{viewLabel}</span>
            <i>
              <ArrowIcon />
            </i>
          </span>
        )}
      </span>
    </>
  );

  if (project.link) {
    return (
      <a
        href={project.link}
        className="pj"
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        aria-hidden={hidden || undefined}
        tabIndex={hidden ? -1 : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <div
      className="pj"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      {inner}
    </div>
  );
}

export function WorkMarquee({ projects, viewLabel }: WorkMarqueeProps) {
  const wmRef = useRef<HTMLDivElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [held, setHeld] = useState(false);

  const reversedProjects = useMemo(
    () =>
      projects
        .map((project, originalIndex) => ({ project, originalIndex }))
        .reverse(),
    [projects]
  );

  useEffect(() => {
    const wm = wmRef.current;
    if (!wm || projects.length === 0) return;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const clearClones = (track: HTMLDivElement | null) => {
      if (!track) return;
      track.querySelectorAll("[data-wm-clone='1']").forEach((el) => el.remove());
    };

    const setupTrack = (track: HTMLDivElement | null) => {
      if (!track) return;
      clearClones(track);

      const base = Array.from(track.children) as HTMLElement[];
      const cw = wm.clientWidth;
      let guard = 0;

      const appendClones = (source: HTMLElement[]) => {
        source.forEach((node) => {
          const clone = node.cloneNode(true) as HTMLElement;
          clone.setAttribute("data-wm-clone", "1");
          clone.setAttribute("aria-hidden", "true");
          clone.setAttribute("tabindex", "-1");
          clone.querySelectorAll("a").forEach((a) => {
            a.setAttribute("tabindex", "-1");
          });
          track.appendChild(clone);
        });
      };

      while (track.scrollWidth < cw && guard++ < 8) {
        appendClones(base);
      }
      const half = track.scrollWidth;
      appendClones(Array.from(track.children) as HTMLElement[]);

      track.style.setProperty("--shift", `${half}px`);
      track.style.setProperty("--dur", `${half / SPEED}s`);
    };

    const track1 = track1Ref.current;
    const track2 = track2Ref.current;

    const build = () => {
      setupTrack(track1);
      if (projects.length >= 3) {
        setupTrack(track2);
      }
      setLive(true);
    };

    build();
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(build, 250);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      clearClones(track1);
      clearClones(track2);
    };
  }, [projects.length]);

  return (
    <div
      ref={wmRef}
      className={`wm${live ? " is-live" : ""}${held ? " is-held" : ""}`}
      data-wm=""
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") setHeld(true);
      }}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      onPointerLeave={() => setHeld(false)}
    >
      <div className="wm-row">
        <div className="wm-track" ref={track1Ref}>
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              viewLabel={viewLabel}
              eager={i < 2}
            />
          ))}
        </div>
      </div>

      {projects.length >= 3 && (
        <div className="wm-row wm-rev" aria-hidden="true">
          <div className="wm-track" ref={track2Ref}>
            {reversedProjects.map(({ project, originalIndex }) => (
              <ProjectCard
                key={`${project.id}-rev`}
                project={project}
                index={originalIndex}
                viewLabel={viewLabel}
                eager={false}
                hidden
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
