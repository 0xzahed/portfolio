import { getGitHubActivity } from "@/lib/github";
import { github } from "@/data/portfolio";
import { getContent } from "@/lib/content";
import type { Project } from "@/lib/types";
import { ActivityBento } from "./ActivityBento";
import { reveal } from "@/lib/reveal";

const WEEKS = 53;

function EmptyGrid() {
  return (
    <div className="overflow-x-auto pb-2 [scrollbar-width:none]" aria-hidden>
      <div
        className="min-w-[640px]"
        style={{
          aspectRatio: `${WEEKS} / 7`,
          backgroundImage:
            "linear-gradient(to right, transparent calc(100% - 3px), var(--color-ink) 0), linear-gradient(to bottom, transparent calc(100% - 3px), var(--color-ink) 0), linear-gradient(rgba(255,255,255,0.05), rgba(255,255,255,0.05))",
          backgroundSize: `calc(100% / ${WEEKS} + 3px / ${WEEKS}) calc(100% / 7 + 3px / 7)`,
        }}
      />
    </div>
  );
}

function stackFrequency(projects: Project[]): [string, number][] {
  const map = new Map<string, number>();
  for (const p of projects)
    for (const t of p.technologies) {
      const key = t.replace(/\s\d+$/, "");
      map.set(key, (map.get(key) ?? 0) + 1);
    }
  const top = [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const max = top[0]?.[1] ?? 1;
  return top.map(([n, c]) => [n, c / max]);
}

/** GitHub activity as a bento: skyline, stats, languages and recent repos all visible at once. */
export async function Activity() {
  const data = await getGitHubActivity();

  const heading = (
    <div {...reveal(0)} className="shell mb-11 flex flex-wrap items-end justify-between gap-8">
      <div>
        <p className="eyebrow-pill mb-5">On GitHub</p>
        <h2 id="activity-title" className="display t-section [--wdth:80]">
          Code, build, <span className="grad-text">ship.</span>
        </h2>
      </div>
      <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ash">
        Live from GitHub, refreshed daily. Real numbers, nothing hand-typed.
      </p>
    </div>
  );

  if (!data || !data.days) {
    return (
      <section aria-labelledby="activity-title" className="section-y relative">
        {heading}
        <div className="shell">
          <EmptyGrid />
          <p className="mt-4 font-mono text-xs text-smoke">
            Set <span className="text-ash">github.username</span> in src/data/portfolio.ts
            {github.username ? " — GitHub was unreachable at build time" : ""}.
          </p>
        </div>
      </section>
    );
  }

  const languages: [string, number][] = data.languages.length ? data.languages.map((l) => [l.name, l.share]) : stackFrequency((await getContent()).projects);

  return (
    <section aria-labelledby="activity-title" className="section-y relative">
      {heading}
      <div className="shell">
        <ActivityBento
          username={data.username}
          days={data.days}
          contributions={data.totalContributions}
          repos={data.publicRepos}
          languages={languages}
          recent={data.recent}
        />
      </div>
    </section>
  );
}
