import { navItems, person, socials } from "@/data/portfolio";
import { Arrow } from "@/components/ui/Arrow";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-rule bg-[linear-gradient(transparent,rgb(12_18_32/0.6))]">
      <div className="shell grid grid-cols-1 gap-10 pb-6 pt-16 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-5">
          <p className="display text-2xl [--wdth:112]">
            {person.name}
            <span className="text-signal">.</span>
          </p>
          <p className="mt-3 max-w-[32ch] text-[0.9375rem] leading-relaxed text-ash">
            {person.role} in {person.location}. Building quietly reliable software, one small release at a time.
          </p>
          <a href={`mailto:${person.email}`} className="btn btn-ghost mt-6">
            {person.email} <Arrow />
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-smoke">Sections</p>
          <ul className="mt-4 space-y-2 text-[0.9375rem]">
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
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-smoke">Elsewhere</p>
          <ul className="mt-4 space-y-2 text-[0.9375rem]">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-ash transition-colors hover:text-bone">
                  {s.label} <Arrow className="size-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p aria-hidden className="display text-outline pointer-events-none select-none text-center text-[clamp(3rem,15vw,12rem)] leading-[0.8] [--wdth:125]">
        {person.shortName}
      </p>

      <div className="shell flex flex-wrap items-center justify-between gap-3 border-t border-rule py-6 text-[0.8125rem] text-smoke">
        <p>© {year} {person.name}. Built with intention in Dhaka.</p>
        <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-bone">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
