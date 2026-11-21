"use client";

import Link from "next/link";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { Project } from "@/lib/types";
import { pad } from "@/lib/utils";
import { Arrow } from "@/components/ui/Arrow";
import { ProjectMedia } from "./ProjectSection";

/** Showcase card: title tab, pitch on the left, the site on a monitor on the right, stack scrolling underneath. */
export function WorkCard({ project, index }: { project: Project; index: number }) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const near = useInView(mediaRef, { once: true, margin: "100% 0px" });
  const chips = project.technologies.map((t) => (
    <li key={t} className="whitespace-nowrap rounded-full border border-rule bg-white/[0.04] px-3 py-1 text-xs font-medium text-bone/80">
      {t}
    </li>
  ));

  return (
    <Link
      href={`/work/${project.slug}`}
      aria-labelledby={`project-${project.slug}`}
      data-cursor="view"
      data-cursor-label="Open"
      className="surface group flex h-full flex-col rounded-[26px] border border-rule p-4 transition-[border-color,transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_30px_80px_-40px_rgba(255,255,255,0.25)] md:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h3
          id={`project-${project.slug}`}
          className="rounded-xl border border-rule-strong bg-white/[0.06] px-3.5 py-1.5 text-[1.05rem] font-semibold tracking-[-0.02em] text-bone"
        >
          {project.title}
        </h3>
        <span className="flex items-center gap-2 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">
          <span aria-hidden>◆</span> {pad(index + 1)} · {project.year}
        </span>
      </div>

      <div className="mt-5 grid flex-1 grid-cols-1 items-center gap-6 sm:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-bone">{project.category}.</p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ash">{project.summary}</p>
          <p className="mt-4 flex items-center gap-3 text-sm font-semibold text-bone">
            <span className="inline-flex items-center gap-2 transition-[gap] duration-300 group-hover:gap-3">
              Case study <Arrow />
            </span>
            {project.liveUrl && (
              <span className="inline-flex items-center gap-1.5 text-xs font-normal text-mint">
                <i aria-hidden className="size-1.5 rounded-full bg-mint" /> Live
              </span>
            )}
          </p>
        </div>

        {/* monitor */}
        <div aria-hidden className="flex flex-col items-center">
          <div ref={mediaRef} className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border-[5px] border-[#1d1d21] bg-graphite shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
            <div className="h-full w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
              <ProjectMedia project={project} defer={!near} />
            </div>
          </div>
          <span className="h-4 w-8 bg-gradient-to-b from-[#1d1d21] to-[#2a2a2f]" />
          <span className="h-1.5 w-24 rounded-full bg-[#2a2a2f]" />
        </div>
      </div>

      <div className="marquee mt-5 border-t border-rule pt-4">
        <div className="marquee-track" style={{ animationDuration: "28s" }}>
          <ul className="flex gap-2 pr-2">{chips}</ul>
          <ul aria-hidden className="flex gap-2 pr-2">{chips}</ul>
        </div>
      </div>
    </Link>
  );
}
