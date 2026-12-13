import type { Metadata } from "next";
import { ANSWERS } from "@/lib/answers";
import { QuickAnswers } from "@/components/QuickAnswers";
import { pageMeta } from "@/lib/seo";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { LevelPill, PageHero } from "@/components/ui";
import { CardGrid, CtaBand, StepList } from "@/components/orgs/blocks";
import { FACULTY_LEVELS } from "@/lib/orgs";
import { FloatEyebrow, HeroPhoto } from "@/components/photos";
import { IndicativeTag } from "@/components/partners/bits";

export const metadata: Metadata = pageMeta("/faculty");

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty Flywheel · FDP"
        title="An AI faculty development programme: build, then teach."
        intro="Development to Aware, Practitioner and Builder. The capstone is a unit you already teach, redesigned. Only Builders (C3) teach the credit courses."
        crumbs={[{ label: "Home", href: "/" }, { label: "Higher Education", href: "/higher-education" }, { label: "Faculty" }]}
        aside={
          <HeroPhoto
            photo="boardroom"
            alt="An instructor presenting to colleagues at laptops, the build-then-teach format of an AI faculty development programme"
            card={
              <>
                <FloatEyebrow>Three levels</FloatEyebrow>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <LevelPill level="C1" />
                  <LevelPill level="C2" />
                  <LevelPill level="C3" />
                </div>
              </>
            }
          />
        }
      >
        <Button href="/contact?tag=higher-ed" size="lg">
          Ask for the next faculty batch
        </Button>
      </PageHero>

      <Section id="levels" eyebrow="Three levels" title="From aware to builder.">
        <ol className="grid gap-4 md:grid-cols-3">
          {FACULTY_LEVELS.map((l) => (
            <li key={l.level} className="card p-6">
              <LevelPill level={l.level} />
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{l.t}</h3>
              <p className="mt-2 text-sm text-muted">{l.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="pricing" eyebrow="Pricing" title="Per faculty member." className="border-t border-line">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { level: "C2" as const, t: "Faculty Flywheel to Practitioner", price: "₹12,000–20,000" },
            { level: "C3" as const, t: "Faculty Flywheel to Builder, with the teaching licence", price: "₹35,000–60,000" },
          ].map((p) => (
            <div key={p.level} className="card p-6">
              <div className="flex items-center justify-between gap-3">
                <LevelPill level={p.level} />
                <IndicativeTag />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">{p.t}</h3>
              <p className="mt-2 font-display text-2xl font-semibold text-ink">{p.price}</p>
              <p className="mt-0.5 text-xs text-muted">Excl. GST</p>
            </div>
          ))}
        </div>
        <p className="mt-4 max-w-2xl text-sm text-muted">Only C3 faculty may teach the credit courses. That is how the standard stays the same in every classroom.</p>
      </Section>

      <Section id="path" eyebrow="After Builder" title="Teach, then train others." className="border-t border-line">
        <StepList
          steps={[
            { t: "Redesign a unit", d: "Your capstone, with gate records and an oral defence." },
            { t: "Teach a credit course", d: "Builders teach the course in their stage.", href: "/credit-courses" },
            { t: "Become a Master Trainer", d: "Reach Leader (C4) plus train-the-trainer, then train other faculty." },
            { t: "Partner with us", d: "As a Knowledge Partner, or through a Learning Partner or Centre of Excellence.", href: "/partners/knowledge" },
          ]}
        />
      </Section>

      <Section id="batch" eyebrow="Next faculty batch" title="Scheduled with your academic calendar." className="border-t border-line">
        <CardGrid
          items={[
            { t: "On campus", d: "A batch for one department, inside a partnership or pilot.", href: "/campus-partnership" },
            { t: "Open batch", d: "Faculty from several colleges together. Dates on request.", href: "/contact?tag=higher-ed" },
          ]}
          cols={2}
        />
      </Section>


      <QuickAnswers {...ANSWERS["/faculty"]} />

      <CtaBand title="Start with one department's faculty." href="/contact?tag=higher-ed" label="Book a campus consultation" />
    </>
  );
}
