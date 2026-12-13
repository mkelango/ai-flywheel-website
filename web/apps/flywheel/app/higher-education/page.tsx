import type { Metadata } from "next";
import { QuickAnswers } from "@/components/QuickAnswers";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Button, Section, StatusTag } from "@flywheel/ui/components/primitives";
import { PageHero } from "@/components/ui";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { CardGrid, CtaBand, DataTable, Dot, StepList } from "@/components/orgs/blocks";
import { HE_BUYERS, LABS, MOU_COMPONENTS, PARTNERSHIP_STEPS, RESEARCH_AREAS, TIER_SUMMARY, TIERS } from "@/lib/orgs";

export const metadata: Metadata = pageMeta("/higher-education");

const ANSWERS = [
  {
    q: "How can a college partner with AI Flywheel?",
    a: "Start with one department. A campus consultation comes first, then a pilot of one credit course and one faculty batch. The college then signs one annual MoU covering courses, faculty, Campus Studio Labs, challenges, research and reporting, and opens the Agentic Studio Lab first.",
  },
  {
    q: "What are the partnership tiers?",
    a: "Associate: credit courses and faculty development, no lab. Partner: adds one or two Studio Labs and the Challenge. Centre of Excellence: all four labs, a research office, Master Trainer production and the right to train other campuses in its region under AI Flywheel certification. Tiers are proposed; prices are indicative.",
  },
  {
    q: "How are student outcomes reported?",
    a: "By level and stage, never by enrolments. Reports show how many students and faculty hold each level, C1 to C5, in each AI stage, ready for NAAC and NBA files and for placement. Every level rests on an artefact from real work and one check taken without AI.",
  },
];

export default function HigherEducationPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Flywheel for Higher Education"
        title="AI programmes for colleges: graduates who ship, not just prompt."
        intro="For universities, engineering, arts and science colleges, polytechnics and ITIs. Built for the three things a campus buys: placement, accreditation and research."
        crumbs={[{ label: "Home", href: "/" }, { label: "Higher Education" }]}
        aside={
          <HeroPhoto
            photo="classroom"
            alt="College students writing in a bright classroom, where AI programmes for colleges begin: one department first"
            card={
              <>
                <div className="flex items-center justify-between gap-2">
                  <FloatEyebrow>One MoU · three tiers</FloatEyebrow>
                  <StatusTag status="Proposed" />
                </div>
                <ul className="mt-2 space-y-1 text-xs text-ink-2">
                  {TIERS.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            }
          />
        }
      >
        <Button href="/contact?tag=higher-ed" size="lg">
          Book a campus consultation
        </Button>
        <Button href="/campus-partnership" variant="secondary" size="lg">
          How the MoU works
        </Button>
      </PageHero>

      <Section id="buyers" eyebrow="Three people sign off" title="Each one gets something different." className="scroll-mt-20">
        <ul className="grid gap-4 md:grid-cols-3">
          {HE_BUYERS.map((b) => (
            <li key={b.who} className="card flex flex-col p-6">
              <h3 className="font-display text-xl font-semibold text-ink">{b.who}</h3>
              <p className="mt-2 text-sm text-muted">Wants: {b.wants}</p>
              <p className="mt-4 border-t border-line pt-4 text-ink-2">{b.gets}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="mou" eyebrow="One annual MoU" title="Six components, renewed once a year." className="scroll-mt-20 border-t border-line">
        <CardGrid items={MOU_COMPONENTS} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TIERS.map((t, i) => (
            <div key={t} className="border-t-2 border-ink pt-5">
              <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">{t}</h3>
              <p className="mt-1 text-sm text-muted">{TIER_SUMMARY[t]}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="labs" eyebrow="Which department buys which lab" title="Agentic first. Robotic last." className="scroll-mt-20 border-t border-line">
        <DataTable
          minWidth={720}
          head={["Lab", "Departments", "Why", "Order"]}
          rows={LABS.map((l) => [
            <Link key={l.slug} href={`/campus-labs/${l.slug}`} className="inline-flex min-h-11 items-center hover:text-primary-hover">
              <Dot color={l.color}>{l.name} →</Dot>
            </Link>,
            l.departments,
            l.why,
            <span key="o" className="whitespace-nowrap font-medium text-ink">
              {l.order}
            </span>,
          ])}
        />
        <p className="mt-4 text-sm text-muted">
          Full specifications and indicative prices are on{" "}
          <Link href="/campus-labs" className="font-medium text-ink underline underline-offset-4">
            Campus Studio Labs
          </Link>
          . Funding routes, including Lab-as-a-Service, are on{" "}
          <Link href="/ecosystem/funding" className="font-medium text-ink underline underline-offset-4">
            Funding
          </Link>
          .
        </p>
      </Section>

      <Section id="research" eyebrow="The research wedge" title="A research agenda is worth more than a robot." intro="Most AI research does not need frontier compute. Three areas are open to any campus with a Model Studio Lab and a supervisor, drawn from 100 open questions." className="scroll-mt-20 border-t border-line">
        <StepList steps={RESEARCH_AREAS} cols={3} />
      </Section>

      <Section id="steps" eyebrow="How a partnership runs" title="Start with one department." className="scroll-mt-20 border-t border-line">
        <StepList steps={PARTNERSHIP_STEPS} />
        <p className="mt-8 max-w-2xl text-sm text-muted">
          Labs are built and supported by a certified{" "}
          <Link href="/partner-program" className="font-medium text-ink underline underline-offset-4">
            Flywheel partner
          </Link>{" "}
          under the{" "}
          <Link href="/ecosystem/compact" className="font-medium text-ink underline underline-offset-4">
            Flywheel Compact
          </Link>
          : six commitments on each side and a 90-day go-live.
        </p>
      </Section>

      <QuickAnswers items={ANSWERS} />

      <CtaBand title="Partner campuses are listed only with written permission." line="Students get their own path: start free, build a portfolio, choose a track." href="/contact?tag=higher-ed" label="Book a consultation" secondary={{ href: "/ecosystem/labs", label: "All labs in the ecosystem" }} />
    </>
  );
}
