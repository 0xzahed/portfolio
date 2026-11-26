"use client";

import { useState } from "react";
import { useContent } from "@/components/providers/ContentProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { Arrow } from "@/components/ui/Arrow";
import { StatusDot } from "@/components/ui/StatusDot";
import { useLocalTime } from "@/hooks/useLocalTime";
import { reveal } from "@/lib/reveal";

const STEPS = ["You send a short note", "I reply within a day", "We scope it on a call"];

export function Contact() {
  const { contact, person, socials } = useContent();
  const [copied, setCopied] = useState(false);
  const time = useLocalTime(person.timezone);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative pb-11 pt-4 md:pb-15 md:pt-6">
      <div className="shell">
        <div {...reveal(0)} className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-12">
          {/* ── pitch ── */}
          <div className="relative flex flex-col justify-between gap-10 overflow-hidden rounded-[32px] border border-rule-strong bg-[radial-gradient(at_0%_0,#26262b,#070708_60%)] p-7 md:p-10 lg:col-span-7 lg:p-12">
            <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-white/[0.04] blur-3xl" />
            <div className="relative">
              <p className="eyebrow-pill">
                <StatusDot />
                {person.availability}
              </p>
              <h2 id="contact-title" className="display t-section mt-7 [--wdth:96]">
                {contact.heading[0]}
                <br />
                <span className="grad-text">{contact.heading[1]}</span>
              </h2>
              <p className="t-lead mt-5 max-w-[40ch] leading-relaxed text-ash">{contact.subtext}</p>
            </div>

            <div className="relative">
              <ol className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {STEPS.map((s, i) => (
                  <li key={s} className="flex items-center gap-3 rounded-2xl border border-rule bg-white/[0.025] px-4 py-3 sm:flex-col sm:items-start sm:gap-2">
                    <span className="font-mono text-[0.6875rem] tabular-nums text-smoke">0{i + 1}</span>
                    <span className="text-sm leading-snug text-bone/90">{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.25}>
                  <a href={`mailto:${person.email}?subject=${encodeURIComponent("Project enquiry")}`} className="btn btn-primary !min-h-14 !px-7">
                    {contact.cta}
                  </a>
                </Magnetic>
                <a href="#work" className="btn btn-ghost !min-h-14">
                  See the work first
                </a>
              </div>
            </div>
          </div>

          {/* ── channels ── */}
          <div className="flex flex-col gap-4 md:gap-5 lg:col-span-5">
            <div className="surface rounded-[28px] border border-rule p-6 md:p-7">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Email</p>
                <button
                  type="button"
                  onClick={copy}
                  className="cursor-pointer rounded-full border border-rule-strong px-3.5 py-1.5 text-[0.6875rem] uppercase tracking-[0.1em] text-ash transition-colors hover:border-bone hover:text-bone"
                  aria-label={copied ? "Email copied" : "Copy email address"}
                >
                  {copied ? <span className="text-mint">Copied</span> : "Copy"}
                </button>
              </div>
              <a href={`mailto:${person.email}`} className="link-line mt-5 block break-all text-[clamp(1.2rem,2.2vw,1.6rem)] font-semibold tracking-[-0.02em] text-bone">
                {person.email}
              </a>
              <span role="status" className="sr-only">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-5">
              <div className="surface flex flex-col justify-between gap-6 rounded-[24px] border border-rule p-5">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Local time</p>
                <div>
                  <p className="font-mono text-2xl font-semibold tabular-nums text-bone" suppressHydrationWarning>
                    {time || "--:--"}
                  </p>
                  <p className="mt-1 truncate text-xs text-ash">{person.location}</p>
                </div>
              </div>
              <div className="surface flex flex-col justify-between gap-6 rounded-[24px] border border-rule p-5">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Response</p>
                <div>
                  <p className="text-2xl font-bold tracking-[-0.03em] text-bone">&lt; 24h</p>
                  <p className="mt-1 text-xs text-ash">Usually same day</p>
                </div>
              </div>
            </div>

            <ul className="flex flex-1 flex-col gap-3">
              {socials.map((s) => (
                <li key={s.label} className="flex-1">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface group flex h-full items-center justify-between rounded-[24px] border border-rule px-5 py-4 transition-colors duration-300 hover:border-white/30"
                  >
                    <span>
                      <span className="block font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">{s.label}</span>
                      <span className="mt-1 block text-[1.05rem] font-semibold text-bone">{s.handle}</span>
                    </span>
                    <span className="grid size-10 place-items-center rounded-full border border-rule-strong text-ash transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                      <Arrow />
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
