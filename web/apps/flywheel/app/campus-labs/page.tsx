import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { CtaBand, DataTable, Dot } from "@/components/orgs/blocks";
import { IndicativeTag } from "@/components/partners/bits";
import { CENTRE_SPEC, COMMISSIONING_RULE, LABS } from "@/lib/orgs";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { QuickAnswers } from "@/components/QuickAnswers";

export const metadata: Metadata = pageMeta("/campus-labs");

const ANSWERS = [
  {
    q: "Which Campus Studio Lab should a college open first?",
    a: "The Agentic Studio Lab, for CS, IT, MCA and management: the largest cohorts, the most placement pressure and the lowest capital cost. Model and Generative follow; Robotic opens last, and only with an industry-project or apprenticeship commitment attached.",
  },
  {
    q: "How much does a Campus Studio Lab cost?",
    a: "Indicatively ₹15–80 lakh to build, or ₹5–22 lakh a year as Lab-as-a-Service, depending on the lab; a Centre of Excellence is ₹1.5–10 crore, or ₹40 lakh–2.5 crore a year. All in rupees, excluding GST, and to be confirmed per campus.",
  },
  {
    q: "When is a lab counted as delivered?",
    a: "Only when its faculty hold the certifications in its specification and the first student credentials have been issued. Until then it is not commissioned or invoiced. A lab without certified teachers is not a delivery.",
  },
];

export default function CampusLabsPage() {
  return (
    <>
      <PageHero
        eyebrow="Campus Studio Labs"
        title="AI labs for engineering colleges, each running a studio."
        intro="Four labs, one per stage. Agentic opens first, from February 2027; the others follow in FY28 with their studios."
        crumbs={[{ label: "Home", href: "/" }, { label: "Higher Education", href: "/higher-education" }, { label: "Campus Labs" }]}
        aside={
          <HeroPhoto
            photo="robotics"
            alt="An engineer working on a laptop inside a robotics workcell, the kind of room an AI lab for engineering colleges becomes"
            card={
              <>
                <FloatEyebrow>Four labs</FloatEyebrow>
                <ul className="mt-2 space-y-1.5 text-xs text-ink-2">
                  {LABS.map((l) => (
                    <li key={l.slug} className="flex items-center justify-between gap-3">
                      <Dot color={l.color}>{l.name}</Dot>
                      <span className="font-mono text-[0.66rem] text-muted">{l.opens}</span>
                    </li>
                  ))}
                </ul>
              </>
            }
          />
        }
      >
        <Button href="/contact?tag=higher-ed" size="lg">
          Ask for a lab quote
        </Button>
        <Button href="/ecosystem/labs" variant="secondary" size="lg">
          All labs in the ecosystem
        </Button>
      </PageHero>

      <Section id="departments" eyebrow="Which department buys which lab" title="Agentic first. Robotic last.">
        <DataTable
          minWidth={760}
          head={["Lab", "Departments", "Why", "Students reach"]}
          rows={LABS.map((l) => [
            <Link key={l.slug} href={`/campus-labs/${l.slug}`} className="inline-flex min-h-11 items-center hover:text-primary-hover">
              <Dot color={l.color}>{l.name} →</Dot>
            </Link>,
            l.departments,
            l.why,
            <span key="r" className="font-medium text-ink">
              {l.reach} ({l.lifecycle})
            </span>,
          ])}
        />
      </Section>

      <Section id="specs" eyebrow="Specifications" title="What is in each room." className="border-t border-line">
        <div className="mb-4">
          <IndicativeTag />
        </div>
        <DataTable
          minWidth={980}
          head={["Lab", "Area", "Compute", "Distinctive equipment", "Faculty required", "Build", "Lab-as-a-Service"]}
          rows={[
            ...LABS.map((l) => [
              <Dot key={l.slug} color={l.color}>
                {l.name}
              </Dot>,
              <span key="a" className="whitespace-nowrap">
                {l.spec.area}
              </span>,
              l.spec.compute,
              l.spec.equipment,
              l.spec.faculty,
              <span key="b" className="whitespace-nowrap font-medium text-ink">
                {l.spec.build}
              </span>,
              <span key="s" className="whitespace-nowrap font-medium text-ink">
                {l.spec.laas} a year
              </span>,
            ]),
            [
              <span key="c" id="centre" className="scroll-mt-24">
                Centre of Excellence
              </span>,
              <span key="a" className="whitespace-nowrap">
                {CENTRE_SPEC.area}
              </span>,
              CENTRE_SPEC.compute,
              CENTRE_SPEC.equipment,
              CENTRE_SPEC.faculty,
              <span key="b" className="whitespace-nowrap font-medium text-ink">
                {CENTRE_SPEC.build}
              </span>,
              <span key="s" className="font-medium text-ink">
                {CENTRE_SPEC.laas} a year
              </span>,
            ],
          ]}
        />
        <p className="mt-4 text-sm text-muted">
          Indicative prices in rupees, excluding GST, confirmed per campus. Lab-as-a-Service includes refresh and support;{" "}
          <Link href="/ecosystem/funding" className="font-medium text-ink underline underline-offset-4">
            see funding routes
          </Link>
          .
        </p>
        <div className="mt-8 rounded-[var(--radius-card)] bg-surface-2 p-6 md:p-8">
          <p className="eyebrow">The commissioning rule</p>
          <p className="mt-3 max-w-3xl font-display text-xl font-semibold leading-snug text-ink">{COMMISSIONING_RULE}</p>
        </div>
      </Section>

      <QuickAnswers items={ANSWERS} />

      <CtaBand title="Open one lab first." line="Most campuses start with the Agentic Studio Lab in their largest department." href="/contact?tag=higher-ed" label="Book a campus consultation" secondary={{ href: "/partner-program", label: "Build labs as a partner" }} />
    </>
  );
}
