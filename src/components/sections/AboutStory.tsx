"use client";

import Image from "next/image";
import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useContent } from "@/components/providers/ContentProvider";
import type { GitHubProfile } from "@/lib/github";
import { useLocalTime } from "@/hooks/useLocalTime";
import { StatusDot } from "@/components/ui/StatusDot";
import { reveal } from "@/lib/reveal";
import portrait from "@/assets/zahed-portrait.webp";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Count-up stat that settles on its final value with reduced motion. */
function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (reduce) {
      ref.current.textContent = String(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      0
    </span>
  );
}

/**
 * About as a bento of cards: a profile card on the left, scope / belief /
 * what-I-build / numbers on the right.
 */
export function AboutStory({ profile }: { profile?: GitHubProfile | null }) {
  const { about, experience, person, projects, skills, socials } = useContent();
  const time = useLocalTime(person.timezone);
  const { role, scope, care } = about.story;
  const github = socials.find((s) => s.label === "GitHub");

  const stats = [
    { value: new Date().getFullYear() - 2024 + 1, label: "Years shipping" },
    { value: projects.length, label: "Projects" },
    { value: new Set(skills.flatMap((g) => g.items.map((t) => t.toLowerCase()))).size, label: "Technologies" },
    { value: skills.length, label: "Disciplines" },
  ];

  const rows: [string, ReactNode][] = [
    ["Based in", person.location],
    ["Local time", <span key="t" className="font-mono tabular-nums" suppressHydrationWarning>{time || "--:--"}</span>],
    ["Now", `${experience[0].role} · ${experience[0].org}`],
  ];

  return (
    <section id="about-me" aria-labelledby="about-me-title" className="section-y relative">
      <div className="shell">
        <div {...reveal(0)} className="mb-11">
          <p className="eyebrow-pill mb-5">About me</p>
          <h2 id="about-me-title" className="display t-section max-w-[18ch] [--wdth:80]">
            {role} <span className="grad-text">{scope.text}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* profile: one wide card, photo beside the details */}
          <aside
            aria-label="Profile"
            {...reveal(0)}
            className="surface grid grid-cols-1 gap-3 rounded-[28px] border border-rule p-3 sm:grid-cols-[220px_1fr] md:col-span-2 md:grid-cols-[260px_1fr] lg:col-span-3"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] sm:aspect-auto sm:min-h-[300px]">
              {profile ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.avatarUrl}
                  alt={`GitHub avatar of ${profile.name ?? profile.username}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <Image
                  src={portrait}
                  alt={`Portrait of ${person.name}`}
                  fill
                  sizes="(min-width: 640px) 260px, 100vw"
                  className="object-cover object-top"
                />
              )}
              {person.available && (
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink/70 px-3 py-1.5 text-xs text-mint backdrop-blur-sm">
                  <StatusDot />
                  Open to work
                </span>
              )}
            </div>

            <div className="flex flex-col justify-between gap-6 p-3 md:p-5">
              <div>
                <p className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-bone">
                  {profile?.name ?? person.name}
                </p>
                <p className="text-sm text-ash">{profile ? `@${profile.username}` : person.role}</p>
                {profile?.bio && <p className="mt-4 max-w-[60ch] text-[0.9375rem] leading-relaxed text-ash">{profile.bio}</p>}
              </div>
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {rows.map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-rule bg-white/[0.02] px-4 py-3">
                    <dt className="text-xs text-smoke">{k}</dt>
                    <dd className="mt-0.5 text-sm text-bone">{v}</dd>
                  </div>
                ))}
              </dl>
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-fit !text-sm"
                >
                  {github.handle} on GitHub
                  {profile && <span className="text-ash">· {profile.publicRepos} repos</span>}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </aside>

          {/* scope */}
          <div {...reveal(1)} className="surface flex flex-col rounded-[28px] border border-rule p-6 md:p-7">
            <p className="text-[0.65625rem] font-semibold uppercase tracking-[0.16em] text-ash">How far I go</p>
            <ol className="mt-5 space-y-2">
              {scope.chain.map((c, k) => (
                <li key={c} className="flex items-center gap-3">
                  <span className="grid size-7 place-items-center rounded-full border border-rule-strong font-mono text-[0.625rem] text-ash">{k + 1}</span>
                  <span className="text-[0.9875rem] text-bone">{c}</span>
                </li>
              ))}
            </ol>
            <p className="mt-auto pt-5 text-sm leading-relaxed text-ash">
              I like owning a feature from the table it lives in to the button that triggers it.
            </p>
          </div>

          {/* belief */}
          <figure {...reveal(2)} className="flex flex-col justify-between rounded-[28px] border border-rule-strong bg-[radial-gradient(at_30%_0,#26262b,#070708_75%)] p-6 md:p-7">
            <p className="text-[0.65625rem] font-semibold uppercase tracking-[0.16em] text-ash">What I care about</p>
            <blockquote className="mt-6 text-[clamp(1.35rem,2.2vw,1.65rem)] font-semibold leading-snug tracking-[-0.03em] text-bone">
              “{care.unseen}. <span className="grad-text">{care.felt}.</span>”
            </blockquote>
            <figcaption className="mt-5 text-sm text-ash">{care.text}</figcaption>
          </figure>

          {/* what I build */}
          <div {...reveal(3)} className="surface rounded-[28px] border border-rule p-6 md:col-span-2 md:p-7 lg:col-span-1">
            <p className="text-[0.65625rem] font-semibold uppercase tracking-[0.16em] text-ash">What I build</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {about.builds.map((b) => (
                <li key={b} className="rounded-full border border-rule-strong bg-white/[0.03] px-3.5 py-1.5 text-sm text-bone">
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* numbers */}
          <dl {...reveal(4)} className="grid grid-cols-2 gap-4 md:col-span-2 sm:grid-cols-4 lg:col-span-3">
            {stats.map((st) => (
              <div key={st.label} className="rounded-2xl border border-rule bg-[#0e0e0f] px-5 py-4">
                <dd className="text-[clamp(1.8rem,3vw,2.4rem)] font-bold tracking-[-0.04em] text-bone">
                  <Counter to={st.value} />
                  <span className="text-smoke">+</span>
                </dd>
                <dt className="text-xs text-ash">{st.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
