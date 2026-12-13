"use client";

import { useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight, Check } from "lucide-react";
import { SmartLink } from "@flywheel/ui/components/primitives";
import { LAYERS, PLANES } from "@/lib/ecosystem";
import { StatusChip, StatusDot } from "./chips";

/**
 * The interactive 12-layer map: four plane cards of layer buttons, and one detail panel.
 * Every layer's detail is in the HTML (non-selected panels use the hidden attribute), so the
 * page reads fully without JavaScript and to crawlers. No motion library; CSS transitions only.
 */
export function LayerMap() {
  const [sel, setSel] = useState(LAYERS[0].n);
  const panelRef = useRef<HTMLDivElement>(null);

  const choose = (n: string) => {
    setSel(n);
    // Below lg the panel sits under the planes: bring it into view so the click visibly lands.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => panelRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
        {PLANES.map((p) => (
          <div key={p.key} className="card p-4 md:p-5">
            <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted">Plane {p.letter}</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-ink">{p.name}</h3>
            <p className="mt-1 text-xs text-muted">{p.line}</p>
            <ul className="mt-4 space-y-1.5">
              {LAYERS.filter((l) => l.plane === p.key).map((l) => {
                const on = l.n === sel;
                return (
                  <li key={l.n}>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="layer-panel"
                      onClick={() => choose(l.n)}
                      className={clsx(
                        "flex min-h-11 w-full items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors duration-200",
                        on ? "border-primary bg-primary/[0.07] text-ink" : "border-line bg-surface text-ink-2 hover:border-ink/40 hover:text-ink",
                      )}
                    >
                      <span className={clsx("font-mono text-xs", on ? "text-primary-hover" : "text-muted")}>{l.n}</span>
                      <span className="flex-1 font-medium leading-snug">{l.name}</span>
                      <StatusDot kind={l.status.kind} />
                      <span className="sr-only">({l.status.label})</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div ref={panelRef} id="layer-panel" aria-live="polite" className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5">
        {LAYERS.map((l) => {
          const plane = PLANES.find((p) => p.key === l.plane)!;
          return (
            <article key={l.n} hidden={l.n !== sel} aria-label={`Layer ${l.n}: ${l.name}`} className="card overflow-hidden">
              <div className="h-1 bg-primary" aria-hidden />
              <div className="p-6 md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="eyebrow">
                    Layer {l.n} · {plane.name}
                  </p>
                  <StatusChip status={l.status} />
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-ink md:text-3xl">{l.name}</h3>
                <p className="mt-2 text-muted">{l.what}</p>
                <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-wider text-muted">What&apos;s included</p>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-2">
                  {l.includes.map((i) => (
                    <li key={i} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary-hover" aria-hidden /> {i}
                    </li>
                  ))}
                </ul>
                {l.note && <p className="mt-5 border-t border-line pt-4 text-xs text-muted">{l.note}</p>}
                <SmartLink href={l.href} className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-medium text-ink hover:text-primary-hover">
                  {l.cta} <ArrowRight className="size-4" aria-hidden />
                </SmartLink>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
