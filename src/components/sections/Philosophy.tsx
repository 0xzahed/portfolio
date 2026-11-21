import { philosophy } from "@/data/portfolio";
import { RevealLines, Fade } from "@/components/ui/Reveal";

/** Belief as a centered statement with one way forward. */
export function Philosophy() {
  const last = philosophy.lines.length - 1;
  return (
    <section aria-labelledby="philosophy-title" className="section-y relative">
      <div className="shell mx-auto max-w-[calc(820px+2*var(--gutter))] text-center">
        <p className="eyebrow-pill">What I believe</p>
        <RevealLines
          id="philosophy-title"
          lines={philosophy.lines.map((l, k) => (k === last ? <span key={k} className="grad-text">{l}</span> : l))}
          className="display t-statement mt-6 [--wdth:80]"
        />
        <Fade className="mx-auto mt-6 max-w-[52ch]" y={20}>
          <p className="t-lead leading-relaxed text-ash">{philosophy.body}</p>
          <a href="#contact" className="btn btn-ghost mt-8">
            Let&apos;s talk
          </a>
        </Fade>
      </div>
    </section>
  );
}
