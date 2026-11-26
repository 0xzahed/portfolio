import Image from "next/image";
import Link from "next/link";
import { getContent } from "@/lib/content";
import type { Project } from "@/lib/types";
import { Arrow } from "@/components/ui/Arrow";

function Track({ children, reverse, duration }: { children: React.ReactNode; reverse?: boolean; duration: string }) {
  return (
    <div className="marquee">
      <div className={reverse ? "marquee-track reverse" : "marquee-track"} style={{ animationDuration: duration }}>
        {children}
        {/* second copy makes the -50% loop seamless; hidden from screen readers and tab order */}
        <div aria-hidden className="flex" inert>
          {children}
        </div>
      </div>
    </div>
  );
}

function ProjectTile({ p }: { p: Project }) {
  return (
    <li>
      <Link
        href={`/work/${p.slug}`}
        className="group flex w-[270px] items-center gap-3 rounded-2xl border border-rule bg-[#0e0e10] p-2 pr-4 transition-colors duration-300 hover:border-white/30 hover:bg-[#141416]"
      >
        <span className="relative block h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-rule-strong bg-[radial-gradient(at_30%_0,#2a2a2f,#0b0b0c_75%)]">
          {p.image ? (
            <Image src={p.image.src} alt="" fill sizes="80px" className="object-cover object-top transition-transform duration-500 group-hover:scale-110" />
          ) : (
            <span className="grid h-full place-items-center text-lg font-bold text-bone">{p.title.charAt(0)}</span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-[0.95rem] font-semibold tracking-[-0.02em] text-bone">
            <span className="truncate">{p.title}</span>
            {p.liveUrl && (
              <span className="size-1.5 shrink-0 rounded-full bg-mint">
                <span className="sr-only">Live</span>
              </span>
            )}
          </span>
          <span className="block truncate text-xs text-ash">
            {p.category}
          </span>
        </span>
      </Link>
    </li>
  );
}

/** Shipped work: one framed card — the count on the left, projects and stack streaming on the right. */
export async function TechMarquee() {
  const { projects, skills } = await getContent();
  const stack = [...new Set(skills.filter((g) => g.id !== "dsa").flatMap((g) => g.items))];
  const live = projects.filter((p) => p.liveUrl).length;
  const half = Math.ceil(projects.length / 2);

  return (
    <section aria-labelledby="shipped-title" className="relative py-8 md:py-11">
      <div className="shell">
        <div className="surface grid grid-cols-1 overflow-hidden rounded-[32px] border border-rule lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 border-b border-rule p-6 md:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
            <div>
              <p className="eyebrow-pill mb-6">Shipped work</p>
              <h2 id="shipped-title" className="text-bone">
                <span className="grad-text block text-[clamp(4.5rem,9vw,7rem)] font-bold leading-[0.85] tracking-[-0.06em]">{projects.length}</span>
                <span className="mt-3 block text-[clamp(1.3rem,2vw,1.6rem)] font-semibold leading-tight tracking-[-0.03em]">
                  projects shipped, one stack I trust.
                </span>
              </h2>
            </div>
            <div>
              <dl className="grid grid-cols-2 gap-2">
                <div className="flex flex-col-reverse rounded-2xl border border-rule bg-white/[0.02] px-4 py-3">
                  <dt className="flex items-center gap-1.5 text-xs text-ash">
                    <i aria-hidden className="size-1.5 rounded-full bg-mint" /> Live sites
                  </dt>
                  <dd className="text-2xl font-bold tracking-[-0.03em] text-bone">{live}</dd>
                </div>
                <div className="flex flex-col-reverse rounded-2xl border border-rule bg-white/[0.02] px-4 py-3">
                  <dt className="text-xs text-ash">Tools in the stack</dt>
                  <dd className="text-2xl font-bold tracking-[-0.03em] text-bone">{stack.length}</dd>
                </div>
              </dl>
              <a href="#work" className="mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-bone transition-[gap] duration-300 hover:gap-3.5">
                See the work <Arrow />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-3 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:22px_22px] py-6 md:py-8 lg:col-span-8">
            <Track duration="60s">
              <ul className="flex gap-3 pr-3">
                {projects.slice(0, half).map((p) => (
                  <ProjectTile key={p.slug} p={p} />
                ))}
              </ul>
            </Track>
            <Track reverse duration="64s">
              <ul className="flex gap-3 pr-3">
                {projects.slice(half).map((p) => (
                  <ProjectTile key={p.slug} p={p} />
                ))}
              </ul>
            </Track>
            <div className="mx-6 my-2 flex items-center gap-3 md:mx-8">
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Built with</span>
              <span className="h-px flex-1 bg-rule" />
            </div>
            <Track duration="80s">
              <ul className="flex gap-2 pr-2">
                {stack.map((t) => (
                  <li
                    key={t}
                    className="whitespace-nowrap rounded-full border border-rule bg-white/[0.03] px-3.5 py-1.5 text-[0.8125rem] text-ash transition-colors duration-300 hover:border-rule-strong hover:text-bone"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Track>
          </div>
        </div>
      </div>
    </section>
  );
}
