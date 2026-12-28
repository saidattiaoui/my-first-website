"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealTag = "div" | "article" | "figure";

interface RevealProps {
  as?: RevealTag;
  id?: string;
  className?: string;
  children: ReactNode;
}

/**
 * React-owned scroll reveal wrapper (replaces external DOM class mutation).
 * Eliminates React 19 streaming hydration mismatches on `.rv` elements while
 * keeping the exact `.rv` / `.rv.in` CSS transition from the original theme.
 */
export function Reveal({
  as: Tag = "div",
  id,
  className = "",
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;

    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [revealed]);

  const combined = [className, "rv", revealed ? "in" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref as never} id={id} className={combined}>
      {children}
    </Tag>
  );
}
