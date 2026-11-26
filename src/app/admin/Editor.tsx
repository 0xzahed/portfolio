"use client";

import { useMemo, useState, useTransition } from "react";
import type { Content, SectionKey } from "@/lib/content";
import { logout, resetSection, saveSection } from "./actions";

/* ───────────── helpers ───────────── */

type V = unknown;
type Obj = Record<string, V>;
const isObj = (v: V): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const clone = <T,>(v: T): T => structuredClone(v);

const LABELS: Record<SectionKey, { title: string; hint: string }> = {
  person: { title: "Profile", hint: "Name, role, email, availability and intro" },
  socials: { title: "Social links", hint: "GitHub, LinkedIn, X…" },
  about: { title: "About", hint: "Statement, story, process steps" },
  projects: { title: "Projects", hint: "Every project card and case study" },
  skills: { title: "Skills", hint: "Stack areas and their tools" },
  experience: { title: "Experience", hint: "Roles on the timeline" },
  education: { title: "Education", hint: "Degree and school" },
  currentlyBuilding: { title: "Currently building", hint: "What you're working on now" },
  philosophy: { title: "Philosophy", hint: "What I believe section" },
  contact: { title: "Contact", hint: "Heading, subtext, button" },
};

const LONG = /summary|description|body|intro|problem|approach|outcome|note|text|statement|bio|subtext/i;

function humanize(k: string) {
  const s = k.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** An empty value with the same shape, used for new list items. */
function blank(v: V): V {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return [];
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
  return "";
}

/** Merge the keys of every item, so a new item gets optional fields (liveUrl, image…) too. */
function templateOf(items: V[]): V {
  if (!items.length) return "";
  if (!items.every(isObj)) return blank(items[0]);
  const t: Obj = {};
  for (const it of items as Obj[]) for (const [k, x] of Object.entries(it)) if (!(k in t)) t[k] = x;
  return blank(t);
}

/** Drops optional objects left completely empty (e.g. an image with no src) before saving. */
function isEmpty(v: V): boolean {
  if (v === "" || v === 0 || v === false || v == null) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (isObj(v)) return Object.values(v).every(isEmpty);
  return false;
}
function clean(v: V): V {
  if (Array.isArray(v)) return v.map(clean);
  if (isObj(v)) {
    const out: Obj = {};
    for (const [k, x] of Object.entries(v)) {
      if (isObj(x) && isEmpty(x)) continue;
      out[k] = clean(x);
    }
    return out;
  }
  return v;
}

function preview(v: V, i: number): string {
  if (isObj(v)) {
    for (const k of ["title", "label", "role", "name", "k", "period", "org"]) if (typeof v[k] === "string" && v[k]) return v[k] as string;
    const first = Object.values(v).find((x) => typeof x === "string" && x);
    if (first) return String(first).slice(0, 60);
  }
  if (typeof v === "string" && v) return v;
  return `Item ${i + 1}`;
}

/* ───────────── field renderer ───────────── */

const input =
  "w-full rounded-xl border border-rule-strong bg-[#0e0e10] px-3.5 py-2.5 text-sm text-bone outline-none transition-colors placeholder:text-smoke focus:border-bone/60";
const smallBtn =
  "cursor-pointer rounded-lg border border-rule px-2.5 py-1 text-xs text-ash transition-colors hover:border-rule-strong hover:text-bone disabled:opacity-30";

function Field({ name, value, onChange, depth = 0 }: { name: string; value: V; onChange: (v: V) => void; depth?: number }) {
  if (typeof value === "boolean")
    return (
      <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-rule bg-white/[0.02] px-3.5 py-2.5">
        <span className="text-sm text-bone">{humanize(name)}</span>
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-[#7ee2b8]" />
      </label>
    );

  if (typeof value === "number")
    return (
      <label className="block">
        <span className="text-xs text-ash">{humanize(name)}</span>
        <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} className={`${input} mt-1.5`} />
      </label>
    );

  if (typeof value === "string" || value == null) {
    const v = value ?? "";
    const long = LONG.test(name) || v.length > 70;
    return (
      <label className="block">
        <span className="text-xs text-ash">{humanize(name)}</span>
        {long ? (
          <textarea value={v} rows={Math.min(8, Math.max(3, Math.ceil(v.length / 70)))} onChange={(e) => onChange(e.target.value)} className={`${input} mt-1.5 resize-y leading-relaxed`} />
        ) : (
          <input value={v} onChange={(e) => onChange(e.target.value)} className={`${input} mt-1.5`} />
        )}
      </label>
    );
  }

  if (Array.isArray(value)) return <ListField name={name} value={value} onChange={onChange} depth={depth} />;

  if (isObj(value))
    return (
      <fieldset className="rounded-2xl border border-rule p-4">
        {name && <legend className="px-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-ash">{humanize(name)}</legend>}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {Object.entries(value).map(([k, x]) => (
            <div key={k} className={typeof x === "string" && (LONG.test(k) || x.length > 70) ? "md:col-span-2" : Array.isArray(x) || isObj(x) ? "md:col-span-2" : ""}>
              <Field name={k} value={x} depth={depth + 1} onChange={(nv) => onChange({ ...value, [k]: nv })} />
            </div>
          ))}
        </div>
      </fieldset>
    );

  return null;
}

function ListField({ name, value, onChange, depth }: { name: string; value: V[]; onChange: (v: V) => void; depth: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const primitive = value.length === 0 || value.every((x) => !isObj(x) && !Array.isArray(x));
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= value.length) return;
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
    if (open === i) setOpen(j);
  };
  const remove = (i: number) => {
    if (!confirm(`Remove "${preview(value[i], i)}"?`)) return;
    onChange(value.filter((_, k) => k !== i));
    setOpen(null);
  };
  const add = () => {
    const next = [...value, value.length ? templateOf(value) : ""];
    onChange(next);
    setOpen(next.length - 1);
  };

  if (primitive)
    return (
      <div>
        {name && <p className="text-xs text-ash">{humanize(name)}</p>}
        <ul className="mt-1.5 flex flex-wrap gap-2">
          {value.map((x, i) => (
            <li key={i} className="flex items-center gap-1 rounded-xl border border-rule-strong bg-[#0e0e10] pl-3 pr-1">
              <input
                value={String(x ?? "")}
                onChange={(e) => onChange(value.map((y, k) => (k === i ? e.target.value : y)))}
                size={Math.max(6, String(x ?? "").length)}
                className="bg-transparent py-1.5 text-sm text-bone outline-none"
              />
              <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} aria-label="Remove" className="grid size-6 cursor-pointer place-items-center rounded-lg text-smoke hover:bg-white/10 hover:text-bone">
                ×
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={() => onChange([...value, ""])} className="rounded-xl border border-dashed border-rule-strong px-3 py-1.5 text-sm text-ash hover:text-bone">
              + Add
            </button>
          </li>
        </ul>
      </div>
    );

  return (
    <div>
      {name && depth > 0 && <p className="mb-2 text-xs text-ash">{humanize(name)}</p>}
      <ol className="space-y-2">
        {value.map((x, i) => (
          <li key={i} className="rounded-2xl border border-rule bg-white/[0.015]">
            <div className="flex items-center gap-2 px-3 py-2.5">
              <button type="button" onClick={() => setOpen(open === i ? null : i)} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left">
                <span className="font-mono text-[0.6875rem] tabular-nums text-smoke">{String(i + 1).padStart(2, "0")}</span>
                <span className="truncate text-sm font-medium text-bone">{preview(x, i)}</span>
                <span className="ml-auto text-xs text-smoke">{open === i ? "Close" : "Edit"}</span>
              </button>
              <button type="button" className={smallBtn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">↑</button>
              <button type="button" className={smallBtn} disabled={i === value.length - 1} onClick={() => move(i, 1)} aria-label="Move down">↓</button>
              <button type="button" className={`${smallBtn} hover:!border-[#ff8a80]/50 hover:!text-[#ff8a80]`} onClick={() => remove(i)}>Delete</button>
            </div>
            {open === i && (
              <div className="border-t border-rule p-3">
                <Field name="" value={x} depth={depth + 1} onChange={(nv) => onChange(value.map((y, k) => (k === i ? nv : y)))} />
              </div>
            )}
          </li>
        ))}
      </ol>
      <button type="button" onClick={add} className="mt-3 w-full cursor-pointer rounded-2xl border border-dashed border-rule-strong py-3 text-sm text-ash transition-colors hover:border-bone/50 hover:text-bone">
        + Add {name ? humanize(name).replace(/s$/, "").toLowerCase() : "item"}
      </button>
    </div>
  );
}

/* ───────────── editor shell ───────────── */

export function Editor({ content, defaults, saved, dbError }: { content: Content; defaults: Content; saved: string[]; dbError: string | null }) {
  const keys = Object.keys(LABELS) as SectionKey[];
  const [active, setActive] = useState<SectionKey>("projects");
  const [draft, setDraft] = useState<Content>(() => clone(content));
  const [base, setBase] = useState<Content>(() => clone(content));
  const [custom, setCustom] = useState<Set<string>>(() => new Set(saved));
  const [mode, setMode] = useState<"form" | "json">("form");
  const [json, setJson] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const dirty = useMemo(() => new Set(keys.filter((k) => JSON.stringify(draft[k]) !== JSON.stringify(base[k]))), [draft, base, keys]);
  const value = draft[active];

  const switchTo = (k: SectionKey) => {
    setActive(k);
    setMode("form");
    setMsg(null);
  };
  const setValue = (v: V) => setDraft((d) => ({ ...d, [active]: v }));

  const save = () => {
    let v: V = draft[active];
    if (mode === "json") {
      try {
        v = JSON.parse(json);
      } catch (e) {
        setMsg({ ok: false, text: `Invalid JSON: ${(e as Error).message}` });
        return;
      }
    }
    v = clean(v);
    start(async () => {
      const r = await saveSection(active, v);
      if (r.ok) {
        setDraft((d) => ({ ...d, [active]: v }));
        setBase((b) => ({ ...b, [active]: clone(v) }));
        setCustom((c) => new Set(c).add(active));
        setMsg({ ok: true, text: "Saved. The live site is updated." });
        if (mode === "json") setJson(JSON.stringify(v, null, 2));
      } else setMsg({ ok: false, text: r.error });
    });
  };

  const reset = () => {
    if (!confirm(`Reset "${LABELS[active].title}" to the default content from the code? Your saved version will be deleted.`)) return;
    start(async () => {
      const r = await resetSection(active);
      if (r.ok) {
        const d = clone(defaults[active]);
        setDraft((x) => ({ ...x, [active]: d }));
        setBase((x) => ({ ...x, [active]: clone(d) }));
        setCustom((c) => {
          const n = new Set(c);
          n.delete(active);
          return n;
        });
        setMsg({ ok: true, text: "Reset to defaults." });
      } else setMsg({ ok: false, text: r.error });
    });
  };

  return (
    <div className="mx-auto flex min-h-svh max-w-[1400px] flex-col gap-4 p-3 md:flex-row md:p-5">
      {/* sidebar */}
      <aside className="md:sticky md:top-5 md:h-[calc(100svh-2.5rem)] md:w-72 md:shrink-0">
        <div className="surface flex h-full flex-col rounded-[24px] border border-rule p-3">
          <div className="flex items-center justify-between px-2 pb-3 pt-1">
            <div>
              <p className="text-lg font-semibold tracking-[-0.02em] text-bone">Admin</p>
              <a href="/" target="_blank" className="text-xs text-ash hover:text-bone">View site ↗</a>
            </div>
            <form action={logout}>
              <button className={smallBtn}>Log out</button>
            </form>
          </div>
          <nav className="flex gap-1.5 overflow-x-auto pb-1 md:flex-col md:overflow-visible">
            {keys.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => switchTo(k)}
                className={`shrink-0 cursor-pointer rounded-xl px-3 py-2.5 text-left transition-colors ${active === k ? "bg-white/[0.08] text-bone" : "text-ash hover:bg-white/[0.04] hover:text-bone"}`}
              >
                <span className="flex items-center gap-2 whitespace-nowrap text-sm font-medium">
                  {LABELS[k].title}
                  {dirty.has(k) && <i className="size-1.5 rounded-full bg-[#febc2e]" title="Unsaved changes" />}
                  {custom.has(k) && !dirty.has(k) && <i className="size-1.5 rounded-full bg-mint" title="Saved in database" />}
                </span>
                <span className="hidden text-xs text-smoke md:block">{LABELS[k].hint}</span>
              </button>
            ))}
          </nav>
          <p className="mt-auto hidden px-2 pt-3 text-[0.6875rem] leading-relaxed text-smoke md:block">
            <i className="mr-1 inline-block size-1.5 rounded-full bg-mint" /> saved in database ·
            <i className="mx-1 inline-block size-1.5 rounded-full bg-[#febc2e]" /> unsaved
          </p>
        </div>
      </aside>

      {/* main */}
      <main className="min-w-0 flex-1">
        {dbError && <p className="mb-4 rounded-2xl border border-[#febc2e]/30 bg-[#febc2e]/10 px-4 py-3 text-sm text-[#febc2e]">{dbError}</p>}

        <div className="surface rounded-[24px] border border-rule">
          <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-t-[24px] border-b border-rule bg-[#0b0b0c]/90 px-5 py-4 backdrop-blur">
            <div>
              <h1 className="text-xl font-semibold tracking-[-0.02em] text-bone">{LABELS[active].title}</h1>
              <p className="text-xs text-ash">
                {custom.has(active) ? "Using your saved version" : "Using the default from the code"}
                {Array.isArray(value) ? ` · ${value.length} items` : ""}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-xl border border-rule p-0.5 text-xs">
                {(["form", "json"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      if (m === "json") setJson(JSON.stringify(draft[active], null, 2));
                      else if (mode === "json") {
                        try {
                          setValue(JSON.parse(json));
                        } catch {
                          setMsg({ ok: false, text: "Fix the JSON before switching back." });
                          return;
                        }
                      }
                      setMode(m);
                    }}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 ${mode === m ? "bg-white/10 text-bone" : "text-ash"}`}
                  >
                    {m === "form" ? "Form" : "JSON"}
                  </button>
                ))}
              </div>
              {dirty.has(active) && (
                <button type="button" className={smallBtn} onClick={() => setDraft((d) => ({ ...d, [active]: clone(base[active]) }))}>
                  Discard
                </button>
              )}
              {custom.has(active) && (
                <button type="button" className={smallBtn} onClick={reset} disabled={pending}>
                  Reset to default
                </button>
              )}
              <button type="button" onClick={save} disabled={pending || !!dbError} className="btn btn-primary !min-h-10 !px-5 !text-sm disabled:opacity-50">
                {pending ? "Saving…" : "Save"}
              </button>
            </div>
          </header>

          {msg && (
            <p className={`mx-5 mt-4 rounded-xl px-4 py-2.5 text-sm ${msg.ok ? "bg-mint/10 text-mint" : "bg-[#ff8a80]/10 text-[#ff8a80]"}`}>{msg.text}</p>
          )}

          <div className="p-5">
            {mode === "json" ? (
              <textarea
                value={json}
                onChange={(e) => setJson(e.target.value)}
                spellCheck={false}
                className={`${input} min-h-[65svh] font-mono text-xs leading-relaxed`}
              />
            ) : (
              <Field name={active} value={value} onChange={setValue} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
