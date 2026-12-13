import Link from "next/link";
import clsx from "clsx";
import { Check, Minus } from "lucide-react";
import { PARTNER_TIERS, PARTNER_TYPES, RIGHTS, type Right } from "@/lib/partners";

/** Price label for figures still being tested with institutions. Same look as StatusTag. */
export function IndicativeTag({ className }: { className?: string }) {
  return <span className={clsx("rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-muted", className)}>Indicative</span>;
}

/** A matrix cell: tick, dash or the minimum tier. */
export function RightCell({ value }: { value: Right }) {
  if (value === "✓")
    return (
      <span className="inline-flex items-center text-physical">
        <Check className="size-4" aria-hidden />
        <span className="sr-only">Yes</span>
      </span>
    );
  if (value === "–")
    return (
      <span className="inline-flex items-center text-muted/60">
        <Minus className="size-4" aria-hidden />
        <span className="sr-only">No</span>
      </span>
    );
  return <span className="whitespace-nowrap rounded-pill bg-surface-2 px-2 py-0.5 font-mono text-[0.68rem] font-semibold uppercase tracking-wider text-ink">{value}</span>;
}

/** The rights matrix: five partner types across, rights down. Scrolls in its own box below 720px. */
export function RightsMatrix() {
  return (
    <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface">
      <table className="w-full min-w-[600px] text-left text-sm">
        <caption className="sr-only">Rights by partner type. A tier name means the right opens at that tier.</caption>
        <thead className="border-b border-line font-mono text-[0.7rem] uppercase tracking-wider text-muted">
          <tr>
            <th scope="col" className="sticky left-0 bg-surface px-5 py-3 font-medium">
              Right
            </th>
            {PARTNER_TYPES.map((t) => (
              <th key={t.code} scope="col" className="px-3 py-3 text-center font-medium">
                <Link href={`/partner-program/${t.slug}`} className="inline-flex min-h-11 items-center hover:text-ink" title={t.name}>
                  {t.code}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {RIGHTS.map((r) => (
            <tr key={r.right} className={clsx(r.right === "Award any credential" && "font-semibold")}>
              <th scope="row" className="sticky left-0 bg-surface px-5 py-3 font-medium text-ink">
                {r.right}
              </th>
              {r.v.map((v, i) => (
                <td key={i} className="px-3 py-3 text-center">
                  <RightCell value={v} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Registered, Certified, Elite: entry, holding and what each unlocks. */
export function TierColumns({ highlight }: { highlight?: string }) {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {PARTNER_TIERS.map((t, i) => (
        <li key={t.name} className={clsx("card flex flex-col p-6", highlight === t.name && "ring-2 ring-ink")}>
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-mono text-[0.68rem] uppercase tracking-wider text-muted">{t.when}</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold text-ink">{t.name}</h3>
          <p className="eyebrow mt-5">To enter</p>
          <ul className="mt-2 space-y-1.5 text-sm text-ink-2">
            {t.enter.map((e) => (
              <li key={e} className="flex gap-2">
                <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-ink/50" />
                {e}
              </li>
            ))}
          </ul>
          <p className="eyebrow mt-5">To hold it</p>
          <p className="mt-2 text-sm text-ink-2">{t.hold}</p>
          <p className="eyebrow mt-5">Unlocks</p>
          <ul className="mt-2 space-y-1.5 text-sm text-ink-2">
            {t.unlocks.map((u) => (
              <li key={u} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-physical" aria-hidden />
                {u}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/** Two-column list with a ruled heading, used for "what you do / may not do". */
export function RuledList({ title, items, tone = "yes" }: { title: string; items: string[]; tone?: "yes" | "no" }) {
  return (
    <div className="border-t-2 border-ink pt-5">
      <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-ink-2">
        {items.map((it) => (
          <li key={it} className="flex gap-2.5">
            {tone === "yes" ? <Check className="mt-1 size-4 shrink-0 text-physical" aria-hidden /> : <Minus className="mt-1 size-4 shrink-0 text-muted" aria-hidden />}
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
