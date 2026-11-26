"use client";

import { Suspense, useState } from "react";
import { useContent } from "@/components/providers/ContentProvider";
import { WorkCard } from "@/components/projects/WorkCard";
import { reveal } from "@/lib/reveal";

const INITIAL = 6;

/** Home shows the first 6 projects in a two-column grid; the rest unfold behind a More button. */
export function SelectedWork() {
  const { projects } = useContent();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? projects : projects.slice(0, INITIAL);
  const hidden = projects.length - INITIAL;

  return (
    <section id="work" aria-labelledby="work-title" className="section-y relative">
      <div className="shell">
        <div {...reveal(0)} className="mb-11 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow-pill mb-5">Selected work</p>
            <h2 id="work-title" className="display t-section [--wdth:80]">
              Things I&apos;ve built,
              <br />
              <span className="grad-text">and shipped.</span>
            </h2>
          </div>
          <p className="pb-2 font-mono text-xs tabular-nums text-smoke">
            Showing {visible.length} / {projects.length}
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {visible.map((p) => (
            <li key={p.slug}>
              <Suspense>
                <WorkCard project={p} index={projects.indexOf(p)} />
              </Suspense>
            </li>
          ))}
        </ul>

        {hidden > 0 && (
          <div className="flex justify-center pt-12">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="btn btn-ghost cursor-pointer"
            >
              {expanded ? "Show less" : `More projects (+${hidden})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
