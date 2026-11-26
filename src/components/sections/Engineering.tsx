import { getContent } from "@/lib/content";
import { BigOChart, DsaGraph } from "@/components/sections/DsaGraph";
import { StackGraph } from "@/components/sections/StackGraph";
import { reveal } from "@/lib/reveal";

const SHOW_DSA = false;

/** The stack as one interactive graph card, then DSA as a split card: notes left, graph right. */
export async function Engineering() {
  const { skills } = await getContent();
  const rest = skills.filter((g) => g.id !== "dsa");
  const dsa = skills.find((g) => g.id === "dsa");
  const tools = new Set(rest.flatMap((g) => g.items)).size;

  return (
    <section aria-labelledby="eng-title" className="section-y relative">
      <div className="shell">
        <div {...reveal(0)} className="mb-11 flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow-pill mb-5">Stack</p>
            <h2 id="eng-title" className="display t-section [--wdth:84]">
              Engineered <span className="grad-text">with intention.</span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ash">
            Every tool here earned its place on a real project. The map shows how they connect, not just what they are.
          </p>
        </div>

        {/* stack map */}
        <div {...reveal(1)} className="surface overflow-hidden rounded-[32px] border border-rule">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule px-6 py-5 md:px-8">
            <div>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-bone">Stack map</h3>
              <p className="text-sm text-ash">
                {rest.length} areas · {tools} tools
              </p>
            </div>
            {/* edge legend: what each kind of line means */}
            <ul aria-hidden className="hidden flex-wrap gap-x-5 gap-y-2 text-xs text-ash lg:flex">
              <li className="flex items-center gap-2">
                <span className="h-px w-6 bg-white/30" /> Part of an area
              </li>
              <li className="flex items-center gap-2">
                <span className="h-px w-6 bg-mint/70" /> Built on
              </li>
              <li className="flex items-center gap-2">
                <span className="w-6 border-t border-dashed border-bone/60" /> Data flows
              </li>
            </ul>
          </div>
          <div className="bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:22px_22px] p-5 md:p-8">
            <StackGraph />
          </div>
        </div>

        {/* The graphs are visual; this keeps the same content reachable for screen readers. */}
        <ul className="sr-only">
          {rest.map((g) => (
            <li key={g.id}>
              {g.label}: {g.items.join(", ")}
            </li>
          ))}
        </ul>

        {/* DSA */}
        {/* DSA card: hidden for now — flip SHOW_DSA to bring it back. */}
        {SHOW_DSA && dsa && (
          <div
            {...reveal(2)}
            className="mt-4 grid grid-cols-1 overflow-hidden rounded-[32px] border border-rule-strong bg-[radial-gradient(at_80%_0,#1d1d21,#070708_70%)] md:mt-5 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between gap-8 border-b border-rule p-6 md:p-8 lg:col-span-4 lg:border-b-0 lg:border-r">
              <div>
                <p className="eyebrow-pill mb-5">Fundamentals</p>
                <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight tracking-[-0.03em] text-bone">
                  {dsa.label}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ash">{dsa.note}</p>
              </div>
              <div>
                <p className="mb-3 flex items-baseline gap-2 text-sm text-ash">
                  <span className="text-2xl font-bold tracking-[-0.03em] text-bone">{dsa.items.length}</span> topics, measured in Big-O
                </p>
                <BigOChart />
              </div>
            </div>
            <div className="flex items-center bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:22px_22px] p-5 md:p-8 lg:col-span-8">
              <div className="w-full">
                <DsaGraph />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
