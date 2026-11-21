import type { ContributionDay, RepoSummary } from "@/lib/github";
import { ActivitySkyline } from "@/components/sections/ActivitySkyline";
import { Arrow } from "@/components/ui/Arrow";
import { reveal } from "@/lib/reveal";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** GitHub activity as a bento: skyline + stats on top, languages and recent repos below. */
export function ActivityBento({
  username,
  days,
  contributions,
  repos,
  languages,
  recent,
}: {
  username: string;
  days: ContributionDay[];
  contributions: number | null;
  repos: number;
  languages: [string, number][];
  recent: RepoSummary[];
}) {
  const max = Math.max(...languages.map(([, s]) => s), 0.01);
  const active = days.filter((d) => d.count > 0).length;
  const best = days.reduce((a, d) => (d.count > a.count ? d : a), days[0]);

  const stats = [
    { label: "Contributions, last 12 months", value: contributions?.toLocaleString("en") ?? "—" },
    { label: "Days with commits", value: `${active}` },
    { label: "Public repositories", value: `${repos}` },
    { label: best ? `Busiest day · ${fmt(best.date)}` : "Busiest day", value: best ? `${best.count}` : "—" },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* skyline */}
      <div {...reveal(0)} className="surface overflow-hidden rounded-[32px] border border-rule lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule px-6 py-5 md:px-7">
          <div>
            <h3 className="text-lg font-semibold tracking-[-0.02em] text-bone">The last 12 months</h3>
            <p className="text-sm text-ash">One bar per day, height is the number of commits.</p>
          </div>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost !min-h-10 !px-4 !text-sm"
          >
            @{username} <Arrow />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <div className="p-4 md:p-6">
          <ActivitySkyline days={days} />
        </div>
      </div>

      {/* stats */}
      <dl {...reveal(1)} className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-rows-[1.3fr_1fr_1fr]">
        {stats.map((s, k) => (
          <div
            key={s.label}
            className={
              k === 0 || k === stats.length - 1
                ? "col-span-2 flex flex-col-reverse justify-between rounded-[28px] border border-rule-strong bg-[radial-gradient(at_20%_0,#26262b,#070708_70%)] p-6"
                : "flex flex-col-reverse justify-between rounded-[24px] border border-rule bg-[#0e0e0f] p-5"
            }
          >
            <dt className="mt-1 text-xs text-ash">{s.label}</dt>
            <dd className={k === 0 ? "text-[clamp(2.4rem,4vw,3.4rem)] font-bold leading-none tracking-[-0.05em] text-bone" : "text-[1.9rem] font-bold leading-none tracking-[-0.04em] text-bone"}>
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* languages */}
      <div {...reveal(2)} className="surface rounded-[28px] border border-rule p-6 md:p-7 lg:col-span-5">
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-bone">Languages</h3>
        <p className="text-sm text-ash">Most-used across my public work.</p>
        <ul className="mt-6 space-y-4">
          {languages.map(([name, share]) => (
            <li key={name}>
              <div className="mb-1.5 flex items-baseline justify-between text-sm">
                <span className="text-bone">{name}</span>
                <span className="font-mono text-xs tabular-nums text-ash">{Math.round(share * 100)}%</span>
              </div>
              <span className="block h-1.5 rounded-full bg-rule">
                <span
                  className="block h-1.5 rounded-full bg-gradient-to-r from-signal to-mint"
                  style={{ width: `${Math.max(4, Math.round((share / max) * 100))}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* recent repos */}
      <div {...reveal(3)} className="surface rounded-[28px] border border-rule p-6 md:p-7 lg:col-span-7">
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-bone">Recently pushed</h3>
        <p className="text-sm text-ash">What I&apos;ve been working on lately.</p>
        {recent.length > 0 ? (
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recent.map((r) => (
              <li key={r.name}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-rule bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.04]"
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="min-w-0 truncate font-semibold text-bone">{r.name}</span>
                    <span className="text-ash transition-transform duration-300 group-hover:rotate-45 group-hover:text-bone">
                      <Arrow />
                    </span>
                  </span>
                  {r.description && <span className="mt-1 line-clamp-2 text-sm text-ash">{r.description}</span>}
                  <span className="mt-auto flex items-center gap-3 pt-3 text-xs text-smoke">
                    {r.language && (
                      <span className="inline-flex items-center gap-1.5">
                        <i aria-hidden className="size-1.5 rounded-full bg-mint" />
                        {r.language}
                      </span>
                    )}
                    <span>{fmt(r.pushedAt)}</span>
                    {r.stars > 0 && <span>★ {r.stars}</span>}
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm text-smoke">No public pushes to show yet.</p>
        )}
      </div>
    </div>
  );
}
