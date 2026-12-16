import { useEffect, useRef, useState, type ReactNode } from "react";
import { StoryCard } from "./story-card.tsx";
import type { Story } from "../lib/schema.ts";

export function StoryRail({
  id,
  label,
  stories,
  newestDate,
  aside,
}: {
  id: string;
  label: string;
  stories: readonly Story[];
  newestDate?: string;
  aside?: ReactNode;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const check = () => setOverflow(el.scrollWidth > el.clientWidth + 8);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [stories]);

  const scrollByDir = (direction: number) => {
    const el = scroller.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: direction * Math.min(el.clientWidth * 0.85, 680),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section className="block" aria-labelledby={`${id}-heading`}>
      <div className="block-head">
        <div>
          <h2 id={`${id}-heading`}>{label}</h2>
          {aside}
        </div>
        {overflow ? (
          <div className="rail-controls">
            <button type="button" aria-label={`Previous ${label} stories`} onClick={() => scrollByDir(-1)}>
              ←
            </button>
            <button type="button" aria-label={`Next ${label} stories`} onClick={() => scrollByDir(1)}>
              →
            </button>
          </div>
        ) : null}
      </div>
      <div className="rail" ref={scroller} tabIndex={0} aria-label={`${label}, chosen by importance and how recent they are`}>
        {stories.map((story) => (
          <StoryCard key={story.slug} story={story} newestDate={newestDate} lazy />
        ))}
      </div>
    </section>
  );
}
