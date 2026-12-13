import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { QuickAnswers } from "@/components/QuickAnswers";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { EcoTable } from "@/components/ecosystem/EcoTable";
import { StatusChip } from "@/components/ecosystem/chips";
import { ANSWERS } from "@/lib/answers";
import { pageMeta } from "@/lib/seo";
import { LAAS_INCLUDES, PAY_ROUTES, SCHEMES } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/funding");

const PAYING = [
  { t: "CAPEX or OPEX", d: "Pay from a capital head, or as an annual operating line." },
  { t: "EMI", d: "Instalments for larger builds." },
  { t: "GST invoices", d: "In rupees, in your institution's name." },
  { t: "Buyback and trade-in", d: "At the end of a term, kit is bought back or refreshed." },
];

export default function FundingPage() {
  return (
    <>
      <PageHero
        eyebrow="Layer 12 · Finance, Delivery & Partners"
        title="Four ways to pay. One invoice."
        intro="Most programmes stall in the finance committee, not the staff room. Pick the route that fits your budget head."
        crumbs={ecoCrumbs("Funding")}
        aside={
          <div className="card p-6">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">Lab-as-a-Service · 3–5 years</p>
            <p className="mt-2 font-display text-2xl font-semibold text-ink">One annual fee. Everything inside it.</p>
            <ul className="mt-4 grid gap-2 text-sm text-ink-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {LAAS_INCLUDES.map((i) => (
                <li key={i} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary-hover" aria-hidden /> {i}
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <StatusChip status={{ kind: "coming", label: "Coming Feb 2027" }} />
        <span className="text-sm text-muted">
          With the{" "}
          <Link href="/partner-program" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            partner programme
          </Link>
          .
        </span>
      </PageHero>
      <EcoNav active="/ecosystem/funding" />

      <Section id="routes" eyebrow="Four routes" title="Licence, build, service or programme." className="scroll-mt-20">
        <EcoTable caption="Four ways an institution pays" columns={["Route", "Shape", "Best for"]} rows={PAY_ROUTES.map((r) => [r.route, r.shape, r.best])} />
        <p className="mt-4 text-sm text-muted">
          Lab prices by rung are on{" "}
          <Link href="/ecosystem/labs" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            the lab ladder
          </Link>
          , as indicative bands, excl. GST.
        </p>
      </Section>

      <Section id="schemes" eyebrow="Scheme-funding map" title="We help you map to the scheme that pays." intro="We prepare the paperwork. Eligibility is decided by each scheme, and we claim no empanelment we do not hold." className="scroll-mt-20 border-t border-line">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {SCHEMES.map((s) => (
            <li key={s.t} className="rounded-[var(--radius-card)] border border-line bg-surface p-4">
              <p className="font-semibold text-ink">{s.t}</p>
              <p className="mt-0.5 text-xs text-muted">{s.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="paying" eyebrow="Paperwork" title="Paid the way your institution pays." className="scroll-mt-20 border-t border-line">
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PAYING.map((p) => (
            <div key={p.t} className="rounded-xl bg-surface-2 p-5">
              <dt className="font-semibold text-ink">{p.t}</dt>
              <dd className="mt-1 text-sm text-muted">{p.d}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm text-muted">
          Government buyer?{" "}
          <Link href="/government/buying" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
            See GeM and MoU routes
          </Link>
          .
        </p>
      </Section>

      <QuickAnswers {...ANSWERS["/ecosystem/funding"]} />
    </>
  );
}
