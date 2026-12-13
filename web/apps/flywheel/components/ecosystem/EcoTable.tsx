import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * One semantic table that reads as a table from md up and as labelled cards below it,
 * so nothing scrolls sideways at 375px. Each cell repeats its column label via data-label.
 */
export function EcoTable({ caption, columns, rows, className }: { caption: string; columns: string[]; rows: ReactNode[][]; className?: string }) {
  return (
    <table className={clsx("w-full border-collapse text-left text-sm max-md:block", className)}>
      <caption className="sr-only">{caption}</caption>
      <thead className="max-md:sr-only">
        <tr className="border-b border-ink/20">
          {columns.map((c) => (
            <th key={c} scope="col" className="py-3 pr-5 align-bottom font-mono text-[0.68rem] font-medium uppercase tracking-wider text-muted">
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-md:block max-md:space-y-3">
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-line max-md:block max-md:rounded-[var(--radius-card)] max-md:border max-md:bg-surface max-md:p-4">
            {r.map((cell, j) =>
              j === 0 ? (
                <th
                  key={j}
                  scope="row"
                  className="py-4 pr-5 align-top font-semibold text-ink max-md:block max-md:pb-2 max-md:pt-0 max-md:font-display max-md:text-lg"
                >
                  {cell}
                </th>
              ) : (
                <td
                  key={j}
                  data-label={columns[j]}
                  className="py-4 pr-5 align-top text-ink-2 max-md:block max-md:py-1.5 max-md:before:mb-0.5 max-md:before:block max-md:before:font-mono max-md:before:text-[0.62rem] max-md:before:uppercase max-md:before:tracking-wider max-md:before:text-muted max-md:before:content-[attr(data-label)]"
                >
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
