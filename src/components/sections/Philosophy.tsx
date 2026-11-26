import { getContent } from "@/lib/content";
import { RevealLines, Fade } from "@/components/ui/Reveal";
import { reveal } from "@/lib/reveal";

/** The invisible parts the statement talks about, each with what it quietly prevents. */
const QUIET = [
  { k: "Retries", v: "A flaky network call fails once, not for the user.", tag: "resilience" },
  { k: "Cache", v: "The second visit is instant, and nobody notices why.", tag: "speed" },
  { k: "Index", v: "The query that took seconds now takes milliseconds.", tag: "scale" },
];

/** Belief as a split card: the statement on the left, the quiet work behind it on the right. */
export async function Philosophy() {
  const { philosophy } = await getContent();
  const last = philosophy.lines.length - 1;
  return (
    <section aria-labelledby="philosophy-title" className="section-y relative">
      <div className="shell">
        <div className="grid grid-cols-1 overflow-hidden rounded-[32px] border border-rule-strong bg-[radial-gradient(at_10%_0,#232328,#070708_65%)] lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-10 p-7 md:p-10 lg:col-span-7 lg:p-12">
            <div>
              <p className="eyebrow-pill">What I believe</p>
              <RevealLines
                id="philosophy-title"
                lines={philosophy.lines.map((l, k) => (k === last ? <span key={k} className="grad-text">{l}</span> : l))}
                className="display t-statement mt-7 [--wdth:80]"
              />
            </div>
            <Fade y={20}>
              <p className="t-lead max-w-[44ch] leading-relaxed text-ash">{philosophy.body}</p>
              <a href="#contact" className="btn btn-ghost mt-7">
                Let&apos;s talk
              </a>
            </Fade>
          </div>

          <ol className="relative flex flex-col border-t border-rule bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:22px_22px] p-4 md:p-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-8">
            <li className="mb-3 flex items-center justify-between px-2">
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">The quiet parts</span>
              <span className="font-mono text-[0.625rem] tabular-nums text-smoke">0{QUIET.length}</span>
            </li>
            {QUIET.map((q, i) => (
              <li
                key={q.k}
                {...reveal(i + 1)}
                className="group mt-3 flex flex-1 items-start gap-4 rounded-[22px] border border-rule bg-[#0f0f11]/90 p-5 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] first:mt-0 hover:-translate-y-0.5 hover:border-white/25"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-rule-strong font-mono text-xs tabular-nums text-bone">
                  0{i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[1.15rem] font-semibold tracking-[-0.02em] text-bone">{q.k}</h3>
                    <span className="rounded-full border border-rule px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-ash">{q.tag}</span>
                  </div>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-ash">{q.v}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
