"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { PARTNER_TYPES, REGIONS } from "@/lib/partners";

const field = "h-12 w-full rounded-xl border border-ink/50 bg-bg px-4 text-ink focus:border-ink";

/** Find a partner: filters by region and type. No partners are listed before onboarding, so every result is the honest empty state. */
export function PartnerFinder() {
  const [region, setRegion] = useState("");
  const [type, setType] = useState("");
  const t = PARTNER_TYPES.find((p) => p.slug === type);
  const where = region ? ` in ${region}` : "";
  const what = t ? `${t.name}s` : "Flywheel partners";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form className="card grid content-start gap-5 p-6 lg:col-span-4" onSubmit={(e) => e.preventDefault()} aria-label="Find a partner">
        <div>
          <label htmlFor="pf-region" className="eyebrow mb-2 block">
            State or region
          </label>
          <select id="pf-region" value={region} onChange={(e) => setRegion(e.target.value)} className={field}>
            <option value="">All of India</option>
            {REGIONS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="pf-type" className="eyebrow mb-2 block">
            Partner type
          </label>
          <select id="pf-type" value={type} onChange={(e) => setType(e.target.value)} className={field}>
            <option value="">Any type</option>
            {PARTNER_TYPES.filter((p) => !p.invitation).map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </form>

      <div className="grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line px-6 py-14 text-center lg:col-span-8" role="status" aria-live="polite">
        <MapPin className="size-8 text-muted" aria-hidden />
        <p className="mt-4 font-display text-xl font-semibold text-ink">
          No {what} listed{where} yet.
        </p>
        <p className="mt-2 max-w-md text-sm text-muted">First partners are listed after onboarding, from February 2027. Until then, we serve institutions directly.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/contact?tag=partners" className="inline-flex min-h-11 items-center rounded-pill border border-ink/20 px-5 text-sm font-medium text-ink hover:border-ink/60">
            Ask us to connect you
          </Link>
          <Link href="/partner-program" className="inline-flex min-h-11 items-center px-2 text-sm font-medium text-ink underline-offset-4 hover:underline">
            Become a partner →
          </Link>
        </div>
      </div>
    </div>
  );
}
