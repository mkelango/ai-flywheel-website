import clsx from "clsx";
import type { ReactNode } from "react";
import type { EcoStatus } from "@/lib/ecosystem";

/**
 * Status chip for an ecosystem layer or item: Live, Partial / in progress, or Coming <date>.
 * The dot's shape (filled, half, hollow) carries the meaning too, so colour is never the only cue.
 */
export function StatusChip({ status, className }: { status: EcoStatus; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-pill border px-2 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-wider",
        status.kind === "live" && "border-physical/40 bg-physical/10 text-ink",
        status.kind === "partial" && "border-agentic/50 bg-agentic/10 text-ink",
        status.kind === "coming" && "border-line bg-surface text-ink-2",
        className,
      )}
    >
      <StatusDot kind={status.kind} />
      {status.label}
    </span>
  );
}

export function StatusDot({ kind }: { kind: EcoStatus["kind"] }) {
  return (
    <span
      aria-hidden
      className={clsx(
        "size-2 shrink-0 rounded-full",
        kind === "live" && "bg-physical",
        kind === "partial" && "border border-agentic bg-[linear-gradient(90deg,#d98b0b_50%,transparent_50%)]",
        kind === "coming" && "border border-ink/40",
      )}
    />
  );
}

/** A quiet mono label: "Indicative", "Illustrative". */
export function EcoTag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={clsx("inline-flex rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-muted", className)}>{children}</span>;
}

/** Key to the three status chips, shown once near the layer map. */
export function StatusKey({ className }: { className?: string }) {
  return (
    <ul className={clsx("flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted", className)} aria-label="Status key">
      <li className="flex items-center gap-1.5">
        <StatusDot kind="live" /> Live
      </li>
      <li className="flex items-center gap-1.5">
        <StatusDot kind="partial" /> Partial / in progress
      </li>
      <li className="flex items-center gap-1.5">
        <StatusDot kind="coming" /> Coming, with a date
      </li>
    </ul>
  );
}
