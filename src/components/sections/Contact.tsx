"use client";

import { useState } from "react";
import { contact, person, socials } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/Magnetic";
import { Arrow } from "@/components/ui/Arrow";
import { reveal } from "@/lib/reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);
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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative pb-16 pt-16 md:pb-22 md:pt-22"
    >
      <div className="shell">
        <div {...reveal(0)} className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="eyebrow-pill mb-5">Have a good problem?</p>
            <h2 id="contact-title" className="display t-section [--wdth:96]">
              {contact.heading[0]}
              <br />
              <span className="grad-text">{contact.heading[1]}</span>
            </h2>
            <p className="t-lead mt-4 max-w-[40ch] leading-relaxed text-ash">{contact.subtext}</p>
          </div>
          <Magnetic strength={0.25}>
            <a
              href={`mailto:${person.email}?subject=${encodeURIComponent("Project enquiry")}`}
              className="btn btn-primary !min-h-14 !px-7"
            >
              {contact.cta} <Arrow />
            </a>
          </Magnetic>
        </div>

        <div className="mt-10 md:mt-11">
          <div {...reveal(0, "left")} className="rounded-[28px] border border-rule bg-[radial-gradient(at_50%_0,#1a1a1d,#070708_70%)] p-6 md:p-10">
            <p className="text-sm text-ash">Email — click to write, or copy it</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={`mailto:${person.email}`}
                className="display link-line break-all text-[clamp(1.15rem,4.6vw,2.6rem)] leading-none [--wdth:96]"
              >
                {person.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="h-11 shrink-0 cursor-pointer rounded-full border border-rule-strong px-5 text-[0.6875rem] uppercase tracking-[0.1em] text-ash transition-colors hover:border-bone hover:text-bone"
                aria-label={copied ? "Email copied" : "Copy email address"}
              >
                {copied ? <span className="text-signal">Copied</span> : "Copy"}
              </button>
            </div>
            <span role="status" className="sr-only">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {socials.map((s, k) => (
              <li key={s.label} {...reveal(1 + k)}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-rule bg-[#0e0e0f] px-[22px] py-5 transition-colors duration-300 hover:border-white/35 hover:bg-[#141416]"
                >
                  <span>
                    <span className="block text-xs text-ash">{s.label}</span>
                    <span className="mt-0.5 block text-[1.05rem] font-semibold text-bone">{s.handle}</span>
                  </span>
                  <span className="grid size-9 place-items-center rounded-full border border-rule-strong text-ash transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                    <Arrow />
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </section>
  );
}
