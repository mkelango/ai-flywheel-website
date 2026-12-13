import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Button, Section, StatusTag } from "@flywheel/ui/components/primitives";
import { KNOWLEDGE_PARTNER } from "@/lib/company";
import { PageHero } from "@/components/ui";
import { CardGrid } from "@/components/orgs/blocks";
import { CtaBand } from "@/components/research/CtaBand";

export const metadata: Metadata = pageMeta("/partners/knowledge");

/** Offer cards without the percentage: the share is set in the partner agreement. */
const OFFER = [
  { t: "A revenue share", d: "On the cohorts you lead, set in your agreement.", status: "Ed 1.1" as const },
  ...KNOWLEDGE_PARTNER.offer.slice(1),
];

export default function KnowledgePartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partners · Knowledge Partners"
        title="Become an AI trainer. Share the revenue."
        intro="A Knowledge Partner is an individual trainer at Leader (C4) or above who leads AI Flywheel cohorts in their own stage, on our method and our assessments."
        crumbs={[{ label: "Home", href: "/" }, { label: "Partners", href: "/partners" }, { label: "Knowledge Partners" }]}
      >
        <Button href="/contact?tag=partners">Apply to partner</Button>
      </PageHero>

      <Section eyebrow="Who can apply" title="Earn it first, then teach it.">
        <ol className="grid gap-4 md:grid-cols-3">
          {KNOWLEDGE_PARTNER.requirements.map((r, i) => (
            <li key={r.t} className="border-t-2 border-ink pt-5">
              <span className="font-mono text-sm text-muted">0{i + 1}</span>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink">{r.t}</h2>
              <p className="mt-1 text-sm text-muted">{r.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="What you get" title="A share, a listing, the materials." className="border-t border-line">
        <ul className="grid gap-4 md:grid-cols-3">
          {OFFER.map((o) => (
            <li key={o.t} className="card p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-ink">{o.t}</h3>
                {"status" in o && o.status && <StatusTag status={o.status} />}
              </div>
              <p className="mt-2 text-sm text-muted">{o.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Where you fit" title="A person, not a company." intro="Three roles sit close together. Knowledge Partner sits outside the C1 to C5 levels and replaces the old Certified Trainer route." className="border-t border-line">
        <CardGrid
          items={[
            { t: "Knowledge Partner", kicker: "You, as an individual", d: "Leads and co-teaches professional cohorts in one stage, and contributes to the kits." },
            { t: "Flywheel Master Trainer", kicker: "Train-the-trainer", d: "Certified by us to train teachers and faculty. Master Trainers are hosted by Learning Partners and Centres of Excellence." },
            { t: "Learning Partner", kicker: "An organisation", d: "Delivers teacher and faculty certification to C2 and C3, and may employ Knowledge Partners and Master Trainers.", href: "/partner-program/learning" },
          ]}
        />
      </Section>

      <CtaBand eyebrow="Apply" title="Tell us your stage and your level." line="We reply with the train-the-trainer dates and the next cohort you could co-teach.">
        <Button href="/contact?tag=partners">Apply to partner</Button>
        <Button href="/partner-program" variant="secondary">
          The Partner Programme
        </Button>
      </CtaBand>
    </>
  );
}
