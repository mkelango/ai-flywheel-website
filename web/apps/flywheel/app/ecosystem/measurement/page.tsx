import type { Metadata } from "next";
import { Button, Section } from "@flywheel/ui/components/primitives";
import { STAGES } from "@flywheel/ui/sites";
import { PageHero } from "@/components/ui";
import { CtaBand } from "@/components/research/CtaBand";
import { EcoNav, ecoCrumbs } from "@/components/ecosystem/EcoNav";
import { EcoTag } from "@/components/ecosystem/chips";
import { pageMeta } from "@/lib/seo";
import { DASHBOARD, ECO_HONESTY } from "@/lib/ecosystem";

export const metadata: Metadata = pageMeta("/ecosystem/measurement");

/** Made-up numbers for a sample report. Labelled Illustrative wherever shown. */
const SAMPLE: { level: string; counts: number[] }[] = [
  { level: "C1", counts: [412, 398, 305, 220] },
  { level: "C2", counts: [96, 140, 58, 22] },
  { level: "C3", counts: [4, 9, 6, 0] },
];

const SAMPLE_FOOT = [
  { k: "Rose a level", v: "+71" },
  { k: "Check without AI", v: "84%" },
  { k: "Lab periods used", v: "31 / 36" },
];

const RHYTHM = [
  { t: "Institution report", d: "Your people by level and stage, movement, teachers certified and the lowest pillar." },
  { t: "Partner scorecard", d: "Levels reached in partner-delivered institutions, go-live within 90 days, and lab use." },
  { t: "One published aggregate", d: "A state or national count of builders by stage, published each quarter." },
];

export default function MeasurementPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust & Trade · Measurement"
        title="People by level and stage, not enrolments."
        intro="Everyone reports enrolment. We report what people can do, in each stage, every term."
        crumbs={ecoCrumbs("Measurement")}
        aside={
          <figure className="card p-5">
            <div className="flex items-center justify-between gap-3">
              <figcaption className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-muted">Termly report · sample school</figcaption>
              <EcoTag>Illustrative</EcoTag>
            </div>
            <table className="mt-4 w-full text-right font-mono text-xs">
              <caption className="sr-only">Illustrative termly report: learners by level and stage. Not real data.</caption>
              <thead>
                <tr className="text-muted">
                  <th scope="col" className="pb-2 text-left font-medium">
                    Level
                  </th>
                  {STAGES.map((s) => (
                    <th key={s.key} scope="col" className="pb-2 font-medium">
                      <span className="inline-flex items-center gap-1">
                        <span className="size-1.5 rounded-full" style={{ background: s.color }} aria-hidden />
                        {s.verb}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SAMPLE.map((r) => (
                  <tr key={r.level} className="border-t border-line">
                    <th scope="row" className="py-2 text-left font-semibold text-ink">
                      {r.level}
                    </th>
                    {r.counts.map((c, i) => (
                      <td key={i} className="py-2 text-ink">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3">
              {SAMPLE_FOOT.map((f) => (
                <div key={f.k}>
                  <dt className="text-[0.68rem] text-muted">{f.k}</dt>
                  <dd className="font-display text-lg font-semibold text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[0.68rem] text-muted">Lowest pillar: the data floor. Sample numbers, not real data.</p>
          </figure>
        }
      />
      <EcoNav active="/ecosystem/measurement" />

      <Section id="dashboard" eyebrow="The institution dashboard" title="Seven measures, every term." className="scroll-mt-20">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DASHBOARD.map((d, i) => (
            <li key={d.t} className={i === 0 ? "rounded-[var(--radius-card)] bg-inverse p-5 text-inverse-ink" : "card p-5"}>
              <h3 className={i === 0 ? "font-semibold" : "font-semibold text-ink"}>{d.t}</h3>
              <p className={i === 0 ? "mt-1.5 text-sm text-inverse-ink/70" : "mt-1.5 text-sm text-muted"}>{d.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-muted">A turn that fails a gate honestly, with evidence filed, counts towards Builder. A polished demo that skipped the data gate does not.</p>
      </Section>

      <section id="pilot" className="scroll-mt-20 border-t border-line bg-surface-2/50 py-14 md:py-16">
        <div className="container-site grid gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow mb-3">The pilot commitment</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ink">We will publish it, whatever it says.</h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-lg text-ink-2">{ECO_HONESTY}</p>
            <p className="mt-3 text-muted">A defined cohort, a measure fixed in advance, and a null finding reported as readily as a positive one.</p>
          </div>
        </div>
      </section>

      <Section id="rhythm" eyebrow="The quarterly rhythm" title="Re-assessed every quarter." intro="A measure taken once a year is a measure nobody acts on." className="scroll-mt-20 border-t border-line">
        <ol className="grid gap-3 md:grid-cols-3">
          {RHYTHM.map((r, i) => (
            <li key={r.t} className="card p-6">
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">{r.t}</h3>
              <p className="mt-1.5 text-sm text-muted">{r.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand eyebrow="How levels are earned" title="See the evidence behind every level." line="An artefact from real work, and one check taken without AI.">
        <Button href="/certifications/exams">Exams and evidence</Button>
        <Button href="/framework/levels" variant="secondary">
          Levels C1 to C5
        </Button>
      </CtaBand>
    </>
  );
}
