import { education, experience } from "@/data/portfolio";
import { Arrow } from "@/components/ui/Arrow";
import { reveal } from "@/lib/reveal";
import { cn } from "@/lib/utils";

/** Seal tints for each role's initial, muted for the dark theme. */
const SEALS = ["#8f2f2b", "#4c3a86", "#8a4a22", "#1f5e52", "#3b4f7a"];

/** Sticky intro + education on the left, a vertical timeline of roles on the right. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="section-y relative">
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div {...reveal(0)} className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <p className="eyebrow-pill mb-5">Experience</p>
            <h2 id="exp-title" className="display t-section [--wdth:80]">
              Learning by <span className="grad-text">shipping.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-[0.9375rem] leading-relaxed text-ash">
              Most of what I know came from building real things for real people, one release at a time.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-[22px] border border-rule bg-white/[0.025] p-4">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-2xl border border-rule-strong bg-[radial-gradient(at_30%_0,#2a2a2f,#0b0b0c_75%)] text-xl">
                🎓
              </span>
              <div>
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-smoke">Education</p>
                <p className="text-[0.9375rem] font-semibold leading-snug text-bone">{education.degree}</p>
                <p className="text-sm text-ash">{education.school}</p>
              </div>
            </div>

            <a href="#contact" className="btn btn-ghost mt-6">
              Work with me <Arrow />
            </a>
          </div>
        </div>

        <ol className="relative lg:col-span-7">
          {/* the rail */}
          <span aria-hidden className="absolute bottom-6 left-[1.125rem] top-6 w-px md:left-[1.375rem] bg-gradient-to-b from-rule-strong via-rule-strong to-transparent" />
          {experience.map((item, k) => (
            <li key={`${item.period}-${item.org}`} {...reveal(k + 1)} className="relative pb-4 pl-12 last:pb-0 md:pb-5 md:pl-16">
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-5 grid size-9 place-items-center md:size-11 rounded-full text-base font-bold text-white/90 shadow-[0_6px_16px_rgba(0,0,0,0.6),inset_0_-3px_6px_rgba(0,0,0,0.35),inset_0_2px_4px_rgba(255,255,255,0.2)] ring-[6px] ring-ink",
                )}
                style={{ background: SEALS[k % SEALS.length] }}
              >
                {item.org.charAt(0)}
              </span>

              <article
                className={cn(
                  "group rounded-[24px] border p-5 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-white/25 sm:p-6 md:p-7",
                  k === 0 ? "border-rule-strong bg-[radial-gradient(at_15%_0,#25252a,#0b0b0c_70%)]" : "surface border-rule",
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[1.4rem] font-semibold tracking-[-0.03em] text-bone">{item.role}</h3>
                    <p className="text-[0.9375rem] text-ash">
                      <span className="text-bone/90">{item.org}</span>
                    </p>
                  </div>
                  <span className="flex items-center gap-2">
                    {k === 0 && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-1 text-[0.6875rem] text-mint">
                        <i aria-hidden className="size-1.5 rounded-full bg-mint" /> Current
                      </span>
                    )}
                    <span className="rounded-full border border-rule-strong px-3 py-1 font-mono text-xs tabular-nums text-bone">{item.period}</span>
                  </span>
                </div>
                <p className="mt-4 max-w-[56ch] text-[0.9375rem] leading-relaxed text-ash">{item.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-dashed border-rule pt-5">
                  {item.stack.map((t) => (
                    <li key={t} className="rounded-full border border-rule bg-white/[0.03] px-2.5 py-1 text-xs text-bone/80">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
