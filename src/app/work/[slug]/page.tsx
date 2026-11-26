import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/data/portfolio";
import { getContent } from "@/lib/content";
import { ProjectMedia } from "@/components/projects/ProjectSection";
import { RevealLines, Fade } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Arrow";
import { pad } from "@/lib/utils";

export async function generateStaticParams() {
  const { projects } = await getContent();
  return projects.map((p) => ({ slug: p.slug }));
}

// Projects added from the admin panel get their page rendered on first visit.
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { projects, person } = await getContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const url = `/work/${project.slug}`;
  // Search snippets cut off around 155–160 characters; only add the byline if it fits.
  const byline = ` By ${person.name} (${person.handle}).`;
  const description = project.summary.length + byline.length <= 158 ? project.summary + byline : project.summary;
  // Setting openGraph here replaces the root object, so the shared preview image is restated.
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${person.name} — ${person.role}` };
  return {
    title: `${project.title} — ${project.category} case study`,
    description,
    keywords: [project.title, project.category, ...project.technologies, person.name, person.handle],
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} — ${person.name} (${person.handle})`,
      description,
      type: "article",
      url,
      siteName: `${person.name} (${person.handle})`,
      authors: [person.name],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: `${project.title} — ${person.name} (${person.handle})`, description, images: [image.url] },
  };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const { projects, person } = await getContent();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const cs = project.caseStudy;

  const url = `${site.url}/work/${project.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        headline: `${project.title} — ${project.category}`,
        description: project.summary,
        url,
        genre: project.category,
        dateCreated: project.year,
        keywords: project.technologies.join(", "),
        author: { "@id": `${site.url}/#person` },
        creator: { "@type": "Person", "@id": `${site.url}/#person`, name: person.name },
        ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: person.name, item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/#work` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  const host = project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") : `${project.slug}.app`;
  const toc = [
    { id: "problem", label: "The problem" },
    { id: "approach", label: "The approach" },
    { id: "engineering", label: "Engineering" },
    { id: "outcome", label: "Where it stands" },
  ];
  const facts = [
    ["Role", project.role],
    ["Year", project.year],
    ["Type", project.category],
    ["Status", project.liveUrl ? "Live" : "Case study"],
  ];

  return (
    <article className="pb-6 pt-[calc(var(--nav-h)+2.5rem)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── Hero ── */}
      <header className="shell">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-4">
          <ol className="flex items-center gap-2 text-sm text-ash">
            <li>
              <Link href="/" className="transition-colors hover:text-bone">Home</Link>
            </li>
            <li aria-hidden className="text-smoke">/</li>
            <li>
              <Link href="/#work" className="transition-colors hover:text-bone">Work</Link>
            </li>
            <li aria-hidden className="text-smoke">/</li>
            <li aria-current="page" className="text-bone">{project.title}</li>
          </ol>
          <p className="font-mono text-xs tabular-nums text-smoke">
            Case study <span className="text-bone">{pad(index + 1)}</span> / {pad(projects.length)}
          </p>
        </nav>

        <div className="mt-14 md:mt-20">
          <p className="eyebrow-pill mb-6">
            {project.liveUrl && <i aria-hidden className="size-1.5 rounded-full bg-mint" />}
            {project.category} · {project.year}
          </p>
          <RevealLines as="h1" lines={[project.title]} className="display t-hero normal-case! tracking-[-0.05em]! [--wdth:96]" />
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <Fade className="md:col-span-7">
              <p className="t-lead max-w-[46ch] leading-relaxed text-ash">{project.summary}</p>
            </Fade>
            <Fade className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Visit live site
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                  View source
                </a>
              )}
              {!project.liveUrl && !project.githubUrl && (
                <a href="#problem" className="btn btn-ghost">
                  Read the case study
                </a>
              )}
            </Fade>
          </div>
        </div>

        {/* facts strip */}
        <Fade>
          <dl className="mt-10 grid grid-cols-2 overflow-hidden rounded-[22px] border border-rule bg-white/[0.02] md:grid-cols-4">
            {facts.map(([k, v], i) => (
              <div
                key={k}
                className={`flex flex-col gap-1.5 px-5 py-4 ${i % 2 ? "border-l border-rule" : ""} ${i > 1 ? "border-t border-rule md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-smoke">{k}</dt>
                <dd className="flex items-center gap-2 text-[0.9375rem] font-medium leading-snug text-bone">
                  {k === "Status" && project.liveUrl && <i aria-hidden className="size-1.5 rounded-full bg-mint" />}
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </Fade>
      </header>

      {/* ── Media in a browser frame ── */}
      <div className="shell mt-6 md:mt-8">
        <Fade y={40}>
          <div className="relative mx-auto max-w-[920px]">
            <span aria-hidden className="pointer-events-none absolute inset-x-[10%] -bottom-10 top-1/3 rounded-full bg-white/[0.06] blur-3xl" />
            <div className="surface relative rounded-[30px] border border-rule-strong p-2 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.9)] md:p-3">
              <div aria-hidden className="flex items-center gap-3 px-3 pb-2.5 pt-1 md:pb-3">
                <span className="flex gap-1.5">
                  <i className="size-2.5 rounded-full bg-[#ff5f57]/70" />
                  <i className="size-2.5 rounded-full bg-[#febc2e]/70" />
                  <i className="size-2.5 rounded-full bg-[#28c840]/70" />
                </span>
                <span className="mx-auto flex max-w-[60%] items-center gap-2 truncate rounded-full border border-rule bg-white/[0.03] px-4 py-1 font-mono text-[0.6875rem] text-ash">
                  <svg viewBox="0 0 16 16" className="size-3 shrink-0 fill-none stroke-current" strokeWidth="1.5"><rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></svg>
                  <span className="truncate">{host}</span>
                </span>
                <span className="w-[42px]" />
              </div>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-rule bg-graphite sm:aspect-[16/9]" aria-hidden={!project.image}>
                <ProjectMedia project={project} />
              </div>
            </div>
          </div>
        </Fade>
      </div>

      {/* ── Body: sticky contents + sections ── */}
      <div className="shell mt-20 grid grid-cols-1 gap-10 md:mt-28 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-3">
          <div className="space-y-4 lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <nav aria-label="On this page" className="surface rounded-[22px] border border-rule p-5">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">On this page</p>
              <ol className="mt-4 space-y-1">
                {toc.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="group flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-ash transition-colors hover:bg-white/[0.04] hover:text-bone">
                      <span className="font-mono text-[0.6875rem] tabular-nums text-smoke group-hover:text-bone">{pad(i + 1)}</span>
                      {t.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <div className="surface hidden rounded-[22px] border border-rule p-5 lg:block">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Built with</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <li key={t} className="rounded-full border border-rule bg-white/[0.04] px-2.5 py-1 text-xs text-bone/85">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="space-y-20 md:space-y-28 lg:col-span-9">
          {[
            { id: "problem", n: "01", h: "The problem", lead: "What needed solving.", body: cs.problem },
            { id: "approach", n: "02", h: "The approach", lead: "How I went about it.", body: cs.approach },
          ].map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-32">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs tabular-nums text-smoke">{s.n}</span>
                <span className="h-px flex-1 bg-rule" />
                <h2 id={`${s.id}-h`} className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ash">{s.h}</h2>
              </div>
              <Fade>
                <p className="mt-8 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-bone">{s.lead}</p>
                <p className="mt-5 max-w-[64ch] text-[1.075rem] leading-[1.75] text-ash">{s.body}</p>
              </Fade>
            </section>
          ))}

          <section id="engineering" aria-labelledby="engineering-h" className="scroll-mt-32">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tabular-nums text-smoke">03</span>
              <span className="h-px flex-1 bg-rule" />
              <h2 id="engineering-h" className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ash">Engineering</h2>
            </div>
            <p className="mt-8 text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.1] tracking-[-0.035em] text-bone">
              What made it <span className="grad-text">work.</span>
            </p>
            <ol className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
              {cs.highlights.map((h, i) => (
                <li
                  key={h.title}
                  className={`group relative overflow-hidden rounded-[24px] border p-6 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:border-white/25 md:p-7 ${i === 0 && cs.highlights.length % 2 ? "md:col-span-2 border-rule-strong bg-[radial-gradient(at_85%_0,#25252a,#0b0b0c_70%)]" : "surface border-rule"}`}
                >
                  <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] font-extrabold leading-none text-white/[0.035]">
                    {pad(i + 1)}
                  </span>
                  <span className="relative grid size-9 place-items-center rounded-full border border-rule-strong font-mono text-xs tabular-nums text-bone">{pad(i + 1)}</span>
                  <h3 className="relative mt-6 text-[1.2rem] font-semibold tracking-[-0.02em] text-bone">{h.title}</h3>
                  <p className="relative mt-2 max-w-[60ch] text-[0.9375rem] leading-relaxed text-ash">{h.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="outcome" aria-labelledby="outcome-h" className="scroll-mt-32">
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tabular-nums text-smoke">04</span>
              <span className="h-px flex-1 bg-rule" />
              <h2 id="outcome-h" className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-ash">Where it stands</h2>
            </div>
            <Fade>
              <div className="mt-8 rounded-[30px] border border-rule-strong bg-[radial-gradient(at_15%_0,#27272c,#08080a_70%)] p-7 md:p-10">
                <svg aria-hidden viewBox="0 0 32 24" className="h-6 w-8 fill-white/20"><path d="M0 24V14C0 6 4 1 12 0v5c-4 1-6 4-6 8h6v11H0zm20 0V14c0-8 4-13 12-14v5c-4 1-6 4-6 8h6v11H20z" /></svg>
                <p className="mt-5 max-w-[46ch] text-[clamp(1.3rem,2.2vw,1.75rem)] font-medium leading-snug tracking-[-0.02em] text-bone">{cs.outcome}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-rule pt-6">
                  <Link href="/#contact" className="btn btn-primary">
                    Start a project like this
                  </Link>
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-ghost">
                      See it live
                    </a>
                  )}
                </div>
              </div>
            </Fade>
          </section>
        </div>
      </div>

      {/* ── Next project ── */}
      {projects.length > 1 && (
        <div className="shell mt-24 md:mt-32">
          <Link
            href={`/work/${next.slug}`}
            data-cursor="view"
            data-cursor-label="Next"
            className="surface group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[32px] border border-rule p-3 transition-[border-color] duration-500 hover:border-white/25 md:grid-cols-2 md:gap-10 md:pr-10"
          >
            <div aria-hidden className="aspect-[16/10] overflow-hidden rounded-[24px] border border-rule bg-graphite">
              <div className="h-full w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]">
                <ProjectMedia project={next} />
              </div>
            </div>
            <div className="px-3 pb-4 md:px-0 md:pb-0">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-smoke">Next case study</p>
              <p className="mt-3 text-[clamp(2rem,4.4vw,3.6rem)] font-semibold leading-[1] tracking-[-0.045em] text-bone">{next.title}</p>
              <p className="mt-3 max-w-[40ch] text-[0.9375rem] leading-relaxed text-ash">{next.summary}</p>
              <span className="mt-6 inline-grid size-12 place-items-center rounded-full border border-rule-strong text-bone transition-[background-color,color,transform] duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-black">
                <Arrow />
              </span>
            </div>
          </Link>
        </div>
      )}
    </article>
  );
}
