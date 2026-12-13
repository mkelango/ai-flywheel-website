"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { PARTNER_TYPES, REGIONS, type PartnerSlug } from "@/lib/partners";

const field = "h-12 w-full rounded-xl border border-ink/50 bg-bg px-4 text-ink placeholder:text-muted focus:border-ink";

/** Founding-partner application. CRM tag: partners. No backend in v1: shows a success state. */
export function PartnerApplyForm({ defaultType }: { defaultType?: PartnerSlug }) {
  const [sent, setSent] = useState(false);
  const doneRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (sent) doneRef.current?.focus();
  }, [sent]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="card p-8 text-center md:p-12" role="status">
        <CircleCheck className="mx-auto size-10 text-physical" aria-hidden />
        <h3 ref={doneRef} tabIndex={-1} className="mt-4 font-display text-3xl font-semibold text-ink">
          Thank you. Your application is in.
        </h3>
        <p className="mt-2 text-muted">The partner team will reply by email with the review steps. (Demo: nothing was sent.)</p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 inline-flex min-h-11 items-center rounded-pill border border-line px-5 text-sm font-medium text-ink hover:border-ink/50">
          Send another
        </button>
      </div>
    );
  }

  const open = PARTNER_TYPES.filter((t) => !t.invitation);

  return (
    <form method="post" onSubmit={submit} className="card grid gap-5 p-6 md:grid-cols-2 md:p-8">
      <input type="hidden" name="tag" value="partners" />
      <div>
        <label htmlFor="pa-name" className="eyebrow mb-2 block">
          Name
        </label>
        <input id="pa-name" name="name" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="pa-email" className="eyebrow mb-2 block">
          Work email
        </label>
        <input id="pa-email" name="email" type="email" required autoComplete="email" className={field} />
      </div>
      <div className="md:col-span-2">
        <label htmlFor="pa-org" className="eyebrow mb-2 block">
          Company
        </label>
        <input id="pa-org" name="org" required autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="pa-type" className="eyebrow mb-2 block">
          Partner type
        </label>
        <select id="pa-type" name="type" className={field} defaultValue={defaultType && open.some((t) => t.slug === defaultType) ? defaultType : ""} required>
          <option value="" disabled>
            Choose a type
          </option>
          {open.map((t) => (
            <option key={t.slug} value={t.slug}>
              {t.name} ({t.code})
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="pa-region" className="eyebrow mb-2 block">
          Main state or region
        </label>
        <select id="pa-region" name="region" className={field} defaultValue="" required>
          <option value="" disabled>
            Choose a region
          </option>
          {REGIONS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="md:col-span-2">
        <label htmlFor="pa-msg" className="eyebrow mb-2 block">
          What do you deliver today, and to how many institutions? <span className="normal-case tracking-normal">(optional)</span>
        </label>
        <textarea id="pa-msg" name="msg" rows={3} className={`${field} h-auto py-3`} />
      </div>
      <label className="flex items-start gap-3 text-sm text-ink-2 md:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1 size-4 accent-[var(--primary)]" />
        <span>
          AI Flywheel may use these details to reply to me about the Partner Programme.{" "}
          <Link href="/trust/privacy" className="font-medium underline underline-offset-4">
            Privacy
          </Link>
        </span>
      </label>
      <div className="md:col-span-2">
        <button type="submit" className="inline-flex h-12 items-center justify-center rounded-pill bg-primary px-7 font-medium text-on-primary hover:bg-primary-hover">
          Apply as a founding partner
        </button>
      </div>
    </form>
  );
}
