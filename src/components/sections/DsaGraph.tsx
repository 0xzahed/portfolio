import { getContent } from "@/lib/content";

/**
 * DSA as two readable rows instead of a hub graph:
 *  · Data structures — the evolution chain, left to right, each with the operation it is fast at.
 *  · Algorithms — technique tiles with their usual cost or idea.
 * Anything in the data without a note still shows (as a plain tile), so the list stays the source of truth.
 */

const STRUCTURES: Record<string, string> = {
  Arrays: "Access O(1)",
  "Linked Lists": "Insert O(1)",
  "Stacks & Queues": "Push / pop O(1)",
  "Hash Tables": "Lookup O(1) avg",
  "Trees & Heaps": "Ops O(log n)",
  Graphs: "Traverse O(V+E)",
};

const ALGORITHMS: Record<string, string> = {
  "Sorting & Searching": "O(n log n) · O(log n)",
  "BFS / DFS": "O(V + E)",
  "Two Pointers & Sliding Window": "One pass, O(n)",
  "Dynamic Programming": "Memo + table",
  Greedy: "Local → global",
  Recursion: "Base case + step",
};

export async function DsaGraph() {
  const { skills } = await getContent();
  const items = skills.find((s) => s.id === "dsa")?.items ?? [];
  const structures = items.filter((t) => t in STRUCTURES);
  const algorithms = items.filter((t) => !(t in STRUCTURES) && t !== "Big-O");

  return (
    <div className="space-y-7">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-bone">Data structures</h4>
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-smoke">simple → connected</span>
        </div>
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
          {structures.map((t, k) => (
            <li
              key={t}
              className="group relative flex flex-col justify-between gap-5 rounded-2xl border border-rule bg-[#121214] p-3.5 transition-colors duration-300 hover:border-white/25"
            >
              <span className="flex items-center justify-between font-mono text-[0.625rem] tabular-nums text-smoke">
                {String(k + 1).padStart(2, "0")}
                {k < structures.length - 1 && <span aria-hidden className="hidden text-ash xl:inline">→</span>}
              </span>
              <span>
                <span className="block text-sm font-semibold leading-tight text-bone">{t}</span>
                <span className="mt-1 block font-mono text-[0.6875rem] text-mint/90">{STRUCTURES[t]}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-bone">Algorithms</h4>
          <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-smoke">technique · cost</span>
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {algorithms.map((t) => (
            <li
              key={t}
              className="flex items-center justify-between gap-3 rounded-2xl border border-rule bg-white/[0.025] px-4 py-3 transition-colors duration-300 hover:border-white/25"
            >
              <span className="text-sm font-medium text-bone">{t}</span>
              {ALGORITHMS[t] && (
                <span className="shrink-0 rounded-full border border-rule-strong px-2 py-0.5 font-mono text-[0.625rem] text-ash">{ALGORITHMS[t]}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Small growth chart: how the common complexity classes pull apart as n grows. */
export function BigOChart() {
  const W = 300;
  const H = 170;
  const n = Array.from({ length: 41 }, (_, i) => 1 + i * 0.5);
  const max = 21 * 21 * 0.2; // y ceiling, so n² clips off the top like it should
  const curves = [
    { label: "O(n²)", f: (x: number) => x * x * 0.2, op: 0.9 },
    { label: "O(n log n)", f: (x: number) => x * Math.log2(x + 1) * 0.42, op: 0.7 },
    { label: "O(n)", f: (x: number) => x * 1.6, op: 0.55 },
    { label: "O(log n)", f: (x: number) => Math.log2(x + 1) * 3.2, op: 0.45 },
    { label: "O(1)", f: () => 3, op: 0.35 },
  ];
  const px = (x: number) => ((x - 1) / 20) * (W - 70);
  const py = (y: number) => H - Math.min(y / max, 1.02) * (H - 10);

  return (
    <figure className="rounded-2xl border border-rule bg-white/[0.02] p-4">
      <svg viewBox={`0 0 ${W} ${H + 18}`} className="h-auto w-full" role="img" aria-label="Growth of O(1), O(log n), O(n), O(n log n) and O(n²) as n grows">
        <line x1={0} y1={H} x2={W - 70} y2={H} stroke="var(--color-rule-strong)" />
        <line x1={0} y1={0} x2={0} y2={H} stroke="var(--color-rule-strong)" />
        {curves.map((c, k) => {
          const pts = n.map((x) => `${px(x).toFixed(1)},${py(c.f(x)).toFixed(1)}`);
          const end = n.findLast((x) => c.f(x) <= max) ?? n[n.length - 1];
          return (
            <g key={c.label}>
              <polyline points={pts.join(" ")} fill="none" stroke={k === 0 ? "var(--color-bone)" : "var(--color-mint)"} strokeOpacity={c.op} strokeWidth={1.6} strokeLinejoin="round" />
              <text x={px(end) + 6} y={Math.max(py(c.f(end)) + 4, 10)} className="font-mono text-[10px]" fill="var(--color-ash)">
                {c.label}
              </text>
            </g>
          );
        })}
        <text x={0} y={H + 15} className="font-mono text-[9px]" fill="var(--color-smoke)">
          n →
        </text>
      </svg>
      <figcaption className="mt-1 text-xs text-ash">Every choice gets measured against this.</figcaption>
    </figure>
  );
}
