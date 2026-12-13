import type { Metadata } from "next";
import { Button, Section, StatusTag } from "@flywheel/ui/components/primitives";
import { GateLogCard, LevelPill, PageHero } from "@/components/ui";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { CardGrid, CtaBand } from "@/components/orgs/blocks";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta("/employers", {
  title: "Hire AI Talent on Evidence",
  description: "Verify an AI Flywheel credential in one click, read what C2 and C3 mean, and see the gated work behind each level. Set an industry project as a C3 capstone.",
});

const LEVELS = [
  { level: "C2" as const, t: "Practitioner", d: "Uses AI in their own work, checks every output and logs what failed. Passed a check taken without AI." },
  { level: "C3" as const, t: "Builder", d: "Shipped one real turn through a stage's life cycle, gate by gate, with evals, a tested kill switch and an oral defence." },
];

export default function EmployersPage() {
  return (
    <>
      <PageHero
        eyebrow="For employers"
        title="Hire on evidence, not attendance."
        intro="Every AI Flywheel level rests on real work and one check taken without AI. You can verify it in one click."
        crumbs={[{ label: "Home", href: "/" }, { label: "Employers" }]}
        aside={
          <HeroPhoto
            photo="openOffice"
            alt="An open-plan office floor where a hiring team reviews candidates' verified AI work"
            card={
              <>
                <FloatEyebrow>Verify</FloatEyebrow>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-ink">One credential ID. One click.</p>
                <p className="text-xs text-ink-2">Open Badges 3.0, public verify page</p>
              </>
            }
          />
        }
      >
        <Button href="/verify" size="lg">
          Verify a credential
        </Button>
        <Button href="/contact?tag=business" variant="secondary" size="lg">
          Talk to us about hiring
        </Button>
      </PageHero>

      <Section id="levels" eyebrow="What a level means" title="Two levels to hire on.">
        <ul className="grid gap-4 md:grid-cols-2">
          {LEVELS.map((l) => (
            <li key={l.level} className="card p-6">
              <LevelPill level={l.level} />
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{l.t}</h3>
              <p className="mt-2 text-sm text-muted">{l.d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">Levels are per stage: a C3 Builder in Agentic is not a C3 Builder in Physical. Every level is renewed each year.</p>
      </Section>

      <Section id="portfolio" eyebrow="The hiring signal" title="A portfolio of gated work." className="border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-lg text-ink-2">A Builder's portfolio shows what they shipped and who signed each gate, from thesis (G1) to go-live (G6). You see the evals, the kill-switch test and what failed, not a certificate of attendance.</p>
            <Button href="/portfolio" variant="secondary" className="mt-6">
              See a portfolio
            </Button>
          </div>
          <div className="lg:col-span-6">
            <GateLogCard />
          </div>
        </div>
      </Section>

      <Section id="projects" eyebrow="Industry projects and apprenticeships" title="Set the problem. Meet the team that solves it." className="border-t border-line">
        <CardGrid
          cols={3}
          items={[
            { t: "GCCs", kicker: "Industry project", d: "Set a real problem with data under terms. A student team takes it through gates G1 to G6 as its C3 capstone." },
            { t: "MSMEs", kicker: "Apprenticeship", d: "Host apprentices on one use case that pays back, from a Campus Studio Lab near you." },
            { t: "Challenges", kicker: "Inter-college", d: "Set a problem statement for the inter-college hackathon; finals at the Inevitable Summit.", href: "/challenges" },
          ]}
        />
      </Section>

      <Section id="api" eyebrow="Coming next" title="An employer verify API." className="border-t border-line">
        <div className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-2">Check levels in bulk from your applicant tracking system, with the candidate&apos;s consent.</p>
          <span className="flex shrink-0 items-center gap-2 text-sm text-muted">
            Coming FY28 <StatusTag status="Proposed" />
          </span>
        </div>
      </Section>

      <CtaBand title="Hire from the first Builder cohorts." line="Tell us the roles and stages you hire for." href="/contact?tag=business" label="Talk to us" secondary={{ href: "/verify", label: "Verify a credential" }} />
    </>
  );
}
