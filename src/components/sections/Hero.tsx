"use client";

import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useIntro } from "@/components/providers/IntroProvider";
import { useScrollTo } from "@/components/providers/SmoothScroll";
import { Magnetic } from "@/components/ui/Magnetic";
import { StatusDot } from "@/components/ui/StatusDot";
import { useLocalTime } from "@/hooks/useLocalTime";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useContent } from "@/components/providers/ContentProvider";
import portrait from "@/assets/zahed-portrait.webp";
import { DitherPortrait } from "@/components/ui/DitherPortrait";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const HEADLINE = [
  { text: "I build digital", grad: false },
  { text: "systems that", grad: false },
  { text: "actually ship.", grad: true },
];

export function Hero() {
  const { person, projects } = useContent();
  const { ready } = useIntro();
  const reduce = useReducedMotion();
  // Re-flowing huge type every frame is the most expensive effect on the page,
  // so phones get the line reveal at final width.
  const small = useMediaQuery("(max-width: 767px)");
  const scrollTo = useScrollTo();
  const time = useLocalTime(person.timezone);
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const headY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, small ? 1 : 0]);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <m.div
        style={{ opacity: fade }}
        className="shell relative flex flex-1 flex-col justify-end lg:static pb-8 pt-[calc(var(--nav-h)+1.5rem)] md:pb-10 md:pt-[calc(var(--nav-h)+3rem)]"
      >
        <div className="relative lg:static">
          {/* Phones: sits in the empty space above the headline. Desktop: stands on the rule, right of the type. */}
          <m.div
            aria-hidden
            className="pointer-events-none relative -mb-[6svh] mr-auto aspect-[433/692] h-[34svh] sm:ml-auto sm:mr-0 md:h-[40svh] lg:absolute lg:bottom-0 lg:right-[max(var(--gutter),calc((100%-var(--shell-max))/2))] lg:mb-0 lg:h-[min(80svh,760px)]"
            initial={{ opacity: 0, transform: reduce ? "none" : "translateY(40px)" }}
            animate={ready ? { opacity: 1, transform: "translateY(0px)" } : { opacity: 0, transform: reduce ? "none" : "translateY(40px)" }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.3 }}
          >
            <DitherPortrait
              src={portrait.src}
              active={ready}
              cellSize={small ? 4 : 5}
              className="relative h-full w-full [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]"
            />
          </m.div>

        <m.p
          className="js-reveal eyebrow-pill relative z-10 mb-5 md:mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.05 }}
        >
          <StatusDot />
          {person.availability}
        </m.p>

        <m.p
          className="js-reveal relative z-10 mb-3 text-[clamp(1.05rem,1.6vw,1.35rem)] text-ash md:mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Hi, I&apos;m <span className="font-semibold text-bone">{person.name}</span>, {person.role.toLowerCase()} in{" "}
          {person.location.split(",")[0]}.
        </m.p>

        <m.h1
          id="hero-title"
          style={{ y: headY }}
          className="display relative z-10 text-[clamp(2.6rem,min(7.4vw,13svh),6.6rem)] normal-case leading-[0.98] tracking-[-0.042em] [word-spacing:0.04em] [--wdth:100]"
        >
          <span className="sr-only">{`${person.name}, ${person.role.toLowerCase()} — `}</span>
          {HEADLINE.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.08em]">
              <m.span
                className={`js-reveal block ${line.grad ? "grad-text" : "bg-gradient-to-b from-bone to-[#C0C8CA] bg-clip-text text-transparent"}`}
                initial={{ transform: "translateY(105%)" }}
                animate={{ transform: ready ? "translateY(0%)" : "translateY(105%)" }}
                transition={{ duration: 1, ease: EASE_OUT, delay: 0.15 + i * 0.09 }}
              >
                {line.text}
              </m.span>
            </span>
          ))}
        </m.h1>
        </div>

        <m.div
          className="js-reveal relative z-10 mt-6 grid grid-cols-1 md:mt-10 md:grid-cols-12 md:gap-x-6"
          initial={false}
          animate={{ transform: ready ? "translateY(0px)" : "translateY(24px)" }}
          transition={{ duration: 0.85, ease: EASE_OUT, delay: 0.7 }}
        >
          <div className="md:col-span-7 lg:col-span-6">
            <p className="t-lead max-w-[46ch] leading-relaxed text-ash">{person.intro}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-7">
              <Magnetic>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#work");
                  }}
                  className="btn btn-primary"
                >
                  View my work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#contact");
                  }}
                  className="btn btn-ghost"
                >
                  Let&apos;s work together
                </a>
              </Magnetic>
            </div>

            <dl className="mt-7 grid grid-cols-3 divide-x divide-rule md:mt-9 sm:flex sm:flex-wrap rounded-2xl border border-rule bg-white/[0.02] backdrop-blur-sm sm:inline-flex">
              {[
                ["Years building", `${new Date().getFullYear() - 2024 + 1}+`],
                ["Projects shipped", String(projects.length)],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col-reverse px-3.5 py-3 sm:px-5">
                  <dt className="text-xs text-ash">{k}</dt>
                  <dd className="text-xl font-bold tracking-[-0.03em] text-bone">{v}</dd>
                </div>
              ))}
              <div className="flex min-w-0 flex-col-reverse px-3.5 py-3 sm:px-5">
                <dt className="truncate text-xs text-ash">{person.location}</dt>
                <dd className="font-mono text-xl font-semibold tabular-nums tracking-[-0.02em] text-bone" suppressHydrationWarning>
                  {time || "--:--"}
                </dd>
              </div>
            </dl>
          </div>
        </m.div>
      </m.div>

    </section>
  );
}
