"use client";

import { m, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { useContent } from "@/components/providers/ContentProvider";
import { Arrow } from "@/components/ui/Arrow";
import { reveal } from "@/lib/reveal";
import { cn, pad } from "@/lib/utils";

/** A word whose brightness follows scroll position — the statement "reads itself" as you scroll. */
function ScrollWord({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.38, 1]);
  return (
    <m.span style={{ opacity }} className="inline-block">
      {word}&nbsp;
    </m.span>
  );
}

export function About() {
  const { about, skills } = useContent();
  const statementRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: statementRef, offset: ["start 85%", "end 45%"] });
  const bento = skills.filter((g) => g.id !== "dsa").slice(0, 6);
  const words = about.statement.flatMap((line, li) => line.split(" ").map((w) => ({ w, li })));

  return (
    <section id="about" aria-labelledby="about-title" className="relative pb-2 pt-11 md:pb-6 md:pt-15">
      <div className="shell">
        <h2
          id="about-title"
          ref={statementRef}
          className="display t-statement max-w-[18ch]"
          style={{ ["--wdth" as string]: 88 }}
        >
          <span className="sr-only">{about.statement.join(" ")}</span>
          <span aria-hidden>
            {about.statement.map((line, li) => (
              <span key={li} className="block">
                {words
                  .map((x, idx) => ({ ...x, idx }))
                  .filter((x) => x.li === li)
                  .map(({ w, idx }) => (
                    <ScrollWord
                      key={idx}
                      word={w}
                      progress={scrollYProgress}
                      range={[idx / words.length, (idx + 1) / words.length]}
                    />
                  ))}
              </span>
            ))}
          </span>
        </h2>

        <div {...reveal(0)} className="my-10 flex flex-col items-start md:mb-16 md:items-end">
          <div className="max-w-[380px]">
            <p className="t-lead leading-relaxed text-ash">
              {about.story.role} {about.story.scope.text} {about.story.scope.chain.join(", ")} — I care about the parts nobody sees.
            </p>
            <div className="mt-4 flex gap-6 text-[0.9375rem] font-semibold">
              <a href="#work" className="group inline-flex items-center gap-2 text-bone transition-[gap] duration-300 hover:gap-3.5">
                See the work <Arrow />
              </a>
              <a href="#contact" className="group inline-flex items-center gap-2 text-ash transition-[gap,color] duration-300 hover:gap-3.5 hover:text-bone">
                Get in touch <Arrow />
              </a>
            </div>
          </div>
        </div>

        {/* Pinboard: note cards pinned to a dotted board, tied together with dashed thread on desktop. */}
        <div
          {...reveal(1)}
          className="relative rounded-[32px] border border-rule bg-[#0b0b0c] bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:20px_20px] p-4 sm:p-6 lg:p-12"
        >
          <div className="mb-6 flex items-center justify-between gap-4 lg:mb-10">
            <p className="eyebrow-pill">Skills &amp; expertise</p>
            <span className="font-mono text-xs tabular-nums text-smoke">{pad(bento.length)} boards</span>
          </div>
          <svg aria-hidden className="pointer-events-none absolute inset-x-12 bottom-12 top-28 hidden h-[calc(100%-10rem)] w-[calc(100%-6rem)] lg:block" viewBox="0 0 100 100" preserveAspectRatio="none">
            {["M16 25 L50 25", "M50 25 L50 75", "M16 25 L16 75", "M84 25 L84 75", "M50 75 L84 75", "M50 25 L84 25"].map((d) => (
              <path key={d} d={d} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <ul className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
            {bento.map((g, k) => (
              <li
                key={g.id}
                className={cn(
                  "group relative rounded-[18px] border border-rule-strong bg-[#141416] p-5 pt-7 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:z-10 hover:rotate-0 hover:scale-[1.02] md:p-6 md:pt-8",
                  ["lg:-rotate-[1.6deg]", "lg:rotate-[1.2deg]", "lg:-rotate-[0.8deg]", "lg:rotate-[1.4deg]", "lg:-rotate-[1.2deg]", "lg:rotate-[0.9deg]"][k % 6],
                )}
              >
                {/* push pin */}
                <span aria-hidden className="absolute left-1/2 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#8a8a8f_45%,#2a2a2e)] shadow-[0_4px_8px_rgba(0,0,0,0.7)]" />
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-bone">{g.label}</h3>
                  <span className="font-mono text-[0.6875rem] tabular-nums text-smoke">{pad(k + 1)}</span>
                </div>
                <p className="mt-3 text-[1.05rem] font-semibold leading-snug tracking-[-0.02em] text-bone/90">{g.note}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((t, i) => (
                    <li
                      key={t}
                      className={cn(
                        "relative rounded-[6px] border border-white/10 bg-white/[0.07] px-2.5 pb-1.5 pt-2 text-xs text-bone/85 shadow-[0_6px_12px_-6px_rgba(0,0,0,0.8)]",
                        i % 3 === 0 ? "-rotate-[2deg]" : i % 3 === 1 ? "rotate-[1.5deg]" : "rotate-0",
                      )}
                    >
                      <i aria-hidden className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-smoke" />
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
