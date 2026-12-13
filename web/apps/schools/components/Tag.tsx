import clsx from "clsx";

/** Small label: Indicative, Illustrative, Proposed, Draft. Same look as the shared status tag. */
export function Tag({ children, className }: { children: string; className?: string }) {
  return <span className={clsx("inline-block rounded-md border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-muted", className)}>{children}</span>;
}
