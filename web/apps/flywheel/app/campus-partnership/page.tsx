import type { Metadata } from "next";
import Link from "next/link";
import { QuickAnswers } from "@/components/QuickAnswers";
import { pageMeta } from "@/lib/seo";
import { Button, Section, StatusTag } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CardGrid, CtaBand, DataTable, StepList } from "@/components/orgs/blocks";
import { IndicativeTag } from "@/components/partners/bits";
import { HE_PRICES, MOU_COMPONENTS, PARTNERSHIP_STEPS, TIER_ROWS, TIER_SUMMARY, TIERS } from "@/lib/orgs";

export const metadata: Metadata = pageMeta("/campus-partnership");

const ANSWERS = [
  {
    q: "What does one MoU cover?",
    a: "Six components, renewed once a year: credit courses, the Faculty Flywheel, Campus Studio Labs, challenges, research and outcome reporting. Students and faculty are reported by level and stage for accreditation and placement, never by enrolments.",
  },
  {
    q: "What can a Centre of Excellence do that a Partner cannot?",
    a: "A Centre of Excellence runs all four Studio Labs and a research office, produces Master Trainers, and may train other campuses in its region under AI Flywheel certification. It stops being only a customer and becomes part of the delivery network. AI Flywheel still awards every level.",
  },
  {
    q: "What does a partnership cost?",
    a: "Prices are indicative and in rupees, excluding GST: credit courses ₹1,200–2,500 per student per course, Studio seats ₹1,500–4,000 per seat a year, Faculty Flywheel ₹12,000–20,000 to C2 and ₹35,000–60,000 to C3. Labs are priced per specification, to build or as a service.",
  },
];

export default function CampusPartnershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Partnership"
        title="An AI campus partnership: one MoU for everything."
        intro="Courses, faculty, labs, challenges, research and reporting, renewed once a year."
        crumbs={[{ label: "Home", href: "/" }, { label: "Higher Education", href: "/higher-education" }, { label: "Campus Partnership" }]}
      >
        <Button href="/contact?tag=higher-ed" size="lg">
          Book a campus consultation
        </Button>
      </PageHero>

      <Section id="components" eyebrow="One annual MoU" title="Six components.">
        <CardGrid items={MOU_COMPONENTS} />
      </Section>

      <Section id="tiers" eyebrow="Three tiers" title="Start as an Associate. Grow into a Centre." className="border-t border-line">
        <div className="mb-8 grid gap-4 md:grid-cols-3">
          {TIERS.map((t) => (
            <div key={t} className="border-t-2 border-ink pt-4">
              <h3 className="font-display text-xl font-semibold text-ink">{t}</h3>
              <p className="mt-1 text-sm text-muted">{TIER_SUMMARY[t]}</p>
            </div>
          ))}
        </div>
        <div className="mb-4">
          <StatusTag status="Proposed" />
        </div>
        <DataTable minWidth={680} head={["", ...TIERS]} rows={TIER_ROWS.map((r) => [r.feature, ...r.values])} />
      </Section>

      <Section id="pricing" eyebrow="Pricing" title="What each part costs." intro="Rupees, excluding GST. Indicative while we test them with the first campuses." className="border-t border-line">
        <div className="mb-4">
          <IndicativeTag />
        </div>
        <DataTable
          minWidth={600}
          head={["Item", "Basis", "Indicative"]}
          rows={HE_PRICES.map((p) => [
            p.href ? (
              <Link key="i" href={p.href} className="hover:text-primary-hover">
                {p.item} →
              </Link>
            ) : (
              p.item
            ),
            p.basis,
            <span key="p" className="font-medium text-ink">
              {p.price}
            </span>,
          ])}
        />
        <p className="mt-4 text-sm text-muted">
          Lab-as-a-Service and scheme routes are on{" "}
          <Link href="/ecosystem/funding" className="font-medium text-ink underline underline-offset-4">
            Funding
          </Link>
          .
        </p>
      </Section>

      <Section id="steps" eyebrow="How a partnership runs" title="Start with one department." className="border-t border-line">
        <StepList steps={PARTNERSHIP_STEPS} />
        <p className="mt-8 max-w-2xl text-sm text-muted">
          Every campus signs the{" "}
          <Link href="/ecosystem/compact" className="font-medium text-ink underline underline-offset-4">
            Flywheel Compact
          </Link>{" "}
          alongside the MoU, and is served by one accountable{" "}
          <Link href="/partner-program" className="font-medium text-ink underline underline-offset-4">
            Flywheel partner
          </Link>
          .
        </p>
      </Section>

      <QuickAnswers items={ANSWERS} />

      <CtaBand title="Each partner gets a page in Partner campuses." line="Listed only with written permission." href="/contact?tag=higher-ed" label="Book a campus consultation" secondary={{ href: "/partners", label: "Partners" }} />
    </>
  );
}
