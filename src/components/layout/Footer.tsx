import { getContent } from "@/lib/content";
import { navItems } from "@/data/portfolio";
import { Arrow } from "@/components/ui/Arrow";

export async function Footer() {
  const { person, socials } = await getContent();
  const year = new Date().getFullYear();
  return (
    <footer className="relative pb-4 md:pb-6">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[32px] border border-rule bg-[linear-gradient(180deg,#0e0e10,#070708)]">
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 p-7 md:grid-cols-12 md:p-10 lg:p-12">
            <div className="col-span-2 md:col-span-6">
              <p className="display text-3xl [--wdth:112]">
                {person.shortName}
                <span className="text-signal">.</span>
              </p>
              <p className="mt-4 max-w-[34ch] text-[0.9375rem] leading-relaxed text-ash">
                {person.role} in {person.location}. Building quietly reliable software, one small release at a time.
              </p>
              <a href={`mailto:${person.email}`} className="btn btn-primary mt-7">
                Say hello
              </a>
            </div>

            <nav aria-label="Footer" className="md:col-span-3">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Sections</p>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {navItems.map((n) => (
                  <li key={n.href}>
                    <a href={`/${n.href}`} className="text-ash transition-colors hover:text-bone">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-3">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Elsewhere</p>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ash transition-colors hover:text-bone">
                      {s.label} <Arrow className="size-3.5" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${person.email}`} className="inline-flex items-center gap-1.5 text-ash transition-colors hover:text-bone">
                    Email <Arrow className="size-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p
            aria-hidden
            className="display pointer-events-none select-none bg-gradient-to-b from-white/[0.14] to-transparent bg-clip-text px-4 text-center text-[clamp(4rem,19vw,15rem)] leading-[0.78] text-transparent [--wdth:125]"
          >
            {person.shortName}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule px-7 py-5 text-[0.8125rem] text-smoke md:px-10 lg:px-12">
            <p>
              © {year} {person.name}. Built with intention in Dhaka.
            </p>
            <a href="#top" className="inline-flex items-center gap-2 rounded-full border border-rule px-3.5 py-1.5 transition-colors hover:border-rule-strong hover:text-bone">
              Back to top <span aria-hidden>↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
