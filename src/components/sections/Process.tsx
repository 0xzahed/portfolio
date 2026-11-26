import { getContent } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { cn, pad } from "@/lib/utils";

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-3.5">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** How I work: four step cards in a row, joined by a rail, each with its checklist. */
export async function Process() {
  const { about } = await getContent();
  const steps = about.process;
  return (
    <section id="process" aria-labelledby="process-title" className="section-y relative">
      <div className="shell">
        <div {...reveal(0)} className="mb-11 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow-pill mb-5">Process</p>
            <h2 id="process-title" className="display t-section [--wdth:80]">
              How I <span className="grad-text">work.</span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ash">
            The same {steps.length} steps on every project, small or large. Nothing ships without passing through each one.
          </p>
        </div>

        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* rail linking the step numbers (desktop) */}
          <span aria-hidden className="absolute left-7 right-7 top-[3.05rem] hidden h-px bg-gradient-to-r from-rule-strong via-rule-strong to-transparent lg:block" />
          {steps.map((s, k) => (
            <li
              key={s.label}
              {...reveal(k)}
              className={cn(
                "relative flex flex-col rounded-[28px] border p-6 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-white/25 md:p-7",
                k === steps.length - 1
                  ? "border-rule-strong bg-[radial-gradient(at_20%_0,#26262b,#070708_70%)]"
                  : "surface border-rule",
              )}
            >
              <div className="flex items-center justify-between">
                <span className="relative z-10 grid size-11 place-items-center rounded-full border border-rule-strong bg-ink font-mono text-sm tabular-nums text-bone">
                  {pad(k + 1)}
                </span>
                <span className="text-xs text-smoke">
                  Step {k + 1} of {steps.length}
                </span>
              </div>

              <h3 className="mt-8 text-[1.5rem] font-semibold tracking-[-0.03em] text-bone">{s.label}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ash">{s.text}</p>

              <ul className="mt-auto space-y-2.5 border-t border-rule pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-bone/90">
                    <span className="grid size-5 place-items-center rounded-full bg-mint/10 text-mint">
                      <Check />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
